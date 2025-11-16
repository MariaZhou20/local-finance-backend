/*
  Warnings:

  - The values [CPV_AES,CPV_VS] on the enum `CompanyName` will be removed. If these variants are still used in the database, this will fail.
  - The values [BJ_VS,BJ_AES] on the enum `JobType` will be removed. If these variants are still used in the database, this will fail.
  - A unique constraint covering the columns `[annexId]` on the table `Job` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "CompanyName_new" AS ENUM ('HKVAL', 'SHVAL', 'BJVAL', 'RAL_IC', 'RAL_ESG', 'CPV_SV', 'CPV_VA', 'CPV_STV', 'SZVAL', 'CORP', 'HZVAL');
ALTER TABLE "Job" ALTER COLUMN "companyName" TYPE "CompanyName_new" USING ("companyName"::text::"CompanyName_new");
ALTER TYPE "CompanyName" RENAME TO "CompanyName_old";
ALTER TYPE "CompanyName_new" RENAME TO "CompanyName";
DROP TYPE "CompanyName_old";
COMMIT;

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "JobStatus" ADD VALUE 'CPV_Applied_Wait_First_Approve';
ALTER TYPE "JobStatus" ADD VALUE 'CPV_Applied_Wait_Second_Approve';
ALTER TYPE "JobStatus" ADD VALUE 'CPV_Applied_Wait_Third_Approve';
ALTER TYPE "JobStatus" ADD VALUE 'CPV_Rejected_By_First_Approver';
ALTER TYPE "JobStatus" ADD VALUE 'CPV_Rejected_By_Second_Approver';
ALTER TYPE "JobStatus" ADD VALUE 'CPV_Rejected_By_Third_Approver';

-- AlterEnum
BEGIN;
CREATE TYPE "JobType_new" AS ENUM ('HK_BV', 'HK_FA', 'SH_BV', 'SH_FA', 'BJ_BV', 'BJ_FA', 'BJ_VA', 'BJ_SV', 'BJ_STV', 'HK_IC', 'HK_ESG', 'HK_CP', 'SZ_BV', 'SZ_FA', 'SZ_IC', 'SZ_ESG', 'HZ_BV', 'HZ_FA');
ALTER TABLE "Job" ALTER COLUMN "type" TYPE "JobType_new" USING ("type"::text::"JobType_new");
ALTER TYPE "JobType" RENAME TO "JobType_old";
ALTER TYPE "JobType_new" RENAME TO "JobType";
DROP TYPE "JobType_old";
COMMIT;

-- AlterTable
ALTER TABLE "Job" ADD COLUMN     "annexId" TEXT;

-- CreateTable
CREATE TABLE "JobPartner" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "jobId" TEXT NOT NULL,

    CONSTRAINT "JobPartner_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "JobPartner_jobId_key" ON "JobPartner"("jobId");

-- CreateIndex
CREATE UNIQUE INDEX "Job_annexId_key" ON "Job"("annexId");

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_annexId_fkey" FOREIGN KEY ("annexId") REFERENCES "File"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobPartner" ADD CONSTRAINT "JobPartner_email_fkey" FOREIGN KEY ("email") REFERENCES "User"("email") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "JobPartner" ADD CONSTRAINT "JobPartner_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
