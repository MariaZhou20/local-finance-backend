/*
  Warnings:

  - You are about to drop the column `closingInputFormId` on the `Job` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "JobClosingFormFileType" AS ENUM ('BEV', 'ECL', 'Impairment', 'Listed', 'PPA', 'UnListed');

-- DropForeignKey
ALTER TABLE "Job" DROP CONSTRAINT "Job_closingInputFormId_fkey";

-- DropIndex
DROP INDEX "Job_closingInputFormId_key";

-- AlterTable
ALTER TABLE "File" ADD COLUMN     "FormFileType" "JobClosingFormFileType",
ADD COLUMN     "jobClosingId" TEXT;

-- AlterTable
ALTER TABLE "Job" DROP COLUMN "closingInputFormId";

-- CreateTable
CREATE TABLE "JobClosingFormComparableCompany" (
    "id" TEXT NOT NULL,
    "companyName" TEXT,
    "stockCode" TEXT,
    "unlistedFormIdWACC" TEXT,
    "unlistedFormIdMutiple" TEXT,
    "bevFormIdWACC" TEXT,
    "bevFormIdMultiple" TEXT,
    "ppaFormIdGeneral" TEXT,
    "impairmentFormIdWACC" TEXT,
    "impairmentFormIdMultiple" TEXT,
    "listedFormIdGeneral" TEXT,

    CONSTRAINT "JobClosingFormComparableCompany_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JobClosingFormComparableCompanyWithMultiple" (
    "id" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "typeOthers" TEXT,
    "result" DOUBLE PRECISION NOT NULL,
    "generalComparableCompanyId" TEXT,

    CONSTRAINT "JobClosingFormComparableCompanyWithMultiple_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JobClosingFormAdoptedMultiple" (
    "id" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "typeOthers" TEXT,
    "result" DOUBLE PRECISION,
    "unlistedFormIdCoCoAdoptedMultiple" TEXT,
    "unlistedFormIdTranscationAdoptedMultiple" TEXT,
    "bevFormIdCoCoAdoptedMultiple" TEXT,
    "bevFormIdTranscationAdoptedMultiple" TEXT,
    "impairmentFormIdAdoptedMultiple" TEXT,

    CONSTRAINT "JobClosingFormAdoptedMultiple_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JobClosingFormSelectedBenchmark" (
    "id" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "typeOthers" TEXT,
    "unlistedFormIdCoCoSelectedBenchmark" TEXT,
    "unlistedFormIdTranscationSelectedBenchmark" TEXT,
    "bevFormIdCoCoSelectedBenchmark" TEXT,
    "bevFormIdTranscationSelectedBenchmark" TEXT,
    "impairmentFormIdSelectedBenchmark" TEXT,

    CONSTRAINT "JobClosingFormSelectedBenchmark_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JobClosingFormValuationMethodology" (
    "id" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "typeOthers" TEXT,
    "ListedFormIdValuationMethodology" TEXT,

    CONSTRAINT "JobClosingFormValuationMethodology_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JobClosingFormCommonFields" (
    "id" TEXT NOT NULL,
    "valuationScopeOrSubjectType" TEXT NOT NULL,
    "valuationScopeOrSubjectTypeOthers" TEXT,
    "targetCompanyEn" TEXT,
    "targetCompanyZh" TEXT,
    "valuationDate" TIMESTAMP(3),
    "industry" TEXT NOT NULL,
    "principalBusinessLocations" TEXT[],
    "principalBusinessLocationOthers" TEXT,
    "businessDescription" TEXT,
    "keywords" TEXT[],
    "auditorType" TEXT NOT NULL,
    "auditorTypeOthers" TEXT,
    "completedBy" TEXT,
    "completedByDate" TIMESTAMP(3),
    "checkedBy" TEXT,
    "checkedByDate" TIMESTAMP(3),
    "fileId" TEXT,

    CONSTRAINT "JobClosingFormCommonFields_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ListedFormExtraFields" (
    "id" TEXT NOT NULL,
    "commonFieldsId" TEXT,

    CONSTRAINT "ListedFormExtraFields_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UnlistedFormExtraFields" (
    "id" TEXT NOT NULL,
    "valuationMethodologyBEVType" TEXT NOT NULL,
    "valuationMethodologyBEVTypeOthers" TEXT,
    "valuationMethodologyFIType" TEXT NOT NULL,
    "valuationMethodologyFITypeOthers" TEXT,
    "valuationResultsDcfCurrencyType" TEXT,
    "valuationResultsDcfCurrencyTypeOthers" TEXT,
    "valuationResultsDcfWacc" DOUBLE PRECISION,
    "valuationResultsDcfCsrp" DOUBLE PRECISION,
    "valuationResultsDcfCostOfDebtPretax" DOUBLE PRECISION,
    "valuationResultsDcfTerminalGrowthRate" DOUBLE PRECISION,
    "valuationResultsDcfEnterpriseValue" DOUBLE PRECISION,
    "valuationResultsDcfEquityValue" DOUBLE PRECISION,
    "valuationResultsDcfBasisOfEquityValue" TEXT,
    "valuationResultsDcfLomd" DOUBLE PRECISION,
    "valuationResultsDcfLocd" DOUBLE PRECISION,
    "valuationResultsMACoCoCurrencyType" TEXT,
    "valuationResultsMACoCoCurrencyTypeOthers" TEXT,
    "valuationResultsMACoCoBasisOfMultiple" TEXT,
    "valuationResultsMACoCoLomd" DOUBLE PRECISION,
    "valuationResultsMACoCoCp" DOUBLE PRECISION,
    "valuationResultsMACoCoCalibrationIncluded" TEXT,
    "valuationResultsMACoCoConsiderAmortization" TEXT,
    "valuationResultsMATransactionCurrencyType" TEXT,
    "valuationResultsMATransactionCurrencyTypeOthers" TEXT,
    "valuationResultsMATransactionBasisOfMultiple" TEXT,
    "valuationResultsMATransactionLomd" DOUBLE PRECISION,
    "valuationResultsMATransactionCp" DOUBLE PRECISION,
    "valuationResultsMATransactionCalibrationIncluded" TEXT,
    "valuationResultsMATransactionConsiderAmortization" TEXT,
    "underlyingCurrencyType" TEXT NOT NULL,
    "underlyingCurrencyTypeOthers" TEXT,
    "underlyingLatestFinancialYearYear" INTEGER NOT NULL,
    "underlyingLatestFinancialYearSales" DOUBLE PRECISION,
    "underlyingLatestFinancialYearEbitda" DOUBLE PRECISION,
    "underlyingLatestFinancialYearNetProfit" DOUBLE PRECISION,
    "underlyingLatestFinancialYearNav" DOUBLE PRECISION,
    "underlyingLatestFinancialYearOthers" DOUBLE PRECISION,
    "underlyingLatestFinancialYearOthersBenchmark" TEXT,
    "underlyingForecastFinancialYearYear" INTEGER NOT NULL,
    "underlyingForecastFinancialYearSales" DOUBLE PRECISION,
    "underlyingForecastFinancialYearEbitda" DOUBLE PRECISION,
    "underlyingForecastFinancialYearNetProfit" DOUBLE PRECISION,
    "commonFieldsId" TEXT,

    CONSTRAINT "UnlistedFormExtraFields_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JobClosingFormIntangibleAssest" (
    "id" TEXT NOT NULL,
    "type" TEXT,
    "rulYears" INTEGER,
    "valuationMethodType" TEXT,
    "valuationMethodTypeOthers" TEXT,
    "amount" DOUBLE PRECISION,
    "netRoyaltyRateAdopted" DOUBLE PRECISION,
    "ppaFormIdIntangibleAssest" TEXT,

    CONSTRAINT "JobClosingFormIntangibleAssest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JobClosingFormComparablePPATransaction" (
    "id" TEXT NOT NULL,
    "dealBackgroundAcquirerEn" TEXT,
    "dealBackgroundAcquirerZh" TEXT,
    "dealBackgroundAcquiredStockCode" TEXT,
    "dealBackgroundTargetCompanyNameEn" TEXT,
    "dealBackgroundTargetCompanyNameZh" TEXT,
    "dealBackgroundAcquisitionDate" TIMESTAMP(3),
    "dealBackgroundIndustry" TEXT,
    "dealBackgroundPrincipalBusinessLocationType" TEXT,
    "dealBackgroundPrincipalBusinessLocationTypeOthers" TEXT,
    "dealBackgroundBusinessDescription" TEXT,
    "dealBackgroundCurrencyType" TEXT,
    "dealBackgroundCurrencyTypeOthers" TEXT,
    "dealBackgroundConsideration" DOUBLE PRECISION,
    "dealBackgroundEquityInterestAcquired" DOUBLE PRECISION,
    "dealBackgroundNav" DOUBLE PRECISION,
    "dealBackgroundGoodwill" DOUBLE PRECISION,
    "ppaFormIdComparablePPATransaction" TEXT,

    CONSTRAINT "JobClosingFormComparablePPATransaction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JobClosingFormIaDetail" (
    "id" TEXT NOT NULL,
    "ia" TEXT,
    "rulYears" INTEGER,
    "amount" DOUBLE PRECISION,
    "jobClosingFormTransactionId" TEXT,

    CONSTRAINT "JobClosingFormIaDetail_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "JobClosingFormRoyaltyRateTransaction" (
    "id" TEXT NOT NULL,
    "intangibleAssetType" TEXT,
    "dataSource" TEXT,
    "licensee" TEXT,
    "licensor" TEXT,
    "lowRangeRoyaltyRate" DOUBLE PRECISION,
    "highRangeRoyaltyRate" DOUBLE PRECISION,
    "licensedPropertyOrDescription" TEXT,
    "compensationDetails" TEXT,
    "source" TEXT,
    "year" INTEGER,
    "licenedPropertyIndustry" TEXT,
    "ppaFormIdRoyaltyRateTransaction" TEXT,

    CONSTRAINT "JobClosingFormRoyaltyRateTransaction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PPAFormExtraFields" (
    "id" TEXT NOT NULL,
    "acquirerEn" TEXT,
    "acquirerZh" TEXT,
    "acquisitionType" TEXT,
    "valuationResultsCurrencyType" TEXT NOT NULL,
    "valuationResultsCurrencyTypeOthers" TEXT,
    "valuationResultsConsideration" DOUBLE PRECISION,
    "valuationResultsEquityInterestAcquired" DOUBLE PRECISION,
    "valuationResultsGoodwillBasis" DOUBLE PRECISION,
    "valuationResultsWacc" DOUBLE PRECISION,
    "valuationResultsCsrp" DOUBLE PRECISION,
    "valuationResultsCostOfDebtPretax" DOUBLE PRECISION,
    "valuationResultsTerminalGrowthRate" DOUBLE PRECISION,
    "valuationResultsDcfEnterpriseValue" DOUBLE PRECISION,
    "valuationResultsDcfEquityValue" DOUBLE PRECISION,
    "valuationResultsBasisOfEquityValue" TEXT NOT NULL,
    "valuationResultsContingentConsideration" TEXT NOT NULL,
    "underlyingCurrencyType" TEXT NOT NULL,
    "underlyingCurrencyTypeOthers" TEXT,
    "underlyingLatestFinancialYearYear" INTEGER NOT NULL,
    "underlyingLatestFinancialYearSales" DOUBLE PRECISION,
    "underlyingLatestFinancialYearEbitda" DOUBLE PRECISION,
    "underlyingLatestFinancialYearNetProfit" DOUBLE PRECISION,
    "underlyingLatestFinancialYearNav" DOUBLE PRECISION,
    "underlyingLatestFinancialYearOthers" DOUBLE PRECISION,
    "underlyingLatestFinancialYearOthersBenchmark" TEXT,
    "underlyingForecastFinancialYearYear" INTEGER NOT NULL,
    "underlyingForecastFinancialYearSales" DOUBLE PRECISION,
    "underlyingForecastFinancialYearEbitda" DOUBLE PRECISION,
    "underlyingForecastFinancialYearNetProfit" DOUBLE PRECISION,
    "commonFieldsId" TEXT,

    CONSTRAINT "PPAFormExtraFields_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ImpairmentFormExtraFields" (
    "id" TEXT NOT NULL,
    "valuationMethodologyType" TEXT NOT NULL,
    "valuationMethodologyTypeOthers" TEXT,
    "basisOfValuesType" TEXT NOT NULL,
    "basisOfValuesTypeOthers" TEXT,
    "valuationResultsDcfCurrencyType" TEXT,
    "valuationResultsDcfCurrencyTypeOthers" TEXT,
    "valuationResultsDcfWacc" DOUBLE PRECISION,
    "valuationResultsDcfCsrp" DOUBLE PRECISION,
    "valuationResultsDcfCostOfDebtPretax" DOUBLE PRECISION,
    "valuationResultsDcfTerminalGrowthRate" DOUBLE PRECISION,
    "valuationResultsDcfEnterpriseValue" DOUBLE PRECISION,
    "valuationResultsDcfEquityValue" DOUBLE PRECISION,
    "valuationResultsDcfBasisOfEquityValue" TEXT,
    "valuationResultsDcfLomd" DOUBLE PRECISION,
    "valuationResultsDcfLocd" DOUBLE PRECISION,
    "valuationResultsMACurrencyType" TEXT,
    "valuationResultsMACurrencyTypeOthers" TEXT,
    "valuationResultsMABasisOfMultiple" TEXT,
    "valuationResultsMALomd" DOUBLE PRECISION,
    "valuationResultsMACp" DOUBLE PRECISION,
    "valuationResultsMACalibrationIncluded" TEXT,
    "valuationResultsMAConsiderAmortization" TEXT,
    "underlyingCurrencyType" TEXT NOT NULL,
    "underlyingCurrencyTypeOthers" TEXT,
    "underlyingLatestFinancialYearYear" INTEGER NOT NULL,
    "underlyingLatestFinancialYearSales" DOUBLE PRECISION,
    "underlyingLatestFinancialYearEbitda" DOUBLE PRECISION,
    "underlyingLatestFinancialYearNetProfit" DOUBLE PRECISION,
    "underlyingLatestFinancialYearNav" DOUBLE PRECISION,
    "underlyingLatestFinancialYearOthers" DOUBLE PRECISION,
    "underlyingLatestFinancialYearOthersBenchmark" TEXT,
    "underlyingForecastFinancialYearYear" INTEGER NOT NULL,
    "underlyingForecastFinancialYearSales" DOUBLE PRECISION,
    "underlyingForecastFinancialYearEbitda" DOUBLE PRECISION,
    "underlyingForecastFinancialYearNetProfit" DOUBLE PRECISION,
    "commonFieldsId" TEXT,

    CONSTRAINT "ImpairmentFormExtraFields_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ECLFormExtraFields" (
    "id" TEXT NOT NULL,
    "macroeconomicFactorsType" TEXT NOT NULL,
    "macroeconomicFactorsTypeOthers" TEXT,
    "industrialFactorsType" TEXT NOT NULL,
    "industrialFactorsTypeOthers" TEXT,
    "commonFieldsId" TEXT,

    CONSTRAINT "ECLFormExtraFields_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BEVFormExtraFields" (
    "id" TEXT NOT NULL,
    "valuationMethodology" TEXT NOT NULL,
    "valuationMethodologyOthers" TEXT,
    "circularOrAnnouncementLinkage" TEXT,
    "valuationResultsDcfCurrencyType" TEXT,
    "valuationResultsDcfCurrencyTypeOthers" TEXT,
    "valuationResultsDcfWacc" DOUBLE PRECISION,
    "valuationResultsDcfCsrp" DOUBLE PRECISION,
    "valuationResultsDcfCostOfDebtPretax" DOUBLE PRECISION,
    "valuationResultsDcfTerminalGrowthRate" DOUBLE PRECISION,
    "valuationResultsDcfEnterpriseValue" DOUBLE PRECISION,
    "valuationResultsDcfEquityValue" DOUBLE PRECISION,
    "valuationResultsDcfBasisOfEquityValue" TEXT,
    "valuationResultsDcfLomd" DOUBLE PRECISION,
    "valuationResultsDcfLocd" DOUBLE PRECISION,
    "valuationResultsMACoCoCurrencyType" TEXT,
    "valuationResultsMACoCoCurrencyTypeOthers" TEXT,
    "valuationResultsMACoCoBasisOfMultiple" TEXT,
    "valuationResultsMACoCoLomd" DOUBLE PRECISION,
    "valuationResultsMACoCoCp" DOUBLE PRECISION,
    "valuationResultsMACoCoCalibrationIncluded" TEXT,
    "valuationResultsMACoCoConsiderAmortization" TEXT,
    "valuationResultsMATransactionCurrencyType" TEXT,
    "valuationResultsMATransactionCurrencyTypeOthers" TEXT,
    "valuationResultsMATransactionBasisOfMultiple" TEXT,
    "valuationResultsMATransactionLomd" DOUBLE PRECISION,
    "valuationResultsMATransactionCp" DOUBLE PRECISION,
    "valuationResultsMATransactionCalibrationIncluded" TEXT,
    "valuationResultsMATransactionConsiderAmortization" TEXT,
    "underlyingCurrencyType" TEXT NOT NULL,
    "underlyingCurrencyTypeOthers" TEXT,
    "underlyingLatestFinancialYearYear" INTEGER NOT NULL,
    "underlyingLatestFinancialYearSales" DOUBLE PRECISION,
    "underlyingLatestFinancialYearEbitda" DOUBLE PRECISION,
    "underlyingLatestFinancialYearNetProfit" DOUBLE PRECISION,
    "underlyingLatestFinancialYearNav" DOUBLE PRECISION,
    "underlyingLatestFinancialYearOthers" DOUBLE PRECISION,
    "underlyingLatestFinancialYearOthersBenchmark" TEXT,
    "underlyingForecastFinancialYearYear" INTEGER NOT NULL,
    "underlyingForecastFinancialYearSales" DOUBLE PRECISION,
    "underlyingForecastFinancialYearEbitda" DOUBLE PRECISION,
    "underlyingForecastFinancialYearNetProfit" DOUBLE PRECISION,
    "commonFieldsId" TEXT,

    CONSTRAINT "BEVFormExtraFields_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "JobClosingFormCommonFields_fileId_key" ON "JobClosingFormCommonFields"("fileId");

-- CreateIndex
CREATE UNIQUE INDEX "ListedFormExtraFields_commonFieldsId_key" ON "ListedFormExtraFields"("commonFieldsId");

-- CreateIndex
CREATE UNIQUE INDEX "UnlistedFormExtraFields_commonFieldsId_key" ON "UnlistedFormExtraFields"("commonFieldsId");

-- CreateIndex
CREATE UNIQUE INDEX "PPAFormExtraFields_commonFieldsId_key" ON "PPAFormExtraFields"("commonFieldsId");

-- CreateIndex
CREATE UNIQUE INDEX "ImpairmentFormExtraFields_commonFieldsId_key" ON "ImpairmentFormExtraFields"("commonFieldsId");

-- CreateIndex
CREATE UNIQUE INDEX "ECLFormExtraFields_commonFieldsId_key" ON "ECLFormExtraFields"("commonFieldsId");

-- CreateIndex
CREATE UNIQUE INDEX "BEVFormExtraFields_commonFieldsId_key" ON "BEVFormExtraFields"("commonFieldsId");

-- AddForeignKey
ALTER TABLE "File" ADD CONSTRAINT "File_jobClosingId_fkey" FOREIGN KEY ("jobClosingId") REFERENCES "JobClosing"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormComparableCompany" ADD CONSTRAINT "JobClosingFormComparableCompany_unlistedFormIdWACC_fkey" FOREIGN KEY ("unlistedFormIdWACC") REFERENCES "UnlistedFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormComparableCompany" ADD CONSTRAINT "JobClosingFormComparableCompany_unlistedFormIdMutiple_fkey" FOREIGN KEY ("unlistedFormIdMutiple") REFERENCES "UnlistedFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormComparableCompany" ADD CONSTRAINT "JobClosingFormComparableCompany_bevFormIdWACC_fkey" FOREIGN KEY ("bevFormIdWACC") REFERENCES "BEVFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormComparableCompany" ADD CONSTRAINT "JobClosingFormComparableCompany_bevFormIdMultiple_fkey" FOREIGN KEY ("bevFormIdMultiple") REFERENCES "BEVFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormComparableCompany" ADD CONSTRAINT "JobClosingFormComparableCompany_ppaFormIdGeneral_fkey" FOREIGN KEY ("ppaFormIdGeneral") REFERENCES "PPAFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormComparableCompany" ADD CONSTRAINT "JobClosingFormComparableCompany_impairmentFormIdWACC_fkey" FOREIGN KEY ("impairmentFormIdWACC") REFERENCES "ImpairmentFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormComparableCompany" ADD CONSTRAINT "JobClosingFormComparableCompany_impairmentFormIdMultiple_fkey" FOREIGN KEY ("impairmentFormIdMultiple") REFERENCES "ImpairmentFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormComparableCompany" ADD CONSTRAINT "JobClosingFormComparableCompany_listedFormIdGeneral_fkey" FOREIGN KEY ("listedFormIdGeneral") REFERENCES "ListedFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormComparableCompanyWithMultiple" ADD CONSTRAINT "JobClosingFormComparableCompanyWithMultiple_generalCompara_fkey" FOREIGN KEY ("generalComparableCompanyId") REFERENCES "JobClosingFormComparableCompany"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormAdoptedMultiple" ADD CONSTRAINT "JobClosingFormAdoptedMultiple_unlistedFormIdCoCoAdoptedMul_fkey" FOREIGN KEY ("unlistedFormIdCoCoAdoptedMultiple") REFERENCES "UnlistedFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormAdoptedMultiple" ADD CONSTRAINT "JobClosingFormAdoptedMultiple_unlistedFormIdTranscationAdo_fkey" FOREIGN KEY ("unlistedFormIdTranscationAdoptedMultiple") REFERENCES "UnlistedFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormAdoptedMultiple" ADD CONSTRAINT "JobClosingFormAdoptedMultiple_bevFormIdCoCoAdoptedMultiple_fkey" FOREIGN KEY ("bevFormIdCoCoAdoptedMultiple") REFERENCES "BEVFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormAdoptedMultiple" ADD CONSTRAINT "JobClosingFormAdoptedMultiple_bevFormIdTranscationAdoptedM_fkey" FOREIGN KEY ("bevFormIdTranscationAdoptedMultiple") REFERENCES "BEVFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormAdoptedMultiple" ADD CONSTRAINT "JobClosingFormAdoptedMultiple_impairmentFormIdAdoptedMulti_fkey" FOREIGN KEY ("impairmentFormIdAdoptedMultiple") REFERENCES "ImpairmentFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormSelectedBenchmark" ADD CONSTRAINT "JobClosingFormSelectedBenchmark_unlistedFormIdCoCoSelected_fkey" FOREIGN KEY ("unlistedFormIdCoCoSelectedBenchmark") REFERENCES "UnlistedFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormSelectedBenchmark" ADD CONSTRAINT "JobClosingFormSelectedBenchmark_unlistedFormIdTranscationS_fkey" FOREIGN KEY ("unlistedFormIdTranscationSelectedBenchmark") REFERENCES "UnlistedFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormSelectedBenchmark" ADD CONSTRAINT "JobClosingFormSelectedBenchmark_bevFormIdCoCoSelectedBench_fkey" FOREIGN KEY ("bevFormIdCoCoSelectedBenchmark") REFERENCES "BEVFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormSelectedBenchmark" ADD CONSTRAINT "JobClosingFormSelectedBenchmark_bevFormIdTranscationSelect_fkey" FOREIGN KEY ("bevFormIdTranscationSelectedBenchmark") REFERENCES "BEVFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormSelectedBenchmark" ADD CONSTRAINT "JobClosingFormSelectedBenchmark_impairmentFormIdSelectedBe_fkey" FOREIGN KEY ("impairmentFormIdSelectedBenchmark") REFERENCES "ImpairmentFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormValuationMethodology" ADD CONSTRAINT "JobClosingFormValuationMethodology_ListedFormIdValuationMe_fkey" FOREIGN KEY ("ListedFormIdValuationMethodology") REFERENCES "ListedFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormCommonFields" ADD CONSTRAINT "JobClosingFormCommonFields_fileId_fkey" FOREIGN KEY ("fileId") REFERENCES "File"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ListedFormExtraFields" ADD CONSTRAINT "ListedFormExtraFields_commonFieldsId_fkey" FOREIGN KEY ("commonFieldsId") REFERENCES "JobClosingFormCommonFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UnlistedFormExtraFields" ADD CONSTRAINT "UnlistedFormExtraFields_commonFieldsId_fkey" FOREIGN KEY ("commonFieldsId") REFERENCES "JobClosingFormCommonFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormIntangibleAssest" ADD CONSTRAINT "JobClosingFormIntangibleAssest_ppaFormIdIntangibleAssest_fkey" FOREIGN KEY ("ppaFormIdIntangibleAssest") REFERENCES "PPAFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormComparablePPATransaction" ADD CONSTRAINT "JobClosingFormComparablePPATransaction_ppaFormIdComparable_fkey" FOREIGN KEY ("ppaFormIdComparablePPATransaction") REFERENCES "PPAFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormIaDetail" ADD CONSTRAINT "JobClosingFormIaDetail_jobClosingFormTransactionId_fkey" FOREIGN KEY ("jobClosingFormTransactionId") REFERENCES "JobClosingFormComparablePPATransaction"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobClosingFormRoyaltyRateTransaction" ADD CONSTRAINT "JobClosingFormRoyaltyRateTransaction_ppaFormIdRoyaltyRateT_fkey" FOREIGN KEY ("ppaFormIdRoyaltyRateTransaction") REFERENCES "PPAFormExtraFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PPAFormExtraFields" ADD CONSTRAINT "PPAFormExtraFields_commonFieldsId_fkey" FOREIGN KEY ("commonFieldsId") REFERENCES "JobClosingFormCommonFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ImpairmentFormExtraFields" ADD CONSTRAINT "ImpairmentFormExtraFields_commonFieldsId_fkey" FOREIGN KEY ("commonFieldsId") REFERENCES "JobClosingFormCommonFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ECLFormExtraFields" ADD CONSTRAINT "ECLFormExtraFields_commonFieldsId_fkey" FOREIGN KEY ("commonFieldsId") REFERENCES "JobClosingFormCommonFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BEVFormExtraFields" ADD CONSTRAINT "BEVFormExtraFields_commonFieldsId_fkey" FOREIGN KEY ("commonFieldsId") REFERENCES "JobClosingFormCommonFields"("id") ON DELETE CASCADE ON UPDATE CASCADE;
