-- CreateEnum
CREATE TYPE "JobProgress" AS ENUM ('Proposal_Stage', 'Acceptance_by_Client', 'Draft_Result_Circulated', 'Queries_from_Management_or_Auditors', 'Draft_Report_Circulated', 'Final_Report_Signed');

-- CreateEnum
CREATE TYPE "JobStatus" AS ENUM ('Pending', 'Staff_Amend', 'Finance_Checked', 'Pending_To_Close', 'To_Be_Closed_Admin', 'To_Be_Closed_MIC', 'Rejected_Closing', 'Terminated', 'Closed');

-- CreateEnum
CREATE TYPE "CompanyName" AS ENUM ('HKVAL', 'SHVAL', 'BJVAL', 'RAL_IC', 'RAL_ESG', 'CPV_AES', 'CPV_VS', 'SZVAL', 'CORP', 'HZVAL');

-- CreateEnum
CREATE TYPE "RecurrenceStatus" AS ENUM ('ONE_OFF', 'RECURRING');

-- CreateEnum
CREATE TYPE "Currency" AS ENUM ('HKD', 'CNY', 'EUR', 'USD', 'JPY', 'SGD', 'AUD', 'ZWL', 'GBP', 'CAD', 'CHF', 'NZD', 'SEK', 'KRW', 'INR', 'RUB', 'TWD', 'THB', 'IDR');

-- CreateEnum
CREATE TYPE "BillingRecordStatus" AS ENUM ('Pending', 'Settled', 'Cancel', 'Bad_Debt', 'Bad_Debt_Recovered');

-- CreateEnum
CREATE TYPE "Language" AS ENUM ('EN', 'ZH_HK', 'ZH_CN');

-- CreateEnum
CREATE TYPE "DisbursementPurpose" AS ENUM ('Client_Project', 'Internal_Project', 'Office_Admin', 'Marketing_Event', 'BD', 'Staff_Claim', 'Proposal');

-- CreateEnum
CREATE TYPE "DisbursementExpenseCategory" AS ENUM ('Project', 'General');

-- CreateEnum
CREATE TYPE "BillingRequestStatus" AS ENUM ('Pending', 'Rejected', 'Approved');

-- CreateEnum
CREATE TYPE "DisbursementStatus" AS ENUM ('Pending_Mic', 'Pending_MD', 'Pending_Fin', 'Staff_Amend', 'Approved', 'Settled');

-- CreateEnum
CREATE TYPE "ApprovalType" AS ENUM ('FIN', 'MIC', 'MD');

-- CreateEnum
CREATE TYPE "ApprovalStatus" AS ENUM ('Pending', 'Rejected', 'Approved');

-- CreateEnum
CREATE TYPE "ApprovalStep" AS ENUM ('First', 'Second');

-- CreateEnum
CREATE TYPE "JobClosingStage" AS ENUM ('Staff', 'Admin', 'MIC', 'SETTLED');

-- CreateEnum
CREATE TYPE "JobCloseType" AS ENUM ('TERMINATE', 'CLOSE');

-- CreateEnum
CREATE TYPE "NoDraftNotificationType" AS ENUM ('Admin', 'Member');

-- CreateEnum
CREATE TYPE "JobType" AS ENUM ('HK_BV', 'HK_FA', 'SH_BV', 'SH_FA', 'BJ_BV', 'BJ_FA', 'BJ_VS', 'BJ_AES', 'HK_IC', 'HK_ESG', 'HK_CP', 'SZ_BV', 'SZ_FA', 'SZ_IC', 'SZ_ESG', 'HZ_BV', 'HZ_FA');

-- CreateTable
CREATE TABLE "BillingRequest" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "status" "BillingRequestStatus" NOT NULL DEFAULT 'Pending',
    "jobId" TEXT NOT NULL,
    "isDraft" BOOLEAN NOT NULL,
    "isFinal" BOOLEAN NOT NULL,
    "invoiceNo" TEXT,
    "language" "Language" NOT NULL,
    "remark" TEXT,
    "disbursementDescriptions" TEXT[],
    "billingAmountForDisbursement" DOUBLE PRECISION,
    "currencyChange" "Currency",
    "issueTaxInvoice" BOOLEAN NOT NULL DEFAULT true,
    "createdByUserEmail" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "amount" DOUBLE PRECISION,
    "outstandingAmount" DOUBLE PRECISION,
    "financialYearStart" TIMESTAMP(3),
    "financialYearEnd" TIMESTAMP(3),
    "contactPerson" TEXT NOT NULL,
    "contactNo" TEXT NOT NULL,
    "billingAddress" TEXT NOT NULL,
    "updatedByUserEmail" TEXT NOT NULL,

    CONSTRAINT "BillingRequest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BillingRecord" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "status" "BillingRecordStatus" NOT NULL DEFAULT 'Pending',
    "badDebtAmount" DOUBLE PRECISION,
    "badDebtDate" TIMESTAMP(3),
    "billingRequestId" TEXT NOT NULL,
    "invoicePdfFileId" TEXT,
    "invoiceExcelFileId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BillingRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Receipt" (
    "id" TEXT NOT NULL,
    "receiptNo" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "bankName" TEXT NOT NULL,
    "remarks" TEXT,
    "bankChargeAmount" DOUBLE PRECISION NOT NULL,
    "chequeNo" TEXT NOT NULL,
    "billingRequestId" TEXT NOT NULL,
    "createdByUserEmail" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Receipt_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Disbursement" (
    "id" TEXT NOT NULL,
    "status" "DisbursementStatus" NOT NULL,
    "applicantEmail" TEXT NOT NULL,
    "claimByAdmin" BOOLEAN NOT NULL,
    "travelRecord" TEXT,
    "purpose" "DisbursementPurpose" NOT NULL,
    "billingRequestId" TEXT,
    "jobId" TEXT,
    "internalJobCode" TEXT,
    "proposalCode" TEXT,
    "proposalMicId" TEXT,
    "description" TEXT,
    "basicRemark" TEXT,
    "attachmentId" TEXT NOT NULL,
    "refNo" SERIAL NOT NULL,
    "localCurrency" TEXT NOT NULL,
    "total" DOUBLE PRECISION NOT NULL,
    "createdByUserEmail" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Disbursement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JobFee" (
    "id" TEXT NOT NULL,
    "billingStage" INTEGER NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "billingRequestId" TEXT,
    "jobId" TEXT NOT NULL,

    CONSTRAINT "JobFee_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ClaimItem" (
    "id" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "description" TEXT,
    "foreignCurrency" TEXT NOT NULL,
    "foreignAmount" DOUBLE PRECISION NOT NULL,
    "exchangeRate" DOUBLE PRECISION NOT NULL,
    "disbursementId" TEXT NOT NULL,
    "disbursementExpenseId" TEXT NOT NULL,

    CONSTRAINT "ClaimItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "File" (
    "id" TEXT NOT NULL,
    "filename" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,

    CONSTRAINT "File_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Job" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "status" "JobStatus" NOT NULL DEFAULT 'Pending',
    "progress" "JobProgress" NOT NULL DEFAULT 'Proposal_Stage',
    "proposalCode" TEXT NOT NULL,
    "folderName" TEXT NOT NULL,
    "type" "JobType" NOT NULL,
    "companyName" "CompanyName",
    "defaultBillingLanguage" "Language" NOT NULL,
    "recurrence" "RecurrenceStatus",
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "proposalFileId" TEXT,
    "royaltyRatingSupportId" TEXT,
    "draftReportId" TEXT,
    "draftModelId" TEXT,
    "finalSignedReportId" TEXT,
    "finalExcelModelId" TEXT,
    "closingInputFormId" TEXT,
    "proposalSignDate" TIMESTAMP(3),
    "internalDeadLine" TIMESTAMP(3),
    "description" TEXT NOT NULL,
    "engagementPartyCode" TEXT NOT NULL,
    "engagementPartyName" TEXT NOT NULL,
    "engagementPartyIsGovOwned" BOOLEAN NOT NULL,
    "engagementPartyCategory" TEXT NOT NULL,
    "engagementPartyReportingGaap" TEXT NOT NULL,
    "engagementPartyIndustry" TEXT NOT NULL,
    "engagementPartyStockCode" TEXT NOT NULL,
    "engagementPartyAuditor" TEXT NOT NULL,
    "currency" "Currency" NOT NULL,
    "isVatInclusive" BOOLEAN NOT NULL,
    "vatValue" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "isDisbursementInclusive" BOOLEAN NOT NULL,
    "disbursementCapacity" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "isLegalOrRegulatoryActions" BOOLEAN NOT NULL,
    "isFeeCharged" BOOLEAN NOT NULL,
    "isBenefitConflict" BOOLEAN NOT NULL,
    "isAcceptUndueHospitality" BOOLEAN NOT NULL,
    "isLitigationTeamClient" BOOLEAN NOT NULL,
    "isRelationTeamClient" BOOLEAN NOT NULL,
    "isIndicationsNotEnoughResource" BOOLEAN NOT NULL,
    "isBadClient" BOOLEAN NOT NULL,
    "isAttention" BOOLEAN NOT NULL,
    "isIndependenceAffected" BOOLEAN NOT NULL,
    "isPotentialConflicts" BOOLEAN NOT NULL,
    "isReputationAffect" BOOLEAN NOT NULL,
    "isResourceRequirements" BOOLEAN NOT NULL,
    "isSufficientResources" BOOLEAN NOT NULL,
    "isLocked" BOOLEAN NOT NULL,
    "createdByUserEmail" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedByUserEmail" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "jobClosingId" TEXT,
    "isNoDraft" BOOLEAN NOT NULL DEFAULT false,
    "noDraftNotificationsCreatedAt" TIMESTAMP(3),

    CONSTRAINT "Job_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NoDraftNotification" (
    "id" TEXT NOT NULL,
    "type" "NoDraftNotificationType" NOT NULL,
    "notificationId" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "jobId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "clearedAt" TIMESTAMP(3),

    CONSTRAINT "NoDraftNotification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ScopeOfWork" (
    "id" TEXT NOT NULL,
    "code" TEXT,
    "purposes" TEXT[],
    "descriptionOfEngagements" TEXT[],
    "jobId" TEXT NOT NULL,

    CONSTRAINT "ScopeOfWork_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "hourlyRate" INTEGER NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Contact" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "isMainContact" BOOLEAN NOT NULL,
    "isBillingContact" BOOLEAN NOT NULL,
    "jobId" TEXT,

    CONSTRAINT "Contact_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JobMember" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "hourlyRate" INTEGER NOT NULL,
    "proposedHours" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "jobId" TEXT NOT NULL,

    CONSTRAINT "JobMember_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JobMic" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "isPrimary" BOOLEAN NOT NULL DEFAULT false,
    "hourlyRate" INTEGER NOT NULL,
    "proposedHours" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "allocation" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "jobId" TEXT NOT NULL,

    CONSTRAINT "JobMic_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JobComment" (
    "id" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "userEmail" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "jobId" TEXT NOT NULL,

    CONSTRAINT "JobComment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JobClosing" (
    "id" TEXT NOT NULL,
    "stage" "JobClosingStage" NOT NULL DEFAULT 'Staff',
    "type" "JobCloseType" NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "createdById" TEXT NOT NULL,
    "updatedById" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "terminationReason" TEXT,

    CONSTRAINT "JobClosing_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JobClosingApproval" (
    "id" TEXT NOT NULL,
    "approverEmail" TEXT,
    "status" "ApprovalStatus" NOT NULL DEFAULT 'Pending',
    "approvedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "step" "ApprovalStep" NOT NULL,
    "jobClosingId" TEXT,

    CONSTRAINT "JobClosingApproval_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BillingRequestApproval" (
    "id" TEXT NOT NULL,
    "approverEmail" TEXT,
    "status" "ApprovalStatus" NOT NULL DEFAULT 'Pending',
    "remark" TEXT,
    "approvedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "billingRequestId" TEXT,

    CONSTRAINT "BillingRequestApproval_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DisbursementApproval" (
    "id" TEXT NOT NULL,
    "type" "ApprovalType" NOT NULL,
    "approverEmail" TEXT,
    "status" "ApprovalStatus" NOT NULL DEFAULT 'Pending',
    "remark" TEXT,
    "disbursementId" TEXT,
    "step" "ApprovalStep" NOT NULL,
    "approvedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DisbursementApproval_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FinancialYearPeriod" (
    "id" TEXT NOT NULL,
    "startMonth" INTEGER NOT NULL,
    "startDay" INTEGER NOT NULL,
    "endMonth" INTEGER NOT NULL,
    "endDay" INTEGER NOT NULL,

    CONSTRAINT "FinancialYearPeriod_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DisbursementExpense" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "category" "DisbursementExpenseCategory" NOT NULL,

    CONSTRAINT "DisbursementExpense_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DateRange" (
    "id" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "scopeOfWorkId" TEXT,

    CONSTRAINT "DateRange_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "BillingRequest_code_key" ON "BillingRequest"("code");

-- CreateIndex
CREATE UNIQUE INDEX "BillingRequest_invoiceNo_key" ON "BillingRequest"("invoiceNo");

-- CreateIndex
CREATE UNIQUE INDEX "BillingRecord_code_key" ON "BillingRecord"("code");

-- CreateIndex
CREATE UNIQUE INDEX "BillingRecord_billingRequestId_key" ON "BillingRecord"("billingRequestId");

-- CreateIndex
CREATE UNIQUE INDEX "BillingRecord_invoicePdfFileId_key" ON "BillingRecord"("invoicePdfFileId");

-- CreateIndex
CREATE UNIQUE INDEX "BillingRecord_invoiceExcelFileId_key" ON "BillingRecord"("invoiceExcelFileId");

-- CreateIndex
CREATE UNIQUE INDEX "Receipt_receiptNo_key" ON "Receipt"("receiptNo");

-- CreateIndex
CREATE UNIQUE INDEX "Disbursement_attachmentId_key" ON "Disbursement"("attachmentId");

-- CreateIndex
CREATE UNIQUE INDEX "Disbursement_refNo_key" ON "Disbursement"("refNo");

-- CreateIndex
CREATE UNIQUE INDEX "JobFee_jobId_billingStage_key" ON "JobFee"("jobId", "billingStage");

-- CreateIndex
CREATE UNIQUE INDEX "Job_code_key" ON "Job"("code");

-- CreateIndex
CREATE UNIQUE INDEX "Job_proposalCode_key" ON "Job"("proposalCode");

-- CreateIndex
CREATE UNIQUE INDEX "Job_proposalFileId_key" ON "Job"("proposalFileId");

-- CreateIndex
CREATE UNIQUE INDEX "Job_royaltyRatingSupportId_key" ON "Job"("royaltyRatingSupportId");

-- CreateIndex
CREATE UNIQUE INDEX "Job_draftReportId_key" ON "Job"("draftReportId");

-- CreateIndex
CREATE UNIQUE INDEX "Job_draftModelId_key" ON "Job"("draftModelId");

-- CreateIndex
CREATE UNIQUE INDEX "Job_finalSignedReportId_key" ON "Job"("finalSignedReportId");

-- CreateIndex
CREATE UNIQUE INDEX "Job_finalExcelModelId_key" ON "Job"("finalExcelModelId");

-- CreateIndex
CREATE UNIQUE INDEX "Job_closingInputFormId_key" ON "Job"("closingInputFormId");

-- CreateIndex
CREATE UNIQUE INDEX "Job_jobClosingId_key" ON "Job"("jobClosingId");

-- CreateIndex
CREATE UNIQUE INDEX "ScopeOfWork_code_key" ON "ScopeOfWork"("code");

-- CreateIndex
CREATE UNIQUE INDEX "User_code_key" ON "User"("code");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "JobClosingApproval_jobClosingId_step_key" ON "JobClosingApproval"("jobClosingId", "step");

-- CreateIndex
CREATE UNIQUE INDEX "DisbursementExpense_code_key" ON "DisbursementExpense"("code");

-- AddForeignKey
ALTER TABLE "BillingRequest" ADD CONSTRAINT "BillingRequest_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BillingRequest" ADD CONSTRAINT "BillingRequest_createdByUserEmail_fkey" FOREIGN KEY ("createdByUserEmail") REFERENCES "User"("email") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BillingRequest" ADD CONSTRAINT "BillingRequest_updatedByUserEmail_fkey" FOREIGN KEY ("updatedByUserEmail") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BillingRecord" ADD CONSTRAINT "BillingRecord_billingRequestId_fkey" FOREIGN KEY ("billingRequestId") REFERENCES "BillingRequest"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BillingRecord" ADD CONSTRAINT "BillingRecord_invoicePdfFileId_fkey" FOREIGN KEY ("invoicePdfFileId") REFERENCES "File"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BillingRecord" ADD CONSTRAINT "BillingRecord_invoiceExcelFileId_fkey" FOREIGN KEY ("invoiceExcelFileId") REFERENCES "File"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Receipt" ADD CONSTRAINT "Receipt_billingRequestId_fkey" FOREIGN KEY ("billingRequestId") REFERENCES "BillingRequest"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Receipt" ADD CONSTRAINT "Receipt_createdByUserEmail_fkey" FOREIGN KEY ("createdByUserEmail") REFERENCES "User"("email") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Disbursement" ADD CONSTRAINT "Disbursement_applicantEmail_fkey" FOREIGN KEY ("applicantEmail") REFERENCES "User"("email") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Disbursement" ADD CONSTRAINT "Disbursement_billingRequestId_fkey" FOREIGN KEY ("billingRequestId") REFERENCES "BillingRequest"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Disbursement" ADD CONSTRAINT "Disbursement_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Disbursement" ADD CONSTRAINT "Disbursement_proposalMicId_fkey" FOREIGN KEY ("proposalMicId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Disbursement" ADD CONSTRAINT "Disbursement_attachmentId_fkey" FOREIGN KEY ("attachmentId") REFERENCES "File"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Disbursement" ADD CONSTRAINT "Disbursement_createdByUserEmail_fkey" FOREIGN KEY ("createdByUserEmail") REFERENCES "User"("email") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobFee" ADD CONSTRAINT "JobFee_billingRequestId_fkey" FOREIGN KEY ("billingRequestId") REFERENCES "BillingRequest"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobFee" ADD CONSTRAINT "JobFee_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ClaimItem" ADD CONSTRAINT "ClaimItem_disbursementId_fkey" FOREIGN KEY ("disbursementId") REFERENCES "Disbursement"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ClaimItem" ADD CONSTRAINT "ClaimItem_disbursementExpenseId_fkey" FOREIGN KEY ("disbursementExpenseId") REFERENCES "DisbursementExpense"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_proposalFileId_fkey" FOREIGN KEY ("proposalFileId") REFERENCES "File"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_royaltyRatingSupportId_fkey" FOREIGN KEY ("royaltyRatingSupportId") REFERENCES "File"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_draftReportId_fkey" FOREIGN KEY ("draftReportId") REFERENCES "File"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_draftModelId_fkey" FOREIGN KEY ("draftModelId") REFERENCES "File"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_finalSignedReportId_fkey" FOREIGN KEY ("finalSignedReportId") REFERENCES "File"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_finalExcelModelId_fkey" FOREIGN KEY ("finalExcelModelId") REFERENCES "File"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_closingInputFormId_fkey" FOREIGN KEY ("closingInputFormId") REFERENCES "File"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_createdByUserEmail_fkey" FOREIGN KEY ("createdByUserEmail") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_updatedByUserEmail_fkey" FOREIGN KEY ("updatedByUserEmail") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_jobClosingId_fkey" FOREIGN KEY ("jobClosingId") REFERENCES "JobClosing"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NoDraftNotification" ADD CONSTRAINT "NoDraftNotification_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ScopeOfWork" ADD CONSTRAINT "ScopeOfWork_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Contact" ADD CONSTRAINT "Contact_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobMember" ADD CONSTRAINT "JobMember_email_fkey" FOREIGN KEY ("email") REFERENCES "User"("email") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobMember" ADD CONSTRAINT "JobMember_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobMic" ADD CONSTRAINT "JobMic_email_fkey" FOREIGN KEY ("email") REFERENCES "User"("email") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobMic" ADD CONSTRAINT "JobMic_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobComment" ADD CONSTRAINT "JobComment_userEmail_fkey" FOREIGN KEY ("userEmail") REFERENCES "User"("email") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobComment" ADD CONSTRAINT "JobComment_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosing" ADD CONSTRAINT "JobClosing_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosing" ADD CONSTRAINT "JobClosing_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingApproval" ADD CONSTRAINT "JobClosingApproval_approverEmail_fkey" FOREIGN KEY ("approverEmail") REFERENCES "User"("email") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingApproval" ADD CONSTRAINT "JobClosingApproval_jobClosingId_fkey" FOREIGN KEY ("jobClosingId") REFERENCES "JobClosing"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BillingRequestApproval" ADD CONSTRAINT "BillingRequestApproval_approverEmail_fkey" FOREIGN KEY ("approverEmail") REFERENCES "User"("email") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BillingRequestApproval" ADD CONSTRAINT "BillingRequestApproval_billingRequestId_fkey" FOREIGN KEY ("billingRequestId") REFERENCES "BillingRequest"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DisbursementApproval" ADD CONSTRAINT "DisbursementApproval_approverEmail_fkey" FOREIGN KEY ("approverEmail") REFERENCES "User"("email") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DisbursementApproval" ADD CONSTRAINT "DisbursementApproval_disbursementId_fkey" FOREIGN KEY ("disbursementId") REFERENCES "Disbursement"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DateRange" ADD CONSTRAINT "DateRange_scopeOfWorkId_fkey" FOREIGN KEY ("scopeOfWorkId") REFERENCES "ScopeOfWork"("id") ON DELETE SET NULL ON UPDATE CASCADE;
