import { Currency, DisbursementPurpose, UberTripRecordRaw } from "@prisma/client";

export enum ExpenseCodeType {
  JOB = "JOB",
  INTERNAL_JOB = "INTERNAL_JOB",
}

export type CreateTripRecordLinkedDisbursementArgs = {
  expenseCodeType: ExpenseCodeType;
  tripRecordRaw: UberTripRecordRaw;
  disbursementExpenseId: string;
  total: number;
  exchangeRate: number;
  purpose: DisbursementPurpose;
  remark?: string;
  jobId?: string;
  internalJobCode?: string;
  localCurrency: Currency;
};

export type GetExchangeRateAndTotalArgs = {
  disbursementCurrency: Currency;
  localCurrencyCode: Currency;
  requestTime: Date;
  transactionAmountInLocalCurrency: number;
};

export type CheckJobDisbursementCapacityArgs = {
  totalClaimAmount: number;
  totalDisbursementAmount?: number;
  jobDisbursementCapacity?: number;
};
