import { WINSTON_MODULE_PROVIDER, WinstonLogger } from "@avista/nestjs-logger";
import { Inject, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Cron, CronExpression } from "@nestjs/schedule";
import { EnvironmentVariables } from "../config/configuration.js";
import { UberAccount } from "../graphql-definition.js";
import { UberTripRecordService } from "../uber/services/uber-trip-record.service/index.js";
import { UberFilesUtils } from "./uber-files.utils.js";

@Injectable()
export class UberSchedulerService {
  uberFilePath: string;
  downloadTripRecordDays: number;
  enableAutoUpload: boolean;
  /* eslint-disable no-useless-constructor,no-empty-function */
  constructor(
    private readonly uberTripRecordService: UberTripRecordService,
    private readonly configService: ConfigService<EnvironmentVariables>,
    private readonly uberFilesUtils: UberFilesUtils,
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: WinstonLogger,
  ) {
    const uberConfig = this.configService.get("Uber", { infer: true });
    this.uberFilePath = uberConfig.tempDir;
    this.downloadTripRecordDays = uberConfig.downloadTripRecordDays;
    this.enableAutoUpload = uberConfig.enableAutoUpload;
  }
  /* eslint-enable */

  // Run daily at 8 AM and 2 PM PDT/PST (Uber update on 7 AM PST Daily)
  @Cron("0 0 8,14 * * *", {
    timeZone: "America/Los_Angeles",
  })
  async handleDailyTripRecords() {
    await this.uberTripRecordService.downloadTripRecordAndSaveToDatabase(
      UberAccount.AVISTA_Valuation_Advisory_Limited,
      this.downloadTripRecordDays,
    );
    await this.uberTripRecordService.downloadTripRecordAndSaveToDatabase(
      UberAccount.AVISTA_Risk_Advisory_Limited,
      this.downloadTripRecordDays,
    );
  }

  // Run every hour
  @Cron(CronExpression.EVERY_HOUR)
  async handleUploadExpenseCodes() {
    if (!this.enableAutoUpload) return;
    const serverConfigs = this.uberTripRecordService.getServerConfigs();
    const uberPaths = this.uberTripRecordService.getUberPaths();
    const tempDir = this.uberTripRecordService.getTempDir();
    await this.uberTripRecordService.uploadHandlers.uploadExpenseCodes(
      serverConfigs,
      uberPaths,
      tempDir,
    );
  }

  // Run every day at 1 AM to clean up old files
  @Cron(CronExpression.EVERY_DAY_AT_1AM)
  async handleCleanupOldUberFiles() {
    try {
      await this.uberFilesUtils.removeOldUberFiles(this.uberFilePath, this.downloadTripRecordDays);
      this.logger.info("Completed cleanup of old Uber files");
    } catch (error) {
      this.logger.error("Failed to cleanup old Uber files:", error);
    }
  }
}
