import { forwardRef, Module } from "@nestjs/common";
import { ApiModule } from "../api/api.module.js";
import { BillingRequestModule } from "../billing-request/billing-request.module.js";
import { InvoiceModule } from "../invoice/invoice.module.js";
import { GroupedPermissionService } from "../job-folder/grouped-action/grouped-permission.service.js";
import { JobFolderPQueue } from "../job-folder/job-folder-pqueue.service.js";
import { JobFolderUtils } from "../job-folder/job-folder-utils.js";
import { JobFolderOperation } from "../job-folder/job-folder.operation.service.js";
import { JobFolderPermission } from "../job-folder/job-folder.permission.service.js";
import { UserModule } from "../user/user.module.js";
import { UtilsModule } from "../utils/utils.module.js";
import { JobCodeUtils } from "./job-code.utils.js";
import { JobStatusLogService } from "./job-status-log.service/index.js";
import { JobReportSignOffResolver } from "./job.resolver/job.report-sign-off.resolver.js";
import { JobResolver } from "./job.resolver/job.resolver.js";
import { JobService } from "./job.service/index.js";
import { JobReportSignOffService } from "./job.service/job.report-sign-off.service.js";
import { JobUtils } from "./job.utils.js";

@Module({
  providers: [
    JobResolver,
    JobService,
    JobUtils,
    JobFolderOperation,
    JobFolderPermission,
    JobFolderUtils,
    JobFolderPQueue,
    JobReportSignOffResolver,
    JobReportSignOffService,
    JobCodeUtils,
    GroupedPermissionService,
    JobStatusLogService,
  ],
  imports: [
    UserModule,
    UtilsModule,
    forwardRef(() => BillingRequestModule),
    ApiModule,
    forwardRef(() => InvoiceModule),
  ],
  exports: [
    JobService,
    JobUtils,
    JobFolderOperation,
    JobFolderPermission,
    JobFolderPQueue,
    GroupedPermissionService,
    JobStatusLogService,
  ],
})
export class JobModule {}
