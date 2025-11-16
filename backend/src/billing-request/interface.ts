import {
  BillingRecord,
  BillingRequest,
  BillingRequestApproval,
  ClaimItem,
  Disbursement,
  Job,
  JobFee,
  JobMember,
  JobMic,
  Language,
  Receipt,
  User,
  Prisma,
} from "@prisma/client";
import { FinancialYear } from "../utils/types.js";

export interface CreateOneBillingRequestServiceData {
  jobCode: string;
  verifiedJobFees: { id: string }[];
  financialYear: FinancialYear;
  isDraft: boolean;
  isFinal: boolean;
  language: Language;
  remark?: string;
  billingAddress: string;
  contactNo: string;
  contactPerson: string;
}

export interface ApproveBillingRequestServiceData {
  billingRequestId: string;
  id: string;
  approve: boolean;
  remark?: string;
  billingRequestUpdateInput: Prisma.BillingRequestUpdateInput;
}

export type BillingRequestResult = BillingRequest & {
  Receipts: Receipt[];
  Job: Job & {
    JobMembers: JobMember[];
    JobMics: JobMic[];
    JobFees: JobFee[];
    Disbursements: Disbursement[];
    BillingRequests: (BillingRequest & {
      Disbursements: Disbursement[];
    })[];
  };
  JobFees: JobFee[];
  BillingRequestApprovals: (BillingRequestApproval & {
    Approver: User;
  })[];
  BillingRecord: BillingRecord;
  Disbursements: (Disbursement & {
    ClaimItems: ClaimItem[];
  })[];
};
