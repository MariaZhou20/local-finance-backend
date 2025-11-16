import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { DidiApiService } from "./services/didi-api.service.js";
import { PrismaModule } from "../prisma/prisma.module.js";
import { DidiJobBudgetCenterService } from "./services/didi-job-budget-center.service.js";
import { JobModule } from "../job/job.module.js";
import { DidiTripRecordService } from "./services/didi-trip-record.service.js";
import { DidiDisbursementService } from "./services/didi-disbursement.service.js";
import { DidiTripRecordRuleConfigService } from "./services/didi-trip-record-rule-config.service.js";
import { DidiTripRecordResolver } from "./didi-trip-record.resolver.js";

@Module({
  imports: [PrismaModule, JobModule, ConfigModule],
  providers: [
    DidiApiService,
    DidiTripRecordService,
    DidiDisbursementService,
    DidiTripRecordRuleConfigService,
    DidiJobBudgetCenterService,
    DidiTripRecordResolver,
  ],
  exports: [
    DidiApiService,
    DidiTripRecordService,
    DidiDisbursementService,
    DidiTripRecordRuleConfigService,
    DidiJobBudgetCenterService,
  ],
})
export class DidiModule {}
