import {
  BillingRequestTableData,
  GetBillingRequestTableResults,
  Scalars,
  BillingRequestStatus,
} from "../../graphql-definition.js";

export interface KnexBillingRequestTable {
  id: string;
  billingRequestCode: string;
  status: BillingRequestStatus;
  jobId: string;
  code: string;
  engagementPartyName: string;
  isFinal: boolean;
  invoiceNo: string;
  amount: number;
  updatedAt: Scalars["DateTime"]["output"];
  outstandingAmount: number;
  createdByUserEmail: string;
  billingStage: [number];
}

export const knexToBillingRequestTable = (
  knexData: KnexBillingRequestTable[],
  totalRecords: number,
): GetBillingRequestTableResults => {
  const data = knexData.map<BillingRequestTableData>(({ code, ...rest }) => ({
    ...rest,
    jobCode: code,
  }));
  return { data, totalRecords };
};

export interface KnexBillingRequestTableExport
  extends Omit<KnexBillingRequestTable, "billingStage"> {}

export const knexToBillingRequestTableExport = (
  knexData: KnexBillingRequestTableExport[],
): BillingRequestTableData[] => {
  const data = knexData.map<BillingRequestTableData>(({ code, ...rest }) => ({
    ...rest,
    jobCode: code,
  }));
  return data;
};
