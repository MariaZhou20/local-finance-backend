import { JwtPayload } from "@avista/jwt-common";
import { Injectable, NotFoundException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Args } from "@nestjs/graphql";
import { ApprovalStatus, BillingRequestStatus, Prisma } from "@prisma/client";
import { Knex } from "knex";
import { CurrentUser } from "../common/decorators/user.decorator.js";
import {
  BillingRequestWhereInput,
  BillingRequestWhereUniqueInput,
  GetTableArgs,
  JobFeeWhereUniqueInput,
} from "../graphql-definition.js";
import { PrismaService } from "../prisma/prisma.service.js";
import { TableResult } from "../utils/types.js";
import { UtilsService } from "../utils/utils.service.js";
import { BillingRequestUtils } from "./billing-request.utils.js";
import {
  ApproveBillingRequestServiceData,
  BillingRequestResult,
  CreateOneBillingRequestServiceData,
} from "./interface.js";
import { calculateBillingRequestAmounts } from "./utils/disbursement.utils.js";
import { KnexBillingRequestTable } from "./utils/knex.js";

@Injectable()
export class BillingRequestService {
  private readonly otDisbursementExpenseCodes: string[];
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private readonly prismaService: PrismaService,
    private readonly utilsService: UtilsService,
    private readonly billingRequestUtils: BillingRequestUtils,
    private readonly configService: ConfigService,
  ) {}
  /* eslint-enable */

  async getBillingRequest(
    whereArgs: BillingRequestWhereUniqueInput,
  ): Promise<BillingRequestResult> {
    const result = await this.prismaService.billingRequest.findUnique({
      where: whereArgs,
      include: {
        Receipts: true,
        Job: {
          include: {
            JobMembers: true,
            JobMics: true,
            Disbursements: true,
            BillingRequests: {
              include: { Disbursements: true },
            },
            JobFees: { orderBy: { billingStage: "asc" } },
          },
        },
        JobFees: { orderBy: { billingStage: "asc" } },
        BillingRequestApprovals: {
          include: { Approver: true },
          orderBy: { createdAt: "asc" },
        },
        BillingRecord: true,
        Disbursements: {
          include: {
            ClaimItems: true,
          },
        },
      },
    });

    if (!result) {
      throw new NotFoundException();
    }

    return result;
  }

  async getBillingRequests(args: BillingRequestWhereInput) {
    return this.prismaService.billingRequest.findMany({
      where: args,
      include: {
        Receipts: true,
        Job: {
          include: {
            JobMembers: true,
            JobMics: true,
            Disbursements: true,
            BillingRequests: {
              include: { Disbursements: true },
            },
            JobFees: { orderBy: { billingStage: "asc" } },
          },
        },
        JobFees: { orderBy: { billingStage: "asc" } },
        BillingRequestApprovals: {
          include: { Approver: true },
        },
        BillingRecord: true,
        Disbursements: {
          include: {
            ClaimItems: true,
          },
        },
      },
    });
  }

  async getBillingRequestWithNonOtDisbursementClaimItems(billingRequestId: string) {
    return this.prismaService.billingRequest.findUnique({
      where: { id: billingRequestId },
      include: {
        Job: {
          include: {
            BillingRequests: {
              include: {
                Disbursements: {
                  include: {
                    ClaimItems: {
                      where: {
                        DisbursementExpense: { code: { notIn: this.otDisbursementExpenseCodes } },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    });
  }

  async getBillingRequestTable(
    @CurrentUser() user: JwtPayload,
    @Args("data") inputArgs: GetTableArgs,
  ): Promise<TableResult<KnexBillingRequestTable>> {
    const { limit, offset, filters, globalSearch, sortBy } = inputArgs;
    const subQuerySelectedFields: (string | Knex.Raw<any>)[] = [
      "br.id",
      "br.status",
      this.prismaService.knex.ref("br.code").as("billingRequestCode"),
      this.prismaService.knex.ref("j.id").as("jobId"),
      "j.code",
      "j.engagementPartyName",
      "br.isFinal",
      "br.invoiceNo",
      "br.amount",
      "br.updatedAt",
      "br.outstandingAmount",
      "br.createdByUserEmail",
      "jf.billingStage",
    ];

    const subQuery = this.prismaService.knex
      .select(subQuerySelectedFields)
      .from("BillingRequest as br")
      .leftJoin("Job as j", "j.id", "=", "br.jobId")
      .leftJoin("JobFee as jf", "jf.billingRequestId", "=", "br.id")
      .groupBy("br.id", "j.id", "j.code", "j.engagementPartyName", "jf.billingStage")
      .as("sub");

    // TODO: should do permission checking in resolver
    if (
      !this.utilsService.check.isFIN(user) &&
      !this.utilsService.check.isAdmin(user) &&
      !this.utilsService.check.isBVAdmin(user) &&
      !this.utilsService.check.isMD(user)
    ) {
      subQuery
        .leftJoin("JobMic as jmic", "jmic.jobId", "=", "j.id")
        .leftJoin("JobMember as jmb", "jmb.jobId", "=", "j.id")
        .where(function findByEmail(this) {
          this.where({ "jmb.email": user.email })
            .orWhere({ "jmic.email": user.email })
            .orWhere({ "br.createdByUserEmail": user.email });
        });
    }

    const selectedFields: (string | Knex.Raw<any>)[] = [
      "sub.id",
      "sub.jobId",
      "sub.billingRequestCode",
      "sub.status",
      "sub.code",
      "sub.engagementPartyName",
      "sub.isFinal",
      "sub.invoiceNo",
      "sub.amount",
      "sub.updatedAt",
      "sub.outstandingAmount",
      "sub.createdByUserEmail",
    ];

    const query = this.prismaService.knex
      .select(
        selectedFields.concat(
          this.prismaService.knex.raw(`ARRAY_AGG("sub"."billingStage") as "billingStages"`),
        ),
      )
      .from(subQuery)
      .groupBy<unknown>(selectedFields);

    const ambiguousField = ["id", "status", "updatedAt", "createdByUserEmail"];

    query.where(function searchOrFilter(this) {
      if (globalSearch) {
        selectedFields.forEach((field) => {
          const customField = `"${field}"`.replace(".", `"."`);
          this.orWhereRaw(`${customField}::text ILIKE '%${globalSearch}%'`);
        });
      } else if (filters && filters.length > 0) {
        filters.forEach((filter) => {
          const field = ambiguousField.includes(filter.id)
            ? `"sub"."${filter.id}"`
            : `"${filter.id}"`;
          this.andWhereRaw(`${field}::text ILIKE '%${filter.value}%'`);
        });
      }
    });

    if (sortBy && sortBy.length > 0) {
      query.orderBy(sortBy[0].id, sortBy[0].desc ? "desc" : "asc");
    }

    const totalRecords = (await this.prismaService.knex(query.clone().as("table")).count())[0]
      .count as number;
    const data = await query.offset(offset).limit(limit);
    return { data, totalRecords };
  }

  async getBillingRequestApproval(whereArg: Prisma.BillingRequestApprovalWhereUniqueInput) {
    const approval = await this.prismaService.billingRequestApproval.findUnique({
      where: whereArg,
      include: { BillingRequest: true },
    });

    if (!approval) {
      throw new NotFoundException();
    }

    return approval;
  }

  async createOneBillingRequest(email: string, data: CreateOneBillingRequestServiceData) {
    const { jobCode, verifiedJobFees, financialYear, ...restData } = data;

    return this.prismaService.billingRequest.create({
      data: {
        code: await this.billingRequestUtils.generator.asyncGenBillingRequestNo(),
        Job: { connect: { code: jobCode } },
        JobFees: {
          connect: verifiedJobFees,
        },
        CreatedBy: {
          connect: {
            email,
          },
        },
        UpdatedBy: {
          connect: {
            email,
          },
        },
        BillingRequestApprovals: {
          create: {},
        },
        financialYearStart: financialYear.start,
        financialYearEnd: financialYear.end,
        ...restData,
      },
      include: {
        Job: true,
        JobFees: { orderBy: { billingStage: "asc" } },
        BillingRequestApprovals: true,
        BillingRecord: true,
      },
    });
  }

  async updateOneBillingRequest(
    whereArgs: BillingRequestWhereUniqueInput,
    updateInputs: Prisma.BillingRequestUpdateInput,
  ) {
    const currentBillingRequest = await this.getBillingRequest(whereArgs);

    if (updateInputs.JobFees) {
      const jobFeesInputSet = updateInputs.JobFees?.set as JobFeeWhereUniqueInput[];
      if (jobFeesInputSet?.length) {
        const currentJobFeeIds = currentBillingRequest.JobFees.map((fee) => fee.id);
        const jobFeeIds = jobFeesInputSet.map((item: { id: string }) => item.id);
        const currentSet = new Set(currentJobFeeIds);
        const newSet = new Set(jobFeeIds);
        const hasJobFeesChanged =
          currentSet.size !== newSet.size ||
          [...newSet].some((id: string) => !currentSet.has(id)) ||
          [...currentSet].some((id: string) => !newSet.has(id));

        if (hasJobFeesChanged) {
          const updatedJobFees = await this.prismaService.jobFee.findMany({
            where: {
              id: {
                in: jobFeeIds,
              },
            },
          });
          const { amount, outstandingAmount } = calculateBillingRequestAmounts(
            // if jobFees updated, recalculate the amount and outstandingAmount
            currentBillingRequest,
            updatedJobFees,
            currentBillingRequest.Receipts,
            currentBillingRequest.Job.vatValue,
          );

          updateInputs.amount = amount;
          updateInputs.outstandingAmount = outstandingAmount;

          if (currentBillingRequest.BillingRecord) {
            await this.prismaService.billingRequest.update({
              where: whereArgs,
              data: {
                status: BillingRequestStatus.Pending,
              },
            });
            await this.prismaService.billingRequestApproval.update({
              where: { id: currentBillingRequest.BillingRequestApprovals[0].id },
              data: {
                status: ApprovalStatus.Pending,
              },
            });
          }
        }
      }
    }
    return this.prismaService.billingRequest.update({
      where: whereArgs,
      include: {
        Job: true,
        JobFees: { orderBy: { billingStage: "asc" } },
        BillingRequestApprovals: true,
        Disbursements: true,
      },
      data: {
        ...updateInputs,
      },
    });
  }

  async approveBillingRequest(email: string, data: ApproveBillingRequestServiceData) {
    const { approve, id, billingRequestUpdateInput, remark, billingRequestId } = data;

    const billingRequest = await this.getBillingRequest({ id: billingRequestId });
    const hasExistingBillingRecord = !!billingRequest.BillingRecord;

    const updateData: Prisma.BillingRequestUpdateInput = {
      BillingRequestApprovals: {
        update: {
          data: {
            approvedAt: new Date(),
            Approver: { connect: { email } },
            status: approve ? "Approved" : "Rejected",
            remark,
          },
          where: { id },
        },
      },
      ...billingRequestUpdateInput,
    };

    if (hasExistingBillingRecord) {
      delete updateData.BillingRecord;
      updateData.invoiceNo = billingRequest.invoiceNo;
      updateData.outstandingAmount = billingRequest.outstandingAmount;
    }

    const result = await this.prismaService.billingRequest.update({
      data: updateData,
      where: { id: billingRequestId },
      include: {
        Job: true,
        JobFees: { orderBy: { billingStage: "asc" } },
        BillingRequestApprovals: {
          include: { Approver: true },
        },
        BillingRecord: true,
      },
    });

    if (approve && hasExistingBillingRecord) {
      await this.prismaService.billingRecord.update({
        where: { id: billingRequest.BillingRecord.id },
        data: {
          updatedAt: new Date(),
        },
      });
    }

    return result;
  }

  async getBillingRequestByIdWithReceipts(id: string) {
    return this.prismaService.billingRequest.findUnique({
      where: { id },
      include: { Receipts: true },
    });
  }

  async findManyApprovedBillingRequests(jobId: string) {
    return this.prismaService.billingRequest.findMany({
      where: { jobId, status: BillingRequestStatus.Approved },
      include: { JobFees: true, Receipts: true },
    });
  }

  async bulkUpdateBillingRequestAmount(
    billingRequests: Awaited<ReturnType<typeof this.findManyApprovedBillingRequests>>,
    vatValue: number,
  ) {
    const bulkUpdate = billingRequests.map((billingRequest) => {
      const { amount, outstandingAmount } = calculateBillingRequestAmounts(
        billingRequest,
        billingRequest.JobFees,
        billingRequest.Receipts,
        vatValue,
      );

      return this.prismaService.billingRequest.update({
        where: { id: billingRequest.id },
        data: { amount, outstandingAmount },
      });
    });

    await this.prismaService.$transaction(bulkUpdate);
  }
}
