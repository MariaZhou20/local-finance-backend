-- AlterTable
ALTER TABLE "JobMember" ADD COLUMN     "responsibleMicEmail" TEXT;

-- AddForeignKey
ALTER TABLE "JobMember" ADD CONSTRAINT "JobMember_responsibleMicEmail_fkey" FOREIGN KEY ("responsibleMicEmail") REFERENCES "User"("email") ON DELETE SET NULL ON UPDATE CASCADE;
