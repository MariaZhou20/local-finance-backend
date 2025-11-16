-- CreateTable
CREATE TABLE "UberJobExpenseCode" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "jobId" TEXT,

    CONSTRAINT "UberJobExpenseCode_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UberTripRecordProgramConfig" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "disbursementExpenseId" TEXT NOT NULL,
    "disbursementPurpose" "DisbursementPurpose" NOT NULL,
    "disbursementDescription" TEXT NOT NULL,

    CONSTRAINT "UberTripRecordProgramConfig_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_UberJobExpenseCodeToUser" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "UberJobExpenseCode_code_key" ON "UberJobExpenseCode"("code");

-- CreateIndex
CREATE UNIQUE INDEX "UberTripRecordProgramConfig_name_key" ON "UberTripRecordProgramConfig"("name");

-- CreateIndex
CREATE UNIQUE INDEX "_UberJobExpenseCodeToUser_AB_unique" ON "_UberJobExpenseCodeToUser"("A", "B");

-- CreateIndex
CREATE INDEX "_UberJobExpenseCodeToUser_B_index" ON "_UberJobExpenseCodeToUser"("B");

-- AddForeignKey
ALTER TABLE "UberJobExpenseCode" ADD CONSTRAINT "UberJobExpenseCode_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UberTripRecordProgramConfig" ADD CONSTRAINT "UberTripRecordProgramConfig_disbursementExpenseId_fkey" FOREIGN KEY ("disbursementExpenseId") REFERENCES "DisbursementExpense"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UberJobExpenseCodeToUser" ADD CONSTRAINT "_UberJobExpenseCodeToUser_A_fkey" FOREIGN KEY ("A") REFERENCES "UberJobExpenseCode"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UberJobExpenseCodeToUser" ADD CONSTRAINT "_UberJobExpenseCodeToUser_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
