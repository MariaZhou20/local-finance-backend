import { MessagePayload, OnEvent } from "@avista/nestjs-action-capturer";
import { WINSTON_MODULE_PROVIDER, WinstonLogger } from "@avista/nestjs-logger";
import { Controller, Inject } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import lodash from "lodash";
import util from "util";

import {
  BillingRecord,
  BillingRecordStatus,
  BillingRequest,
  BillingRequestStatus,
  Contact,
  Disbursement,
  EmploymentStatus,
  File,
  Job,
  JobClosing,
  JobFee,
  JobMember,
  JobMic,
  JobStatus,
  Language,
  Receipt,
  UberTripRecord,
  UberTripRecordRaw,
  UberTripRecordStatus,
  User,
} from "@prisma/client";
import { DidiJobBudgetCenterService } from "../didi/services/didi-job-budget-center.service.js";
import { ApiService } from "../api/api.service.js";
import { BillingRequestService } from "../billing-request/billing-request.service.js";
import { EnvironmentVariables } from "../config/configuration.js";
import { DisbursementService } from "../disbursement/services/disbursement.service/index.js";
import { InvoiceService } from "../invoice/invoice.service.js";
import { GroupedPermissionService } from "../job-folder/grouped-action/grouped-permission.service.js";
import { JobFolderPQueue } from "../job-folder/job-folder-pqueue.service.js";
import { FolderNameBaseInfo } from "../job-folder/job-folder.interface.js";
import { JobStatusLogService } from "../job/job-status-log.service/index.js";
import { JobService } from "../job/job.service/index.js";
import { JobUtils } from "../job/job.utils.js";
import { getFolderNameBaseInfo } from "../job/utils/folder-name-base-info.utils.js";
import {
  beforePendingToCloseStatus,
  isJobEnded,
} from "../job/utils/status-allow-change-to-pending-to-close.js";
import { PrismaService } from "../prisma/prisma.service.js";
import { RabbitMQService } from "../rabbitmq/rabbitmq.service.js";
import { UberTripRecordProgramConfigService } from "../uber/services/uber-trip-record-program-config.service.js";
import { UberTripRecordRawService } from "../uber/services/uber-trip-record-raw.service.js";
import { UberTripRecordService } from "../uber/services/uber-trip-record.service/index.js";
import { UserService } from "../user/user.services.js";
import { UtilsService } from "../utils/utils.service.js";
import { createInvoiceOnAllBillingSettled } from "./controllers/billing-record/action-capturer.create-invoice-on-all-billing-settled.controller.js";
import {
  createInvoiceOnNewBillingRecord,
  updateBillingRequestOnBillingRecordStatusBadDebtCancel,
  updateBillingRequestOnBillingRecordStatusPendingBadDebtRecovered,
} from "./controllers/billing-record/action-capturer.update-billing-request.controller.js";
import { uploadInvoiceToAccountFolder } from "./controllers/billing-record/action-capturer.upload-invoice.controller.js";
import { createNotificationOnNewBillingRequest } from "./controllers/billing-request/action-capturer.notification.controller.js";
import { updateBillingAmountOnBillingAmountForDisbursementChange } from "./controllers/billing-request/action-capturer.update-billing-amount.controller.js";
import { updateDisbursmentCapOnFinalBillingRequestCreated } from "./controllers/billing-request/action-capturer.update-disbursement-capacity.controller.js";
import {
  changeUberTripRecordsStatus,
  changeUberTripRecordsStatusResubmit,
  createNotificationOnDisbursementStatusChange,
  getDisbursementWithEngagementLetterMicAndJobMics,
} from "./controllers/disbursement/action-capturer.notification.controller.js";
import { autoCreateCommentOnJobFileChanged } from "./controllers/file/action-capturer.auto-create-comment.controller.js";
import { removeUnlinkedFileOnFilePathChange } from "./controllers/file/action-capturer.remove-unlinked-file.controller.js";
import { updateBillingRequestAmountOnJobFeeChange } from "./controllers/job-fee/action-capturer.update-billing-request-amount.controller.js";
import {
  onAddJobMember,
  onRemoveJobMember,
  onUpdateJobMember,
} from "./controllers/job-member/action-capturer.job-member-changed.controller.js";
import {
  onAddJobMic,
  onRemoveJobMic,
  onUpdateJobMic,
} from "./controllers/job-mic/action-capturer.job-mic-changed.controller.js";
import {
  appendJobStatusLog,
  autoCreateFirstBillingRequestOnJobStatusChange,
  autoCreateRemainingBillingRequestOnJobStatusChange,
} from "./controllers/job/action-capturer.auto-create-billing-request.controller.js";
import { onJobDisbursementCapacityDefaultChanged } from "./controllers/job/action-capturer.disbursement-capacity-default-change.controller.js";
import { onFinalSignedReportUpload } from "./controllers/job/action-capturer.final-signed-report-upload.controller.js";
import { autoCreateRemainingBillingRequest } from "./controllers/job/action-capturer.handle-job-status-on-job-update.controller.js";
import { initJobStatus } from "./controllers/job/action-capturer.init-job-status.controller.js";
import {
  changeFolderName,
  moveCompletedFolder,
  moveJobFolderOnJobEnd,
  moveTerminatedFolder,
} from "./controllers/job/action-capturer.job-folder-action.controller.js";
import {
  createClosedOrTerminatedNotification,
  createCpvJobWaitingFirstApproverNotification,
  createCpvJobWaitingSecondApproverNotification,
  createCpvJobWaitingThirdApproverNotification,
  createCpvRejectedByFirstApproverNotification,
  createCpvRejectedBySecondApproverNotification,
  createCpvRejectedByThirdApproverNotification,
  createFinanceCheckedNotification,
  createRejectedClosingNotification,
  createToBeClosedAdminNotification,
  createToBeClosedMicNotification,
  onJobEventStatusNotification,
} from "./controllers/job/action-capturer.notification.controller.js";
import {
  createJobRabbitMQ,
  jobEndRabbitMQ,
} from "./controllers/job/action-capturer.rabbit-mq-message.controller.js";
import { getStatusOnJobUpdateWithStatusUnchange } from "./controllers/job/action-capturer.status-change-on-job-update.controller.js";
import { updateBillingRequestAmountOnVatChange } from "./controllers/job/action-capturer.update-billing-request-amount-on-vat-change.controller.js";
import { updateEngagementLetterDisbursementsToJobDisbursements } from "./controllers/job/action-capturer.update-disbursement-on-el-change.controller.js";
import { updateBillingRequestAmountOnReceiptChange } from "./controllers/receipt/action-capturer.update-billing-request-amount.controller.js";
import {
  removeExpenseCodesFromJobCode,
  saveExpenseCodesFromJobCode,
} from "./controllers/uber-trip-record/action-capturer.uber-expense-code.controller.js";
import {
  onInsertUberTripRecord,
  onUpdateUberTripRecord,
  validateExpenseCode,
  validateInternalJob,
  validateJob,
} from "./controllers/uber-trip-record/action-capturer.uber-trip-record.controller.js";
import {
  removeEmployeeOnUpdateUser,
  uploadEmployeeOnInsertUser,
} from "./controllers/user/action-capturer.user-changed.controller.js";
import { updateLastBillingRequestisFinalWhenPendingToClose } from "./controllers/billing-request/action-capturer.update-isFinal.controller.js";

@Controller()
export class ActionCapturerController {
  createInvoiceOnAllBillingSettled = createInvoiceOnAllBillingSettled;
  createInvoiceOnNewBillingRecord = createInvoiceOnNewBillingRecord;
  updateBillingRequestAmountOnReceiptChange = updateBillingRequestAmountOnReceiptChange;
  updateBillingRequestOnBillingRecordStatusBadDebtCancel =
    updateBillingRequestOnBillingRecordStatusBadDebtCancel;

  updateBillingRequestOnBillingRecordStatusPendingBadDebtRecovered =
    updateBillingRequestOnBillingRecordStatusPendingBadDebtRecovered;

  uploadInvoiceToAccountFolder = uploadInvoiceToAccountFolder;

  // Billing Record Related
  billingRecordHandlers = {
    createInvoiceOnAllBillingSettled: (billingRequestId: string) =>
      this.createInvoiceOnAllBillingSettled(billingRequestId),
    createInvoiceOnNewBillingRecord: (billingRequestId: string) =>
      this.createInvoiceOnNewBillingRecord(billingRequestId),
    updateBillingRequestAmountOnReceiptChange: (billingRequestId: string) =>
      this.updateBillingRequestAmountOnReceiptChange(billingRequestId),
    updateBillingRequestOnBillingRecordStatusBadDebtCancel: (billingRequestId: string) =>
      this.updateBillingRequestOnBillingRecordStatusBadDebtCancel(billingRequestId),
    updateBillingRequestOnBillingRecordStatusPendingBadDebtRecovered: (billingRequestId: string) =>
      this.updateBillingRequestOnBillingRecordStatusPendingBadDebtRecovered(billingRequestId),
    uploadInvoiceToAccountFolder: (invoicePdfFileId: string) =>
      this.uploadInvoiceToAccountFolder(invoicePdfFileId),
  };

  createNotificationOnNewBillingRequest = createNotificationOnNewBillingRequest;
  updateBillingAmountOnBillingAmountForDisbursementChange =
    updateBillingAmountOnBillingAmountForDisbursementChange;

  updateDisbursmentCapOnFinalBillingRequestCreated =
    updateDisbursmentCapOnFinalBillingRequestCreated;

  // Billing Request Related
  billingRequestHandlers = {
    createNotificationOnNewBillingRequest: (jobId: string, billingRequestCode: string) =>
      this.createNotificationOnNewBillingRequest(jobId, billingRequestCode),
    updateBillingAmountOnBillingAmountForDisbursementChange: (
      billingRequestId: string,
      jobId: string,
      oldBillingAmountForDisbursement: number,
      newBillingAmountForDisbursement: number,
    ) =>
      this.updateBillingAmountOnBillingAmountForDisbursementChange(
        billingRequestId,
        jobId,
        oldBillingAmountForDisbursement,
        newBillingAmountForDisbursement,
      ),
    updateDisbursmentCapOnFinalBillingRequestCreated: (billingRequestId: string) =>
      this.updateDisbursmentCapOnFinalBillingRequestCreated(billingRequestId),
  };

  updateLastBillingRequestisFinalWhenPendingToClose =
    updateLastBillingRequestisFinalWhenPendingToClose;

  appendJobStatusLog = appendJobStatusLog;
  autoCreateFirstBillingRequestOnJobStatusChange = autoCreateFirstBillingRequestOnJobStatusChange;
  autoCreateRemainingBillingRequest = autoCreateRemainingBillingRequest;
  autoCreateRemainingBillingRequestOnJobStatusChange =
    autoCreateRemainingBillingRequestOnJobStatusChange;

  changeFolderName = changeFolderName;
  createJobRabbitMQ = createJobRabbitMQ;
  getStatusOnJobUpdateWithStatusUnchange = getStatusOnJobUpdateWithStatusUnchange;
  initJobStatus = initJobStatus;
  jobEndRabbitMQ = jobEndRabbitMQ;
  moveCompletedFolder = moveCompletedFolder;
  moveJobFolderOnJobEnd = moveJobFolderOnJobEnd;
  moveTerminatedFolder = moveTerminatedFolder;
  onFinalSignedReportUpload = onFinalSignedReportUpload;
  updateBillingRequestAmountOnVatChange = updateBillingRequestAmountOnVatChange;
  onJobEventStatusNotification = onJobEventStatusNotification;
  createToBeClosedAdminNotification = createToBeClosedAdminNotification;
  createToBeClosedMicNotification = createToBeClosedMicNotification;
  createRejectedClosingNotification = createRejectedClosingNotification;
  createClosedOrTerminatedNotification = createClosedOrTerminatedNotification;
  createFinanceCheckedNotification = createFinanceCheckedNotification;
  createCpvJobWaitingFirstApproverNotification = createCpvJobWaitingFirstApproverNotification;
  createCpvJobWaitingSecondApproverNotification = createCpvJobWaitingSecondApproverNotification;
  createCpvJobWaitingThirdApproverNotification = createCpvJobWaitingThirdApproverNotification;
  createCpvRejectedByFirstApproverNotification = createCpvRejectedByFirstApproverNotification;
  createCpvRejectedBySecondApproverNotification = createCpvRejectedBySecondApproverNotification;
  createCpvRejectedByThirdApproverNotification = createCpvRejectedByThirdApproverNotification;

  // Job Related
  jobHandlers = {
    appendJobStatusLog: (jobId: string, status: JobStatus) =>
      this.appendJobStatusLog(jobId, status),
    autoCreateFirstBillingRequestOnJobStatusChange: (jobId: string) =>
      this.autoCreateFirstBillingRequestOnJobStatusChange(jobId),
    autoCreateRemainingBillingRequest: (data: Job) => this.autoCreateRemainingBillingRequest(data),
    autoCreateRemainingBillingRequestOnJobStatusChange: (
      updatedByUserId: string,
      code: string,
      Contacts: Contact[],
      defaultBillingLanguage: Language,
      remainingJobFees: { id: string }[],
    ) =>
      this.autoCreateRemainingBillingRequestOnJobStatusChange(
        updatedByUserId,
        code,
        Contacts,
        defaultBillingLanguage,
        remainingJobFees,
      ),
    changeFolderName: (oldFolderInfo: FolderNameBaseInfo, newFolderName: string) =>
      this.changeFolderName(oldFolderInfo, newFolderName),
    createJobRabbitMQ: (data: Job) => this.createJobRabbitMQ(data),
    getStatusOnJobUpdateWithStatusUnchange: (oldData: Job, data: Job) =>
      this.getStatusOnJobUpdateWithStatusUnchange(oldData, data),
    initJobStatus: (data: Job) => this.initJobStatus(data),
    jobEndRabbitMQ: (data: Job) => this.jobEndRabbitMQ(data),
    moveCompletedFolder: (oldFolderInfo: FolderNameBaseInfo) =>
      this.moveCompletedFolder(oldFolderInfo),
    moveJobFolderOnJobEnd: (status: JobStatus, oldFolderInfo: FolderNameBaseInfo) =>
      this.moveJobFolderOnJobEnd(status, oldFolderInfo),
    moveTerminatedFolder: (oldFolderInfo: FolderNameBaseInfo) =>
      this.moveTerminatedFolder(oldFolderInfo),
    onFinalSignedReportUpload: (jobId: string) => this.onFinalSignedReportUpload(jobId),
    updateBillingRequestAmountOnVatChange: (jobId: string, vatValue: number) =>
      this.updateBillingRequestAmountOnVatChange(jobId, vatValue),
    notificationHandlers: {
      onJobEventStatusNotification: (data: Job, oldData: Job) =>
        this.onJobEventStatusNotification(data, oldData),
      createToBeClosedAdminNotification: (data: Job) =>
        this.createToBeClosedAdminNotification(data),
      createToBeClosedMicNotification: (data: Job) => this.createToBeClosedMicNotification(data),
      createRejectedClosingNotification: (data: Job) =>
        this.createRejectedClosingNotification(data),
      createClosedOrTerminatedNotification: (data: Job) =>
        this.createClosedOrTerminatedNotification(data),
      createFinanceCheckedNotification: (
        data: Job,
        isChangeFromCPVAppliedWaitThirdApprove: boolean,
      ) => this.createFinanceCheckedNotification(data, isChangeFromCPVAppliedWaitThirdApprove),
      createCpvJobWaitingFirstApproverNotification: (data: Job) =>
        this.createCpvJobWaitingFirstApproverNotification(data),
      createCpvJobWaitingSecondApproverNotification: (data: Job) =>
        this.createCpvJobWaitingSecondApproverNotification(data),
      createCpvJobWaitingThirdApproverNotification: (data: Job) =>
        this.createCpvJobWaitingThirdApproverNotification(data),
      createCpvRejectedByFirstApproverNotification: (data: Job) =>
        this.createCpvRejectedByFirstApproverNotification(data),
      createCpvRejectedBySecondApproverNotification: (data: Job) =>
        this.createCpvRejectedBySecondApproverNotification(data),
      createCpvRejectedByThirdApproverNotification: (data: Job) =>
        this.createCpvRejectedByThirdApproverNotification(data),
    },
  };

  onAddJobMember = onAddJobMember;
  onRemoveJobMember = onRemoveJobMember;
  onUpdateJobMember = onUpdateJobMember;

  // Job Members
  jobMemberHandlers = {
    onAddJobMember: (
      email: string,
      jobId: string,
      jobCode: string,
      proposedHours: number,
      folderInfo: FolderNameBaseInfo,
    ) => this.onAddJobMember(email, jobId, jobCode, proposedHours, folderInfo),
    onRemoveJobMember: (
      email: string,
      jobId: string,
      jobCode: string,
      folderInfo: FolderNameBaseInfo,
    ) => this.onRemoveJobMember(email, jobId, jobCode, folderInfo),
    onUpdateJobMember: (
      oldEmail: string,
      newEmail: string,
      jobId: string,
      jobCode: string,
      proposedHours: number,
      folderInfo: FolderNameBaseInfo,
    ) => this.onUpdateJobMember(oldEmail, newEmail, jobId, jobCode, proposedHours, folderInfo),
  };

  onAddJobMic = onAddJobMic;
  onRemoveJobMic = onRemoveJobMic;
  onUpdateJobMic = onUpdateJobMic;

  // Job Mics
  jobMicHandlers = {
    onAddJobMic: (
      email: string,
      jobId: string,
      jobCode: string,
      proposedHours: number,
      folderInfo: FolderNameBaseInfo,
    ) => this.onAddJobMic(email, jobId, jobCode, proposedHours, folderInfo),
    onRemoveJobMic: (
      email: string,
      jobId: string,
      jobCode: string,
      folderInfo: FolderNameBaseInfo,
    ) => this.onRemoveJobMic(email, jobId, jobCode, folderInfo),
    onUpdateJobMic: (
      oldEmail: string,
      newEmail: string,
      jobId: string,
      jobCode: string,
      proposedHours: number,
      folderInfo: FolderNameBaseInfo,
    ) => this.onUpdateJobMic(oldEmail, newEmail, jobId, jobCode, proposedHours, folderInfo),
  };

  updateBillingRequestAmountOnJobFeeChange = updateBillingRequestAmountOnJobFeeChange;

  // Job Fees
  jobFeeHandlers = {
    updateBillingRequestAmountOnJobFeeChange: (
      oldBillingRequestId: string,
      newBillingRequestId: string,
    ) => this.updateBillingRequestAmountOnJobFeeChange(oldBillingRequestId, newBillingRequestId),
  };

  autoCreateCommentOnJobFileChanged = autoCreateCommentOnJobFileChanged;
  removeUnlinkedFileOnFilePathChange = removeUnlinkedFileOnFilePathChange;

  // File Related
  fileHandlers = {
    autoCreateCommentOnJobFileChanged: (fileId: string) =>
      this.autoCreateCommentOnJobFileChanged(fileId),
    removeUnlinkedFileOnFilePathChange: (filePath: string) =>
      this.removeUnlinkedFileOnFilePathChange(filePath),
  };

  createNotificationOnDisbursementStatusChange = createNotificationOnDisbursementStatusChange;
  onJobDisbursementCapacityDefaultChanged = onJobDisbursementCapacityDefaultChanged;
  updateEngagementLetterDisbursementsToJobDisbursements =
    updateEngagementLetterDisbursementsToJobDisbursements;

  getDisbursementWithEngagementLetterMicAndJobMics =
    getDisbursementWithEngagementLetterMicAndJobMics;

  // Disbursement Related
  disbursementHandlers = {
    createNotificationOnDisbursementStatusChange: (payload: MessagePayload<Disbursement>) =>
      this.createNotificationOnDisbursementStatusChange(payload),
    onJobDisbursementCapacityDefaultChanged: (jobId: string) =>
      this.onJobDisbursementCapacityDefaultChanged(jobId),
    updateEngagementLetterDisbursementsToJobDisbursements: (elRefCode: string, jobId: string) =>
      this.updateEngagementLetterDisbursementsToJobDisbursements(elRefCode, jobId),
    getDisbursementWithEngagementLetterMicAndJobMics: (disbursement: Disbursement) =>
      this.getDisbursementWithEngagementLetterMicAndJobMics(disbursement),
  };

  uploadEmployeeOnInsertUser = uploadEmployeeOnInsertUser;
  removeEmployeeOnUpdateUser = removeEmployeeOnUpdateUser;

  // User Related
  userHandlers = {
    uploadEmployeeOnInsertUser: () => this.uploadEmployeeOnInsertUser(),
    removeEmployeeOnUpdateUser: (email: string) => this.removeEmployeeOnUpdateUser(email),
  };

  onInsertUberTripRecord = onInsertUberTripRecord;
  onUpdateUberTripRecord = onUpdateUberTripRecord;
  removeExpenseCodesFromJobCode = removeExpenseCodesFromJobCode;
  saveExpenseCodesFromJobCode = saveExpenseCodesFromJobCode;
  validateExpenseCode = validateExpenseCode;
  validateJob = validateJob;
  validateInternalJob = validateInternalJob;
  changeUberTripRecordsStatus = changeUberTripRecordsStatus;
  changeUberTripRecordsStatusResubmit = changeUberTripRecordsStatusResubmit;

  // Uber Trip Records
  uberTripRecordHandlers = {
    onInsertUberTripRecord: (tripRecordId: string) => this.onInsertUberTripRecord(tripRecordId),
    onUpdateUberTripRecord: (
      tripRecordId: string,
      oldDisbursementClaimItemId: string,
      newDisbursementClaimItemId: string,
      status: UberTripRecordStatus,
    ) =>
      this.onUpdateUberTripRecord(
        tripRecordId,
        oldDisbursementClaimItemId,
        newDisbursementClaimItemId,
        status,
      ),
    removeExpenseCodesFromJobCode: (jobCode: string) => this.removeExpenseCodesFromJobCode(jobCode),
    saveExpenseCodesFromJobCode: (jobCode: string) => this.saveExpenseCodesFromJobCode(jobCode),
    validateExpenseCode: (uberTripRecordRaw: UberTripRecordRaw) =>
      this.validateExpenseCode(uberTripRecordRaw),
    validateJob: (
      exchangeRate: number,
      uberTripRecordRaw: UberTripRecordRaw,
      job: Awaited<ReturnType<typeof JobService.prototype.getJobWithInclude>>,
      disbursementExpenseCodes: string[],
      userEmail: string,
    ) =>
      this.validateJob(exchangeRate, uberTripRecordRaw, job, disbursementExpenseCodes, userEmail),
    validateInternalJob: (userEmail: string, internalJobCode: string) =>
      this.validateInternalJob(userEmail, internalJobCode),
    changeUberTripRecordsStatus: (
      tripRecordIds: string[],
      status: UberTripRecordStatus,
      remark: string | null = null,
    ) => this.changeUberTripRecordsStatus(tripRecordIds, status, remark),
    changeUberTripRecordsStatusResubmit: (oldData: Disbursement, tripRecordIds: string[]) =>
      this.changeUberTripRecordsStatusResubmit(oldData, tripRecordIds),
  };

  public readonly otDisbursementExpenseCodes: string[];
  public readonly jobProgram: string;

  /* eslint-disable no-useless-constructor,no-empty-function */
  constructor(
    public readonly invoiceService: InvoiceService,
    public readonly billingRequestService: BillingRequestService,
    public readonly disbursementService: DisbursementService,
    public readonly apiService: ApiService,
    public readonly rabbitMQService: RabbitMQService,
    public readonly utilsService: UtilsService,
    public readonly jobFolderPQueueService: JobFolderPQueue,
    public readonly userService: UserService,
    public readonly prismaService: PrismaService,
    public readonly configService: ConfigService<EnvironmentVariables>,
    public readonly groupedPermissionService: GroupedPermissionService,
    public readonly jobUtils: JobUtils,
    public readonly uberTripRecordService: UberTripRecordService,
    public readonly jobService: JobService,
    public readonly uberTripRecordRawService: UberTripRecordRawService,
    public readonly uberTripRecordProgramConfigService: UberTripRecordProgramConfigService,
    public readonly jobStatusLogService: JobStatusLogService,
    public readonly didiJobBudgetCenterService: DidiJobBudgetCenterService,
    @Inject(WINSTON_MODULE_PROVIDER) public readonly logger: WinstonLogger,
  ) {
    const uberConfig = configService.get("Uber", {
      infer: true,
    });
    this.otDisbursementExpenseCodes = uberConfig.otDisbursementExpenseCodes;
    this.jobProgram = uberConfig.jobProgram;
  }
  /* eslint-enable */

  domainAvaval = /@avaval.com/g;

  @OnEvent("BillingRecord")
  async onBillingRecordEvent(payload: MessagePayload<BillingRecord>) {
    const { action, data, oldData } = payload;
    const { billingRequestId, status } = data;

    switch (action) {
      case "INSERT": {
        await this.billingRecordHandlers.createInvoiceOnNewBillingRecord(billingRequestId);
        break;
      }
      case "UPDATE": {
        if (oldData?.invoicePdfFileId === null && data.invoicePdfFileId) {
          this.billingRecordHandlers.uploadInvoiceToAccountFolder(data.invoicePdfFileId);
        }
        switch (status) {
          case BillingRecordStatus.Bad_Debt:
          case BillingRecordStatus.Cancel:
            await this.billingRecordHandlers.updateBillingRequestOnBillingRecordStatusBadDebtCancel(
              billingRequestId,
            );
            break;
          case BillingRecordStatus.Pending:
          case BillingRecordStatus.Bad_Debt_Recovered:
            await this.billingRecordHandlers.updateBillingRequestOnBillingRecordStatusPendingBadDebtRecovered(
              billingRequestId,
            );
            break;
          case BillingRecordStatus.Settled:
            await this.billingRecordHandlers.createInvoiceOnAllBillingSettled(billingRequestId);
            break;
          default:
            break;
        }
        break;
      }
      default: {
        break;
      }
    }
  }

  @OnEvent("BillingRequest")
  async onBillingRequestEvent(payload: MessagePayload<BillingRequest>) {
    const { action, oldData, data } = payload;

    switch (action) {
      case "DELETE": {
        return;
      }
      case "INSERT": {
        await this.billingRequestHandlers.createNotificationOnNewBillingRequest(
          data.jobId,
          data.code,
        );
        break;
      }
      case "UPDATE": {
        if (oldData?.billingAmountForDisbursement !== data?.billingAmountForDisbursement) {
          await this.billingRequestHandlers.updateBillingAmountOnBillingAmountForDisbursementChange(
            oldData.id,
            oldData.jobId,
            oldData.billingAmountForDisbursement || 0,
            data.billingAmountForDisbursement || 0,
          );
        }

        if (
          data.isFinal &&
          data.status === BillingRequestStatus.Approved &&
          oldData?.status !== BillingRequestStatus.Approved
        ) {
          await this.billingRequestHandlers.updateDisbursmentCapOnFinalBillingRequestCreated(
            data.id,
          );
        }
        break;
      }
      default: {
        break;
      }
    }
  }

  @OnEvent("Disbursement")
  async onDisbursementEvent(payload: MessagePayload<Disbursement>) {
    const { action, data, oldData } = payload;
    switch (action) {
      case "UPDATE":
      case "INSERT": {
        if (data.status !== oldData?.status) {
          await this.disbursementHandlers.createNotificationOnDisbursementStatusChange(payload);
        }
        break;
      }
      default: {
        break;
      }
    }
  }

  @OnEvent("File")
  async onFileEvent(payload: MessagePayload<File>) {
    const { action, data, oldData } = payload;
    switch (action) {
      case "INSERT": {
        await this.fileHandlers.autoCreateCommentOnJobFileChanged(data.id);
        break;
      }
      case "UPDATE": {
        await this.fileHandlers.autoCreateCommentOnJobFileChanged(data.id);
        if (oldData?.path !== data?.path) {
          await this.fileHandlers.removeUnlinkedFileOnFilePathChange(oldData?.path);
        }
        break;
      }
      default: {
        break;
      }
    }
  }

  @OnEvent("Job")
  async onJobEvent(payload: MessagePayload<Job>) {
    const { action, data, oldData } = payload;
    const { elRefCode, id: jobId } = data;
    switch (action) {
      case "DELETE": {
        await this.uberTripRecordHandlers.removeExpenseCodesFromJobCode(data.code);
        break;
      }
      case "INSERT": {
        await this.jobHandlers.createJobRabbitMQ(data);
        await this.disbursementHandlers.updateEngagementLetterDisbursementsToJobDisbursements(
          elRefCode,
          jobId,
        );

        await this.jobHandlers.initJobStatus(data);
        await this.uberTripRecordHandlers.saveExpenseCodesFromJobCode(data.code);

        await this.jobHandlers.notificationHandlers.onJobEventStatusNotification(data, oldData);
        await this.didiJobBudgetCenterService.createJobBudgetCenter(data.code);
        break;
      }
      case "UPDATE":
        {
          // handle on vat value change
          const hasVatValueChanged = oldData.vatValue !== data.vatValue;
          const hasVatInclusiveChanged = oldData.isVatInclusive !== data.isVatInclusive;
          if (hasVatValueChanged || hasVatInclusiveChanged) {
            await this.jobHandlers.updateBillingRequestAmountOnVatChange(jobId, data.vatValue);
          }

          // handle on final signed report upload
          if (!oldData.finalSignedReportId && data.finalSignedReportId) {
            if (beforePendingToCloseStatus.includes(oldData.status)) {
              await this.jobHandlers.onFinalSignedReportUpload(data.id);
            }
          }

          // handle on job folder
          const oldFolderInfo: FolderNameBaseInfo = getFolderNameBaseInfo(oldData);
          const newFolderInfo: FolderNameBaseInfo = getFolderNameBaseInfo(data);
          if (oldFolderInfo.folderName !== newFolderInfo.folderName) {
            await this.jobHandlers.changeFolderName(oldFolderInfo, newFolderInfo.folderName);
            await this.didiJobBudgetCenterService.updateJobBudgetCenterName(
              data.code,
              oldFolderInfo.folderName,
              newFolderInfo.folderName,
            );
          }

          if (data.status === JobStatus.Finance_Checked) {
            // handle on disbursement capacity default change
            if (
              oldData.isDisbursementCapacityDefault !== data.isDisbursementCapacityDefault &&
              data.isDisbursementCapacityDefault
            ) {
              await this.disbursementHandlers.onJobDisbursementCapacityDefaultChanged(data.id);
            }

            // auto create first billing request
            if (!data.noNeedAutoGenerateFirstBilling) {
              await this.jobHandlers.autoCreateFirstBillingRequestOnJobStatusChange(data.id);
            }
          }

          if (data.status !== oldData?.status) {
            switch (data.status) {
              case JobStatus.Pending_To_Close:
                // auto create remaining billing request
                await this.jobHandlers.autoCreateRemainingBillingRequest(data);

                await this.uberTripRecordHandlers.removeExpenseCodesFromJobCode(data.code);
                await this.updateLastBillingRequestisFinalWhenPendingToClose(data.id);
                break;
              case JobStatus.Finance_Checked:
                await this.disbursementHandlers.onJobDisbursementCapacityDefaultChanged(data.id);
                break;
              default:
                if (isJobEnded(data.status)) {
                  await this.jobHandlers.moveJobFolderOnJobEnd(data.status, newFolderInfo);
                  await this.jobHandlers.jobEndRabbitMQ(data);
                }
                break;
            }
            await this.jobHandlers.appendJobStatusLog(data.id, data.status);

            await this.jobHandlers.notificationHandlers.onJobEventStatusNotification(data, oldData);
            if (data.status === JobStatus.To_Be_Closed_MIC) {
              await this.didiJobBudgetCenterService.closeJobBudgetCenter(data.code);
            }
          } else {
            const newStatus = this.jobHandlers.getStatusOnJobUpdateWithStatusUnchange(
              oldData,
              data,
            );
            if (newStatus !== data.status) {
              await this.jobService.updateStatus(newStatus, { id: data.id });
            }
          }
        }
        break;
      default: {
        break;
      }
    }
  }

  @OnEvent("JobClosing")
  async onJobClosingEvent(payload: MessagePayload<JobClosing>) {
    const { action, data } = payload;

    switch (action) {
      case "INSERT": {
        const job = await this.prismaService.job.findUnique({ where: { jobClosingId: data.id } });
        await this.jobService.updateStatus(JobStatus.To_Be_Closed_MIC, { id: job.id });
        break;
      }
      default: {
        break;
      }
    }
  }

  @OnEvent("JobFee")
  async onJobFeeEvent(payload: MessagePayload<JobFee>) {
    const { action, data, oldData } = payload;

    switch (action) {
      case "UPDATE": {
        if (oldData?.billingRequestId && oldData.amount !== data.amount) {
          await this.jobFeeHandlers.updateBillingRequestAmountOnJobFeeChange(
            oldData.billingRequestId,
            data.billingRequestId,
          );
        }
        // will not update job status only when billing request is created
        const modifiedKeys = lodash.filter(lodash.keys(data), (key) => data[key] !== oldData[key]);
        if (modifiedKeys.length === 1 && modifiedKeys.includes("billingRequestId")) return;
        break;
      }
      default: {
        break;
      }
    }

    const validData = action === "DELETE" ? oldData : data;
    const job = await this.jobService.getJobWithInclude({
      id: validData.jobId,
    });
    if (job.status === JobStatus.Finance_Checked) {
      await this.jobService.updateStatus(JobStatus.Pending, { id: validData.jobId });
    }
  }

  @OnEvent("JobMember")
  async onJobMemberEvent(payload: MessagePayload<JobMember>) {
    const payloadString = util.inspect(payload, { depth: null });
    this.logger.log({
      message: payloadString,
      context: "onJobMemberEventPermissionUpdate",
      level: "info",
    });

    const { data, action, oldData } = payload;
    const jobId = action !== "DELETE" ? data.jobId : oldData.jobId;

    const job = await this.jobService.getJobWithInclude({ id: jobId });

    const { code: jobCode, status } = job;
    if (isJobEnded(status)) return;
    const folderInfo: FolderNameBaseInfo = getFolderNameBaseInfo(job);

    switch (action) {
      case "DELETE": {
        await this.jobMemberHandlers.onRemoveJobMember(oldData.email, jobId, jobCode, folderInfo);
        break;
      }
      case "INSERT": {
        await this.jobMemberHandlers.onAddJobMember(
          data.email,
          jobId,
          jobCode,
          data.proposedHours,
          folderInfo,
        );
        await this.didiJobBudgetCenterService.updateJobBudgetCenterMembers(jobCode, data.email);
        break;
      }
      case "UPDATE": {
        await this.jobMemberHandlers.onUpdateJobMember(
          oldData.email,
          data.email,
          jobId,
          jobCode,
          data.proposedHours,
          folderInfo,
        );
        break;
      }
      default: {
        break;
      }
    }

    await this.uberTripRecordHandlers.saveExpenseCodesFromJobCode(job.code);
  }

  @OnEvent("JobMic")
  async onJobMicEvent(payload: MessagePayload<JobMic>) {
    const payloadString = util.inspect(payload, { depth: null });
    this.logger.log({
      message: payloadString,
      context: "onJobMemberEventPermissionUpdate",
      level: "info",
    });

    const { data, action, oldData } = payload;
    const jobId = action !== "DELETE" ? data.jobId : oldData.jobId;

    const job = await this.jobService.getJobWithInclude({ id: jobId });

    const { code: jobCode, status } = job;
    if (isJobEnded(status)) return;
    const folderInfo: FolderNameBaseInfo = getFolderNameBaseInfo(job);

    switch (action) {
      case "DELETE": {
        await this.jobMicHandlers.onRemoveJobMic(oldData.email, jobId, jobCode, folderInfo);
        break;
      }
      case "INSERT": {
        await this.jobMicHandlers.onAddJobMic(
          data.email,
          jobId,
          jobCode,
          data.proposedHours,
          folderInfo,
        );
        await this.didiJobBudgetCenterService.updateJobBudgetCenterMembers(jobCode, data.email);
        break;
      }
      case "UPDATE": {
        await this.jobMicHandlers.onUpdateJobMic(
          oldData.email,
          data.email,
          jobId,
          jobCode,
          data.proposedHours,
          folderInfo,
        );
        break;
      }
      default: {
        break;
      }
    }

    await this.uberTripRecordHandlers.saveExpenseCodesFromJobCode(job.code);
  }

  @OnEvent("Receipt")
  async onReceiptEvent(payload: MessagePayload<Receipt>) {
    const { data } = payload;
    await this.billingRecordHandlers.updateBillingRequestAmountOnReceiptChange(
      data.billingRequestId,
    );
  }

  @OnEvent("UberTripRecord")
  async onUberTripRecordEvent(payload: MessagePayload<UberTripRecord>) {
    const { action, data, oldData } = payload;

    switch (action) {
      case "INSERT": {
        await this.uberTripRecordHandlers.onInsertUberTripRecord(data.id);
        break;
      }
      case "UPDATE": {
        await this.uberTripRecordHandlers.onUpdateUberTripRecord(
          data.id,
          oldData.disbursementClaimItemId,
          data.disbursementClaimItemId,
          data.status,
        );
        break;
      }
      default: {
        break;
      }
    }
  }

  @OnEvent("User")
  async onUserEvent(payload: MessagePayload<User>) {
    const { action, data, oldData } = payload;
    switch (action) {
      case "INSERT": {
        await this.userHandlers.uploadEmployeeOnInsertUser();
        break;
      }
      case "UPDATE": {
        if (data.employmentStatus === EmploymentStatus.Terminated) {
          await this.userHandlers.removeEmployeeOnUpdateUser(data.email);
        }
        break;
      }
      case "DELETE": {
        await this.userHandlers.removeEmployeeOnUpdateUser(oldData.email);
        break;
      }
      default: {
        break;
      }
    }
  }
}
