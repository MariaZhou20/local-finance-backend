/*
  Warnings:

  - A unique constraint covering the columns `[year,companyName,isMbp]` on the table `JobRefCode` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `isMbp` to the `Job` table without a default value. This is not possible if the table is not empty.
  - Added the required column `isMbp` to the `JobRefCode` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "JobRefCode_year_companyName_key";

-- AlterTable
ALTER TABLE "Job" ADD COLUMN "isMbp" BOOLEAN NOT NULL;

-- AlterTable
ALTER TABLE "JobRefCode" ADD COLUMN     "isMbp" BOOLEAN NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "JobRefCode_year_companyName_isMbp_key" ON "JobRefCode"("year", "companyName", "isMbp");
