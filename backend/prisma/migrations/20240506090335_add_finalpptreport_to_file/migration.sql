/*
  Warnings:

  - A unique constraint covering the columns `[finalPptReportId]` on the table `Job` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Job" ADD COLUMN     "finalPptReportId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Job_finalPptReportId_key" ON "Job"("finalPptReportId");

-- AddForeignKey
ALTER TABLE "Job" ADD CONSTRAINT "Job_finalPptReportId_fkey" FOREIGN KEY ("finalPptReportId") REFERENCES "File"("id") ON DELETE SET NULL ON UPDATE CASCADE;
