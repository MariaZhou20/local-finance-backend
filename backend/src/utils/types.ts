import { GraphQLExecutionContext } from "@nestjs/graphql";
import { Request, Response } from "express";

export interface TableResult<T = any> {
  data: T[];
  totalRecords: number;
}

export interface FinancialYear {
  start: Date;
  end: Date;
}

export enum NotificationContentType {
  CpvJobWaitingApprove = "cpvJobWaitingApprove",
  CpvJobFirstApproved = "cpvJobFirstApproved",
  CpvJobSecondApproved = "cpvJobSecondApproved",
  CpvJobThirdApproved = "cpvJobThirdApproved",
  CpvJobRejectedByFirstApprover = "cpvJobRejectedByFirstApprover",
  CpvJobRejectedBySecondApprover = "cpvJobRejectedBySecondApprover",
  CpvJobRejectedByThirdApprover = "cpvJobRejectedByThirdApprover",
  DisbursementApprovedorRejected = "disbursementRejected",
  JobClosingApprovedByAdmin = "jobClosingApprovedByAdmin",
  JobClosingApprovedByMic = "jobClosingApprovedByMic",
  JobClosingRejected = "jobClosingRejected",
  JobClosingOldDataStatusRejected = "jobClosingOldDataStatusRejected",
  JobClosingOldDataStatusNotRejected = "jobClosingOldDataStatusNotRejected",
  Terminated = "terminated",
}

export enum CompanyLocationRegion {
  HK = "HK",
  PRC = "PRC",
}

export type GraphQLContext = GraphQLExecutionContext & {
  req: Request;
  res: Response;
};
