import {
  DisbursementPurpose,
  GetUberTripRecordTableResults,
  Scalars,
  UberTripRecordStatus,
  UberTripRecordTableData,
} from "src/graphql-definition.js";

// u = uber_trip_record
// r = uber_trip_record_raw
// d = disbursement_claim_item
export interface KnexUberTripRecordTable {
  id: string; // u.id
  tripRecordCode: string; // u.tripRecordCode
  applicantEmail: string; // u.applicantEmail
  account: string; // u.account
  disbursement: {
    id: string; // d.id
    refNo: string; // d.refNo
  };
  status: string; // u.status
  remark: string; // u.remark
  requestTime: Scalars["DateTime"]["output"]; // r.requestTime
  fareInHKD: number; // r.fareInHKD
  expenseCode: string; // r.expenseCode
  expenseMemo: string; // r.expenseMemo
  duration: number; // r.duration
  distance: number; // r.distance
  startLocation: string; // r.startLocation
  endLocation: string; // r.endLocation
  city: string; // r.city
  service: string; // r.service
  purpose: string; // d.purpose
  jobCode: string; // u.jobCode
}

export const knexToUberTripRecordTable = (
  knexData: KnexUberTripRecordTable[],
  totalRecords: number,
): GetUberTripRecordTableResults => {
  const data = knexData.map<UberTripRecordTableData>(({ ...rest }) => ({
    ...rest,
    status: rest.status as unknown as UberTripRecordStatus,
    purpose: rest.purpose as unknown as DisbursementPurpose,
  }));

  return { data, totalRecords };
};
