import { Module } from "@nestjs/common";
import { ApiModule } from "../api/api.module.js";

import { JobModule } from "../job/job.module.js";
import { UberModule } from "../uber/uber.module.js";
import { DisbursementResolver } from "./disbursement.resolver.js";
import { DisbursementApprovalService } from "./services/disbursement-approval.service.js";
import { DisbursementExpenseService } from "./services/disbursement-expense.service.js";
import { DisbursementService } from "./services/disbursement.service/index.js";

@Module({
  providers: [
    DisbursementResolver,
    DisbursementService,
    DisbursementExpenseService,
    DisbursementApprovalService,
  ],
  imports: [ApiModule, UberModule, JobModule, JobModule],
  exports: [DisbursementService, DisbursementExpenseService, DisbursementApprovalService],
})
export class DisbursementModule {}
