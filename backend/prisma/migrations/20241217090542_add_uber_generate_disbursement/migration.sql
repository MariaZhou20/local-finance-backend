-- CreateEnum
CREATE TYPE "UberTripRecordStatus" AS ENUM ('Pending', 'Success', 'Failed');

-- CreateEnum
CREATE TYPE "UberAccount" AS ENUM ('AVA_Intelligent_Partners_Limited', 'AVISTA_Valuation_Advisory_Limited', 'AVISTA_Risk_Advisory_Limited');

-- DropForeignKey
ALTER TABLE "Disbursement" DROP CONSTRAINT "Disbursement_attachmentId_fkey";

-- AlterTable
ALTER TABLE "Disbursement" ALTER COLUMN "attachmentId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Job" ADD COLUMN     "isDisbursementCapacityDefault" BOOLEAN NOT NULL DEFAULT true;

-- CreateTable
CREATE TABLE "UberTripRecord" (
    "id" TEXT NOT NULL,
    "tripRecordCode" TEXT NOT NULL,
    "applicantEmail" TEXT NOT NULL,
    "account" "UberAccount" NOT NULL,
    "status" "UberTripRecordStatus" NOT NULL DEFAULT 'Pending',
    "remark" TEXT,
    "disbursementClaimItemId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "uberTripRecordRawId" TEXT NOT NULL,

    CONSTRAINT "UberTripRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UberTripRecordRaw" (
    "tripId" TEXT NOT NULL,
    "transactionTimestamp" TIMESTAMP(3) NOT NULL,
    "requestTime" TIMESTAMP(3) NOT NULL,
    "dropOffTime" TIMESTAMP(3) NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "employeeId" TEXT NOT NULL,
    "service" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "distance" DOUBLE PRECISION NOT NULL,
    "duration" DOUBLE PRECISION NOT NULL,
    "pickupAddress" TEXT NOT NULL,
    "dropOffAddress" TEXT NOT NULL,
    "expenseCode" TEXT NOT NULL,
    "expenseMemo" TEXT NOT NULL,
    "invoices" TEXT NOT NULL,
    "program" TEXT NOT NULL,
    "group" TEXT NOT NULL,
    "paymentMethod" TEXT NOT NULL,
    "transactionType" TEXT NOT NULL,
    "fareInLocalCurrency" DOUBLE PRECISION NOT NULL,
    "taxesInLocalCurrency" DOUBLE PRECISION NOT NULL,
    "tipInLocalCurrency" DOUBLE PRECISION NOT NULL,
    "transactionAmountInLocalCurrency" DOUBLE PRECISION NOT NULL,
    "localCurrencyCode" TEXT NOT NULL,
    "fareInHKD" DOUBLE PRECISION NOT NULL,
    "taxesInHKD" DOUBLE PRECISION NOT NULL,
    "tipInHKD" DOUBLE PRECISION NOT NULL,
    "transactionAmountInHKD" DOUBLE PRECISION NOT NULL,
    "estimatedServiceAndTechnologyFeeInHKD" DOUBLE PRECISION NOT NULL,
    "invoiceNumber" TEXT NOT NULL,
    "deductionsInLocalCurrency" DOUBLE PRECISION NOT NULL,
    "isGroupOrder" BOOLEAN NOT NULL,
    "fulfilmentType" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "cancellationType" TEXT NOT NULL,
    "membershipSavingsLocalCurrency" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "UberTripRecordRaw_pkey" PRIMARY KEY ("tripId")
);

-- CreateIndex
CREATE UNIQUE INDEX "UberTripRecord_tripRecordCode_key" ON "UberTripRecord"("tripRecordCode");

-- CreateIndex
CREATE UNIQUE INDEX "UberTripRecord_disbursementClaimItemId_key" ON "UberTripRecord"("disbursementClaimItemId");

-- CreateIndex
CREATE UNIQUE INDEX "UberTripRecord_uberTripRecordRawId_key" ON "UberTripRecord"("uberTripRecordRawId");

-- AddForeignKey
ALTER TABLE "Disbursement" ADD CONSTRAINT "Disbursement_attachmentId_fkey" FOREIGN KEY ("attachmentId") REFERENCES "File"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UberTripRecord" ADD CONSTRAINT "UberTripRecord_disbursementClaimItemId_fkey" FOREIGN KEY ("disbursementClaimItemId") REFERENCES "ClaimItem"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UberTripRecord" ADD CONSTRAINT "UberTripRecord_uberTripRecordRawId_fkey" FOREIGN KEY ("uberTripRecordRawId") REFERENCES "UberTripRecordRaw"("tripId") ON DELETE RESTRICT ON UPDATE CASCADE;
