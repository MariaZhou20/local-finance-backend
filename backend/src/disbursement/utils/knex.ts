import {
  DisbursementPurpose,
  DisbursementStatus,
  DisbursementTableData,
  GetDisbursementsTableResults,
  GetOtDisbursementSummaryTableResults,
  JobStatus,
  OtDisbursementSummaryTableData,
  Scalars,
} from "../../graphql-definition.js";

export interface KnexDisbursementTable {
  id: string; // d.id
  status: DisbursementStatus; // d.status
  refNo: number; // d.refNo
  applicantName: string; // d.applicant
  purpose: DisbursementPurpose; // d.purpose
  code: string; // j.code
  localCurrency: string; // d.localCurrency
  total: number; // d.total
  invoiceNo: string; // b.invoiceNo
  createdAt: Scalars["DateTime"]["output"]; // d.createdAt
  createdByUserName: string; // d.createdByUserEmail
}

export const knexToDisbursementTable = (
  knexData: KnexDisbursementTable[],
  totalRecords: number,
): GetDisbursementsTableResults => {
  const data = knexData.map<DisbursementTableData>(({ code, ...rest }) => ({
    ...rest,
    jobCode: code,
  }));

  return { data, totalRecords };
};

export interface KnexOtDisbursementSummaryTable {
  id: string; // d.id
  jobCode: string; // j.code
  jobFolderName: string; // j.folderName
  jobStatus: JobStatus; // j.status
  disbursementQuota: {
    localCurrency: string;
    totalJobFee: number;
    totalDisbursement: number;
    disbursementCapacity: number;
    disbursementSpentPercentage: number;
  };
}

export const knexToOtDisbursementSummaryTable = (
  knexData: KnexOtDisbursementSummaryTable[],
  totalRecords: number,
): GetOtDisbursementSummaryTableResults => {
  const data = knexData.map<OtDisbursementSummaryTableData>(({ ...rest }) => ({
    ...rest,
  }));

  return { data, totalRecords };
};
