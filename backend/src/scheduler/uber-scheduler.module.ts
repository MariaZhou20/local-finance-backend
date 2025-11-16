import { Module } from "@nestjs/common";
import { UberSchedulerService } from "./uber-scheduler.service.js";
import { ApiModule } from "../api/api.module.js";
import { DisbursementModule } from "../disbursement/disbursement.module.js";
import { UberModule } from "../uber/uber.module.js";
import { UberFilesUtils } from "./uber-files.utils.js";

@Module({
  imports: [ApiModule, DisbursementModule, UberModule],
  providers: [UberSchedulerService, UberFilesUtils],
})
export class UberSchedulerModule {}
