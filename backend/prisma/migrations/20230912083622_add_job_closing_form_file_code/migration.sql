/*
  Warnings:

  - You are about to drop the column `FormFileType` on the `File` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[jobClosingFormFileCode]` on the table `File` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "File" DROP COLUMN "FormFileType",
ADD COLUMN     "JobClosingFormFileType" "JobClosingFormFileType",
ADD COLUMN     "jobClosingFormFileCode" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "File_jobClosingFormFileCode_key" ON "File"("jobClosingFormFileCode");
