import { GraphQLFileUpload } from "@avista/common-types";
import { JwtPayload } from "@avista/jwt-common";
import { asyncSaveReadStream } from "@avista/server-system";
import { BadRequestException, Injectable, InternalServerErrorException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import {
  ApprovalStatus,
  ApprovalStep,
  BillingRecord,
  BillingRecordStatus,
  BillingRequest,
  BillingRequestStatus,
  CompanyName,
  JobClosingFormFileType,
  JobClosingStage,
  JobFee,
  JobProgress,
  JobStatus,
  Prisma,
} from "@prisma/client";
import fs from "fs";
import moment from "moment";
import path from "path";
import { ApiService } from "../../api/api.service.js";
import { NotificationType, TeamRole } from "../../api/generated/resource-sdk.js";
import { BillingRequestService } from "../../billing-request/billing-request.service.js";
import { CurrentUser } from "../../common/decorators/user.decorator.js";
import { EnvironmentVariables } from "../../config/configuration.js";
import {
  BevFormExtraFieldsCreateInput,
  CustomJobClosingCreateInput,
  CustomJobClosingUpdateInput,
  CustomJobCommentCreateInput,
  CustomJobUpdateInput,
  EclFormExtraFieldsCreateInput,
  GetTableArgs,
  ImpairmentFormExtraFieldsCreateInput,
  JobClosingFormCommonFieldsCreateInput,
  JobClosingFormComparableCompanyCreateWithoutPpaFormGeneralInput,
  JobClosingFormComparablePpaTransactionCreateWithoutPpaFormComparablePpaTransactionInput,
  JobClosingFormIaDetailCreateWithoutJobClosingFormTransactionInput,
  JobClosingFormIntangibleAssestCreateWithoutPpaFormIntangibleAssestInput,
  JobClosingFormRoyaltyRateTransactionCreateWithoutPpaFormRoyaltyRateTransactionInput,
  JobFilesInput,
  JobType,
  JobWhereUniqueInput,
  ListedFormExtraFieldsCreateInput,
  PpaFormExtraFieldsCreateInput,
  PpaFormExtraFieldsCreateNestedOneWithoutCommonFieldsInput,
  UnlistedFormExtraFieldsCreateInput,
} from "../../graphql-definition.js";
import { PrismaService } from "../../prisma/prisma.service.js";
import { jobClosedStatus } from "../../report/report.utils.js";
import { UserService } from "../../user/user.services.js";
import { UtilsService } from "../../utils/utils.service.js";
import { AutoGenerateCommentParams, CreateOneJobServiceData } from "../interface.js";
import { PartialBEVJobClosingFormData } from "../job-closing.handler/types/bev.types.js";
import { YesNoNA } from "../job-closing.handler/types/common.types.js";
import { PartialECLFormData } from "../job-closing.handler/types/ecl.types.js";
import { PartialImpairmentFormData } from "../job-closing.handler/types/impairment.types.js";
import { PartialListedCompanyFinancialInstrumentFormData } from "../job-closing.handler/types/listed-company-financial-instrument.types.js";
import { PartialPPAJobClosingFormData } from "../job-closing.handler/types/ppa.types.js";
import { PartialUnlistedCompanyFinancialInstrumentFormData } from "../job-closing.handler/types/unlisted-company-financial-instrument.types.js";
import { JobUtils } from "../job.utils.js";
import { calculateDisbursementCapacity } from "../utils/disbursement-capacity.js";
import { FullFieldNameBuilder } from "../utils/full-field-name-builder.js";
import { getJobTypesByRegion, Region } from "../utils/job-region.js";
import {
  sortByToOrderByRaw,
  whereForFilter,
  whereForGlobal,
} from "../utils/jobs-table-filtering.js";
import { beforePendingToCloseStatus } from "../utils/status-allow-change-to-pending-to-close.js";
import { JobReportSignOffService } from "./job.report-sign-off.service.js";
import { UpsertJobFiles } from "./upsert-job-files.js";

type AsyncGetJobForProfitabilityReportOptions<T extends boolean> = {
  forMic: T;
  // eslint-disable-next-line no-use-before-define
  filter: (T extends true
    ? {
        micEmails: string[];
      }
    : {
        jobTypes: JobType[];
      }) & { jobUpdatedStartDate: Date; jobUpdatedEndDate: Date };
  select: Prisma.JobSelect;
};

@Injectable()
export class JobService {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private readonly prismaService: PrismaService,
    private readonly userService: UserService,
    private readonly utilsService: UtilsService,
    private readonly jobUtils: JobUtils,
    private readonly jobReportSignOffService: JobReportSignOffService,
    private readonly apiService: ApiService,
    private readonly billingRequestService: BillingRequestService,
    private readonly configService: ConfigService<EnvironmentVariables>,
  ) {}
  /* eslint-enable */

  async getJobsTable(
    @CurrentUser() user: JwtPayload,
    { limit, offset, filters, globalSearch, sortBy }: GetTableArgs,
  ) {
    const { knex } = this.prismaService;

    const selectedFields = [
      "id",
      "status",
      "code",
      "type",
      "progress",
      "elRefCode",
      "folderName",
      "engagementPartyName",
      "updatedAt",
      "createdAt",
      "isNoDraft",
    ];

    const {
      tableName: jobTableName,
      id: jobId,
      code: jobCode,
      status: jobStatus,
      type: jobType,
      progress: jobProgress,
      elRefCode: jobElRefCode,
      folderName: jobFolderName,
      engagementPartyName: jobEngagementPartyName,
      updatedAt: jobUpdatedAt,
      createdAt: jobCreatedAt,
      isNoDraft: jobIsNoDraft,
    } = new FullFieldNameBuilder("Job", selectedFields);

    const {
      tableName: partnerTableName,
      email: partnerEmail,
      jobId: partnerjobId,
    } = new FullFieldNameBuilder("JobPartner", ["email", "jobId"]);

    const {
      tableName: micTableName,
      jobId: micJobId,
      email: micEmail,
    } = new FullFieldNameBuilder("JobMic", ["jobId", "email"]);

    const {
      tableName: memberTableName,
      email: memberEmail,
      jobId: memberJobId,
    } = new FullFieldNameBuilder("JobMember", ["email", "jobId"]);

    const {
      tableName: scopeOfWorkTableName,
      descriptionOfEngagements: scopeOfWorkDescriptionOfEngagements,
      jobId: scopeOfWorkJobId,
    } = new FullFieldNameBuilder("ScopeOfWork", ["descriptionOfEngagements", "jobId"]);

    const {
      tableName: entitledTableName,
      id: entitledId,
      code: entitledCode,
      type: entitledType,
      status: entitledStatus,
      progress: entitledProgress,
      elRefCode: entitledElRefCode,
      folderName: entitledFolderName,
      engagementPartyName: entitledEngagementPartyName,
      updatedAt: entitledUpdatedAt,
      createdAt: entitledCreatedAt,
      isNoDraft: entitledIsNoDraft,
    } = new FullFieldNameBuilder("entitledTable", selectedFields);

    const {
      tableName: usrTableName,
      email: usrEmail,
      name: usrName,
    } = new FullFieldNameBuilder("User", ["email", "name"]);

    const jobMicEmailFieldAliasName = "jmicEmail";
    const jobPartnerEmailFieldAliasName = "jpartnerEmail";

    const entitledJobQuery = knex
      .select(
        jobId,
        jobType,
        jobStatus,
        jobProgress,
        jobCode,
        jobElRefCode,
        scopeOfWorkDescriptionOfEngagements,
        jobFolderName,
        memberEmail,
        knex.ref(micEmail).as(jobMicEmailFieldAliasName),
        knex.ref(partnerEmail).as(jobPartnerEmailFieldAliasName),
        jobEngagementPartyName,
        jobUpdatedAt,
        jobCreatedAt,
        jobIsNoDraft,
      )
      .from(jobTableName)
      .leftJoin(partnerTableName, partnerjobId, jobId)
      .leftJoin(micTableName, micJobId, jobId)
      .leftJoin(memberTableName, memberJobId, jobId)
      .leftJoin(scopeOfWorkTableName, scopeOfWorkJobId, jobId)
      .as(entitledTableName);

    if (!this.jobUtils.permission.generalAccessPermission(user)) {
      entitledJobQuery.where((builder) =>
        builder
          .where(partnerEmail, user.email)
          .orWhere(memberEmail, user.email)
          .orWhere(micEmail, user.email)
          .orWhereIn(
            jobStatus,
            this.jobUtils.filter.appliedWaitApproveStatusFilter(user).status.in,
          ),
      );
    }

    const resultQuerySelectAndGroupFields = [
      entitledId,
      entitledCode,
      entitledType,
      entitledStatus,
      entitledProgress,
      entitledElRefCode,
      entitledFolderName,
      entitledEngagementPartyName,
      entitledUpdatedAt,
      entitledCreatedAt,
      entitledIsNoDraft,
    ];
    const resultQueryArrAggMicAliasName = "micNames";

    // result query as a table for filtering
    const resultQuery = knex
      .select([
        ...resultQuerySelectAndGroupFields,
        knex.raw(`ARRAY_AGG(DISTINCT ??) as ??`, [usrName, resultQueryArrAggMicAliasName]),
        knex.raw(`ARRAY_AGG(DISTINCT "allDescriptionOfEngagements") as "descriptionOfEngagements"`),
      ])
      .from(entitledJobQuery)
      .crossJoin(knex.raw(`UNNEST("descriptionOfEngagements") "allDescriptionOfEngagements"`))
      .leftJoin(usrTableName, usrEmail, jobMicEmailFieldAliasName)
      .groupBy(resultQuerySelectAndGroupFields)
      .as("resultTable");

    // a output query is doing filter with the result
    const outputQuery = knex.select("*").from(resultQuery);

    if (globalSearch) {
      outputQuery.andWhere(
        whereForGlobal([...selectedFields, resultQueryArrAggMicAliasName], globalSearch),
      );
    }
    if (filters && filters.length > 0) {
      outputQuery.andWhere(whereForFilter(filters));
    }

    const orderBys = sortByToOrderByRaw(sortBy);

    if (orderBys) {
      outputQuery.orderByRaw(orderBys);
    }

    const totalRecords = (await knex(outputQuery.clone().as("count")).count())[0].count as number;
    const data = await outputQuery.offset(offset).limit(limit);

    return { data, totalRecords };
  }

  async allJobs() {
    const result = await this.prismaService.job.findMany({
      select: {
        code: true,
        currency: true,
        engagementPartyCode: true,
        type: true,
      },
    });
    return result;
  }

  async asyncGetJobForProfitabilityReport<T extends boolean>(
    options: AsyncGetJobForProfitabilityReportOptions<T>,
  ) {
    type ForMicFilter = AsyncGetJobForProfitabilityReportOptions<true>["filter"];
    type JobTypeFilter = AsyncGetJobForProfitabilityReportOptions<false>["filter"];
    const { filter, select, forMic } = options;

    return this.prismaService.job.findMany({
      where: {
        AND: [
          {
            type:
              forMic === false
                ? {
                    in: (filter as JobTypeFilter).jobTypes,
                  }
                : undefined,
            JobMics: forMic
              ? {
                  some: {
                    email: {
                      in: (filter as ForMicFilter).micEmails,
                    },
                  },
                }
              : undefined,
            createdAt: {
              lte: filter.jobUpdatedEndDate,
            },
          },
          {
            OR: [
              {
                status: {
                  notIn: jobClosedStatus,
                },
              },
              {
                status: {
                  in: jobClosedStatus,
                },
                JobClosing: {
                  updatedAt: {
                    gte: filter.jobUpdatedStartDate,
                    lte: moment(filter.jobUpdatedEndDate).add(1, "month").toDate(), // include current month closed job, they should be active on previous month
                  },
                },
              },
            ],
          },
        ],
      },
      select,
    });
  }

  async asyncGetJobsByMicEmails(options: {
    filter: { micEmails: string[]; createdAtStart: Date; createdAtEnd: Date };
    select: Prisma.JobSelect;
  }) {
    const { filter, select } = options;
    return this.prismaService.job.findMany({
      where: {
        JobMics: {
          some: {
            email: {
              in: filter.micEmails,
            },
          },
        },
        createdAt: {
          lte: filter.createdAtEnd,
          gte: filter.createdAtStart,
        },
      },
      select,
    });
  }

  async jobWithParticipantsByCode(code: string) {
    return this.prismaService.job.findUniqueOrThrow({
      where: { code },
      include: {
        JobMembers: {
          include: {
            User: true,
          },
        },
        JobMics: {
          include: {
            User: true,
          },
        },
        JobPartner: {
          include: {
            User: true,
          },
        },
      },
    });
  }

  async asyncGetJobsByCompanies({
    companies,
    createdAtStart,
    createdAtEnd,
  }: {
    createdAtStart: Date;
    createdAtEnd: Date;
    companies: CompanyName[];
  }) {
    return this.prismaService.job.findMany({
      where: {
        companyName: {
          in: companies,
        },
        createdAt: {
          lte: createdAtEnd,
          gte: createdAtStart,
        },
      },
      select: {
        code: true,
        description: true,
        status: true,
        JobFees: { select: { amount: true } },
        currency: true,
        Disbursements: { select: { total: true } },
        isDisbursementInclusive: true,
        engagementPartyName: true,
        JobMics: {
          select: {
            User: {
              select: {
                name: true,
              },
            },
          },
          where: {
            isPrimary: true,
          },
        },
      },
    });
  }

  async getJobs(
    findManyArgs: Pick<Prisma.JobFindManyArgs, "cursor" | "orderBy" | "skip" | "take" | "where">,
  ) {
    // to do: check if system auth
    const result = await this.prismaService.job.findMany({
      ...findManyArgs,
      where: { ...findManyArgs.where },
      include: {
        JobMembers: { include: { User: true } },
        JobMics: { include: { User: true } },
        JobFees: { orderBy: { billingStage: "asc" } },
        BillingRequests: true,
        Contacts: true,
        Disbursements: true,
        JobClosing: {
          include: { JobClosingApprovals: true, UpdatedBy: true, CreatedBy: true },
        },
        JobComments: true,
        ScopeOfWorks: { orderBy: { id: "asc" } },
      },
    });
    return result;
  }

  async getJobsWithSelect(
    findManyArgs: Pick<Prisma.JobFindManyArgs, "cursor" | "orderBy" | "skip" | "take" | "where">,
    rawSelect: Prisma.JobSelect,
  ) {
    const select = { ...rawSelect };

    if (select.JobFees && typeof select.JobFees === "object") {
      select.JobFees = { orderBy: { billingStage: "asc" }, ...select.JobFees };
    }

    if (select.ScopeOfWorks && typeof select.ScopeOfWorks === "object") {
      select.ScopeOfWorks = { orderBy: { id: "asc" }, ...select.ScopeOfWorks };
    }

    // to do: check if system auth
    const result = await this.prismaService.job.findMany({
      ...findManyArgs,
      where: { ...findManyArgs.where },
      select,
    });
    return result;
  }

  async getJob(inputArgs: Prisma.JobWhereUniqueInput) {
    return this.prismaService.job.findUnique({
      where: inputArgs,
      include: {
        CreatedBy: true,
        UpdatedBy: true,
        JobPartner: { include: { User: true } },
        JobMembers: { include: { User: true } },
        JobMics: { include: { User: true } },
        JobFees: {
          orderBy: { billingStage: "asc" },
          include: {
            BillingRequest: {
              include: {
                BillingRecord: true,
              },
            },
          },
        },
        Contacts: true,
        Disbursements: { include: { Applicant: true, BillingRequest: true } },
        JobClosing: {
          include: {
            JobClosingApprovals: { include: { Approver: true } },
            UpdatedBy: true,
            CreatedBy: true,
          },
        },
        JobComments: { include: { User: true } },
        EngagementLetterFile: true,
        FinalExcelModel: true,
        FinalPptReport: true,
        FinalSignedReport: true,
        RoyaltyRatingSupport: true,
        DraftReport: true,
        DraftModel: true,
        ScopeOfWorks: { orderBy: { id: "asc" }, include: { valuationDates: true } },
        BillingRequests: true,
      },
    });
  }

  async getJobByBillingRequestWhere(where: Prisma.BillingRequestWhereUniqueInput) {
    const billingRequest = await this.prismaService.billingRequest.findFirstOrThrow({
      where,
      include: { Job: true },
    });
    return billingRequest?.Job;
  }

  async getScopeOfWork(inputArgs: Prisma.ScopeOfWorkWhereUniqueInput) {
    return this.prismaService.scopeOfWork.findUniqueOrThrow({
      where: inputArgs,
      include: {
        Job: { include: { JobPartner: true, JobMics: true, JobMembers: true } },
      },
    });
  }

  async getScopeOfWorks(
    inputArgs: Pick<
      Prisma.ScopeOfWorkFindManyArgs,
      "cursor" | "orderBy" | "skip" | "take" | "where"
    >,
  ) {
    return this.prismaService.scopeOfWork.findMany(inputArgs);
  }

  async createOneJob(user: JwtPayload, { jobCode, jobCreateData }: CreateOneJobServiceData) {
    const {
      JobPartner,
      JobMembers,
      JobMics,
      Contacts,
      ScopeOfWorks,
      signedEngagementLetter,
      JobFees,
      ...restJobCreateData
    } = jobCreateData;

    const jobElRefCode = await this.prismaService.job.findFirst({
      where: { elRefCode: restJobCreateData.elRefCode },
    });
    if (jobElRefCode) {
      throw new InternalServerErrorException(
        `${restJobCreateData.elRefCode} has been used, please try another one!`,
      );
    }

    const jobMemberConnects = Promise.all(
      JobMembers.map<Promise<Prisma.JobMemberCreateWithoutJobInput>>(
        ({ email, proposedHours, responsibleMicEmail }) =>
          this.userService
            .asyncGetUserHourlyRate({ email })
            .then<Prisma.JobMemberCreateWithoutJobInput>((v) => ({
              User: { connect: { email } },
              hourlyRate: v.hourlyRate ?? 0,
              proposedHours,
              ResponsibleMic: { connect: { email: responsibleMicEmail } },
            })),
      ),
    );

    const jobMicConnects = Promise.all(
      JobMics.map<Promise<Prisma.JobMicCreateWithoutJobInput>>(({ email, ...rest }) =>
        this.userService
          .asyncGetUserHourlyRate({ email })
          .then<Prisma.JobMicCreateWithoutJobInput>((v) => ({
            User: { connect: { email } },
            hourlyRate: v.hourlyRate ?? 0,
            ...rest,
          })),
      ),
    );

    await Promise.all([jobMemberConnects, jobMicConnects]);

    const jobCreateInput: Prisma.JobCreateInput = {
      code: jobCode,
      ...restJobCreateData,
      Contacts: {
        create: [...Contacts],
      },
      ScopeOfWorks: {
        create: [...ScopeOfWorks],
      },
      JobFees: {
        create: [...JobFees],
      },
      CreatedBy: { connect: { email: user.email } },
      UpdatedBy: { connect: { email: user.email } },
      progress: JobProgress.Engagement_Letter_Stage,
      JobMembers: { create: await jobMemberConnects },
      JobMics: { create: await jobMicConnects },
      isLocked: false,
    };

    if (JobPartner.email) {
      const jobPartnerConnects: Prisma.JobPartnerCreateWithoutJobInput = {
        User: { connect: { email: JobPartner.email } },
      };

      jobCreateInput.JobPartner = { create: jobPartnerConnects };
    }

    const signedEngagementLetterUpload = signedEngagementLetter as
      | GraphQLFileUpload
      | Promise<GraphQLFileUpload>;

    if (signedEngagementLetterUpload) {
      const engagementLetterFile: GraphQLFileUpload = await signedEngagementLetterUpload;
      const engagementLetterFileFolder = path.resolve(
        this.configService.get("AppConFig.dirUpload", { infer: true }),
        jobCode,
      );
      const engagementLetterFileUrl = path.resolve(
        engagementLetterFileFolder,
        engagementLetterFile.filename,
      );
      fs.mkdir(engagementLetterFileFolder, { recursive: true }, (err) => {
        if (err) throw new BadRequestException(err);
      });
      await asyncSaveReadStream({
        stream: engagementLetterFile.createReadStream(engagementLetterFile.filename),
        filePath: engagementLetterFileUrl,
      });

      jobCreateInput.EngagementLetterFile = {
        create: {
          filename: engagementLetterFile.filename,
          mimeType: engagementLetterFile.mimetype,
          path: engagementLetterFileUrl,
        },
      };
    }

    const newJob = await this.prismaService.job.create({
      data: jobCreateInput,
      include: {
        BillingRequests: { include: { BillingRecord: true, BillingRequestApprovals: true } },
        JobFees: { orderBy: { billingStage: "asc" } },
        ScopeOfWorks: { orderBy: { id: "asc" }, include: { valuationDates: true } },
        Contacts: true,
      },
    });

    // Create notification base on Job CompanyName location
    const location = this.utilsService.getCompanyLocation(newJob.companyName);
    const { getUsersByTeamRoles: accounting } = await this.apiService.getUsersByTeamRoles(
      location === "PRC" ? [TeamRole.ShanghaiAccounting] : [TeamRole.HongKongAccounting],
    );

    await this.apiService.createNotification({
      createNotificationArgs: {
        title: `Job (new)`,
        content: `${jobCode} is submitted. Click <a href="${this.configService.get(
          "URL.jobFrontendUrl",
          { infer: true },
        )}/job/${newJob.id}" target="_blank">here</a>.`,
        emails: accounting.map(({ email }) => email),
        type: NotificationType.AlertMessage,
      },
    });

    return newJob;
  }

  async transableUpdateJob(
    user: JwtPayload,
    jobWhereUniqueInput: Prisma.JobWhereUniqueInput,
    updateInputArgs: CustomJobUpdateInput,
  ) {
    const {
      JobMembers: inputJobMembers,
      JobMics: inputJobMics,
      JobPartner: inputJobPartners,
      ScopeOfWorks: inputScopeOfWorks,
      ...others
    } = updateInputArgs;

    const updateTarget: Prisma.JobUpdateInput = {
      ...others,
      progress: others.progress?.set,
    };

    if (inputJobMembers) {
      const jobMemberCreateConnects = Promise.all(
        inputJobMembers.create.map<Promise<Prisma.JobMemberCreateWithoutJobInput>>(
          ({ email, proposedHours, responsibleMicEmail }) =>
            this.userService
              .asyncGetUserHourlyRate({ email })
              .then<Prisma.JobMemberCreateWithoutJobInput>((v) => ({
                User: { connect: { email } },
                hourlyRate: v.hourlyRate,
                proposedHours,
                ResponsibleMic: { connect: { email: responsibleMicEmail } },
              })),
        ),
      );

      const jobMemberUpdateConnects = Promise.all(
        inputJobMembers.update.map<Promise<Prisma.JobMemberUpdateWithWhereUniqueWithoutJobInput>>(
          ({ where: jobMemberWhereUniqueInput, data: jobMemberUpdateData }) =>
            this.userService
              .asyncGetUserHourlyRate({ email: jobMemberUpdateData.email })
              .then<Prisma.JobMemberUpdateWithWhereUniqueWithoutJobInput>((v) => ({
                where: jobMemberWhereUniqueInput,
                data: {
                  User: { connect: { email: jobMemberUpdateData.email } },
                  hourlyRate: v.hourlyRate,
                  proposedHours: jobMemberUpdateData.proposedHours,
                  ResponsibleMic: { connect: { email: jobMemberUpdateData.responsibleMicEmail } },
                },
              })),
        ),
      );
      Object.assign(updateTarget, {
        JobMembers: {
          create: await jobMemberCreateConnects,
          update: await jobMemberUpdateConnects,
          delete: inputJobMembers.delete,
        },
      });
    }

    if (inputJobMics) {
      const jobMicCreateConnects = Promise.all(
        inputJobMics.create.map<Promise<Prisma.JobMicCreateWithoutJobInput>>(({ email, ...rest }) =>
          this.userService
            .asyncGetUserHourlyRate({ email })
            .then<Prisma.JobMicCreateWithoutJobInput>((v) => ({
              User: { connect: { email } },
              hourlyRate: v.hourlyRate,
              ...rest,
            })),
        ),
      );
      const jobMicUpdateConnects = Promise.all(
        inputJobMics.update.map<Promise<Prisma.JobMicUpdateWithWhereUniqueWithoutJobInput>>(
          ({ where: jobMicWhereUniqueInput, data: jobMicUpdateData }) =>
            this.userService
              .asyncGetUserHourlyRate({ email: jobMicUpdateData.email })
              .then<Prisma.JobMicUpdateWithWhereUniqueWithoutJobInput>((v) => ({
                where: jobMicWhereUniqueInput,
                data: {
                  User: { connect: { email: jobMicUpdateData.email } },
                  hourlyRate: v.hourlyRate,
                  proposedHours: jobMicUpdateData.proposedHours,
                  allocation: jobMicUpdateData.allocation,
                  isPrimary: jobMicUpdateData.isPrimary,
                },
              })),
        ),
      );
      Object.assign(updateTarget, {
        JobMics: {
          create: await jobMicCreateConnects,
          update: await jobMicUpdateConnects,
          delete: inputJobMics.delete,
        },
      });
    }

    if (inputJobPartners) {
      const jobPartnerUpsertConnects: Prisma.JobPartnerUpsertWithoutJobInput = {
        create: {
          User: { connect: { email: inputJobPartners.email } },
        },
        update: {
          User: { connect: { email: inputJobPartners.email } },
        },
      };

      Object.assign(updateTarget, {
        JobPartner: {
          upsert: jobPartnerUpsertConnects,
        },
      });
    }

    if (inputScopeOfWorks) {
      Object.assign(updateTarget, {
        ScopeOfWorks: {
          update: inputScopeOfWorks.update?.map((work) => ({
            where: work.where,
            data: { ...work.data, valuationDates: { create: work.data.valuationDates.create } },
          })),
          delete: inputScopeOfWorks.delete,
          ...(inputScopeOfWorks.create?.length > 0 ? { create: inputScopeOfWorks.create } : {}),
        },
      });
    }

    return {
      prisma: this.prismaService.job.update({
        where: jobWhereUniqueInput,
        data: {
          ...updateTarget,
          UpdatedBy: { connect: { email: user.email } },
        },
      }),
    };
  }

  async removeDateRangesByScopeOfWorkIds(scopeOfWorkIds: string[]) {
    const deleteDateRangeIds = (
      await this.prismaService.dateRange.findMany({
        where: { scopeOfWorkId: { in: scopeOfWorkIds } },
      })
    ).map((x) => x.id);
    return {
      prisma: this.prismaService.dateRange.deleteMany({
        where: { id: { in: deleteDateRangeIds } },
      }),
    };
  }

  transactionAddComment(
    email: string,
    jobWhereUniqueInput: Prisma.JobWhereUniqueInput,
    inputArgs: CustomJobCommentCreateInput,
  ) {
    return this.prismaService.jobComment.create({
      data: {
        Job: { connect: jobWhereUniqueInput },
        content: inputArgs.comment,
        User: {
          connect: {
            email,
          },
        },
      },
      include: { User: true },
    });
  }

  async asyncGenerateChangingLogComment(params: AutoGenerateCommentParams) {
    const { conditions, originalData, newData } = params;
    const allComments: string[] = [];
    Object.keys(conditions).forEach((key) => {
      switch (key) {
        case "jobFeeUpdated": {
          if (conditions[key]) {
            newData.JobFees.update.forEach((update) => {
              const updatedBillingStage = update.data.billingStage;
              allComments.push(
                `Billing stage ${updatedBillingStage} updated: $${
                  originalData.JobFees[updatedBillingStage - 1].amount
                } => $${update.data.amount}.`,
              );
            });
          }
          break;
        }
        case "jobFeeCreated": {
          if (conditions[key]) {
            newData.JobFees.create.forEach((creation) => {
              allComments.push(
                `Billing stage ${creation.billingStage} created: $${creation.amount}.`,
              );
            });
          }
          break;
        }
        case "jobFeeDeleted": {
          if (conditions[key]) {
            const deletedBillingStagesLength = newData.JobFees.delete.length;
            allComments.push(`${deletedBillingStagesLength} billing stage(s) deleted.`);
          }
          break;
        }
        case "engagementLetterSignDate": {
          if (conditions[key]) {
            const originalDate = moment(originalData[key]).isValid()
              ? moment(originalData[key]).format("DD MMM YYYY")
              : "empty";
            const newDate = moment(newData[key].set).format("DD MMM YYYY");
            allComments.push(`${key} updated: ${originalDate} => ${newDate}.`);
          }
          break;
        }
        default:
          if (conditions[key]) {
            allComments.push(`${key} updated: ${originalData[key]} => ${newData[key].set}.`);
          }
          break;
      }
    });
    return allComments.join("\n");
  }

  async closeJob(
    user: JwtPayload,
    jobWhereUniqueInput: Prisma.JobWhereUniqueInput,
    inputArgs: CustomJobClosingCreateInput,
  ) {
    const {
      jobCode,
      jobType,
      files,
      endDate,
      noFileReason,
      type,
      terminationReason,
      OverseasFields,
    } = inputArgs;
    const fileTypeAppearance: Record<string, number> = {};
    const result = await this.prismaService.job.update({
      where: jobWhereUniqueInput,
      data: {
        isLocked: true,
        JobClosing: {
          create: {
            endDate,
            noFileReason,
            type,
            terminationReason,
            stage: JobClosingStage.MIC,
            UpdatedBy: { connect: { id: user.id } },
            CreatedBy: { connect: { id: user.id } },
            JobClosingApprovals: {
              create: [
                { step: ApprovalStep.First, status: ApprovalStatus.Pending },
                { step: ApprovalStep.Second, status: ApprovalStatus.Pending },
              ],
            },
            JobClosingFormFiles: {
              create: await Promise.all(
                files.map(async (file) => {
                  const { dirUpload } = this.configService.get("AppConFig", { infer: true });
                  const jobClosingFormFile: GraphQLFileUpload = await file.file;
                  const jobClosingFormFileFolder = path.resolve(dirUpload, jobCode);
                  fs.mkdir(jobClosingFormFileFolder, { recursive: true }, (err) => {
                    if (err) throw new BadRequestException(err);
                  });
                  const jobClosingFormFilePath = path.resolve(
                    jobClosingFormFileFolder,
                    jobClosingFormFile.filename,
                  );
                  await asyncSaveReadStream({
                    stream: jobClosingFormFile.createReadStream(jobClosingFormFile.filename),
                    filePath: jobClosingFormFilePath,
                  });
                  if (fileTypeAppearance[file.type]) {
                    fileTypeAppearance[file.type] += 1;
                  } else {
                    fileTypeAppearance[file.type] = 1;
                  }
                  const jobClosingFormFileCode = await this.jobUtils.asyncGenJobClosingFormFileCode(
                    {
                      jobClosingFormFileType: file.type,
                      offset: fileTypeAppearance[file.type],
                    },
                  );
                  return {
                    filename: jobClosingFormFile.filename,
                    path: jobClosingFormFilePath,
                    mimeType: jobClosingFormFile.mimetype,
                    JobClosingFormFileType: file.type as JobClosingFormFileType,
                    jobClosingFormFileCode,
                  };
                }),
              ),
            },
            OverseasFields: {
              create: OverseasFields,
            },
          },
        },
      },
      include: {
        JobClosing: { include: { JobClosingFormFiles: true } },
      },
    });

    await this.jobReportSignOffService.upsertJobReportSignOffByJobIdAndJobType(
      jobWhereUniqueInput.id,
      jobType,
      inputArgs,
    );
    return result;
  }

  async updateJobClosing(
    user: JwtPayload,
    jobWhereUniqueInput: Prisma.JobWhereUniqueInput,
    inputArgs: CustomJobClosingUpdateInput,
  ) {
    const {
      jobCode,
      jobType,
      files,
      endDate,
      noFileReason,
      type,
      terminationReason,
      OverseasFields,
    } = inputArgs;

    const filesToDelete = files.filter((file) => file.isDelete);
    const filesToUpdate = files.filter((file) => !file.isNew && !file.isDelete);
    const filesToCreate = files.filter(
      (file) => !filesToDelete.includes(file) && !filesToUpdate.includes(file),
    );
    const fileTypeAppearance: Record<string, number> = {};

    const handleOverseasfieldOperation = OverseasFields
      ? this.prismaService.job.update({
          where: jobWhereUniqueInput,
          data: {
            JobClosing: {
              update: {
                OverseasFields: { upsert: { create: OverseasFields, update: OverseasFields } },
              },
            },
          },
        })
      : this.prismaService.jobClosingOverseasFields.deleteMany({
          where: { JobClosing: { every: { Job: { code: jobCode } } } },
        });

    const updateJobOperation = this.prismaService.job.update({
      where: jobWhereUniqueInput,
      data: {
        isLocked: true,
        status: JobStatus.To_Be_Closed_MIC,
        JobClosing: {
          update: {
            endDate,
            noFileReason,
            type,
            terminationReason,
            stage: JobClosingStage.MIC,
            UpdatedBy: { connect: { id: user.id } },
            JobClosingApprovals: {
              updateMany: { where: {}, data: { status: ApprovalStatus.Pending } },
            },
            JobClosingFormFiles: {
              update: filesToUpdate.map((file) => ({
                data: { JobClosingFormFileType: file.type },
                where: { id: file.id },
              })),
              delete: await Promise.all(
                filesToDelete.map(async (file) => {
                  const filePath = (
                    await this.prismaService.file.findUnique({ where: { id: file.id } })
                  ).path;
                  if (fs.existsSync(filePath)) {
                    fs.unlinkSync(filePath);
                  }
                  return { id: file.id };
                }),
              ),
              create: await Promise.all(
                filesToCreate.map(async (file) => {
                  const { dirUpload } = this.configService.get("AppConFig", { infer: true });
                  const jobClosingFormFile: GraphQLFileUpload = await file.file;
                  const jobClosingFormFileFolder = path.resolve(dirUpload, jobCode);
                  fs.mkdir(jobClosingFormFileFolder, { recursive: true }, (err) => {
                    if (err) throw new BadRequestException(err);
                  });
                  const jobClosingFormFilePath = path.resolve(
                    jobClosingFormFileFolder,
                    jobClosingFormFile.filename,
                  );
                  await asyncSaveReadStream({
                    stream: jobClosingFormFile.createReadStream(jobClosingFormFile.filename),
                    filePath: jobClosingFormFilePath,
                  });
                  if (fileTypeAppearance[file.type]) {
                    fileTypeAppearance[file.type] += 1;
                  } else {
                    fileTypeAppearance[file.type] = 1;
                  }
                  const jobClosingFormFileCode = await this.jobUtils.asyncGenJobClosingFormFileCode(
                    {
                      jobClosingFormFileType: file.type,
                      offset: fileTypeAppearance[file.type],
                    },
                  );
                  return {
                    filename: jobClosingFormFile.filename,
                    path: jobClosingFormFilePath,
                    mimeType: jobClosingFormFile.mimetype,
                    JobClosingFormFileType: file.type as JobClosingFormFileType,
                    jobClosingFormFileCode,
                  };
                }),
              ),
            },
          },
        },
        UpdatedBy: { connect: { email: user.email } },
      },
      include: {
        JobClosing: { include: { JobClosingFormFiles: true } },
      },
    });

    const [, result] = await this.prismaService.$transaction([
      handleOverseasfieldOperation,
      updateJobOperation,
    ]);

    await this.jobReportSignOffService.upsertJobReportSignOffByJobIdAndJobType(
      jobWhereUniqueInput.id,
      jobType,
      inputArgs,
    );

    return result;
  }

  async approveJobClosing(
    where: Prisma.JobClosingApprovalWhereUniqueInput,
    updateData: Prisma.JobClosingApprovalUpdateInput,
  ) {
    const result = await this.prismaService.jobClosing.update({
      where: { id: where.jobClosingId_step.jobClosingId },
      data: {
        ...updateData,
      },
    });
    return !!result;
  }

  async transableUpdateJobFiles(
    where: Prisma.JobWhereUniqueInput,
    filesInput: JobFilesInput,
    user: JwtPayload,
  ) {
    const {
      signedEngagementLetter,
      royaltyRatingSupport,
      draftReport,
      draftModel,
      finalPptReport,
      finalSignedReport,
      finalExcelModel,
      annex,
    } = filesInput as Record<keyof JobFilesInput, GraphQLFileUpload | Promise<GraphQLFileUpload>>;

    const jobQueryPromise = this.prismaService.job.findUnique({
      where,
      select: { code: true, id: true, JobMembers: true, JobMics: true },
    });

    const [
      signedEngagementLetterUpload,
      royaltyRatingSupportUpload,
      draftReportUpload,
      draftModelUpload,
      finalPptReportUpload,
      finalSignedReportUpload,
      finalExcelModelUpload,
      annexUpload,
      job,
    ] = await Promise.all([
      signedEngagementLetter,
      royaltyRatingSupport,
      draftReport,
      draftModel,
      finalPptReport,
      finalSignedReport,
      finalExcelModel,
      annex,
      jobQueryPromise,
    ]);

    const jobUpdateInput: Prisma.JobUpdateInput = await new UpsertJobFiles({
      finalPptReportUploaded: finalPptReportUpload,
      finalExcelModelUploaded: finalExcelModelUpload,
      finalSignedReportUploaded: finalSignedReportUpload,
      draftReportUploaded: draftReportUpload,
      draftModelUploaded: draftModelUpload,
      royaltyRatingSupportUploaded: royaltyRatingSupportUpload,
      signedEngagementLetterUploaded: signedEngagementLetterUpload,
      annexUploaded: annexUpload,
      targetFolderName: job.code,
      uploadDirPath: this.configService.get("AppConFig.dirUpload", { infer: true }),
      utilsService: this.utilsService,
    }).getUpsertJobFilesInput();

    const updatedJob = await this.prismaService.job.update({
      where,
      data: { ...jobUpdateInput, UpdatedBy: { connect: { email: user.email } } },
      select: {
        id: true,
        code: true,
        defaultBillingLanguage: true,
        JobMics: { select: { email: true } },
        JobMembers: { select: { email: true } },
        JobFees: true,
        Contacts: true,
        EngagementLetterFile: true,
        RoyaltyRatingSupport: true,
        DraftReport: true,
        DraftModel: true,
        FinalPptReport: true,
        FinalSignedReport: true,
        FinalExcelModel: true,
        Annex: true,
      },
    });

    if (finalSignedReportUpload) {
      await this.apiService.createNotification({
        createNotificationArgs: {
          title: `${updatedJob.code} - Final Signed Report Uploaded`,
          content: `Final Signed Report of <a href="${this.configService.get("URL.jobFrontendUrl", {
            infer: true,
          })}/job/${updatedJob.id}" target="_blank">${updatedJob.code}</a> is ready.`,
          emails: [
            ...updatedJob.JobMics.map(({ email }) => email),
            ...updatedJob.JobMembers.map(({ email }) => email),
          ],
          type: NotificationType.AlertMessage,
        },
      });
    }

    return updatedJob;
  }

  async updateScopeOfWork(
    where: Prisma.ScopeOfWorkWhereUniqueInput,
    data: Prisma.ScopeOfWorkUpdateInput,
  ) {
    return this.prismaService.scopeOfWork.update({ where, data });
  }

  updateStatus(status: JobStatus, where: Prisma.JobWhereUniqueInput) {
    return this.prismaService.job.update({ data: { status }, where });
  }

  updateProgress(progress: JobProgress, where: Prisma.JobWhereUniqueInput) {
    return this.prismaService.job.update({ data: { progress }, where });
  }

  async getJobAndCheckJobAccessPermission(
    user: JwtPayload,
    where: JobWhereUniqueInput,
    select?: Prisma.JobSelect,
  ) {
    let jobWhereInput: Prisma.JobWhereInput = {};

    if (!this.jobUtils.permission.generalAccessPermission(user)) {
      jobWhereInput = {
        OR: [
          ...this.jobUtils.filter.jobParticipantFilters(user),
          this.jobUtils.filter.appliedWaitApproveStatusFilter(user),
        ],
      };
    }

    const job = await this.prismaService.job.findFirst({
      where: {
        ...where,
        ...jobWhereInput,
      },
      select,
    });

    return job;
  }

  async isAllJobFeeSettled(where: JobWhereUniqueInput) {
    const jobFees: (JobFee & {
      BillingRequest: BillingRequest & { BillingRecord: BillingRecord };
    })[] = await this.prismaService.jobFee.findMany({
      where: { jobId: where.id },
      include: {
        BillingRequest: {
          include: {
            BillingRecord: true,
          },
        },
      },
    });

    const jobFeesLength = jobFees.length;
    const breqsLength = jobFees.filter((jobFee) => !!jobFee.BillingRequest).length;
    const brecsLength = jobFees.filter((jobFee) => !!jobFee.BillingRequest?.BillingRecord).length;
    if (jobFeesLength !== breqsLength || jobFeesLength !== brecsLength) return false;

    const billingRequestSettlementList: boolean[] = jobFees.map((jobFee) => {
      if (
        !jobFee.BillingRequest ||
        jobFee.BillingRequest.status !== BillingRequestStatus.Approved ||
        !jobFee.BillingRequest.BillingRecord ||
        (jobFee.BillingRequest.BillingRecord.status !== BillingRecordStatus.Settled &&
          jobFee.BillingRequest.BillingRecord.status !== BillingRecordStatus.Bad_Debt_Recovered)
      ) {
        return false;
      }
      return true;
    });

    const unsettledFeeIndex = billingRequestSettlementList.findIndex((ele) => ele === false);
    return unsettledFeeIndex < 0;
  }

  async isFinalSignedReportUploaded(where: JobWhereUniqueInput) {
    const job = await this.prismaService.job.findUnique({
      where,
      select: {
        FinalSignedReport: true,
      },
    });

    return !!job.FinalSignedReport;
  }

  async createJobClosingForm(validateResult, type: JobClosingFormFileType, fileId: string) {
    const createInput: JobClosingFormCommonFieldsCreateInput = {
      valuationScopeOrSubjectType: validateResult.projectBackground.valuationScopeOrSubject.type,
      valuationScopeOrSubjectTypeOthers:
        validateResult.projectBackground.valuationScopeOrSubject.typeOthers,
      targetCompanyEn: validateResult.projectBackground.targetCompanyEn,
      targetCompanyZh: validateResult.projectBackground.targetCompanyZh,
      valuationDate: validateResult.projectBackground.valuationDate,
      industry: validateResult.projectBackground.industry,
      principalBusinessLocations: validateResult.projectBackground.principalBusinessLocation,
      principalBusinessLocationOthers:
        validateResult.projectBackground.principalBusinessLocationOthers,
      businessDescription: validateResult.projectBackground.businessDescription,
      keywords: validateResult.projectBackground.keywords,
      auditorType: validateResult.projectBackground.auditor.type,
      auditorTypeOthers: validateResult.projectBackground.auditor.typeOthers,
      completedBy: validateResult.projectBackground.completedBy,
      completedByDate: validateResult.projectBackground.completedByDate,
      checkedBy: validateResult.projectBackground.checkedBy,
      checkedByDate: validateResult.projectBackground.checkedByDate,
    };
    switch (type) {
      case JobClosingFormFileType.UnListed: {
        const result = validateResult as PartialUnlistedCompanyFinancialInstrumentFormData;
        createInput.UnlistedFormExtraFields = {
          create: {
            valuationMethodologyBEVType: result.projectBackground.valuationMethodologyBEV.type,
            valuationMethodologyBEVTypeOthers:
              result.projectBackground.valuationMethodologyBEV.typeOthers,
            valuationMethodologyFIType: result.projectBackground.valuationMethodologyFI.type,
            valuationMethodologyFITypeOthers:
              result.projectBackground.valuationMethodologyFI.typeOthers,
            ...(result.valuationResultsDCF.hasRecord === YesNoNA.YES && {
              valuationResultsDcfCurrencyType: result.valuationResultsDCF.currency.type,
              valuationResultsDcfCurrencyTypeOthers: result.valuationResultsDCF.currency.typeOthers,
              valuationResultsDcfWacc: result.valuationResultsDCF.wacc,
              valuationResultsDcfCsrp: result.valuationResultsDCF.csrp,
              valuationResultsDcfCostOfDebtPretax: result.valuationResultsDCF.costOfDebtPretax,
              valuationResultsDcfTerminalGrowthRateIsNA:
                result.valuationResultsDCF.terminalGrowthRate.isNA,
              valuationResultsDcfTerminalGrowthRateValue:
                result.valuationResultsDCF.terminalGrowthRate.value,
              valuationResultsDcfEnterpriseValue:
                result.valuationResultsDCF.oneHundredPercentEnterpriseValuebyDCF,
              valuationResultsDcfEquityValue:
                result.valuationResultsDCF.oneHundredPercentFullEquityValuebyDCF,
              valuationResultsDcfBasisOfEquityValue: result.valuationResultsDCF.basisOfEquityValue,
              valuationResultsDcfLomdIsNA: result.valuationResultsDCF.lomd.isNA,
              valuationResultsDcfLomdValue: result.valuationResultsDCF.lomd.value,
              valuationResultsDcfLocdIsNA: result.valuationResultsDCF.locd.isNA,
              valuationResultsDcfLocdValue: result.valuationResultsDCF.locd.value,
            }),
            ...(result.comparableCompaniesWACC.hasRecord === YesNoNA.YES && {
              ComparableCompaniesWACCs: {
                create: result.comparableCompaniesWACC.list
                  ? result.comparableCompaniesWACC.list.map((data) => ({
                      companyName: data.companyName,
                      stockCode: data.stockCode,
                    }))
                  : [],
              },
            }),
            ...(result.valuationResultsMarketApproachCoCo.hasRecord === YesNoNA.YES && {
              valuationResultsMACoCoCurrencyType:
                result.valuationResultsMarketApproachCoCo.currency.type,
              valuationResultsMACoCoCurrencyTypeOthers:
                result.valuationResultsMarketApproachCoCo.currency.typeOthers,
              ValuationResultsMACoCoAdoptedMultiples: {
                create: result.valuationResultsMarketApproachCoCo.adoptedMultiples
                  ? result.valuationResultsMarketApproachCoCo.adoptedMultiples.map((data) => ({
                      type: data.type,
                      typeOthers: data.typeOthers,
                      result: data.result,
                    }))
                  : [],
              },
              valuationResultsMACoCoBasisOfMultiple:
                result.valuationResultsMarketApproachCoCo.basisOfMultiple,
              valuationResultsMACoCoLomdIsNA: result.valuationResultsMarketApproachCoCo.lomd.isNA,
              valuationResultsMACoCoLomdValue: result.valuationResultsMarketApproachCoCo.lomd.value,
              valuationResultsMACoCoCpIsNA: result.valuationResultsMarketApproachCoCo.cp.isNA,
              valuationResultsMACoCoCpValue: result.valuationResultsMarketApproachCoCo.cp.value,
              ValuationResultsMACoCoBenchmarks: {
                create: result.valuationResultsMarketApproachCoCo.selectedBenchmarks
                  ? result.valuationResultsMarketApproachCoCo.selectedBenchmarks.map((data) => ({
                      type: data.type,
                      typeOthers: data.typeOthers,
                    }))
                  : [],
              },
              valuationResultsMACoCoCalibrationIncluded:
                result.valuationResultsMarketApproachCoCo.calibrationIncluded,
              valuationResultsMACoCoConsiderAmortization:
                result.valuationResultsMarketApproachCoCo
                  .ifCalibrationIncludedDoWeConsiderAmortization,
            }),
            ...(result.comparableCompaniesMultiple.hasRecord === YesNoNA.YES && {
              ComparableCompaniesMultiples: {
                create: result.comparableCompaniesMultiple.list
                  ? result.comparableCompaniesMultiple.list.map((data) => ({
                      companyName: data.companyName,
                      stockCode: data.stockCode,
                      Multiples: {
                        create: data.multiples
                          ? data.multiples.map((multiple) => ({
                              type: multiple.type,
                              typeOthers: multiple.typeOthers,
                              result: multiple.result.toString(),
                            }))
                          : [],
                      },
                    }))
                  : [],
              },
            }),
            ...(result.valuationResultsMarketApproachTransaction.hasRecord === YesNoNA.YES && {
              valuationResultsMATransactionCurrencyType:
                result.valuationResultsMarketApproachTransaction.currency.type,
              valuationResultsMATransactionCurrencyTypeOthers:
                result.valuationResultsMarketApproachTransaction.currency.typeOthers,
              ValuationResultsMATransactionAdoptedMultiples: {
                create: result.valuationResultsMarketApproachTransaction.adoptedMultiples
                  ? result.valuationResultsMarketApproachTransaction.adoptedMultiples.map(
                      (data) => ({
                        type: data.type,
                        typeOthers: data.typeOthers,
                        result: data.result,
                      }),
                    )
                  : [],
              },
              valuationResultsMATransactionBasisOfMultiple:
                result.valuationResultsMarketApproachTransaction.basisOfMultiple,
              valuationResultsMATransactionLomdIsNA:
                result.valuationResultsMarketApproachTransaction.lomd.isNA,
              valuationResultsMATransactionLomdValue:
                result.valuationResultsMarketApproachTransaction.lomd.value,
              valuationResultsMATransactionCpIsNA:
                result.valuationResultsMarketApproachTransaction.cp.isNA,
              valuationResultsMATransactionCpValue:
                result.valuationResultsMarketApproachTransaction.cp.value,
              ValuationResultsMATransactionBenchmarks: {
                create: result.valuationResultsMarketApproachTransaction.selectedBenchmarks
                  ? result.valuationResultsMarketApproachTransaction.selectedBenchmarks.map(
                      (data) => ({
                        type: data.type,
                        typeOthers: data.typeOthers,
                      }),
                    )
                  : [],
              },
              valuationResultsMATransactionCalibrationIncluded:
                result.valuationResultsMarketApproachTransaction.calibrationIncluded,
              valuationResultsMATransactionConsiderAmortization:
                result.valuationResultsMarketApproachTransaction
                  .ifCalibrationIncludedDoWeConsiderAmortization,
            }),
            underlyingCurrencyType: result.underlyingFinancialData.currency.type,
            underlyingCurrencyTypeOthers: result.underlyingFinancialData.currency.typeOthers,
            underlyingLatestFinancialYearYearIsNA:
              result.underlyingFinancialData.latestFinancialYear.year.isNA,
            underlyingLatestFinancialYearYearValue:
              result.underlyingFinancialData.latestFinancialYear.year.value,
            underlyingLatestFinancialYearSales:
              result.underlyingFinancialData.latestFinancialYear.sales,
            underlyingLatestFinancialYearEbitda:
              result.underlyingFinancialData.latestFinancialYear.ebitda,
            underlyingLatestFinancialYearNetProfit:
              result.underlyingFinancialData.latestFinancialYear.netProfit,
            underlyingLatestFinancialYearNav:
              result.underlyingFinancialData.latestFinancialYear.nav,
            underlyingLatestFinancialYearOthersIsNA:
              result.underlyingFinancialData.latestFinancialYear.others.isNA,
            underlyingLatestFinancialYearOthersValue:
              result.underlyingFinancialData.latestFinancialYear.others.value,
            underlyingLatestFinancialYearOthersBenchmark:
              result.underlyingFinancialData.latestFinancialYear.othersBenchmarkItem,
            underlyingForecastFinancialYearYearIsNA:
              result.underlyingFinancialData.forecastFinancialYear.year.isNA,
            underlyingForecastFinancialYearYearValue:
              result.underlyingFinancialData.forecastFinancialYear.year.value,
            underlyingForecastFinancialYearSales:
              result.underlyingFinancialData.forecastFinancialYear.sales,
            underlyingForecastFinancialYearEbitda:
              result.underlyingFinancialData.forecastFinancialYear.ebitda,
            underlyingForecastFinancialYearNetProfit:
              result.underlyingFinancialData.forecastFinancialYear.netProfit,
          } as UnlistedFormExtraFieldsCreateInput,
        };
        break;
      }
      case JobClosingFormFileType.BEV: {
        const result = validateResult as PartialBEVJobClosingFormData;
        createInput.BEVFormExtraFields = {
          create: {
            valuationMethodology: result.projectBackground.valuationMethodology.type,
            valuationMethodologyOthers: result.projectBackground.valuationMethodology.typeOthers,
            circularOrAnnouncementLinkage: result.projectBackground.circularOrAnnouncementLinkage,
            ...(result.valuationResultsDCF.hasRecord === YesNoNA.YES && {
              valuationResultsDcfCurrencyType: result.valuationResultsDCF.currency.type,
              valuationResultsDcfCurrencyTypeOthers: result.valuationResultsDCF.currency.typeOthers,
              valuationResultsDcfWacc: result.valuationResultsDCF.wacc,
              valuationResultsDcfCsrp: result.valuationResultsDCF.csrp,
              valuationResultsDcfCostOfDebtPretax: result.valuationResultsDCF.costOfDebtPretax,
              valuationResultsDcfTerminalGrowthRateIsNA:
                result.valuationResultsDCF.terminalGrowthRate.isNA,
              valuationResultsDcfTerminalGrowthRateValue:
                result.valuationResultsDCF.terminalGrowthRate.value,
              valuationResultsDcfEnterpriseValue:
                result.valuationResultsDCF.oneHundredPercentEnterpriseValuebyDCF,
              valuationResultsDcfEquityValue:
                result.valuationResultsDCF.oneHundredPercentFullEquityValuebyDCF,
              valuationResultsDcfBasisOfEquityValue: result.valuationResultsDCF.basisOfEquityValue,
              valuationResultsDcfLomdIsNA: result.valuationResultsDCF.lomd.isNA,
              valuationResultsDcfLomdValue: result.valuationResultsDCF.lomd.value,
              valuationResultsDcfLocdIsNA: result.valuationResultsDCF.locd.isNA,
              valuationResultsDcfLocdValue: result.valuationResultsDCF.locd.value,
            }),
            ...(result.comparableCompaniesWACC.hasRecord === YesNoNA.YES && {
              ComparableCompaniesWACCs: {
                create: result.comparableCompaniesWACC.list
                  ? result.comparableCompaniesWACC.list.map((data) => ({
                      companyName: data.companyName,
                      stockCode: data.stockCode,
                    }))
                  : [],
              },
            }),
            ...(result.valuationResultsMarketApproachCoCo.hasRecord === YesNoNA.YES && {
              valuationResultsMACoCoCurrencyType:
                result.valuationResultsMarketApproachCoCo.currency.type,
              valuationResultsMACoCoCurrencyTypeOthers:
                result.valuationResultsMarketApproachCoCo.currency.typeOthers,
              ValuationResultsMACoCoAdoptedMultiples: {
                create: result.valuationResultsMarketApproachCoCo.adoptedMultiples
                  ? result.valuationResultsMarketApproachCoCo.adoptedMultiples.map((data) => ({
                      type: data.type,
                      typeOthers: data.typeOthers,
                      result: data.result,
                    }))
                  : [],
              },
              valuationResultsMACoCoBasisOfMultiple:
                result.valuationResultsMarketApproachCoCo.basisOfMultiple,
              valuationResultsMACoCoLomdIsNA: result.valuationResultsMarketApproachCoCo.lomd.isNA,
              valuationResultsMACoCoLomdValue: result.valuationResultsMarketApproachCoCo.lomd.value,
              valuationResultsMACoCoCpIsNA: result.valuationResultsMarketApproachCoCo.cp.isNA,
              valuationResultsMACoCoCpValue: result.valuationResultsMarketApproachCoCo.cp.value,
              ValuationResultsMACoCoBenchmarks: {
                create: result.valuationResultsMarketApproachCoCo.selectedBenchmarks
                  ? result.valuationResultsMarketApproachCoCo.selectedBenchmarks.map((data) => ({
                      type: data.type,
                      typeOthers: data.typeOthers,
                    }))
                  : [],
              },
              valuationResultsMACoCoCalibrationIncluded:
                result.valuationResultsMarketApproachCoCo.calibrationIncluded,
              valuationResultsMACoCoConsiderAmortization:
                result.valuationResultsMarketApproachCoCo
                  .ifCalibrationIncludedDoWeConsiderAmortization,
            }),
            ...(result.comparableCompaniesMultiple.hasRecord === YesNoNA.YES && {
              ComparableCompaniesMultiples: {
                create: result.comparableCompaniesMultiple.list
                  ? result.comparableCompaniesMultiple.list.map((data) => ({
                      companyName: data.companyName,
                      stockCode: data.stockCode,
                      Multiples: {
                        create: data.multiples
                          ? data.multiples.map((multiple) => ({
                              type: multiple.type,
                              typeOthers: multiple.typeOthers,
                              result: multiple.result.toString(),
                            }))
                          : [],
                      },
                    }))
                  : [],
              },
            }),
            ...(result.valuationResultsMarketApproachTransaction.hasRecord === YesNoNA.YES && {
              valuationResultsMATransactionCurrencyType:
                result.valuationResultsMarketApproachTransaction.currency.type,
              valuationResultsMATransactionCurrencyTypeOthers:
                result.valuationResultsMarketApproachTransaction.currency.typeOthers,
              ValuationResultsMATransactionAdoptedMultiples: {
                create: result.valuationResultsMarketApproachTransaction.adoptedMultiples
                  ? result.valuationResultsMarketApproachTransaction.adoptedMultiples.map(
                      (data) => ({
                        type: data.type,
                        typeOthers: data.typeOthers,
                        result: data.result,
                      }),
                    )
                  : [],
              },
              valuationResultsMATransactionBasisOfMultiple:
                result.valuationResultsMarketApproachTransaction.basisOfMultiple,
              valuationResultsMATransactionLomdIsNA:
                result.valuationResultsMarketApproachTransaction.lomd.isNA,
              valuationResultsMATransactionLomdValue:
                result.valuationResultsMarketApproachTransaction.lomd.value,
              valuationResultsMATransactionCpIsNA:
                result.valuationResultsMarketApproachTransaction.cp.isNA,
              valuationResultsMATransactionCpValue:
                result.valuationResultsMarketApproachTransaction.cp.value,
              ValuationResultsMATransactionBenchmarks: {
                create: result.valuationResultsMarketApproachTransaction.selectedBenchmarks
                  ? result.valuationResultsMarketApproachTransaction.selectedBenchmarks.map(
                      (data) => ({
                        type: data.type,
                        typeOthers: data.typeOthers,
                      }),
                    )
                  : [],
              },
              valuationResultsMATransactionCalibrationIncluded:
                result.valuationResultsMarketApproachTransaction.calibrationIncluded,
              valuationResultsMATransactionConsiderAmortization:
                result.valuationResultsMarketApproachTransaction
                  .ifCalibrationIncludedDoWeConsiderAmortization,
            }),
            underlyingCurrencyType: result.underlyingFinancialData.currency.type,
            underlyingCurrencyTypeOthers: result.underlyingFinancialData.currency.typeOthers,
            underlyingLatestFinancialYearYearIsNA:
              result.underlyingFinancialData.latestFinancialYear.year.isNA,
            underlyingLatestFinancialYearYearValue:
              result.underlyingFinancialData.latestFinancialYear.year.value,
            underlyingLatestFinancialYearSales:
              result.underlyingFinancialData.latestFinancialYear.sales,
            underlyingLatestFinancialYearEbitda:
              result.underlyingFinancialData.latestFinancialYear.ebitda,
            underlyingLatestFinancialYearNetProfit:
              result.underlyingFinancialData.latestFinancialYear.netProfit,
            underlyingLatestFinancialYearNav:
              result.underlyingFinancialData.latestFinancialYear.nav,
            underlyingLatestFinancialYearOthersIsNA:
              result.underlyingFinancialData.latestFinancialYear.others.isNA,
            underlyingLatestFinancialYearOthersValue:
              result.underlyingFinancialData.latestFinancialYear.others.value,
            underlyingLatestFinancialYearOthersBenchmark:
              result.underlyingFinancialData.latestFinancialYear.othersBenchmarkItem,
            underlyingForecastFinancialYearYearIsNA:
              result.underlyingFinancialData.forecastFinancialYear.year.isNA,
            underlyingForecastFinancialYearYearValue:
              result.underlyingFinancialData.forecastFinancialYear.year.value,
            underlyingForecastFinancialYearSales:
              result.underlyingFinancialData.forecastFinancialYear.sales,
            underlyingForecastFinancialYearEbitda:
              result.underlyingFinancialData.forecastFinancialYear.ebitda,
            underlyingForecastFinancialYearNetProfit:
              result.underlyingFinancialData.forecastFinancialYear.netProfit,
          } as BevFormExtraFieldsCreateInput,
        };
        break;
      }
      case JobClosingFormFileType.PPA: {
        createInput.PPAFormExtraFields = this.ppaFormExtraFieldsCreateInput(
          validateResult as PartialPPAJobClosingFormData,
        );
        break;
      }
      case JobClosingFormFileType.Impairment: {
        const result = validateResult as PartialImpairmentFormData;
        createInput.ImpairmentFormExtraFields = {
          create: {
            valuationMethodologyType: result.projectBackground.valuationMethodology.type,
            valuationMethodologyTypeOthers:
              result.projectBackground.valuationMethodology.typeOthers,
            basisOfValuesType: result.projectBackground.basisOfValue.type,
            basisOfValuesTypeOthers: result.projectBackground.basisOfValue.typeOthers,
            ...(result.valuationResultsDCF.hasRecord === YesNoNA.YES && {
              valuationResultsDcfCurrencyType: result.valuationResultsDCF.currency.type,
              valuationResultsDcfCurrencyTypeOthers: result.valuationResultsDCF.currency.typeOthers,
              valuationResultsDcfWacc: result.valuationResultsDCF.wacc,
              valuationResultsDcfCsrp: result.valuationResultsDCF.csrp,
              valuationResultsDcfCostOfDebtPretax: result.valuationResultsDCF.costOfDebtPretax,
              valuationResultsDcfTerminalGrowthRateIsNA:
                result.valuationResultsDCF.terminalGrowthRate.isNA,
              valuationResultsDcfTerminalGrowthRateValue:
                result.valuationResultsDCF.terminalGrowthRate.value,
              valuationResultsDcfEnterpriseValue:
                result.valuationResultsDCF.oneHundredPercentEnterpriseValuebyDCF,
              valuationResultsDcfEquityValue:
                result.valuationResultsDCF.oneHundredPercentFullEquityValuebyDCF,
              valuationResultsDcfBasisOfEquityValue: result.valuationResultsDCF.basisOfEquityValue,
              valuationResultsDcfLomdIsNA: result.valuationResultsDCF.lomd.isNA,
              valuationResultsDcfLomdValue: result.valuationResultsDCF.lomd.value,
              valuationResultsDcfLocdIsNA: result.valuationResultsDCF.locd.isNA,
              valuationResultsDcfLocdValue: result.valuationResultsDCF.locd.value,
            }),
            ...(result.comparableCompaniesWACC.hasRecord === YesNoNA.YES && {
              ComparableCompaniesWACCs: {
                create: result.comparableCompaniesWACC.list
                  ? result.comparableCompaniesWACC.list.map((data) => ({
                      companyName: data.companyName,
                      stockCode: data.stockCode,
                    }))
                  : [],
              },
            }),
            ...(result.valuationResultsMarketApproach.hasRecord === YesNoNA.YES && {
              valuationResultsMACurrencyType: result.valuationResultsMarketApproach.currency.type,
              valuationResultsMACurrencyTypeOthers:
                result.valuationResultsMarketApproach.currency.typeOthers,
              ValuationResultsMAAdoptedMultiples: {
                create: result.valuationResultsMarketApproach.adoptedMultiples
                  ? result.valuationResultsMarketApproach.adoptedMultiples.map((data) => ({
                      type: data.type,
                      typeOthers: data.typeOthers,
                      result: data.result,
                    }))
                  : [],
              },
              valuationResultsMABasisOfMultiple:
                result.valuationResultsMarketApproach.basisOfMultiple,
              valuationResultsMALomdIsNA: result.valuationResultsMarketApproach.lomd.isNA,
              valuationResultsMALomdValue: result.valuationResultsMarketApproach.lomd.value,
              valuationResultsMACpIsNA: result.valuationResultsMarketApproach.cp.isNA,

              valuationResultsMACpValue: result.valuationResultsMarketApproach.cp.value,
              ValuationResultsMABenchmarks: {
                create: result.valuationResultsMarketApproach.selectedBenchmarks
                  ? result.valuationResultsMarketApproach.selectedBenchmarks.map((data) => ({
                      type: data.type,
                      typeOthers: data.typeOthers,
                    }))
                  : [],
              },
              valuationResultsMACalibrationIncluded:
                result.valuationResultsMarketApproach.calibrationIncluded,
              valuationResultsMAConsiderAmortization:
                result.valuationResultsMarketApproach.ifCalibrationIncludedDoWeConsiderAmortization,
            }),
            ...(result.comparableCompaniesMultiple.hasRecord === YesNoNA.YES && {
              ComparableCompaniesMultiples: {
                create: result.comparableCompaniesMultiple.list
                  ? result.comparableCompaniesMultiple.list.map((data) => ({
                      companyName: data.companyName,
                      stockCode: data.stockCode,
                      Multiples: {
                        create: data.multiples
                          ? data.multiples.map((multiple) => ({
                              type: multiple.type,
                              typeOthers: multiple.typeOthers,
                              result: multiple.result.toString(),
                            }))
                          : [],
                      },
                    }))
                  : [],
              },
            }),
            underlyingCurrencyType: result.underlyingFinancialData.currency.type,
            underlyingCurrencyTypeOthers: result.underlyingFinancialData.currency.typeOthers,
            underlyingLatestFinancialYearYearIsNA:
              result.underlyingFinancialData.latestFinancialYear.year.isNA,
            underlyingForecastFinancialYearYearValue:
              result.underlyingFinancialData.forecastFinancialYear.year.value,
            underlyingLatestFinancialYearSales:
              result.underlyingFinancialData.latestFinancialYear.sales,
            underlyingLatestFinancialYearEbitda:
              result.underlyingFinancialData.latestFinancialYear.ebitda,
            underlyingLatestFinancialYearNetProfit:
              result.underlyingFinancialData.latestFinancialYear.netProfit,
            underlyingLatestFinancialYearNav:
              result.underlyingFinancialData.latestFinancialYear.nav,
            underlyingLatestFinancialYearOthersIsNA:
              result.underlyingFinancialData.latestFinancialYear.others.isNA,
            underlyingLatestFinancialYearOthersValue:
              result.underlyingFinancialData.latestFinancialYear.others.value,
            underlyingLatestFinancialYearOthersBenchmark:
              result.underlyingFinancialData.latestFinancialYear.othersBenchmarkItem,
            underlyingForecastFinancialYearYearIsNA:
              result.underlyingFinancialData.forecastFinancialYear.year.isNA,
            underlyingLatestFinancialYearYearValue:
              result.underlyingFinancialData.latestFinancialYear.year.value,
            underlyingForecastFinancialYearSales:
              result.underlyingFinancialData.forecastFinancialYear.sales,
            underlyingForecastFinancialYearEbitda:
              result.underlyingFinancialData.forecastFinancialYear.ebitda,
            underlyingForecastFinancialYearNetProfit:
              result.underlyingFinancialData.forecastFinancialYear.netProfit,
          } as ImpairmentFormExtraFieldsCreateInput,
        };
        break;
      }
      case JobClosingFormFileType.Listed: {
        const result = validateResult as PartialListedCompanyFinancialInstrumentFormData;
        createInput.ListedFormExtraFields = {
          create: {
            ValuationMethodologies: {
              create: result.valuationMethodology.map((data) => ({
                type: data.type,
                typeOthers: data.typeOthers,
              })),
            },
            ...(result.comparableCompanies.hasRecord === YesNoNA.YES && {
              ComparableCompanies: {
                create: result.comparableCompanies.list.map((data) => ({
                  companyName: data.companyName,
                  stockCode: data.stockCode,
                })),
              },
            }),
          } as ListedFormExtraFieldsCreateInput,
        };
        break;
      }
      case JobClosingFormFileType.ECL: {
        const result = validateResult as PartialECLFormData;
        createInput.ECLFormExtraFields = {
          create: {
            macroeconomicFactorsType:
              result.adoptedMethodologyForForwardLookingFactor.macroeconomicFactors.type,
            macroeconomicFactorsTypeOthers:
              result.adoptedMethodologyForForwardLookingFactor.macroeconomicFactors.typeOthers,
            industrialFactorsTypeIsNA:
              result.adoptedMethodologyForForwardLookingFactor.industrialFactors.isNA,
            industrialFactorsTypeValue:
              result.adoptedMethodologyForForwardLookingFactor.industrialFactors.value.type,
            industrialFactorsTypeOthersValue:
              result.adoptedMethodologyForForwardLookingFactor.industrialFactors.value.typeOthers,
          } as EclFormExtraFieldsCreateInput,
        };
        break;
      }
      default:
        throw new TypeError("Invalid job closing form type");
    }
    return this.prismaService.jobClosingFormCommonFields.create({
      data: {
        ...createInput,
        File: { connect: { id: fileId } },
      },
      include: {
        File: true,
      },
    });
  }

  async replaceJobClosingForm(validateResult, type: JobClosingFormFileType, fileId: string) {
    const isRecordExist = await this.prismaService.jobClosingFormCommonFields.findFirst({
      where: { fileId },
    });
    if (isRecordExist) {
      await this.prismaService.jobClosingFormCommonFields.delete({
        where: { fileId },
      });
    }

    return this.createJobClosingForm(validateResult, type, fileId);
  }

  async deleteJobClosingForm(jobClosingFormCommonFieldsId: string) {
    const result = await this.prismaService.jobClosingFormCommonFields.delete({
      where: { id: jobClosingFormCommonFieldsId },
    });
    return result;
  }

  async incrementJobRefCode(year: number, companyName: CompanyName, isMbp: boolean) {
    const result = await this.prismaService.jobRefCode.upsert({
      create: { year, companyName, code: 1, isMbp },
      update: { code: { increment: 1 } },
      where: { year_companyName_isMbp: { year, companyName, isMbp } },
    });

    return result.code;
  }

  private ppaFormExtraFieldsCreateInput(
    result: PartialPPAJobClosingFormData,
  ): PpaFormExtraFieldsCreateNestedOneWithoutCommonFieldsInput {
    return {
      create: {
        acquirerEn: result.projectBackground.acquirerEn,
        acquirerZh: result.projectBackground.acquirerZh,
        acquisitionType: result.projectBackground.acquisitionType,
        ComparableCompanies: {
          create:
            result.comparableCompanies.list.map<JobClosingFormComparableCompanyCreateWithoutPpaFormGeneralInput>(
              (data) => ({
                companyName: data.companyName,
                stockCode: data.stockCode,
              }),
            ),
        },
        valuationResultsCurrencyType: result.valuationResults.currency.type,
        valuationResultsCurrencyTypeOthers: result.valuationResults.currency.typeOthers,
        valuationResultsConsideration: result.valuationResults.consideration,
        valuationResultsEquityInterestAcquired:
          result.valuationResults.percentageOfEquityInterestAcquired,
        valuationResultsGoodwillBasis: result.valuationResults.goodwill100PercentBasis,
        ValuationResultsIntangibleAssets: {
          create:
            result.valuationResults.intangibleAsset.map<JobClosingFormIntangibleAssestCreateWithoutPpaFormIntangibleAssestInput>(
              (data) => ({
                type: data.ia.type,
                typeOthers: data.ia.typeOthers,
                rulYearsIsIndefinite: data.rulYears.isIndefinite,
                rulYears: data.rulYears.value,
                valuationMethodType: data.valuationMethod.type,
                valuationMethodTypeOthers: data.valuationMethod.typeOthers,
                amount: data.amount,
                netRoyaltyRateAdoptedIsNA: data.netRoyaltyRateAdopted.isNA,
                netRoyaltyRateAdoptedValue: data.netRoyaltyRateAdopted.value,
              }),
            ),
        },
        valuationResultsWacc: result.valuationResults.wacc,
        valuationResultsCsrp: result.valuationResults.csrp,
        valuationResultsCostOfDebtPretax: result.valuationResults.costOfDebtPretax,
        valuationResultsTerminalGrowthRateIsNA: result.valuationResults.terminalGrowthRate.isNA,
        valuationResultsTerminalGrowthRateValue: result.valuationResults.terminalGrowthRate.value,
        valuationResultsDcfEnterpriseValue: result.valuationResults.oneHundredEnterpriseValueByDCF,
        valuationResultsDcfEquityValue: result.valuationResults.oneHundredEquityValuebyDCF,
        valuationResultsBasisOfEquityValue: result.valuationResults.basisOfEquityValue,
        valuationResultsContingentConsideration:
          result.valuationResults.withContingentConsideration,
        underlyingCurrencyType: result.underlyingFinancialData.currency.type,
        underlyingCurrencyTypeOthers: result.underlyingFinancialData.currency.typeOthers,
        underlyingLatestFinancialYearYearIsNA:
          result.underlyingFinancialData.latestFinancialYear.year.isNA,
        underlyingLatestFinancialYearYearValue:
          result.underlyingFinancialData.latestFinancialYear.year.value,
        underlyingLatestFinancialYearSales:
          result.underlyingFinancialData.latestFinancialYear.sales,
        underlyingLatestFinancialYearEbitda:
          result.underlyingFinancialData.latestFinancialYear.ebitda,
        underlyingLatestFinancialYearNetProfit:
          result.underlyingFinancialData.latestFinancialYear.netProfit,
        underlyingLatestFinancialYearNav: result.underlyingFinancialData.latestFinancialYear.nav,
        underlyingLatestFinancialYearOthersIsNA:
          result.underlyingFinancialData.latestFinancialYear.others.isNA,
        underlyingLatestFinancialYearOthersValue:
          result.underlyingFinancialData.latestFinancialYear.others.value,
        underlyingLatestFinancialYearOthersBenchmark:
          result.underlyingFinancialData.latestFinancialYear.othersBenchmarkItem,
        underlyingForecastFinancialYearYearIsNA:
          result.underlyingFinancialData.forecastFinancialYear.year.isNA,
        underlyingForecastFinancialYearYearValue:
          result.underlyingFinancialData.forecastFinancialYear.year.value,
        underlyingForecastFinancialYearSales:
          result.underlyingFinancialData.forecastFinancialYear.sales,
        underlyingForecastFinancialYearEbitda:
          result.underlyingFinancialData.forecastFinancialYear.ebitda,
        underlyingForecastFinancialYearNetProfit:
          result.underlyingFinancialData.forecastFinancialYear.netProfit,
        ...(result.comparablePPAResearch.hasRecord === YesNoNA.YES && {
          ComparablePPAResearchTransactions: {
            create:
              result.comparablePPAResearch.transactions.map<JobClosingFormComparablePpaTransactionCreateWithoutPpaFormComparablePpaTransactionInput>(
                (data) => ({
                  dealBackgroundAcquirerEn: data.dealBackground.acquirerEn,
                  dealBackgroundAcquirerZh: data.dealBackground.acquirerZh,
                  dealBackgroundAcquiredStockCode: data.dealBackground.acquiredStockCode,
                  dealBackgroundTargetCompanyNameEn: data.dealBackground.targetCompanyNameEn,
                  dealBackgroundTargetCompanyNameZh: data.dealBackground.targetCompanyNameZh,
                  dealBackgroundAcquisitionDate: (
                    data.dealBackground.acquisitionDate as Date
                  ).toISOString(),
                  dealBackgroundIndustry: data.dealBackground.industry,
                  dealBackgroundPrincipalBusinessLocationType:
                    data.dealBackground.principalBusinessLocation.type,
                  dealBackgroundPrincipalBusinessLocationTypeOthers:
                    data.dealBackground.principalBusinessLocation.typeOthers,
                  dealBackgroundBusinessDescription: data.dealBackground.businessDescription,
                  dealBackgroundCurrencyType: data.dealBackground.currency.type,
                  dealBackgroundCurrencyTypeOthers: data.dealBackground.currency.typeOthers,
                  dealBackgroundConsideration: data.dealBackground.consideration,
                  dealBackgroundEquityInterestAcquired:
                    data.dealBackground.percentageOfEquityInterestAcquired,
                  dealBackgroundNavIsNA: data.dealBackground.nav.isNA,
                  dealBackgroundNavValue: data.dealBackground.nav.value,
                  dealBackgroundGoodwill: data.dealBackground.goodwill100PercentBasis,
                  IaDetails: {
                    create:
                      data.iaDetails?.map<JobClosingFormIaDetailCreateWithoutJobClosingFormTransactionInput>(
                        (iaDetail) => ({
                          type: iaDetail.ia.type,
                          typeOthers: iaDetail.ia.typeOthers,
                          rulYearsIsIndefinite: iaDetail.rulYears.isIndefinite,
                          rulYearsIsNA: iaDetail.rulYears.isNA,
                          rulYearsMin: iaDetail.rulYears.min,
                          rulYearsMax: iaDetail.rulYears.max,
                          amount: iaDetail.amount,
                        }),
                      ),
                  },
                }),
              ),
          },
        }),
        ...(result.royaltyRateResearch.hasRecord === YesNoNA.YES && {
          RoyaltyRateResearchTransactions: {
            create:
              result.royaltyRateResearch.transactions.map<JobClosingFormRoyaltyRateTransactionCreateWithoutPpaFormRoyaltyRateTransactionInput>(
                (data) => ({
                  intangibleAssetType: data.ia.type,
                  intangibleAssetTypeOthers: data.ia.typeOthers,
                  dataSource: data.dataSource,
                  licensee: data.licensee,
                  licensor: data.licensor,
                  lowRangeRoyaltyRate: data.royaltyRateLowRangePercentage,
                  highRangeRoyaltyRate: data.royaltyRateHighRangePercentage,
                  licensedPropertyOrDescription: data.licensedPropertyOrDescription,
                  compensationDetails: data.compensationDetails,
                  source: data.source,
                  year: data.year,
                  licenedPropertyIndustry: data.licenedPropertyIndustry,
                }),
              ),
          },
        }),
      } as PpaFormExtraFieldsCreateInput,
    };
  }

  async getJobWithInclude(
    where: Pick<Prisma.JobWhereUniqueInput, "id" | "code">,
    include: Partial<
      Pick<Prisma.JobInclude, "JobMembers" | "JobMics" | "BillingRequests" | "Disbursements">
    > = {},
  ) {
    const includeWithDisbursements = {
      ...(include.Disbursements && {
        Disbursements: {
          include: {
            ClaimItems: {
              include: {
                DisbursementExpense: true,
              },
            },
          },
        },
      }),
    };

    const includes = {
      ...include,
      ...includeWithDisbursements,
    };

    return this.prismaService.job.findUniqueOrThrow({
      where,
      ...(Object.keys(includes).length > 0 && { include: includes }),
    });
  }

  async getJobMicsFromEmails(emails: string[], jobTypesWhere: Prisma.JobWhereInput) {
    return this.prismaService.jobMic.findMany({
      where: {
        email: {
          in: emails,
        },
        Job: jobTypesWhere,
      },
    });
  }

  async findManyActiveJobWithMicsAndMembersByRegion(region: Region) {
    return this.prismaService.job.findMany({
      where: {
        type: {
          in: getJobTypesByRegion(region),
        },
        status: {
          in: beforePendingToCloseStatus,
        },
      },
      include: { JobMembers: true, JobMics: true },
    });
  }

  async getJobByElRefCode(elRefCode: string) {
    return this.prismaService.job.findFirst({ where: { elRefCode } });
  }

  async getTotalJobFeeAmount(jobId: string) {
    // eslint-disable-next-line no-underscore-dangle
    return (
      await this.prismaService.jobFee.aggregate({
        _sum: {
          amount: true,
        },
        where: { jobId },
      })
    )._sum.amount;
  }

  async setJobDisbursementCapacity(jobId: string, disbursementCapacity: number): Promise<void> {
    await this.prismaService.job.update({
      where: { id: jobId },
      data: {
        isDisbursementCapacityDefault: false,
        disbursementCapacity,
      },
    });
  }

  async updateJobDisbursementCapacity(jobId: string): Promise<void> {
    const fees = await this.getTotalJobFeeAmount(jobId);

    const disbursementCapacity = calculateDisbursementCapacity(fees);

    await this.prismaService.job.update({
      where: { id: jobId },
      data: { disbursementCapacity },
    });
  }
}
