import {
  BillingRecordTableData,
  Currency,
  BillingRecordStatus,
  GetBillingRecordTableResults,
  Scalars,
} from "../../graphql-definition.js";

export interface KnexBillingRecordTable {
  id: string; // "brec.id"
  status: BillingRecordStatus; // "brec.status"
  billingRecordCode: string; // "brec.code"
  jobId: string;
  invoiceNo: string; // "breq.invoiceNo"
  createdAt: Scalars["DateTime"]["output"]; // "brec.createdAt"
  code: string; // "j.code"
  currency: Currency; // "j.currency"
  amount: number; // "breq.amount"
  outstandingAmount: number; // "breq.outstandingAmount"
  updatedAt: Scalars["DateTime"]["output"]; // "brec.updatedAt"
}

export const knexToBillingRecordTable = (
  knexData: KnexBillingRecordTable[],
  totalRecords: number,
): GetBillingRecordTableResults => {
  const data = knexData.map<BillingRecordTableData>(({ code, ...rest }) => ({
    ...rest,
    jobCode: code,
  }));

  return { data, totalRecords };
};

export interface KnexBillingRecordTableExport extends KnexBillingRecordTable {}

export const knexToBillingRecordTableExport = (
  knexData: KnexBillingRecordTableExport[],
): BillingRecordTableData[] =>
  knexData.map<BillingRecordTableData>(({ code, ...rest }) => ({
    ...rest,
    jobCode: code,
  }));
