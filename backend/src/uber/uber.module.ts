import { Module } from "@nestjs/common";
import { ApiModule } from "../api/api.module.js";
import { JobModule } from "../job/job.module.js";
import { GroupedUberExpenseCodeService } from "./services/grouped-action/grouped-uber-expense-code.service.js";
import { UberJobExpenseCodeService } from "./services/uber-job-expense-code.service.js";
import { UberTripRecordProgramConfigService } from "./services/uber-trip-record-program-config.service.js";
import { UberTripRecordRawService } from "./services/uber-trip-record-raw.service.js";
import { UberTripRecordService } from "./services/uber-trip-record.service/index.js";
import { UberTripRecordResolver } from "./uber-trip-record.resolver.js";
import { UberEmployeesGeneratorUtils } from "./utils/uber-employees-generator.utils.js";
import { UberExpenseCodesGeneratorUtils } from "./utils/uber-expense-codes-generator.utils.js";
import { UberSftpUtils } from "./utils/uber-sftp.utils.js";
import { UberTripRecordCsvUtils } from "./utils/uber-trip-record-csv.utils.js";

@Module({
  imports: [ApiModule, JobModule],
  providers: [
    UberEmployeesGeneratorUtils,
    UberExpenseCodesGeneratorUtils,
    UberJobExpenseCodeService,
    UberSftpUtils,
    UberTripRecordCsvUtils,
    UberTripRecordProgramConfigService,
    UberTripRecordRawService,
    UberTripRecordResolver,
    UberTripRecordService,
    GroupedUberExpenseCodeService,
  ],
  exports: [
    UberEmployeesGeneratorUtils,
    UberExpenseCodesGeneratorUtils,
    UberJobExpenseCodeService,
    UberSftpUtils,
    UberTripRecordCsvUtils,
    UberTripRecordProgramConfigService,
    UberTripRecordRawService,
    UberTripRecordService,
    GroupedUberExpenseCodeService,
  ],
})
export class UberModule {}
