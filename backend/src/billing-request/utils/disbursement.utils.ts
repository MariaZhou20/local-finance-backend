import { BillingRequest, JobFee, Receipt } from "@prisma/client";

export function calculateBillingRequestAmounts(
  billingRequest: BillingRequest,
  jobFees: JobFee[],
  receipts: Receipt[],
  vatValue: number,
): {
  amount: number;
  outstandingAmount: number;
} {
  const amountBeforeVat =
    jobFees.reduce((acc, jf) => jf.amount + acc, 0) + billingRequest.billingAmountForDisbursement;

  const vatAmount = Math.round(amountBeforeVat * vatValue);

  const amount = amountBeforeVat + vatAmount;

  const outstandingAmount = amount - receipts.reduce((acc, r) => r.amount + acc, 0);

  return { amount, outstandingAmount };
}
