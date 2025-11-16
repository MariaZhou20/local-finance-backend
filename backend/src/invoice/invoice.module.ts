import { HttpModule } from "@nestjs/axios";
import { Module } from "@nestjs/common";
import { ApiModule } from "../api/api.module.js";
import { JobModule } from "../job/job.module.js";
import { InvoiceResolver } from "./invoice.resolver.js";
import { InvoiceService } from "./invoice.service.js";

@Module({
  providers: [InvoiceResolver, InvoiceService],
  imports: [HttpModule, ApiModule, JobModule],
  exports: [InvoiceService],
})
export class InvoiceModule {}
