import {
  DisbursementPurpose,
  GetDidiTripRecordTableResults,
  DidiTripRecordStatus,
  DidiTripRecordTableData,
} from "src/graphql-definition.js";

// d = didi_trip_record
// r = didi_trip_record_raw
// c = disbursement_claim_item
export interface KnexDidiTripRecordTable {
  id: string; // d.id
  tripRecordCode: string; // d.tripRecordCode
  applicantEmail: string; // d.applicantEmail
  jobCode: string; // d.jobCode
  disbursement: {
    id: string; // c.id
    refNo: string; // c.refNo
  };
  status: string; // d.status
  remark: string; // d.remark
  createTime: string; // r.createTime
  requireLevel: string; // r.requireLevel
  actualStartName: string; // r.actualStartName
  actualEndName: string; // r.actualEndName
  normalDistance: string; // r.normalDistance
  actualPrice: string; // r.actualPrice
  cityName: string; // r.cityName
  rule_name: string; // r.rule_name
  isInvoice: boolean; // r.isInvoice
  purpose: string; // c.purpose
}
