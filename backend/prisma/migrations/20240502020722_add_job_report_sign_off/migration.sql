-- CreateEnum
CREATE TYPE "YesNoNA" AS ENUM ('Yes', 'No', 'NA');

-- CreateTable
CREATE TABLE "BvJobReportSignOff" (
    "id" TEXT NOT NULL,
    "hasEngagementAgreement" "YesNoNA" NOT NULL,
    "hasAddendum" "YesNoNA" NOT NULL,
    "hasNonDisclosureAgreement" "YesNoNA" NOT NULL,
    "hasManagementRepresentationLetter" "YesNoNA" NOT NULL,
    "hasConsentLetter" "YesNoNA" NOT NULL,
    "otherAgreements" TEXT,
    "hasInvoices" "YesNoNA" NOT NULL,
    "hasInformationRequestList" "YesNoNA" NOT NULL,
    "hasQuestionsList" "YesNoNA" NOT NULL,
    "otherCorrespondenceWithClient" TEXT,
    "hasAuditQueriesAndReplies" "YesNoNA" NOT NULL,
    "hasFinancialDueDiligenceQuestionsListAndReplies" "YesNoNA" NOT NULL,
    "hasHkexQueriesAndReplies" "YesNoNA" NOT NULL,
    "otherCorrespondenceWithOtherProfessionalParties" TEXT,
    "hasHistoricalFinancials" "YesNoNA" NOT NULL,
    "hasFinancialsDueDiligenceReport" "YesNoNA" NOT NULL,
    "hasFinancialProjections" "YesNoNA" NOT NULL,
    "hasSharePurchaseAgreements" "YesNoNA" NOT NULL,
    "hasShareholdersAgreements" "YesNoNA" NOT NULL,
    "hasMemorandumAndArticlesOfAssociation" "YesNoNA" NOT NULL,
    "otherAgreementsInformationProvidedByClient" TEXT,
    "hasCapTable" "YesNoNA" NOT NULL,
    "hasDetailsOfEsograntedAndSampleGrantLetter" "YesNoNA" NOT NULL,
    "hasModel" "YesNoNA" NOT NULL,
    "hasReport" "YesNoNA" NOT NULL,
    "hasWacc" "YesNoNA" NOT NULL,
    "hasMultipleAnalysis" "YesNoNA" NOT NULL,
    "hasCreditRating" "YesNoNA" NOT NULL,
    "hasBondYield" "YesNoNA" NOT NULL,
    "hasVolatility" "YesNoNA" NOT NULL,
    "hasRiskFreeRate" "YesNoNA" NOT NULL,
    "hasExchangeRate" "YesNoNA" NOT NULL,
    "hasComparableTransactionsResearch" "YesNoNA" NOT NULL,
    "hasRoyaltyRateResearch" "YesNoNA" NOT NULL,
    "otherSupporting" TEXT,
    "otherDocuments" TEXT,
    "jobId" TEXT NOT NULL,

    CONSTRAINT "BvJobReportSignOff_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CpvJobReportSignOff" (
    "id" TEXT NOT NULL,
    "hasEngagementAgreement" "YesNoNA" NOT NULL,
    "hasAddendum" "YesNoNA" NOT NULL,
    "hasNonDisclosureAgreement" "YesNoNA" NOT NULL,
    "hasEconomicBehaviorDocuments" "YesNoNA" NOT NULL,
    "hasLetterOfCommitmentFromTheEngagingParty" "YesNoNA" NOT NULL,
    "hasLetterOfCommitmentFromTheTarget" "YesNoNA" NOT NULL,
    "hasDescriptionAndElaborations" "YesNoNA" NOT NULL,
    "hasLetterOfStatementForIllustration" "YesNoNA" NOT NULL,
    "hasChinaAppraisalSocietyAcknowledgement" "YesNoNA" NOT NULL,
    "hasRegulatoryAuthoritiesAndStockExchangeQueriesAndReplies" "YesNoNA" NOT NULL,
    "hasWorkpaperAdministration" "YesNoNA" NOT NULL,
    "hasWorkpaperExecution" "YesNoNA" NOT NULL,
    "otherGeneralAdministration" TEXT,
    "hasInvoices" "YesNoNA" NOT NULL,
    "hasInformationRequestList" "YesNoNA" NOT NULL,
    "hasQuestionsList" "YesNoNA" NOT NULL,
    "otherCorrespondenceWithClient" TEXT,
    "hasAuditQueriesAndReplies" "YesNoNA" NOT NULL,
    "hasFinancialDueDiligenceQuestionsListAndReplies" "YesNoNA" NOT NULL,
    "otherCorrespondenceWithOtherProfessionalParties" TEXT,
    "hasrticlesOfAssociation" "YesNoNA" NOT NULL,
    "hasInvestmentAgreementOrSharePurchaseAgreement" "YesNoNA" NOT NULL,
    "hasShareholderStructure" "YesNoNA" NOT NULL,
    "hasAuditReport" "YesNoNA" NOT NULL,
    "hasHistoricalFinancials" "YesNoNA" NOT NULL,
    "hasDueDiligenceReports" "YesNoNA" NOT NULL,
    "hasFinancialProjections" "YesNoNA" NOT NULL,
    "hasSharePurchaseAgreements" "YesNoNA" NOT NULL,
    "hasShareholdersAgreements" "YesNoNA" NOT NULL,
    "hasMemorandumAndArticlesOfAssociation" "YesNoNA" NOT NULL,
    "otherAgreementsInformationProvidedByClient" TEXT,
    "hasCapTable" "YesNoNA" NOT NULL,
    "hasDetailsOfEsograntedAndSampleGrantLetter" "YesNoNA" NOT NULL,
    "hasOwnershipCertificates" "YesNoNA" NOT NULL,
    "hasPurchaseAgreementOrInvoice" "YesNoNA" NOT NULL,
    "hasModel" "YesNoNA" NOT NULL,
    "hasReport" "YesNoNA" NOT NULL,
    "hasWacc" "YesNoNA" NOT NULL,
    "hasMultipleAnalysis" "YesNoNA" NOT NULL,
    "hasCreditRating" "YesNoNA" NOT NULL,
    "hasBondYield" "YesNoNA" NOT NULL,
    "hasVolatility" "YesNoNA" NOT NULL,
    "hasRiskFreeRate" "YesNoNA" NOT NULL,
    "hasExchangeRate" "YesNoNA" NOT NULL,
    "hasComparableTransactionsResearch" "YesNoNA" NOT NULL,
    "hasRoyaltyRateResearch" "YesNoNA" NOT NULL,
    "hasConfirmationLetterBank" "YesNoNA" NOT NULL,
    "hasConfirmationLetterArApOrOpEtc" "YesNoNA" NOT NULL,
    "otherSupporting" TEXT,
    "otherDocuments" TEXT,
    "jobId" TEXT NOT NULL,

    CONSTRAINT "CpvJobReportSignOff_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "IcJobReportSignOff" (
    "id" TEXT NOT NULL,
    "hasEngagementAgreement" "YesNoNA" NOT NULL,
    "hasAddendum" "YesNoNA" NOT NULL,
    "hasNonDisclosureAgreement" "YesNoNA" NOT NULL,
    "hasManagementRepresentationLetter" "YesNoNA" NOT NULL,
    "hasConsentLetter" "YesNoNA" NOT NULL,
    "otherAgreements" TEXT,
    "hasInvoices" "YesNoNA" NOT NULL,
    "hasDocumentRequestList" "YesNoNA" NOT NULL,
    "hasInterviewQuestionsList" "YesNoNA" NOT NULL,
    "otherCorrespondenceWithClient" TEXT,
    "hasQueriesAndRepliesOnEngagementAgreement" "YesNoNA" NOT NULL,
    "hasQueriesAndRepliesOnReport" "YesNoNA" NOT NULL,
    "hasHkexQueriesAndReplies" "YesNoNA" NOT NULL,
    "hasSfcQueriesAndReplies" "YesNoNA" NOT NULL,
    "otherCorrespondenceWithOtherProfessionalParties" TEXT,
    "hasWalkthroughDocuments" "YesNoNA" NOT NULL,
    "hasTestingSamples" "YesNoNA" NOT NULL,
    "hasWorkGroupList" "YesNoNA" NOT NULL,
    "hasWorkTimetable" "YesNoNA" NOT NULL,
    "hasallPartiesNoCommentEmail" "YesNoNA" NOT NULL,
    "hasReport" "YesNoNA" NOT NULL,
    "otherDocuments" TEXT,
    "jobId" TEXT NOT NULL,

    CONSTRAINT "IcJobReportSignOff_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FaJobReportSignOff" (
    "id" TEXT NOT NULL,
    "hasEngagementAgreement" "YesNoNA" NOT NULL,
    "hasAddendum" "YesNoNA" NOT NULL,
    "hasNonDisclosureAgreement" "YesNoNA" NOT NULL,
    "hasPitchbookOrQuotationOrCredential" "YesNoNA" NOT NULL,
    "hasFaServiceRequestForm" "YesNoNA" NOT NULL,
    "otherAgreements" TEXT,
    "hasInvoices" "YesNoNA" NOT NULL,
    "hasInformationRequestList" "YesNoNA" NOT NULL,
    "hasQuestionsList" "YesNoNA" NOT NULL,
    "otherCorrespondenceWithClient" TEXT,
    "hasAuditQueriesAndReplies" "YesNoNA" NOT NULL,
    "hasSponsorOrIfaDueDiligenceQuestionsListAndReplies" "YesNoNA" NOT NULL,
    "hasHkexOrSfcQueriesAndReplies" "YesNoNA" NOT NULL,
    "otherCorrespondenceWithOtherProfessionalParties" TEXT,
    "hasLandAndBuildingTitleDocuments" "YesNoNA" NOT NULL,
    "hasFixedAssetRegister" "YesNoNA" NOT NULL,
    "hasSaleAndPurchaseAgreeements" "YesNoNA" NOT NULL,
    "hasFloorPlanAndSitePlan" "YesNoNA" NOT NULL,
    "hasRentRollAndTenancyAgreeements" "YesNoNA" NOT NULL,
    "hasPropertiesPhotos" "YesNoNA" NOT NULL,
    "hasFinancialStatements" "YesNoNA" NOT NULL,
    "hasFinancialProjectionsDCF" "YesNoNA" NOT NULL,
    "hasLegalOpinionIpoOrCircular" "YesNoNA" NOT NULL,
    "otherInformationProvidedByClient" TEXT,
    "hasModel" "YesNoNA" NOT NULL,
    "hasReport" "YesNoNA" NOT NULL,
    "hasYield" "YesNoNA" NOT NULL,
    "hasComparables" "YesNoNA" NOT NULL,
    "hasCostReport" "YesNoNA" NOT NULL,
    "hasOtherResearchReports" "YesNoNA" NOT NULL,
    "hasLandSearchHkProperties" "YesNoNA" NOT NULL,
    "hasIndex" "YesNoNA" NOT NULL,
    "otherSupporting" TEXT,
    "hasMGCFDocuments" "YesNoNA" NOT NULL,
    "hasExpertConfirmation" "YesNoNA" NOT NULL,
    "hasValuerConsentLetter" "YesNoNA" NOT NULL,
    "otherDocumentsForIpoOrCircular" TEXT,
    "otherDocuments" TEXT,
    "jobId" TEXT NOT NULL,

    CONSTRAINT "FaJobReportSignOff_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "BvJobReportSignOff_jobId_key" ON "BvJobReportSignOff"("jobId");

-- CreateIndex
CREATE UNIQUE INDEX "CpvJobReportSignOff_jobId_key" ON "CpvJobReportSignOff"("jobId");

-- CreateIndex
CREATE UNIQUE INDEX "IcJobReportSignOff_jobId_key" ON "IcJobReportSignOff"("jobId");

-- CreateIndex
CREATE UNIQUE INDEX "FaJobReportSignOff_jobId_key" ON "FaJobReportSignOff"("jobId");

-- AddForeignKey
ALTER TABLE "BvJobReportSignOff" ADD CONSTRAINT "BvJobReportSignOff_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CpvJobReportSignOff" ADD CONSTRAINT "CpvJobReportSignOff_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "IcJobReportSignOff" ADD CONSTRAINT "IcJobReportSignOff_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FaJobReportSignOff" ADD CONSTRAINT "FaJobReportSignOff_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
