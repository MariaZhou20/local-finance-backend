import { forwardRef, Module } from "@nestjs/common";
import { ApiModule } from "../api/api.module.js";
import { InvoiceModule } from "../invoice/invoice.module.js";
import { JobModule } from "../job/job.module.js";
import { BillingRequestResolver } from "./billing-request.resolver.js";
import { BillingRequestService } from "./billing-request.service.js";
import { BillingRequestUtils } from "./billing-request.utils.js";

@Module({
  providers: [BillingRequestResolver, BillingRequestService, BillingRequestUtils],
  imports: [ApiModule, forwardRef(() => InvoiceModule), forwardRef(() => JobModule)],
  exports: [BillingRequestService, BillingRequestUtils],
})
export class BillingRequestModule {}
