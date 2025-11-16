import { WINSTON_MODULE_PROVIDER, WinstonLogger } from "@avista/nestjs-logger";
import { Inject, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Cron, CronExpression } from "@nestjs/schedule";
import { EnvironmentVariables } from "../../config/configuration.js";
import { DidiTripRecordService } from "./didi-trip-record.service.js";
import { DidiDisbursementService } from "./didi-disbursement.service.js";

@Injectable()
export class DidiSchedulerService {
  downloadTripRecordDays: number;
  private isTestMode: boolean;

  constructor(
    private readonly didiTripRecordService: DidiTripRecordService,
    private readonly didiDisbursementService: DidiDisbursementService,
    private readonly configService: ConfigService<EnvironmentVariables>,
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: WinstonLogger,
  ) {
    // 从配置中获取下载天数，默认1天
    this.downloadTripRecordDays = 1;
    // 检查是否为测试模式（可以通过环境变量控制）
    this.isTestMode =
      this.configService.get("NODE_ENV") === "development" ||
      this.configService.get("DIDI_TEST_MODE") === "true";
  }

  /**
   * 模块初始化时执行（仅在测试模式下）
   */
  /* async onModuleInit() {
    if (this.isTestMode) {
      this.logger.log({
        level: "info",
        message: "测试模式：启动后立即执行 Didi 数据获取和报销流程",
      });

      // 延迟5秒执行，确保所有服务都已初始化
      setTimeout(async () => {
        await this.executeDidiProcess();
      }, 180000000); // 三分钟
    }
  } */

  /**
   * Perform Didi data acquisition and reimbursement processes
   */
  /* private async executeDidiProcess() {
    try {
      this.logger.log({
        level: "info",
        message: "开始执行 Didi 数据获取和报销流程",
      });

      // 1. 下载滴滴订单数据
      const downloadSuccess = await this.didiTripRecordService.downloadTripRecordsAndSaveToDatabase(
        this.downloadTripRecordDays,
        1, // 跳过1天
      );

      if (!downloadSuccess) {
        this.logger.error("下载 Didi 订单数据失败");
        return;
      }

      this.logger.log({
        level: "info",
        message: "成功下载 Didi 订单数据",
      });

      // 2. 处理待处理的出行记录，自动创建报销单
      await this.didiDisbursementService.processPendingTripRecords();

      this.logger.log({
        level: "info",
        message: "完成 Didi 数据获取和报销流程",
      });
    } catch (error) {
      this.logger.error("Didi 数据获取和报销流程执行失败", error);
    }
  } */

  /**
   * 每日12点和0点执行：下载滴滴订单并自动创建报销单
   */
  @Cron("0 0 0,12 * * *", {
    timeZone: "Asia/Shanghai", // 使用中国时区
  })
  async handleDailyTripRecordsAndAutoReimbursement() {
    try {
      this.logger.log({
        level: "info",
        message: "开始执行 Didi 每日定时任务",
      });

      // 1. 下载滴滴订单数据
      const downloadSuccess = await this.didiTripRecordService.downloadTripRecordsAndSaveToDatabase(
        this.downloadTripRecordDays,
        1, // 跳过1天
      );

      if (!downloadSuccess) {
        this.logger.error("下载 Didi 订单数据失败");
        return;
      }

      this.logger.log({
        level: "info",
        message: "成功下载 Didi 订单数据",
      });

      // 2. 处理待处理的出行记录，自动创建报销单
      await this.didiDisbursementService.processPendingTripRecords();

      this.logger.log({
        level: "info",
        message: "完成 Didi 每日定时任务",
      });
    } catch (error) {
      this.logger.error("Didi 每日定时任务执行失败", error);
    }
  }

  /**
   * 每小时检查一次待处理的出行记录（作为备用机制）
   */
  /* @Cron(CronExpression.EVERY_HOUR)
  async handleHourlyPendingTripRecordsCheck() {
    try {
      this.logger.log({
        level: "info",
        message: "开始检查待处理的 Didi 出行记录",
      });
      await this.didiDisbursementService.processPendingTripRecords();
      this.logger.log({
        level: "info",
        message: "完成检查待处理的 Didi 出行记录",
      });
    } catch (error) {
      this.logger.error("检查待处理的 Didi 出行记录失败", error);
    }
  } */
}
