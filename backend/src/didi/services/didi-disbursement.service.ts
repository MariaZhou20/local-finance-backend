import { Inject, Injectable } from "@nestjs/common";
import { DidiTripRecordStatus } from "@prisma/client";
import { WINSTON_MODULE_PROVIDER, WinstonLogger } from "@avista/nestjs-logger";
import { PrismaService } from "../../prisma/prisma.service.js";
import { getCreateDisbursementApprovalsAndStatusInputFromPurpose } from "../../disbursement/utils/create-disbursement.utils.js";
import { CreateDidiTripRecordLinkedDisbursementArgs } from "../types/didi-disbursement.type.js";

@Injectable()
export class DidiDisbursementService {
  private readonly CNY_EXCHANGE_RATE = 1;
  private readonly LOCAL_CURRENCY = "CNY";

  constructor(
    private readonly prismaService: PrismaService,
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: WinstonLogger,
  ) {}

  /**
   * Create associated disbursement for Didi travel records
   */
  async createTripRecordLinkedDisbursement(input: CreateDidiTripRecordLinkedDisbursementArgs) {
    const {
      tripRecordRaw,
      disbursementExpenseId,
      disbursementDescription,
      total,
      exchangeRate,
      purpose,
      jobId,
      internalJobCode,
      localCurrency,
      remark,
    } = input;

    const { status, DisbursementApprovals } =
      getCreateDisbursementApprovalsAndStatusInputFromPurpose(purpose);
    const createdByUserEmail = await this.getApplicantEmailByMemberId(tripRecordRaw.memberId);
    const applicantEmail = await this.getApplicantEmailByMemberId(tripRecordRaw.memberId);

    return this.prismaService.disbursement.create({
      data: {
        jobId,
        internalJobCode,
        status,
        claimByAdmin: false, // TODO
        purpose,
        localCurrency,
        total,
        basicRemark: remark || disbursementDescription,
        createdByUserEmail, // TODO
        applicantEmail,
        ClaimItems: {
          create: {
            date: new Date(tripRecordRaw.createTime),
            description: disbursementDescription,
            foreignCurrency: "CNY",
            foreignAmount: parseFloat(tripRecordRaw.actualPrice),
            exchangeRate,
            disbursementExpenseId,
          },
        },
        DisbursementApprovals,
      },
      include: {
        ClaimItems: true,
      },
    });
  }

  private async getApplicantEmailByMemberId(memberId: number): Promise<string> {
    const didiMember = await this.prismaService.didiMember.findFirst({
      where: { memberId: memberId.toString() },
      include: {
        user: {
          select: {
            email: true,
          },
        },
      },
    });

    return didiMember?.user?.email;
  }

  /**
   * Processing pending Didi travel records and automatically create reimbursement orders
   */
  async processPendingTripRecords(): Promise<void> {
    try {
      this.logger.info("start processing pending Didi trip records");

      // 获取所有待处理的出行记录
      const pendingTripRecords = await this.prismaService.didiTripRecord.findMany({
        where: {
          status: DidiTripRecordStatus.Pending,
          disbursementClaimItemId: null, // 还没有关联报销单
        },
        include: {
          DidiTripRecordRaw: true,
        },
      });

      this.logger.info(`found ${pendingTripRecords.length} pending Didi trip records`);

      await Promise.all(
        pendingTripRecords.map(async (tripRecord) => {
          try {
            await this.processSingleTripRecord(tripRecord);
          } catch (error) {
            this.logger.silly(`process trip record failed: ${tripRecord.tripRecordCode}`, error);
            // 更新状态为失败
            await this.updateTripRecordStatus(
              tripRecord.id,
              DidiTripRecordStatus.Failed,
              `auto reimbursement failed: ${error.message}`,
            );
          }
        }),
      );
      this.logger.info("complete processing pending Didi trip records");
    } catch (error) {
      this.logger.silly("process pending Didi trip records failed", error);
      throw error;
    }
  }

  /**
   * Process a single travel record
   */
  private async processSingleTripRecord(tripRecord: any): Promise<void> {
    this.logger.debug(`processSingleTripRecord: ${tripRecord.tripRecordCode}`);
    const { DidiTripRecordRaw: raw } = tripRecord;

    // 根据 rule_name 查找对应的报销规则配置
    const ruleConfig = await this.prismaService.didiTripRecordRuleConfig.findUnique({
      where: {
        ruleName: raw.rule_name,
      },
      include: {
        disbursementExpense: true,
      },
    });

    if (!ruleConfig) {
      throw new Error(`rule config not found: ${raw.rule_name}`);
    }

    // 检查是否已经创建过报销单
    if (tripRecord.disbursementClaimItemId) {
      this.logger.warn(
        `trip record ${tripRecord.tripRecordCode} already associated with reimbursement order`,
      );
      return;
    }

    // 计算报销金额（使用公司实际支付金额）
    const total = parseFloat(raw.companyRealPay);
    if (total <= 0) {
      throw new Error(
        `invalid reimbursement amount ${total} for tripRecordCode ${tripRecord.tripRecordCode}`,
      );
    }

    // 由budgetCenterId得到jobId
    const jobBudgetCenter = await this.prismaService.didiJobBudgetCenter.findUnique({
      where: { budgetId: raw.budgetCenterId },
      select: {
        jobId: true,
        Job: {
          select: {
            elRefCode: true,
          },
        },
      },
    });

    if (!jobBudgetCenter) {
      throw new Error(`job budget center not found: budgetCenterId=${raw.budgetCenterId}`);
    }

    // 创建报销单
    const disbursement = await this.createTripRecordLinkedDisbursement({
      tripRecordRaw: raw,
      disbursementExpenseId: ruleConfig.disbursementExpenseId,
      disbursementPurpose: ruleConfig.disbursementPurpose,
      disbursementDescription: ruleConfig.disbursementDescription,
      total,
      exchangeRate: this.CNY_EXCHANGE_RATE, // 人民币汇率固定为1
      localCurrency: this.LOCAL_CURRENCY,
      remark: raw.remark,
      purpose: ruleConfig.disbursementPurpose,
      jobId: jobBudgetCenter.jobId,
      elRefCode: jobBudgetCenter.Job.elRefCode,
    });

    // 更新出行记录状态和关联报销单
    await this.updateTripRecordStatus(
      tripRecord.id,
      DidiTripRecordStatus.Success,
      disbursement.ClaimItems[0].id,
    );

    this.logger.info(
      `successfully created reimbursement order for trip record ${tripRecord.tripRecordCode}: ${disbursement.id}`,
    );
  }

  /**
   * Update travel record status
   */
  private async updateTripRecordStatus(
    tripRecordId: string,
    status: DidiTripRecordStatus,
    disbursementClaimItemId?: string,
  ): Promise<void> {
    await this.prismaService.didiTripRecord.update({
      where: { id: tripRecordId },
      data: {
        status,
        disbursementClaimItemId,
      },
    });
  }
}
