/*
  Warnings:

  - The values [HZVAL] on the enum `CompanyName` will be removed. If these variants are still used in the database, this will fail.
  - The values [HZ_BV,HZ_FA] on the enum `JobType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "CompanyName_new" AS ENUM ('HKVAL', 'SHVAL', 'BJVAL', 'BJGF', 'RAL_IC', 'RAL_ESG', 'CPV_SV', 'CPV_VA', 'CPV_STV', 'SZVAL', 'CORP');
ALTER TABLE "Job" ALTER COLUMN "companyName" TYPE "CompanyName_new" USING ("companyName"::text::"CompanyName_new");
ALTER TABLE "JobRefCode" ALTER COLUMN "companyName" TYPE "CompanyName_new" USING ("companyName"::text::"CompanyName_new");
ALTER TYPE "CompanyName" RENAME TO "CompanyName_old";
ALTER TYPE "CompanyName_new" RENAME TO "CompanyName";
DROP TYPE "CompanyName_old";
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "JobType_new" AS ENUM ('HK_BV', 'HK_FA', 'SH_BV', 'SH_FA', 'BJ_BV', 'BJ_FA', 'BJ_VA', 'BJ_SV', 'BJ_STV', 'BJ_GF', 'HK_IC', 'HK_ESG', 'HK_CP', 'SZ_BV', 'SZ_FA', 'SZ_IC', 'SZ_ESG');
ALTER TABLE "Job" ALTER COLUMN "type" TYPE "JobType_new" USING ("type"::text::"JobType_new");
ALTER TYPE "JobType" RENAME TO "JobType_old";
ALTER TYPE "JobType_new" RENAME TO "JobType";
DROP TYPE "JobType_old";
COMMIT;
