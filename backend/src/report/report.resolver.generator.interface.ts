import { JobPayload } from "@prisma/client";
import { Department, EmploymentStatus, WorkingLocation } from "../api/generated/resource-sdk.js";

export interface PMRMemberData {
  memberName: string;
  isMIC: boolean;
  withinActualHours: number[];
  accumulatedHours: number;
  proposedHours: number;
}
export interface PMRJobRecord {
  code: string;
  description: string;
  members: PMRMemberData[];
}
export interface GeneratePMRRecord {
  micName: string;
  jobRecords: PMRJobRecord[];
}
export interface PMRReportData {
  startDate: Date;
  endDate: Date;
  generateRecords: GeneratePMRRecord[];
}

export interface ProfitabilityStaffRecord {
  name: string;
  hourlyRate: number;
  order: number;
  email: string;
  department: Department;
  workingLocation: WorkingLocation;
  employmentStatus: EmploymentStatus;
}

export interface ProjectProfitabilityReportJobRecord
  extends Pick<
    JobPayload["scalars"],
    | "code"
    | "engagementPartyName"
    | "description"
    | "status"
    | "currency"
    | "isDisbursementInclusive"
    | "updatedAt"
  > {
  micName: string;
  disbursementTotalAmount: number;
  jobFee: number;
  toHKDRate: number;
  staffHours: {
    email: string;
    order: number;
    hours: number;
  }[];
}

export const projectProfitabilityReportColumnOrder: Record<
  | keyof Pick<
      ProjectProfitabilityReportJobRecord,
      "code" | "engagementPartyName" | "description" | "micName" | "jobFee"
    >
  | "profitability %"
  | "jobFeeInHkd",
  number
> = {
  code: 0,
  engagementPartyName: 1,
  description: 2,
  micName: 3,
  jobFee: 4,
  jobFeeInHkd: 5,
  "profitability %": 6,
};

export interface ProjectProfitabilityReportData {
  // staff email as key
  staffRecords: Map<string, ProfitabilityStaffRecord>;
  projectProfitabilityReportDataJobRecords: ProjectProfitabilityReportJobRecord[];
  isForMic: Boolean;
}
