import { Module } from "@nestjs/common";
import { ApiModule } from "../api/api.module.js";
import { InvoiceModule } from "../invoice/invoice.module.js";

import { BillingRecordResolver } from "./billing-record.resolver.js";
import { BillingRecordService } from "./billing-record.service.js";

@Module({
  providers: [BillingRecordResolver, BillingRecordService],
  imports: [ApiModule, InvoiceModule],
})
export class BillingRecordModule {}
