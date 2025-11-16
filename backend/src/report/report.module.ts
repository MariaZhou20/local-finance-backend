import { Module } from "@nestjs/common";
import { ReportResolver } from "./report.resolver.js";
import { ReportService } from "./report.service.js";
import { ReportGenerator } from "./report.resolver.generator.js";
import { JobModule } from "../job/job.module.js";
import { ApiModule } from "../api/api.module.js";
import { UserModule } from "../user/user.module.js";

@Module({
  imports: [JobModule, ApiModule, UserModule],
  providers: [ReportResolver, ReportService, ReportGenerator],
  exports: [ReportService],
})
export class ReportModule {}
