-- AlterTable
ALTER TABLE "JobClosing" ADD COLUMN     "overseasFieldsId" TEXT;

-- CreateTable
CREATE TABLE "JobClosingOverseasFields" (
    "id" TEXT NOT NULL,
    "valuationSubjectName" TEXT NOT NULL,
    "valuationSubjectDescription" TEXT NOT NULL,
    "highlights" TEXT NOT NULL,

    CONSTRAINT "JobClosingOverseasFields_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "JobClosing" ADD CONSTRAINT "JobClosing_overseasFieldsId_fkey" FOREIGN KEY ("overseasFieldsId") REFERENCES "JobClosingOverseasFields"("id") ON DELETE SET NULL ON UPDATE CASCADE;
