-- DropForeignKey
ALTER TABLE "JobClosingFormComparableCompanyWithMultiple" DROP CONSTRAINT "JobClosingFormComparableCompanyWithMultiple_generalCompara_fkey";

-- AlterTable
ALTER TABLE "BEVFormExtraFields" ALTER COLUMN "underlyingLatestFinancialYearYear" SET DATA TYPE TEXT,
ALTER COLUMN "underlyingForecastFinancialYearYear" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "ImpairmentFormExtraFields" ALTER COLUMN "underlyingLatestFinancialYearYear" SET DATA TYPE TEXT,
ALTER COLUMN "underlyingForecastFinancialYearYear" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "JobClosingFormComparableCompanyWithMultiple" ALTER COLUMN "result" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "JobClosingFormIntangibleAssest" ALTER COLUMN "netRoyaltyRateAdopted" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "PPAFormExtraFields" ALTER COLUMN "underlyingLatestFinancialYearYear" SET DATA TYPE TEXT,
ALTER COLUMN "underlyingForecastFinancialYearYear" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "UnlistedFormExtraFields" ALTER COLUMN "underlyingLatestFinancialYearYear" SET DATA TYPE TEXT,
ALTER COLUMN "underlyingForecastFinancialYearYear" SET DATA TYPE TEXT;

-- AddForeignKey
ALTER TABLE "JobClosingFormComparableCompanyWithMultiple" ADD CONSTRAINT "JobClosingFormComparableCompanyWithMultiple_generalCompara_fkey" FOREIGN KEY ("generalComparableCompanyId") REFERENCES "JobClosingFormComparableCompany"("id") ON DELETE CASCADE ON UPDATE CASCADE;
