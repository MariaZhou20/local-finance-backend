import { DisbursementPurpose, DisbursementStatus } from "@prisma/client";

export type DidiDisbursementCreateInput = {
  orderId: string;
  jobId?: string;
  internalJobCode?: string;
  status: DisbursementStatus;
  claimByAdmin: boolean;
  purpose: DisbursementPurpose;
  localCurrency: string;
  total: number;
  createdByUserEmail: string;
  applicantEmail: string;
  remark?: string;
  claimItem: {
    date: Date;
    description: string;
    foreignCurrency: string;
    foreignAmount: number;
    exchangeRate: number;
    disbursementExpenseId: string;
  };
};

export type CreateDidiTripRecordLinkedDisbursementArgs = {
  // TODO
  tripRecordRaw: {
    orderId: string;
    passengerName: string;
    memberId: number;
    createTime: string;
    actualPrice: string;
    companyRealPay: string;
    remark: string;
    rule_name: string;
  };
  disbursementExpenseId: string;
  disbursementPurpose: DisbursementPurpose;
  disbursementDescription: string;
  total: number;
  exchangeRate: number;
  purpose: DisbursementPurpose;
  jobId?: string;
  internalJobCode?: string;
  localCurrency: string;
  remark?: string;
  elRefCode?: string;
};
