-- CreateEnum
CREATE TYPE "DidiTripRecordStatus" AS ENUM ('Pending', 'Success', 'Rejected', 'Failed', 'Approved');

-- CreateTable
CREATE TABLE "DidiTripRecord" (
    "id" TEXT NOT NULL,
    "tripRecordCode" TEXT NOT NULL,
    "applicantEmail" TEXT NOT NULL,
    "status" "DidiTripRecordStatus" NOT NULL DEFAULT 'Pending',
    "remark" TEXT,
    "disbursementClaimItemId" TEXT,
    "didiTripRecordRawId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DidiTripRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DidiTripRecordRaw" (
    "orderId" TEXT NOT NULL,
    "passengerName" TEXT NOT NULL,
    "memberId" DOUBLE PRECISION NOT NULL,
    "groupId" TEXT NOT NULL,
    "useCarType" TEXT NOT NULL,
    "requireLevel" TEXT NOT NULL,
    "useCarSrv" TEXT NOT NULL,
    "cityName" TEXT NOT NULL,
    "destCityName" TEXT NOT NULL,
    "actualStartName" TEXT NOT NULL,
    "actualEndName" TEXT NOT NULL,
    "normalDistance" TEXT NOT NULL,
    "createTime" TEXT NOT NULL,
    "beginChargeTime" TEXT NOT NULL,
    "finishTime" TEXT NOT NULL,
    "payTime" TEXT NOT NULL,
    "actualPrice" TEXT NOT NULL,
    "companyRealPay" TEXT NOT NULL,
    "personalRealPay" TEXT NOT NULL,
    "price" TEXT[],
    "totalCost" TEXT NOT NULL,
    "discountFee" TEXT NOT NULL,
    "refundTime" TEXT NOT NULL,
    "refundPrice" TEXT NOT NULL,
    "budgetCenterId" TEXT NOT NULL,
    "rule_name" TEXT NOT NULL,
    "remark" TEXT NOT NULL,
    "isInvoice" BOOLEAN NOT NULL,
    "reimbursementFlag" DOUBLE PRECISION NOT NULL,
    "payType" TEXT NOT NULL,

    CONSTRAINT "DidiTripRecordRaw_pkey" PRIMARY KEY ("orderId")
);

-- CreateTable
CREATE TABLE "DidiJobBudgetCenter" (
    "id" TEXT NOT NULL,
    "budgetId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "jobId" TEXT,

    CONSTRAINT "DidiJobBudgetCenter_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DidiTripRecordRuleConfig" (
    "id" TEXT NOT NULL,
    "ruleName" TEXT NOT NULL,
    "disbursementExpenseId" TEXT NOT NULL,
    "disbursementPurpose" "DisbursementPurpose" NOT NULL,
    "disbursementDescription" TEXT,

    CONSTRAINT "DidiTripRecordRuleConfig_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DidiMember" (
    "memberId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "DidiMember_pkey" PRIMARY KEY ("memberId")
);

-- CreateTable
CREATE TABLE "_DidiJobBudgetCenterToUser" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "DidiTripRecord_tripRecordCode_key" ON "DidiTripRecord"("tripRecordCode");

-- CreateIndex
CREATE UNIQUE INDEX "DidiTripRecord_disbursementClaimItemId_key" ON "DidiTripRecord"("disbursementClaimItemId");

-- CreateIndex
CREATE UNIQUE INDEX "DidiTripRecord_didiTripRecordRawId_key" ON "DidiTripRecord"("didiTripRecordRawId");

-- CreateIndex
CREATE UNIQUE INDEX "DidiJobBudgetCenter_budgetId_key" ON "DidiJobBudgetCenter"("budgetId");

-- CreateIndex
CREATE UNIQUE INDEX "DidiTripRecordRuleConfig_ruleName_key" ON "DidiTripRecordRuleConfig"("ruleName");

-- CreateIndex
CREATE UNIQUE INDEX "DidiMember_userId_key" ON "DidiMember"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "_DidiJobBudgetCenterToUser_AB_unique" ON "_DidiJobBudgetCenterToUser"("A", "B");

-- CreateIndex
CREATE INDEX "_DidiJobBudgetCenterToUser_B_index" ON "_DidiJobBudgetCenterToUser"("B");

-- AddForeignKey
ALTER TABLE "DidiTripRecord" ADD CONSTRAINT "DidiTripRecord_disbursementClaimItemId_fkey" FOREIGN KEY ("disbursementClaimItemId") REFERENCES "ClaimItem"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DidiTripRecord" ADD CONSTRAINT "DidiTripRecord_didiTripRecordRawId_fkey" FOREIGN KEY ("didiTripRecordRawId") REFERENCES "DidiTripRecordRaw"("orderId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DidiTripRecordRaw" ADD CONSTRAINT "DidiTripRecordRaw_budgetCenterId_fkey" FOREIGN KEY ("budgetCenterId") REFERENCES "DidiJobBudgetCenter"("budgetId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DidiJobBudgetCenter" ADD CONSTRAINT "DidiJobBudgetCenter_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "Job"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DidiTripRecordRuleConfig" ADD CONSTRAINT "DidiTripRecordRuleConfig_disbursementExpenseId_fkey" FOREIGN KEY ("disbursementExpenseId") REFERENCES "DisbursementExpense"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DidiMember" ADD CONSTRAINT "DidiMember_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_DidiJobBudgetCenterToUser" ADD CONSTRAINT "_DidiJobBudgetCenterToUser_A_fkey" FOREIGN KEY ("A") REFERENCES "DidiJobBudgetCenter"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_DidiJobBudgetCenterToUser" ADD CONSTRAINT "_DidiJobBudgetCenterToUser_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
