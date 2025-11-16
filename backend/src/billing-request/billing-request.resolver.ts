import { JwtPayload } from "@avista/jwt-common";
import { BadRequestException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Args, Float, Mutation, Parent, Query, ResolveField, Resolver } from "@nestjs/graphql";
import { BillingRequestStatus, DisbursementStatus, Prisma } from "@prisma/client";
import moment from "moment";
import { ApiService } from "../api/api.service.js";
import { NotificationType } from "../api/generated/resource-sdk.js";
import { CurrentUser } from "../common/decorators/user.decorator.js";
import { JobCodeTempPipe } from "../common/pipe/job-code.temp.pipe.js";
import { EnvironmentVariables } from "../config/configuration.js";
import {
  ApproveBillingRequestInput,
  BillingRequestWhereUniqueInput,
  CustomBillingRequestCreateInput,
  CustomBillingRequestUpdateInput,
  GetBillingRequestTableResults,
  GetTableArgs,
  QueryFindManyBillingRequestArgs,
} from "../graphql-definition.js";
import { JobService } from "../job/job.service/index.js";
import { UtilsService } from "../utils/utils.service.js";
import { BillingRequestService } from "./billing-request.service.js";
import { BillingRequestUtils } from "./billing-request.utils.js";
import { BillingRequestResult } from "./interface.js";

@Resolver("BillingRequest")
export class BillingRequestResolver {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private readonly billingRequestService: BillingRequestService,
    private readonly billingRequestUtils: BillingRequestUtils,
    private readonly utilsService: UtilsService,
    private readonly jobService: JobService,
    private readonly apiService: ApiService,
    private readonly configService: ConfigService<EnvironmentVariables>,
  ) {}
  /* eslint-enable */

  @ResolveField("accumulatedDisbursementClaimedByStaff", () => [Float])
  getAccumulatedDisbursementClaimedByStaff(@Parent() billingRequest: BillingRequestResult) {
    return billingRequest.Job.Disbursements.filter(
      ({ status }) => status !== DisbursementStatus.Staff_Amend,
    ).reduce((acc, { total }) => total + acc, 0);
  }

  @ResolveField("accumulatedDisbursementClaimedToClient", () => [Float])
  getAccumulatedDisbursementClaimedToClient(@Parent() billingRequest: BillingRequestResult) {
    return billingRequest.Job.BillingRequests.flatMap(({ Disbursements, createdAt }) => {
      if (moment(createdAt).isBefore(billingRequest.createdAt)) {
        return Disbursements;
      }
      return [];
    }).reduce((acc, { total }) => total + acc, 0);
  }

  @ResolveField("accumulatedDisbursementIssuedToClient", () => [Float])
  getAccumulatedDisbursementIssuedToClient(@Parent() billingRequest: BillingRequestResult) {
    return billingRequest.Job.isDisbursementInclusive
      ? 0
      : billingRequest.Job.BillingRequests.reduce(
          (acc, { billingAmountForDisbursement, createdAt }) => {
            if (moment(createdAt).isBefore(billingRequest.createdAt)) {
              return billingAmountForDisbursement + acc;
            }
            return acc;
          },
          0,
        );
  }

  @ResolveField("jobFeesAmount", () => [Float])
  getJobFeesAmount(@Parent() billingRequest: BillingRequestResult) {
    return billingRequest.JobFees.reduce((acc, { amount }) => amount + acc, 0);
  }

  @ResolveField("vatAmount", () => [Float])
  getVatAmount(@Parent() billingRequest: BillingRequestResult) {
    return billingRequest.Job.isVatInclusive
      ? 0
      : Math.round(
          (this.getJobFeesAmount(billingRequest) + billingRequest.billingAmountForDisbursement) *
            billingRequest.Job.vatValue,
        );
  }

  @Query()
  async findUniqueBillingRequest(
    @CurrentUser() user: JwtPayload,
    @Args("where") whereArgs: BillingRequestWhereUniqueInput,
  ) {
    const result = await this.billingRequestService.getBillingRequest(whereArgs);

    this.billingRequestUtils.permission.billingRequestPermission(
      user,
      result.Job.JobMics,
      result.Job.JobMembers,
      result.Job.status,
    );

    return result;
  }

  @Query()
  async findManyBillingRequest(
    @CurrentUser() user: JwtPayload,
    @Args() args: QueryFindManyBillingRequestArgs,
  ) {
    this.billingRequestUtils.permission.billingRequestsPermission(user);
    return this.billingRequestService.getBillingRequests(args.where);
  }

  @Query()
  async getBillingRequestTable(
    @CurrentUser() user: JwtPayload,
    @Args("data", JobCodeTempPipe) inputArgs: GetTableArgs,
  ): Promise<GetBillingRequestTableResults> {
    const tableResult = await this.billingRequestService.getBillingRequestTable(user, inputArgs);
    return this.billingRequestUtils.knex.knexToBillingRequestTable(
      tableResult.data,
      tableResult.totalRecords,
    );
  }

  @Mutation()
  async createOneBillingRequest(
    @CurrentUser() user: JwtPayload,
    @Args("data") inputArgs: CustomBillingRequestCreateInput,
  ) {
    const { jobCode, JobFees, ...restInputs } = inputArgs;
    const job = await this.jobService.getJob({ code: jobCode });

    this.billingRequestUtils.permission.createOneBillingRequestPermission(
      user,
      job.JobMics,
      job.JobMembers,
    );

    const verifiedJobFees = this.billingRequestUtils.validation.verifyAndGetJobFeesInput(
      JobFees,
      job.JobFees,
    );

    const financialYear = await this.utilsService.asyncGetFinancialYear();

    const result = await this.billingRequestService.createOneBillingRequest(user.email, {
      jobCode,
      verifiedJobFees,
      financialYear,
      ...restInputs,
    });

    return result;
  }

  @Mutation()
  async updateOneBillingRequest(
    @CurrentUser() user: JwtPayload,
    @Args()
    {
      data,
      where,
    }: {
      where: BillingRequestWhereUniqueInput;
      data: CustomBillingRequestUpdateInput;
    },
  ) {
    // TODO: approved billing request update permission (only check in frontend now)
    const originalBillingRequest = await this.billingRequestService.getBillingRequest(where);

    this.billingRequestUtils.permission.updateOneBillingRequestPermission(
      user,
      originalBillingRequest.Job.JobMics,
      originalBillingRequest.Job.JobMembers,
      data,
    );

    const { Disbursements, JobFees, ...restInputs } = data;
    const updateInputs: Prisma.BillingRequestUpdateInput = {
      ...restInputs,
      disbursementDescriptions: restInputs.disbursementDescriptions?.set,
    };

    // Add new approval if rejected
    if (originalBillingRequest.status === BillingRequestStatus.Rejected) {
      updateInputs.BillingRequestApprovals = {
        create: {},
      };
      updateInputs.status = "Pending";
    }

    if (JobFees) {
      const verifiedJobFees = this.billingRequestUtils.validation.verifyAndGetJobFeesInput(
        JobFees,
        originalBillingRequest.Job.JobFees,
        originalBillingRequest.id,
      );

      updateInputs.JobFees = { set: verifiedJobFees };
    }

    if (Disbursements) {
      const verifiedDisbursements =
        this.billingRequestUtils.validation.verifyAndGetDisbursementsInput(
          Disbursements,
          originalBillingRequest.Job.Disbursements,
          originalBillingRequest.id,
        );
      updateInputs.Disbursements = { set: verifiedDisbursements };
    }

    const result = await this.billingRequestService.updateOneBillingRequest(where, updateInputs);

    await this.apiService.createNotification({
      createNotificationArgs: {
        title: `Billing Request`,
        content: `<a href="${this.configService.get("URL.jobFrontendUrl", {
          infer: true,
        })}/job/${originalBillingRequest.Job.id}/billing-request/${result.code}" target="_blank">${
          result.code
        }</a> is updated. (${result.Job.code})`,
        emails: originalBillingRequest.Job.JobMics.map(({ email }) => email),
        type: NotificationType.AlertMessage,
      },
    });

    return result;
  }

  @Mutation()
  async approveBillingRequest(
    @CurrentUser() user: JwtPayload,
    @Args("data") inputArgs: ApproveBillingRequestInput,
  ) {
    const { id, approve, remark } = inputArgs;

    const approval = await this.billingRequestService.getBillingRequestApproval({ id });

    const { status, BillingRequest, billingRequestId } = approval;

    if (status !== "Pending") {
      throw new BadRequestException("Not Pending");
    }

    let billingRequestUpdateInput: Prisma.BillingRequestUpdateInput;

    const job = await this.jobService.getJob({
      id: BillingRequest.jobId,
    });

    this.billingRequestUtils.permission.approveBillingRequestPermission(user, job.JobMics);

    if (approve) {
      const financialYear = await this.utilsService.asyncGetFinancialYear();

      const billingRequest = await this.billingRequestService.getBillingRequest({
        id: billingRequestId,
      });

      const updateAmount =
        this.getJobFeesAmount(billingRequest) +
        billingRequest.billingAmountForDisbursement +
        this.getVatAmount(billingRequest);

      billingRequestUpdateInput = {
        invoiceNo: await this.billingRequestUtils.generator.asyncGenInvoiceNo(
          billingRequest.Job.code,
        ),
        status: "Approved",
        amount: updateAmount,
        outstandingAmount: updateAmount,
        financialYearStart: financialYear.start,
        financialYearEnd: financialYear.end,
      };
      if (!billingRequest.BillingRecord) {
        billingRequestUpdateInput.BillingRecord = {
          create: {
            code: await this.billingRequestUtils.generator.asyncGenBillingRecordNo(),
          },
        };
      }
    } else {
      billingRequestUpdateInput = {
        status: "Rejected",
      };

      await this.apiService.createNotification({
        createNotificationArgs: {
          title: `Billing Request`,
          content: `<a href="${this.configService.get("URL.jobFrontendUrl", {
            infer: true,
          })}/job/${job.id}/billing-request/${BillingRequest.code}" target="_blank">${
            BillingRequest.code
          }</a> is rejected. (${job.code})`,
          emails: job.JobMembers.map(({ email }) => email),
          type: NotificationType.AlertMessage,
        },
      });
    }

    const result = this.billingRequestService.approveBillingRequest(user.email, {
      billingRequestId,
      id,
      approve,
      remark,
      billingRequestUpdateInput,
    });

    return result;
  }
}
