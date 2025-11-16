import { Scalars } from "@avista/jwt-common/resource-graphql.js";
import { GetReceiptsTableResults, ReceiptTableData } from "../../graphql-definition.js";

export interface KnexReceiptTable {
  id: string;
  receiptNo: string;
  date: string;
  createdByUserEmail: string;
  createdAt: Scalars["DateTime"]["output"];
  updatedAt: Scalars["DateTime"]["output"];
  amount: number;
  code: string;
  currency: string;
  invoiceNo: string;
}

export const knexToReceiptTable = (
  knexData: KnexReceiptTable[],
  totalRecords: number,
): GetReceiptsTableResults => {
  const data = knexData.map<ReceiptTableData>(({ code, ...rest }) => ({
    ...rest,
    jobCode: code,
  }));

  return { data, totalRecords };
};

export interface KnexExportReceiptTable extends KnexReceiptTable {}

export const knexToeExportReceiptTable = (knexData: KnexExportReceiptTable[]): ReceiptTableData[] =>
  knexData.map<ReceiptTableData>(({ code, ...rest }) => ({
    ...rest,
    jobCode: code,
  }));
