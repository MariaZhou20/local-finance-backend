/*
  Warnings:

  - The `compensationDetails` column on the `JobClosingFormRoyaltyRateTransaction` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "JobClosingFormRoyaltyRateTransaction" DROP COLUMN "compensationDetails",
ADD COLUMN     "compensationDetails" DOUBLE PRECISION;
