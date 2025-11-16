import { DisbursementPurpose, DisbursementStatus } from "../../graphql-definition.js";

export enum UberProgrammes {
  OT_Travel = "OT Travel",
  Project_Related_Travel = "Project Related Travel",
  Business_Development_For_MP = "Business Development For MP",
  Internal_Project = "Internal Project",
}

export type UberDisbursementCreateInput = {
  tripId: string;
  jobId: string;
  internalJobCode: string;
  status: DisbursementStatus;
  claimByAdmin: boolean;
  purpose: DisbursementPurpose;
  localCurrency: string;
  total: number;
  createdByUserEmail: string;
  applicantEmail: string;
  ClaimItems: {
    date: Date;
    description: string;
    foreignCurrency: string;
    foreignAmount: number;
    exchangeRate: number;
    uberDisbursementExpenseCode: string;
  };
};

export type UberDisbursementExpenseCodeMapper = Record<UberProgrammes, string>;

export type UberDisbursementPurposeMapper = Record<UberProgrammes, DisbursementPurpose>;

export type UberDisbursementStatusMapper = Record<UberProgrammes, DisbursementStatus>;

export type UberDisbursementDescriptionMapper = Record<UberProgrammes, string>;
