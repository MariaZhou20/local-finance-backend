/*
  Warnings:

  - Made the column `valuationDate` on table `JobClosingFormCommonFields` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "BEVFormExtraFields" ALTER COLUMN "valuationResultsDcfLocdIsNA" DROP NOT NULL,
ALTER COLUMN "valuationResultsDcfLomdIsNA" DROP NOT NULL,
ALTER COLUMN "valuationResultsDcfTerminalGrowthRateIsNA" DROP NOT NULL,
ALTER COLUMN "valuationResultsMACoCoCpIsNA" DROP NOT NULL,
ALTER COLUMN "valuationResultsMACoCoLomdIsNA" DROP NOT NULL,
ALTER COLUMN "valuationResultsMATransactionCpIsNA" DROP NOT NULL,
ALTER COLUMN "valuationResultsMATransactionLomdIsNA" DROP NOT NULL;

-- AlterTable
ALTER TABLE "ImpairmentFormExtraFields" ALTER COLUMN "valuationResultsDcfLocdIsNA" DROP NOT NULL,
ALTER COLUMN "valuationResultsDcfLomdIsNA" DROP NOT NULL,
ALTER COLUMN "valuationResultsDcfTerminalGrowthRateIsNA" DROP NOT NULL,
ALTER COLUMN "valuationResultsMACpIsNA" DROP NOT NULL,
ALTER COLUMN "valuationResultsMALomdIsNA" DROP NOT NULL;

-- AlterTable
ALTER TABLE "JobClosingFormCommonFields" ALTER COLUMN "valuationDate" SET NOT NULL,
ALTER COLUMN "valuationDate" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "JobClosingFormComparablePPATransaction" ALTER COLUMN "dealBackgroundNavIsNA" DROP NOT NULL;

-- AlterTable
ALTER TABLE "UnlistedFormExtraFields" ALTER COLUMN "valuationResultsDcfLocdIsNA" DROP NOT NULL,
ALTER COLUMN "valuationResultsDcfLomdIsNA" DROP NOT NULL,
ALTER COLUMN "valuationResultsDcfTerminalGrowthRateIsNA" DROP NOT NULL,
ALTER COLUMN "valuationResultsMACoCoCpIsNA" DROP NOT NULL,
ALTER COLUMN "valuationResultsMACoCoLomdIsNA" DROP NOT NULL,
ALTER COLUMN "valuationResultsMATransactionCpIsNA" DROP NOT NULL,
ALTER COLUMN "valuationResultsMATransactionLomdIsNA" DROP NOT NULL;
