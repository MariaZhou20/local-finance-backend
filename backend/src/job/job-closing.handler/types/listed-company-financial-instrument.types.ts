import {
  GeneralComparableCompany,
  NestedPartial,
  ProjectBackgroundCommon,
  TypeWithOthers,
} from "./common.types.js";

export const ListedValuationMethodologyList = [
  "Binomial Model",
  "Monte Carlo Model",
  "Black-Scholes Model",
  "DCF Model",
  "Backsolve Method",
  "Equity Allocation Model",
] as const;
export type ListedValuationMethodologyOption = (typeof ListedValuationMethodologyList)[number];

export interface ListedCompanyFinancialInstrumentFormData {
  projectBackground: ProjectBackgroundCommon;
  valuationMethodology: TypeWithOthers<ListedValuationMethodologyOption>[];
  comparableCompanies: GeneralComparableCompany;
}

export type PartialListedCompanyFinancialInstrumentFormData =
  NestedPartial<ListedCompanyFinancialInstrumentFormData>;
