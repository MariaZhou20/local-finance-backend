import { GraphQLFileUpload } from "@avista/common-types";
import { JwtPayload } from "@avista/jwt-common";
import { UseGuards } from "@nestjs/common";
import { BadRequestException, ForbiddenException } from "@nestjs/common/exceptions/index.js";
import { Args, Info, Mutation, Query, Resolver } from "@nestjs/graphql";
import { PrismaSelect } from "@paljs/plugins";
import cuid from "@paralleldrive/cuid2";
import {
  ApprovalStatus,
  ApprovalStep,
  JobClosingStage,
  JobProgress,
  Prisma,
  PrismaPromise,
} from "@prisma/client";
import { GraphQLResolveInfo } from "graphql";
import moment from "moment";
import { CurrentUser } from "../../common/decorators/user.decorator.js";
import {
  CustomJobClosingApprovalInput,
  CustomJobClosingCreateInput,
  CustomJobClosingUpdateInput,
  CustomJobCommentCreateInput,
  CustomJobInput,
  CustomJobUpdateInput,
  GetTableArgs,
  JobCloseType,
  JobClosingFormFileType,
  JobFilesInput,
  JobStatus,
  JobWhereUniqueInput,
  MutationUpdateJobStatusArgs,
  ScopeOfWorkWhereUniqueInput,
} from "../../graphql-definition.js";
import { LocalhostGuard } from "../../guards/localhost.guard.js";
import { PrismaService } from "../../prisma/prisma.service.js";
import { IsFinanceRelatedFieldsChanged } from "../interface.js";
import { JobCodeUtils } from "../job-code.utils.js";
import { JobService } from "../job.service/index.js";
import { JobUtils } from "../job.utils.js";
import { JobWhereUniqueInputPipe } from "../pipe/job-where-unique-input.pipe.js";
import { GetJobsTableArgsPipe } from "../pipe/search-arguments-validation.pipe.js";
import { beforePendingToCloseStatus } from "../utils/status-allow-change-to-pending-to-close.js";

@Resolver("Job")
export class JobResolver {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private readonly jobService: JobService,
    private readonly jobUtils: JobUtils,
    private readonly jobCodeUtils: JobCodeUtils,
    private readonly prismaService: PrismaService,
  ) {}
  /* eslint-enable */

  @Query()
  async findUniqueJob(
    @CurrentUser() user: JwtPayload,
    @Args("where", JobWhereUniqueInputPipe) where: JobWhereUniqueInput,
    @Info() info: GraphQLResolveInfo,
  ) {
    const { select } = new PrismaSelect(info).value;

    return this.jobService.getJobAndCheckJobAccessPermission(user, where, select);
  }

  @Query()
  async getJobsTable(
    @CurrentUser() user: JwtPayload,
    @Args("data", GetJobsTableArgsPipe) inputArgs?: GetTableArgs,
  ) {
    return this.jobService.getJobsTable(user, inputArgs);
  }

  @Query()
  async findManyJob(
    @CurrentUser() user: JwtPayload,
    @Args()
    findManyArgs: Pick<Prisma.JobFindManyArgs, "cursor" | "orderBy" | "skip" | "take" | "where">,
    @Info() info: GraphQLResolveInfo,
  ) {
    const { where: whereArgs, ...otherFindManyArgs } = findManyArgs;

    let defaultFilters = whereArgs;

    if (!this.jobUtils.permission.generalAccessPermission(user)) {
      defaultFilters = {
        AND: [
          { ...whereArgs },
          {
            OR: [
              ...this.jobUtils.filter.jobParticipantFilters(user),
              this.jobUtils.filter.appliedWaitApproveStatusFilter(user),
            ],
          },
        ],
      };
    }

    const findManyArgsWithDefaultFilters: Prisma.JobFindManyArgs = {
      ...otherFindManyArgs,
      where: defaultFilters,
    };

    const { select } = new PrismaSelect(info).value;
    const result = await this.jobService.getJobsWithSelect(findManyArgsWithDefaultFilters, select);
    return result;
  }

  @Query()
  async allJobs(@CurrentUser() user: JwtPayload) {
    if (!this.jobUtils.permission.generalAccessPermission(user)) {
      throw new ForbiddenException("You are not allowed to access this job");
    }

    return this.jobService.allJobs();
  }

  @Query()
  async getIsAllJobFeeSettled(
    @Args("where", JobWhereUniqueInputPipe) where: JobWhereUniqueInput,
    @CurrentUser() user: JwtPayload,
  ) {
    const job = await this.jobService.getJob(where);
    const { JobPartner, JobMembers, JobMics } = job;
    if (
      !this.jobUtils.permission.generalAccessPermission(user) &&
      !this.jobUtils.permission.jobParticipantPermission(user, JobPartner, JobMics, JobMembers)
    ) {
      throw new ForbiddenException("You are not allowed to access this job");
    }
    const result = await this.jobService.isAllJobFeeSettled(where);
    return result;
  }

  @Query()
  async getIsFinalReportSigned(
    @Args("where", JobWhereUniqueInputPipe) where: JobWhereUniqueInput,
    @CurrentUser() user: JwtPayload,
  ) {
    const job = await this.jobService.getJob(where);
    const { JobPartner, JobMembers, JobMics } = job;
    if (
      !this.jobUtils.permission.generalAccessPermission(user) &&
      !this.jobUtils.permission.jobParticipantPermission(user, JobPartner, JobMics, JobMembers)
    ) {
      throw new ForbiddenException("You are not allowed to access this job");
    }
    const result = await this.jobService.isFinalSignedReportUploaded(where);
    return result;
  }

  @Mutation()
  async createJob(@CurrentUser() user: JwtPayload, @Args("data") data: CustomJobInput) {
    this.jobUtils.validation.createOneJobValidation(data);

    const jobId = cuid.createId();
    const year = new Date().getFullYear();

    const jobCode = await this.jobCodeUtils.generateJobCode(year, data.companyName, data.isMbp);

    const job = await this.jobService.createOneJob(user, {
      jobId,
      jobCode,
      jobCreateData: data,
    });

    await this.jobService.incrementJobRefCode(year, job.companyName, job.isMbp);

    return job;
  }

  @Mutation()
  async updateJob(
    @CurrentUser() user: JwtPayload,
    @Args("where") jobWhereUniqueInput: JobWhereUniqueInput,
    @Args("data") data: CustomJobUpdateInput,
  ) {
    // check if job closing is valid
    const job = await this.jobService.getJob(jobWhereUniqueInput);
    if (!job) throw new BadRequestException("Job not found!");
    if (job.isLocked && !user.teamRoles.Accounting)
      throw new BadRequestException("This Job is under Job Closing Process");

    // check permission
    const { JobPartner, JobMembers, JobMics } = job;
    if (
      !this.jobUtils.permission.generalModifyPermission(user) &&
      !this.jobUtils.permission.jobParticipantPermission(user, JobPartner, JobMics, JobMembers)
    ) {
      throw new ForbiddenException("You are not allowed to update this job");
    }

    const prismaTransaction: PrismaPromise<any>[] = [];

    const {
      JobFees,
      engagementPartyCode,
      ScopeOfWorks,
      isVatInclusive,
      vatValue,
      currency,
      defaultBillingLanguage,
      engagementLetterSignDate,
    } = data;

    const jobMicsInput = data.JobMics;
    const jobMembersInput = data.JobMembers;

    const keyName = "email";
    const staffEmails = this.jobUtils
      .getAllStaffEmails(
        keyName,
        jobMicsInput?.create,
        jobMicsInput?.update,
        jobMembersInput?.create,
        jobMembersInput?.update,
      )
      .filter((email) => email);

    await this.jobUtils.validation.checkTerminatedStaffsExisting(staffEmails).catch((err) => {
      throw err;
    });

    prismaTransaction.push(
      (await this.jobService.transableUpdateJob(user, jobWhereUniqueInput, data)).prisma,
    );

    // dataRange table action, not scopeOfWork
    if (ScopeOfWorks?.update) {
      prismaTransaction.push(
        (
          await this.jobService.removeDateRangesByScopeOfWorkIds(
            ScopeOfWorks.update.map((x) => x.where.id),
          )
        ).prisma,
      );
    }

    const params: IsFinanceRelatedFieldsChanged = {
      jobFeeCreated: JobFees?.create?.length > 0,
      jobFeeDeleted: JobFees?.delete?.length > 0,
      jobFeeUpdated: JobFees?.update?.length > 0,
      engagementPartyCode: engagementPartyCode?.set
        ? job.engagementPartyCode !== engagementPartyCode.set
        : false,
      isVatInclusive:
        isVatInclusive?.set || isVatInclusive?.set === false
          ? job.isVatInclusive !== isVatInclusive.set
          : false,
      vatValue: vatValue?.set || vatValue?.set === 0 ? job.vatValue !== vatValue.set : false,
      currency: currency?.set ? job.currency !== currency.set : false,
      defaultBillingLanguage: defaultBillingLanguage?.set
        ? job.defaultBillingLanguage !== defaultBillingLanguage.set
        : false,
      engagementLetterSignDate: engagementLetterSignDate?.set
        ? !moment(engagementLetterSignDate?.set).isSame(job.engagementLetterSignDate)
        : false,
    };

    if (this.jobUtils.isFinanceRelatedFieldsChanged(params)) {
      const comment = await this.jobService.asyncGenerateChangingLogComment({
        conditions: params,
        originalData: job,
        newData: data,
      });
      prismaTransaction.push(
        this.jobService.transactionAddComment(user.email, jobWhereUniqueInput, { comment }),
      );
    }

    const [updateJobResult] = await this.prismaService.$transaction(prismaTransaction);

    return updateJobResult;
  }

  @Mutation()
  async addComment(
    @CurrentUser() user: JwtPayload,
    @Args("where") jobWhereUniqueInput: JobWhereUniqueInput,
    @Args("data") data: CustomJobCommentCreateInput,
  ) {
    const job = await this.jobService.getJob(jobWhereUniqueInput);
    if (!job) throw new BadRequestException("Job not found!");

    // check permission
    const { JobPartner, JobMembers, JobMics } = job;
    if (
      !this.jobUtils.permission.generalAccessPermission(user) &&
      !this.jobUtils.permission.jobParticipantPermission(user, JobPartner, JobMics, JobMembers)
    ) {
      throw new ForbiddenException("You are not allowed to access this job");
    }

    return this.jobService.transactionAddComment(user.email, jobWhereUniqueInput, data);
  }

  @Mutation()
  async closeJob(
    @CurrentUser() user: JwtPayload,
    @Args("where") jobWhereUniqueInput: JobWhereUniqueInput,
    @Args("data") data: CustomJobClosingCreateInput,
  ) {
    const job = await this.jobService.getJob(jobWhereUniqueInput);
    const { JobPartner, JobMembers, JobMics, JobClosing } = job;
    if (
      !this.jobUtils.permission.generalAccessPermission(user) &&
      !this.jobUtils.permission.jobParticipantPermission(user, JobPartner, JobMics, JobMembers)
    ) {
      throw new ForbiddenException("You are not allowed to access this job");
    }

    if (JobClosing) {
      throw new BadRequestException("Invalid Operation: Already applied job closing!");
    }

    if (job.status !== JobStatus.Pending_To_Close && data.type === JobCloseType.CLOSE) {
      throw new BadRequestException("Invalid Operation: Job is not ready to close!");
    }

    const validationResults = await Promise.all(
      data.files.map(async (file) => {
        const validationResult = await this.jobUtils.validateExcelFormList(file);
        return validationResult;
      }),
    );

    const result = await this.jobService.closeJob(user, jobWhereUniqueInput, data);

    if (data.files.length) {
      await Promise.all(
        data.files.map(async (file, index) => {
          await this.jobService.createJobClosingForm(
            validationResults[index],
            file.type,
            result.JobClosing.JobClosingFormFiles[index].id,
          );
        }),
      );
    }

    return !!result;
  }

  @Mutation()
  async updateJobClosing(
    @CurrentUser() user: JwtPayload,
    @Args("where") jobWhereUniqueInput: JobWhereUniqueInput,
    @Args("data") data: CustomJobClosingUpdateInput,
  ) {
    // check if job closing is valid
    const job = await this.jobService.getJob(jobWhereUniqueInput);
    if (!job.JobClosing) throw new BadRequestException("Job Closing not found!");

    // check permission
    const { JobPartner, JobMembers, JobMics } = job;

    if (
      !this.jobUtils.permission.generalAccessPermission(user) &&
      !this.jobUtils.permission.jobParticipantPermission(user, JobPartner, JobMics, JobMembers)
    ) {
      throw new ForbiddenException("You are not allowed to access this job");
    }

    // check invalid action
    if (job.JobClosing.stage !== JobClosingStage.Staff)
      throw new BadRequestException("Invalid Operation: Re-submission of job closing!");

    if (job.progress !== JobProgress.Final_Report_Signed && data.type === JobCloseType.CLOSE) {
      throw new BadRequestException("Invalid Operation: Job is not ready to close!");
    }

    const hasJobClosingApproved =
      job.JobClosing.JobClosingApprovals.filter(
        (approval) => approval.status === ApprovalStatus.Approved,
      ).length > 0;
    if (hasJobClosingApproved) throw new BadRequestException("Invalid Operation!");

    const filesToCreate = data.files.filter((file) => !!file.file);
    const validationResults = await Promise.all(
      filesToCreate.map(async (file) => {
        const validationResult = await this.jobUtils.validateExcelFormList(file);
        return validationResult;
      }),
    );

    const result = await this.jobService.updateJobClosing(user, jobWhereUniqueInput, data);

    if (filesToCreate.length) {
      await Promise.all(
        filesToCreate.map(async (file, index) => {
          await this.jobService.createJobClosingForm(
            validationResults[index],
            file.type,
            result.JobClosing.JobClosingFormFiles[index].id,
          );
        }),
      );
    }
    return !!result;
  }

  @Mutation()
  async approveJobClosing(
    @CurrentUser() user: JwtPayload,
    @Args("where") where: Prisma.JobClosingApprovalWhereUniqueInput,
    @Args("jobId") jobId: string,
    @Args("data") data: CustomJobClosingApprovalInput,
  ) {
    // eslint-disable-next-line camelcase
    const { jobClosingId_step } = where;
    const {
      jobClosingId: jobClosingTargetId,
      step: jobClosingApprovalTargetStep,
      // eslint-disable-next-line camelcase
    } = jobClosingId_step;

    const { approvalStatus: targetApprovalStatus } = data;

    // check permission
    const job = await this.jobService.getJob({ id: jobId });
    const { JobMics, JobClosing } = job;

    if (
      !this.jobUtils.permission.approveJobClosingPermission(
        user,
        jobClosingApprovalTargetStep,
        JobMics,
      )
    ) {
      switch (jobClosingApprovalTargetStep) {
        case ApprovalStep.First:
          throw new ForbiddenException("Please ask job MIC to approve this job closing");
        case ApprovalStep.Second:
          throw new ForbiddenException("Please ask admin to approve this job closing");
        default:
          throw new ForbiddenException();
      }
    }

    // check invalid action
    if (targetApprovalStatus === ApprovalStatus.Pending)
      throw new BadRequestException(
        "Invalid Operation: Shouldn't update approval status to pending manually!",
      );
    const jobClosingApprovals = job.JobClosing.JobClosingApprovals;
    const jobClosingStage = job.JobClosing.stage;
    if (
      this.jobUtils.getJobClosingApprovalByStep(jobClosingApprovals, jobClosingApprovalTargetStep)
        .status !== ApprovalStatus.Pending
    ) {
      throw new BadRequestException("Invalid Operation: The approval status is not pending!");
    }

    switch (targetApprovalStatus) {
      case ApprovalStatus.Approved:
        if (jobClosingApprovalTargetStep === ApprovalStep.First) {
          if (jobClosingStage !== JobClosingStage.MIC)
            throw new BadRequestException("Invalid Stage!");
          if (
            this.jobUtils.getJobClosingApprovalByStep(jobClosingApprovals, ApprovalStep.Second)
              .status === ApprovalStatus.Approved
          )
            throw new BadRequestException(
              "Invalid Operation: This Job Closing have already been approved by Admin!",
            );
        } else if (jobClosingApprovalTargetStep === ApprovalStep.Second) {
          if (jobClosingStage !== JobClosingStage.Admin)
            throw new BadRequestException("Invalid Stage!");
          if (
            this.jobUtils.getJobClosingApprovalByStep(jobClosingApprovals, ApprovalStep.Second)
              .status === ApprovalStatus.Approved
          ) {
            throw new BadRequestException(
              "Invalid Operation: This Job Closing have already been approved by MIC!",
            );
          }
          if (
            this.jobUtils.getJobClosingApprovalByStep(jobClosingApprovals, ApprovalStep.First)
              .status !== ApprovalStatus.Approved
          )
            throw new BadRequestException("Invalid Operation: MIC hasn't approved!");
        } else throw new BadRequestException("Unknown Action: Not handling MIC/Admin Approval!");
        break;
      case ApprovalStatus.Rejected:
        if (
          jobClosingApprovalTargetStep === ApprovalStep.First &&
          jobClosingStage !== JobClosingStage.MIC
        ) {
          throw new BadRequestException("Invalid Stage!");
        }
        if (
          jobClosingApprovalTargetStep === ApprovalStep.Second &&
          jobClosingStage !== JobClosingStage.Admin
        ) {
          throw new BadRequestException("Invalid Stage!");
        }
        break;

      default:
        break;
    }
    // build update object
    const { approvalStatus, recurrenceStatus } = data;
    const otherJobClosingApprovalStep =
      jobClosingApprovalTargetStep === ApprovalStep.First
        ? ApprovalStep.Second
        : ApprovalStep.First;

    const jobClosingApprovalUpdateData: Prisma.JobClosingApprovalUpdateInput = {
      Approver: { connect: { email: user.email } },
      status: approvalStatus,
      approvedAt: new Date(),
    };

    const getJobClosingUpdateData = (): Prisma.JobClosingUpdateInput => {
      switch (approvalStatus) {
        case ApprovalStatus.Approved: {
          // MIC approve
          if (jobClosingApprovalTargetStep === ApprovalStep.First) {
            return {
              stage: JobClosingStage.Admin,
              UpdatedBy: { connect: { id: user.id } },
              JobClosingApprovals: {
                update: [
                  {
                    where,
                    data: {
                      ...jobClosingApprovalUpdateData,
                    },
                  },
                  {
                    where: {
                      jobClosingId_step: {
                        jobClosingId: jobClosingTargetId,
                        step: otherJobClosingApprovalStep,
                      },
                    },
                    data: { status: ApprovalStatus.Pending },
                  },
                ],
              },
              Job: {
                update: {
                  status: JobStatus.To_Be_Closed_Admin,
                  recurrence: recurrenceStatus,
                },
              },
            };
          }

          // Admin approve
          return {
            stage: JobClosingStage.SETTLED,
            UpdatedBy: { connect: { email: user.email } },
            JobClosingApprovals: {
              update: {
                where,
                data: { ...jobClosingApprovalUpdateData },
              },
            },
            Job: {
              update: {
                status: JobClosing.type === "CLOSE" ? JobStatus.Closed : JobStatus.Terminated,
                recurrence: recurrenceStatus,
              },
            },
          };
        }

        // anyone rejected
        case ApprovalStatus.Rejected:
          return {
            stage: JobClosingStage.Staff,
            UpdatedBy: { connect: { email: user.email } },
            Job: {
              update: {
                isLocked: false,
                status: JobStatus.Rejected_Closing,
                recurrence: recurrenceStatus,
              },
            },
            JobClosingApprovals: {
              update: [
                { where, data: { ...jobClosingApprovalUpdateData } },
                {
                  where: {
                    jobClosingId_step: {
                      jobClosingId: jobClosingTargetId,
                      step: otherJobClosingApprovalStep,
                    },
                  },
                  data: { status: ApprovalStatus.Pending },
                },
              ],
            },
          };

        default:
          throw new BadRequestException(
            "Invalid Operation: Shouldn't update approval status to pending manually!",
          );
      }
    };

    const result = await this.jobService.approveJobClosing(where, getJobClosingUpdateData());
    return !!result;
  }

  @Mutation()
  async updateJobFiles(
    @CurrentUser() user: JwtPayload,
    @Args("where") where: JobWhereUniqueInput,
    @Args("files") files: JobFilesInput,
  ) {
    const result = await this.jobService.transableUpdateJobFiles(where, files, user);
    return result;
  }

  @Mutation()
  async applyOrRemoveScopeOfWorkCode(
    @CurrentUser() user: JwtPayload,
    @Args("where") where: ScopeOfWorkWhereUniqueInput,
  ) {
    const scopeOfWork = await this.jobService.getScopeOfWork(where);
    const {
      Job: { JobPartner, JobMics, JobMembers, code: jobCode },
    } = scopeOfWork;

    if (
      !this.jobUtils.permission.generalAccessPermission(user) &&
      !this.jobUtils.permission.jobParticipantPermission(user, JobPartner, JobMics, JobMembers)
    ) {
      throw new ForbiddenException("You are not allowed to access this job");
    }

    let scopeOfWorkCode: string | null = null;

    if (!scopeOfWork.code) {
      const ScopeOfWorks = await this.jobService.getScopeOfWorks({
        where: { code: { startsWith: jobCode } },
        orderBy: { code: "desc" },
        take: 1,
      });

      scopeOfWorkCode =
        ScopeOfWorks && ScopeOfWorks[0]
          ? `${jobCode}${String.fromCharCode(
              ScopeOfWorks[0].code.charCodeAt(ScopeOfWorks[0].code.length - 1) + 1,
            )}`
          : `${jobCode}A`;
    }

    return this.jobService.updateScopeOfWork(where, {
      code: scopeOfWorkCode,
    });
  }

  @Mutation()
  async updateJobStatus(
    @CurrentUser() user: JwtPayload,
    @Args() { status, where }: MutationUpdateJobStatusArgs,
  ) {
    // check if job closing is valid
    const job = await this.jobService.getJob(where);
    if (!job) throw new BadRequestException("Job not found!");
    if (job.isLocked) throw new BadRequestException("This Job is under Job Closing Process");

    // check permission
    const { status: originalJobStatus, JobPartner } = job;
    if (
      !this.jobUtils.permission.approveOrRejectJobPermission(user, originalJobStatus, JobPartner)
    ) {
      throw new ForbiddenException("You are not allowed to approve/reject this job");
    }

    return this.jobService.updateStatus(status, where);
  }

  @Mutation()
  async setJobStatusPendingToClose(
    @CurrentUser() user: JwtPayload,
    @Args("where") where: JobWhereUniqueInput,
  ) {
    const job = await this.jobService.getJob(where);
    if (!job) throw new BadRequestException("Job not found!");

    // check permission
    if (!this.jobUtils.permission.jobClosingSetPendingToClosePermission(user)) {
      throw new ForbiddenException("You are not allowed to set this job to Pending To Close");
    }

    const { id: jobId, status: oldStatus } = job;
    // check status
    if (!beforePendingToCloseStatus.includes(oldStatus)) {
      throw new BadRequestException(
        "Invalid Operation: Job is in status that cannot change to Pending To Close",
      );
    }

    await this.jobService.updateStatus(JobStatus.Pending_To_Close, { id: jobId });

    return true;
  }

  /**
   * Replace the job closing form file with a new file, and update the database
   *
   * @param fileId file ID. Refer to "File" table in database
   * @param newFile new file to upload
   *
   * The following steps show how to execute this mutation using ***Postman***:
   *
   * 1. Port forward UAT/production backend to localhost
   *
   * 2. Open Postman and create a new POST request with the following URL: http://localhost.avaval.com:4005/graphql.
   *    Since Postman does not support file upload with GraphQL request, create a RESTful POST request instead.
   *
   * 3. Add the following headers:
   * - "apollo-require-preflight": true
   * - "Authorization": "Bearer \<your JWT token>"
   *
   * 4. Add the following body (form-data). Replace "\<file ID>" in "operations" with the file ID you want to replace:
   * - "operations": {"query": "mutation ($fileId: String!, $file: Upload!) { localhostReplaceJobClosingForm(fileId: $fileId, file: $file) }", "variables": {"fileId": "\<file ID>", "file": null}}
   * - "map": {"0": ["variables.file"]}
   * - "0": \<file to upload>
   *
   * 5. Send the request
   *
   */
  @UseGuards(LocalhostGuard)
  @Mutation("localhostReplaceJobClosingForm")
  async replaceJobClosingForm(
    @Args("fileId") fileId: string,
    @Args("file") newFile: GraphQLFileUpload,
  ) {
    const fileRecord = await this.prismaService.file.findUnique({
      where: { id: fileId },
      include: {
        JobClosingFormCommonFields: { select: { id: true } },
      },
    });

    if (!fileRecord) throw new BadRequestException(`File id ${fileId} not found`);
    if (!fileRecord.JobClosingFormFileType)
      throw new BadRequestException("This file is not a job closing form file");

    const validationResult = await this.jobUtils.validateExcelFormList({
      id: fileId,
      file: newFile,
      type: fileRecord.JobClosingFormFileType as JobClosingFormFileType,
      isDelete: false,
      isNew: false,
    });

    await this.jobService.replaceJobClosingForm(
      validationResult,
      fileRecord.JobClosingFormFileType,
      fileId,
    );

    await this.jobUtils.replaceFile(fileRecord.filename, fileRecord.path, newFile);

    return true;
  }
}
