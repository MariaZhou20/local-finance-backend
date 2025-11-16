-- AlterEnum
BEGIN;
CREATE TYPE "DisbursementPurpose_new" AS ENUM ('Client_Project', 'Internal_Project', 'Office_Admin', 'Marketing_Event', 'BD', 'Staff_Claim', 'EngagementLetter');
ALTER TABLE "Disbursement" ALTER COLUMN "purpose" TYPE "DisbursementPurpose_new" USING ("purpose"::text::"DisbursementPurpose_new");
ALTER TYPE "DisbursementPurpose" RENAME TO "DisbursementPurpose_old";
ALTER TYPE "DisbursementPurpose_new" RENAME TO "DisbursementPurpose";
DROP TYPE "DisbursementPurpose_old";
COMMIT;

-- AlterEnum
BEGIN;
CREATE TYPE "JobProgress_new" AS ENUM ('Engagement_Letter_Stage', 'Acceptance_by_Client', 'Draft_Result_Circulated', 'Queries_from_Management_or_Auditors', 'Draft_Report_Circulated', 'Final_Report_Signed');
ALTER TABLE "Job" ALTER COLUMN "progress" DROP DEFAULT;
ALTER TABLE "Job" ALTER COLUMN "progress" TYPE "JobProgress_new" USING ("progress"::text::"JobProgress_new");
ALTER TYPE "JobProgress" RENAME TO "JobProgress_old";
ALTER TYPE "JobProgress_new" RENAME TO "JobProgress";
DROP TYPE "JobProgress_old";
ALTER TABLE "Job" ALTER COLUMN "progress" SET DEFAULT 'Engagement_Letter_Stage';
COMMIT;

-- DropForeignKey
ALTER TABLE "Disbursement" DROP CONSTRAINT "Disbursement_proposalMicId_fkey";

-- DropForeignKey
ALTER TABLE "Job" DROP CONSTRAINT "Job_proposalFileId_fkey";

-- DropIndex
DROP INDEX "Job_proposalCode_key";

-- DropIndex
DROP INDEX "Job_proposalFileId_key";

-- AlterTable
ALTER TABLE "Disbursement" DROP COLUMN "proposalCode",
DROP COLUMN "proposalMicId",
ADD COLUMN     "elRefCode" TEXT,
ADD COLUMN     "engagementLetterMicId" TEXT;

-- AlterTable
ALTER TABLE "Job" DROP COLUMN "proposalCode",
DROP COLUMN "proposalFileId",
DROP COLUMN "proposalSignDate",
ADD COLUMN     "elRefCode" TEXT NOT NULL,
ADD COLUMN     "engagementLetterFileId" TEXT,
ADD COLUMN     "engagementLetterSignDate" TIMESTAMP(3),
ALTER COLUMN "progress" SET DEFAULT 'Engagement_Letter_Stage';

-- CreateIndex
CREATE UNIQUE INDEX "Job_elRefCode_key" ON "Job"("elRefCode");

-- CreateIndex
CREATE UNIQUE INDEX "Job_engagementLetterFileId_key" ON "Job"("engagementLetterFileId");

-- AddForeignKey
ALTER TABLE "Disbursement" ADD CONSTRAINT "Disbursement_engagementLetterMicId_fkey" FOREIGN KEY ("engagementLetterMicId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_engagementLetterFileId_fkey" FOREIGN KEY ("engagementLetterFileId") REFERENCES "File"("id") ON DELETE SET NULL ON UPDATE CASCADE;

