import { Alignment, Borders, Fill, Font } from "exceljs";
import {
  Client,
  ClientIndustry,
  ClientListedInfo,
  HoldingCompany,
} from "../api/generated/crm-sdk.js";
import { Currency } from "../api/generated/resource-sdk.js";
import { JobExport, JobMicExport } from "../graphql-definition.js";

export interface JobMemberExport {
  staffCode: string;
  email: string;
  hourlyRate: number;
  proposedHours: number;
  actualHour: number;
  jobCode: string;
}

export interface JobsExport {
  jobs: JobExport[];
  jobMics: JobMicExport[];
  jobMembers: JobMemberExport[];
}

export interface JobCodeEmail {
  email: string;
  jobCode: string;
  hour: number;
}

export interface SortedJobFee {
  billingStage: number;
  amount: number;
}

export interface CraExport {
  code: string;
  currency: Currency;
  description: string;
  engagementPartyName: string;
  exchangeRate: number;
  jobFeeInTotal: number;
  jobFeeInTotalHK: number;
  micName: string;
  elRefCode: string;
}

export interface StaffHoursSummary {
  cellAddress: string;
  email: string;
  hourlyRate: number;
  name: string;
  position: string;
  staffCode: string;
}

export interface CraFormattingType {
  numFmt?: string;
  font?: Partial<Font>;
  alignment?: Partial<Alignment>;
  border?: Partial<Borders>;
  fill?: Fill;
}

export interface UserMapValue {
  name: string;
  code: string;
}

export type PartialHoldingCompany = Pick<HoldingCompany, "chineseName" | "code" | "name">;

export type ClientsType = Omit<
  Partial<Client>,
  "HoldingCompany" | "ClientIndustry" | "ListedInfo"
> & {
  HoldingCompany?: PartialHoldingCompany;
  ClientIndustry?: Partial<ClientIndustry>;
  ListedInfo?: Partial<ClientListedInfo>[];
};
