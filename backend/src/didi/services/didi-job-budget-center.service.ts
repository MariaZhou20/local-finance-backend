import { Inject, Injectable } from "@nestjs/common";
import { WINSTON_MODULE_PROVIDER, WinstonLogger } from "@avista/nestjs-logger";
import { JobService } from "../../job/job.service/index.js";
import { PrismaService } from "../../prisma/prisma.service.js";
import { DidiApiService } from "./didi-api.service.js";
import {
  CreateJobBudgetCenterResponse,
  CreatJobBudgetCenterRequest,
  updateJobBudgetCenterRequest,
} from "../types/didi-job-budget-center.type.js";

@Injectable()
export class DidiJobBudgetCenterService {
  // budget center成本中心 == job
  constructor(
    private readonly jobService: JobService,
    private readonly didiApiService: DidiApiService,
    private readonly prismaService: PrismaService,
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: WinstonLogger,
  ) {}

  private getAllUserIds(job: any): string[] {
    // TODO
    const memberIds = job.JobMembers.map((member) => member.User.id);
    const micIds = job.JobMics.map((mic: any) => mic.User.id); // TODO
    const partnerIds = job.JobPartner ? [job.JobPartner.User.id] : [];
    return [...new Set([...memberIds, ...micIds, ...partnerIds])];
  }

  private async getBudgetIdByJobCode(jobCode: string): Promise<string | null> {
    const didiJobBudgetCenter = await this.prismaService.didiJobBudgetCenter.findFirst({
      where: {
        Job: { code: jobCode },
      },
      select: {
        budgetId: true,
      },
    });

    return didiJobBudgetCenter?.budgetId || null;
  }

  async createJobBudgetCenter(jobCode: string): Promise<CreateJobBudgetCenterResponse> {
    try {
      this.logger.info(`create job budget center ${jobCode}`);

      const job = await this.jobService.jobWithParticipantsByCode(jobCode);
      if (!job) {
        throw new Error(`Job ${jobCode} not found`);
      }
      const requestData = await this.prepareBudgetCenterRequestData(job);
      const response = await this.didiApiService.createJobBudgetCenterApi(requestData);
      if (response.data?.id) {
        try {
          const allUserIds = this.getAllUserIds(job);

          await this.prismaService.didiJobBudgetCenter.create({
            data: {
              budgetId: response.data.id,
              name: job.folderName,
              jobId: job.id,
              members: {
                connect: allUserIds.map((userId) => ({ id: userId })),
              },
            },
          });
          this.logger.info(
            `successfully create budget center for ${jobCode},budgetID: ${response.data.id}`,
          );
        } catch (error) {
          this.logger.silly(`create budget center for ${jobCode} failed:`, error);
          throw new Error(`table DidiJobBudgetCenter save data failed: ${error.message}`);
        }
      } else {
        this.logger.info(
          `successfully call didi API but no requestId in response: ${JSON.stringify(response.data)}`,
        );
      }
      return {
        errno: response.errno,
        errmsg: response.errmsg,
        data: response.data,
      };
    } catch (error) {
      this.logger.error(`error in createJobBudgetCenter:`, error);
      throw error;
    }
  }

  private async getDidiMemberIdByUserId(userId: string): Promise<string | null> {
    try {
      const didiMember = await this.prismaService.didiMember.findUnique({
        where: { userId },
        select: { memberId: true },
      });

      if (didiMember) {
        return didiMember.memberId;
      }
      this.logger.warn(`didi member not found for userId: ${userId}`);
      return null;
    } catch (error) {
      this.logger.silly(`findOrCreateDidiMember failed:`, error);
      return null;
    }
  }

  private async prepareBudgetCenterRequestData(job: any): Promise<CreatJobBudgetCenterRequest> {
    const allUserIds = this.getAllUserIds(job);
    const memberIds = await Promise.all(
      allUserIds.map((userId) => this.getDidiMemberIdByUserId(userId)),
    ).then((results) => results.filter(Boolean));

    const memberIdString = memberIds.join(",");

    const requestData: CreatJobBudgetCenterRequest = {
      name: job.folderName,
      type: 2,
      budget_cycle: 1,
      total_quota: 0, // 后期讨论
      leader_id: memberIdString,
      member_used: 1,
      start_date: job.startDate.toISOString().split("T")[0],
      expiry_date: job.endDate.toISOString().split("T")[0],
      out_budget_id: job.code,
    };
    return requestData;
  }

  async updateJobBudgetCenterName(
    jobCode: string,
    oldDataName: any,
    newDataName: any,
  ): Promise<string> {
    try {
      const budgetId = await this.getBudgetIdByJobCode(jobCode);
      if (!budgetId) {
        throw new Error(`didi job budget center not found for jobCode: ${jobCode}`);
      }

      const requestData: updateJobBudgetCenterRequest = {
        id: budgetId,
        name: oldDataName?.set || newDataName,
      };

      const response = await this.didiApiService.updateJobBudgetCenterApi(requestData);

      this.logger.info(`update didi project ${jobCode} name successfully`);
      return response.errmsg;
    } catch (error) {
      this.logger.silly(`update didi project ${jobCode} name failed:`, error);
      throw error;
    }
  }

  async updateJobBudgetCenterMembers(jobCode: string, newDataMembers: any): Promise<string> {
    try {
      const budgetId = await this.getBudgetIdByJobCode(jobCode);

      if (!budgetId) {
        throw new Error(`didi job budget center not found for jobCode: ${jobCode}`);
      }

      const requestData: updateJobBudgetCenterRequest = {
        id: budgetId,
        leader_id: newDataMembers.toString(),
      };

      const response = await this.didiApiService.updateJobBudgetCenterApi(requestData);

      this.logger.info(`update didi project ${jobCode} members successfully`);
      return response.errmsg;
    } catch (error) {
      this.logger.silly(`update didi project ${jobCode} members failed:`, error);
      throw error;
    }
  }

  async closeJobBudgetCenter(jobCode: string): Promise<void> {
    try {
      const budgetId = await this.getBudgetIdByJobCode(jobCode);

      if (!budgetId) {
        this.logger.silly(`didi job budget center not found for jobCode: ${jobCode}`);
        return;
      }

      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const expiryDate = yesterday.toISOString().split("T")[0]; // 格式: YYYY-MM-DD

      const requestData: updateJobBudgetCenterRequest = {
        id: budgetId,
        type: 2,
        expiry_date: expiryDate,
      };

      const response = await this.didiApiService.updateJobBudgetCenterApi(requestData);

      if (response.errno === 0) {
        this.logger.info(`close didi budgetCneter ${jobCode} 成功`);
      } else {
        this.logger.silly(`close didi budgetCneter ${jobCode} 失败: ${response.errmsg}`);
      }
    } catch (error) {
      this.logger.silly(`close didi budgetCneter ${jobCode} 失败:`, error);
      // 不抛出错误，避免影响主流程
    }
  }
}
