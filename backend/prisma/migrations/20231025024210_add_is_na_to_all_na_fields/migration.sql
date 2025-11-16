/*
  Warnings:

  - You are about to drop the column `underlyingForecastFinancialYearYear` on the `BEVFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `underlyingLatestFinancialYearOthers` on the `BEVFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `underlyingLatestFinancialYearYear` on the `BEVFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `valuationResultsDcfLocd` on the `BEVFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `valuationResultsDcfLomd` on the `BEVFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `valuationResultsDcfTerminalGrowthRate` on the `BEVFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `valuationResultsMACoCoCp` on the `BEVFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `valuationResultsMACoCoLomd` on the `BEVFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `valuationResultsMATransactionCp` on the `BEVFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `valuationResultsMATransactionLomd` on the `BEVFormExtraFields` table. All the data in the column will be lost.
  - The `underlyingLatestFinancialYearNav` column on the `BEVFormExtraFields` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the column `industrialFactorsType` on the `ECLFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `industrialFactorsTypeOthers` on the `ECLFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `underlyingForecastFinancialYearYear` on the `ImpairmentFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `underlyingLatestFinancialYearOthers` on the `ImpairmentFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `underlyingLatestFinancialYearYear` on the `ImpairmentFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `valuationResultsDcfLocd` on the `ImpairmentFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `valuationResultsDcfLomd` on the `ImpairmentFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `valuationResultsDcfTerminalGrowthRate` on the `ImpairmentFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `valuationResultsMACp` on the `ImpairmentFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `valuationResultsMALomd` on the `ImpairmentFormExtraFields` table. All the data in the column will be lost.
  - The `underlyingLatestFinancialYearNav` column on the `ImpairmentFormExtraFields` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the column `dealBackgroundNav` on the `JobClosingFormComparablePPATransaction` table. All the data in the column will be lost.
  - You are about to drop the column `ia` on the `JobClosingFormIaDetail` table. All the data in the column will be lost.
  - You are about to drop the column `netRoyaltyRateAdopted` on the `JobClosingFormIntangibleAssest` table. All the data in the column will be lost.
  - You are about to drop the column `underlyingForecastFinancialYearYear` on the `PPAFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `underlyingLatestFinancialYearOthers` on the `PPAFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `underlyingLatestFinancialYearYear` on the `PPAFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `valuationResultsTerminalGrowthRate` on the `PPAFormExtraFields` table. All the data in the column will be lost.
  - The `underlyingLatestFinancialYearNav` column on the `PPAFormExtraFields` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the column `underlyingForecastFinancialYearYear` on the `UnlistedFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `underlyingLatestFinancialYearOthers` on the `UnlistedFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `underlyingLatestFinancialYearYear` on the `UnlistedFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `valuationResultsDcfLocd` on the `UnlistedFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `valuationResultsDcfLomd` on the `UnlistedFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `valuationResultsDcfTerminalGrowthRate` on the `UnlistedFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `valuationResultsMACoCoCp` on the `UnlistedFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `valuationResultsMACoCoLomd` on the `UnlistedFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `valuationResultsMATransactionCp` on the `UnlistedFormExtraFields` table. All the data in the column will be lost.
  - You are about to drop the column `valuationResultsMATransactionLomd` on the `UnlistedFormExtraFields` table. All the data in the column will be lost.
  - The `underlyingLatestFinancialYearNav` column on the `UnlistedFormExtraFields` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Added the required column `underlyingForecastFinancialYearYearIsNA` to the `BEVFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `underlyingLatestFinancialYearOthersIsNA` to the `BEVFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `underlyingLatestFinancialYearYearIsNA` to the `BEVFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valuationResultsDcfLocdIsNA` to the `BEVFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valuationResultsDcfLomdIsNA` to the `BEVFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valuationResultsDcfTerminalGrowthRateIsNA` to the `BEVFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valuationResultsMACoCoCpIsNA` to the `BEVFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valuationResultsMACoCoLomdIsNA` to the `BEVFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valuationResultsMATransactionCpIsNA` to the `BEVFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valuationResultsMATransactionLomdIsNA` to the `BEVFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `industrialFactorsTypeIsNA` to the `ECLFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `underlyingForecastFinancialYearYearIsNA` to the `ImpairmentFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `underlyingLatestFinancialYearOthersIsNA` to the `ImpairmentFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `underlyingLatestFinancialYearYearIsNA` to the `ImpairmentFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valuationResultsDcfLocdIsNA` to the `ImpairmentFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valuationResultsDcfLomdIsNA` to the `ImpairmentFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valuationResultsDcfTerminalGrowthRateIsNA` to the `ImpairmentFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valuationResultsMACpIsNA` to the `ImpairmentFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valuationResultsMALomdIsNA` to the `ImpairmentFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `dealBackgroundNavIsNA` to the `JobClosingFormComparablePPATransaction` table without a default value. This is not possible if the table is not empty.
  - Added the required column `netRoyaltyRateAdoptedIsNA` to the `JobClosingFormIntangibleAssest` table without a default value. This is not possible if the table is not empty.
  - Added the required column `underlyingForecastFinancialYearYearIsNA` to the `PPAFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `underlyingLatestFinancialYearOthersIsNA` to the `PPAFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `underlyingLatestFinancialYearYearIsNA` to the `PPAFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valuationResultsTerminalGrowthRateIsNA` to the `PPAFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `underlyingForecastFinancialYearYearIsNA` to the `UnlistedFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `underlyingLatestFinancialYearOthersIsNA` to the `UnlistedFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `underlyingLatestFinancialYearYearIsNA` to the `UnlistedFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valuationResultsDcfLocdIsNA` to the `UnlistedFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valuationResultsDcfLomdIsNA` to the `UnlistedFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valuationResultsDcfTerminalGrowthRateIsNA` to the `UnlistedFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valuationResultsMACoCoCpIsNA` to the `UnlistedFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valuationResultsMACoCoLomdIsNA` to the `UnlistedFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valuationResultsMATransactionCpIsNA` to the `UnlistedFormExtraFields` table without a default value. This is not possible if the table is not empty.
  - Added the required column `valuationResultsMATransactionLomdIsNA` to the `UnlistedFormExtraFields` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "BEVFormExtraFields" DROP COLUMN "underlyingForecastFinancialYearYear",
DROP COLUMN "underlyingLatestFinancialYearOthers",
DROP COLUMN "underlyingLatestFinancialYearYear",
DROP COLUMN "valuationResultsDcfLocd",
DROP COLUMN "valuationResultsDcfLomd",
DROP COLUMN "valuationResultsDcfTerminalGrowthRate",
DROP COLUMN "valuationResultsMACoCoCp",
DROP COLUMN "valuationResultsMACoCoLomd",
DROP COLUMN "valuationResultsMATransactionCp",
DROP COLUMN "valuationResultsMATransactionLomd",
ADD COLUMN     "underlyingForecastFinancialYearYearIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "underlyingForecastFinancialYearYearValue" INTEGER,
ADD COLUMN     "underlyingLatestFinancialYearOthersIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "underlyingLatestFinancialYearOthersValue" DOUBLE PRECISION,
ADD COLUMN     "underlyingLatestFinancialYearYearIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "underlyingLatestFinancialYearYearValue" INTEGER,
ADD COLUMN     "valuationResultsDcfLocdIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "valuationResultsDcfLocdValue" DOUBLE PRECISION,
ADD COLUMN     "valuationResultsDcfLomdIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "valuationResultsDcfLomdValue" DOUBLE PRECISION,
ADD COLUMN     "valuationResultsDcfTerminalGrowthRateIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "valuationResultsDcfTerminalGrowthRateValue" DOUBLE PRECISION,
ADD COLUMN     "valuationResultsMACoCoCpIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "valuationResultsMACoCoCpValue" DOUBLE PRECISION,
ADD COLUMN     "valuationResultsMACoCoLomdIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "valuationResultsMACoCoLomdValue" DOUBLE PRECISION,
ADD COLUMN     "valuationResultsMATransactionCpIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "valuationResultsMATransactionCpValue" DOUBLE PRECISION,
ADD COLUMN     "valuationResultsMATransactionLomdIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "valuationResultsMATransactionLomdValue" DOUBLE PRECISION,
DROP COLUMN "underlyingLatestFinancialYearNav",
ADD COLUMN     "underlyingLatestFinancialYearNav" DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "ECLFormExtraFields" DROP COLUMN "industrialFactorsType",
DROP COLUMN "industrialFactorsTypeOthers",
ADD COLUMN     "industrialFactorsTypeIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "industrialFactorsTypeOthersValue" TEXT,
ADD COLUMN     "industrialFactorsTypeValue" TEXT,
ALTER COLUMN "macroeconomicFactorsType" DROP NOT NULL;

-- AlterTable
ALTER TABLE "ImpairmentFormExtraFields" DROP COLUMN "underlyingForecastFinancialYearYear",
DROP COLUMN "underlyingLatestFinancialYearOthers",
DROP COLUMN "underlyingLatestFinancialYearYear",
DROP COLUMN "valuationResultsDcfLocd",
DROP COLUMN "valuationResultsDcfLomd",
DROP COLUMN "valuationResultsDcfTerminalGrowthRate",
DROP COLUMN "valuationResultsMACp",
DROP COLUMN "valuationResultsMALomd",
ADD COLUMN     "underlyingForecastFinancialYearYearIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "underlyingForecastFinancialYearYearValue" INTEGER,
ADD COLUMN     "underlyingLatestFinancialYearOthersIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "underlyingLatestFinancialYearOthersValue" DOUBLE PRECISION,
ADD COLUMN     "underlyingLatestFinancialYearYearIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "underlyingLatestFinancialYearYearValue" INTEGER,
ADD COLUMN     "valuationResultsDcfLocdIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "valuationResultsDcfLocdValue" DOUBLE PRECISION,
ADD COLUMN     "valuationResultsDcfLomdIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "valuationResultsDcfLomdValue" DOUBLE PRECISION,
ADD COLUMN     "valuationResultsDcfTerminalGrowthRateIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "valuationResultsDcfTerminalGrowthRateValue" DOUBLE PRECISION,
ADD COLUMN     "valuationResultsMACpIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "valuationResultsMACpValue" DOUBLE PRECISION,
ADD COLUMN     "valuationResultsMALomdIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "valuationResultsMALomdValue" DOUBLE PRECISION,
DROP COLUMN "underlyingLatestFinancialYearNav",
ADD COLUMN     "underlyingLatestFinancialYearNav" DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "JobClosingFormComparablePPATransaction" DROP COLUMN "dealBackgroundNav",
ADD COLUMN     "dealBackgroundNavIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "dealBackgroundNavValue" DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "JobClosingFormIaDetail" DROP COLUMN "ia",
ADD COLUMN     "type" TEXT,
ADD COLUMN     "typeOthers" TEXT;

-- AlterTable
ALTER TABLE "JobClosingFormIntangibleAssest" DROP COLUMN "netRoyaltyRateAdopted",
ADD COLUMN     "netRoyaltyRateAdoptedIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "netRoyaltyRateAdoptedValue" DOUBLE PRECISION,
ADD COLUMN     "typeOthers" TEXT;

-- AlterTable
ALTER TABLE "JobClosingFormRoyaltyRateTransaction" ADD COLUMN     "intangibleAssetTypeOthers" TEXT;

-- AlterTable
ALTER TABLE "PPAFormExtraFields" DROP COLUMN "underlyingForecastFinancialYearYear",
DROP COLUMN "underlyingLatestFinancialYearOthers",
DROP COLUMN "underlyingLatestFinancialYearYear",
DROP COLUMN "valuationResultsTerminalGrowthRate",
ADD COLUMN     "underlyingForecastFinancialYearYearIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "underlyingForecastFinancialYearYearValue" INTEGER,
ADD COLUMN     "underlyingLatestFinancialYearOthersIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "underlyingLatestFinancialYearOthersValue" DOUBLE PRECISION,
ADD COLUMN     "underlyingLatestFinancialYearYearIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "underlyingLatestFinancialYearYearValue" INTEGER,
ADD COLUMN     "valuationResultsTerminalGrowthRateIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "valuationResultsTerminalGrowthRateValue" DOUBLE PRECISION,
DROP COLUMN "underlyingLatestFinancialYearNav",
ADD COLUMN     "underlyingLatestFinancialYearNav" DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "UnlistedFormExtraFields" DROP COLUMN "underlyingForecastFinancialYearYear",
DROP COLUMN "underlyingLatestFinancialYearOthers",
DROP COLUMN "underlyingLatestFinancialYearYear",
DROP COLUMN "valuationResultsDcfLocd",
DROP COLUMN "valuationResultsDcfLomd",
DROP COLUMN "valuationResultsDcfTerminalGrowthRate",
DROP COLUMN "valuationResultsMACoCoCp",
DROP COLUMN "valuationResultsMACoCoLomd",
DROP COLUMN "valuationResultsMATransactionCp",
DROP COLUMN "valuationResultsMATransactionLomd",
ADD COLUMN     "underlyingForecastFinancialYearYearIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "underlyingForecastFinancialYearYearValue" INTEGER,
ADD COLUMN     "underlyingLatestFinancialYearOthersIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "underlyingLatestFinancialYearOthersValue" DOUBLE PRECISION,
ADD COLUMN     "underlyingLatestFinancialYearYearIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "underlyingLatestFinancialYearYearValue" INTEGER,
ADD COLUMN     "valuationResultsDcfLocdIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "valuationResultsDcfLocdValue" DOUBLE PRECISION,
ADD COLUMN     "valuationResultsDcfLomdIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "valuationResultsDcfLomdValue" DOUBLE PRECISION,
ADD COLUMN     "valuationResultsDcfTerminalGrowthRateIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "valuationResultsDcfTerminalGrowthRateValue" DOUBLE PRECISION,
ADD COLUMN     "valuationResultsMACoCoCpIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "valuationResultsMACoCoCpValue" DOUBLE PRECISION,
ADD COLUMN     "valuationResultsMACoCoLomdIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "valuationResultsMACoCoLomdValue" DOUBLE PRECISION,
ADD COLUMN     "valuationResultsMATransactionCpIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "valuationResultsMATransactionCpValue" DOUBLE PRECISION,
ADD COLUMN     "valuationResultsMATransactionLomdIsNA" BOOLEAN NOT NULL,
ADD COLUMN     "valuationResultsMATransactionLomdValue" DOUBLE PRECISION,
DROP COLUMN "underlyingLatestFinancialYearNav",
ADD COLUMN     "underlyingLatestFinancialYearNav" DOUBLE PRECISION;
