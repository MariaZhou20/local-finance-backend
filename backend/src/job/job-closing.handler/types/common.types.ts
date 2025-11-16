export type NestedPartial<T> = {
  [P in keyof T]?: NestedPartial<T[P]>;
};

export type WithNA<T> = {
  isNA: boolean;
  value?: T;
};

export const Others = "Others" as const;
export type OthersOption = typeof Others;

export type TypeWithOthers<T extends string> = {
  type: T | OthersOption;
  typeOthers?: string;
};

export type WithIndefinite<T> = {
  isIndefinite: boolean;
  value?: T;
};

export const NotApplicableValue = "N/A" as const;
export const YesNoNA = { YES: "Yes", NO: "No", NA: NotApplicableValue } as const;
export const YesNoNAList = [YesNoNA.YES, YesNoNA.NO, YesNoNA.NA] as const;
export type YesNoNAOption = (typeof YesNoNAList)[number];

export type CompanyNameWithStockCode = {
  companyName: string;
  stockCode: string;
};
export type GeneralComparableCompany = {
  hasRecord: YesNoNAOption;
  list: CompanyNameWithStockCode[];
};

export const CurrencyList = [
  "HKD'000",
  "RMB'000",
  "USD'000",
  "GBP'000",
  "JPY'000",
  "EUR'000",
] as const;
export type CurrencyOption = (typeof CurrencyList)[number];

export const IndustryList = [
  "Information Technology - Key Player",
  "Information Technology - SaaS",
  "Information Technology - Cloud",
  "Information Technology - Platform",
  "Information Technology - E-commerce",
  "Information Technology - Others",
  "Media & Entertainment",
  "Advanced Technology ",
  "Communication Services",
  "Biotechnology",
  "Pharmaceutical & Healthcare",
  "Utilities & Energy ",
  "Real Estate Development & Property Management",
  "Financial Services",
  "Funds",
  "Fintech",
  "Travel & Tourism",
  "Logistics & Transportation",
  "Retail & Consumer",
  "Food & Beverage",
  "Industrials, Materials & Construction",
  "Automotive",
  "Education",
  "Professional Services",
  "Unclassified",
] as const;
export type IndustryOption = (typeof IndustryList)[number];

export const AuditorList = [
  "PwC",
  "KPMG",
  "DTT",
  "EY",
  "RSM",
  "Baker Tilly",
  "BDO",
  "HLB",
  "Mazars",
  "GT",
  "ShineWing",
  "Zhonghui Anda",
  "Elite Partners",
  "Moore Stephens",
  "Marcum Asia",
] as const;
export type AuditorOption = (typeof AuditorList)[number];

export type CellAddress = string;

export type RangeAddress = {
  startCellAddress: CellAddress;
  endCellAddress: CellAddress;
};

export type FormAddresses<T> = T extends Date
  ? CellAddress
  : T extends unknown[]
    ? RangeAddress
    : T extends Record<string, any>
      ? { [K in keyof T]: FormAddresses<T[K]> }
      : CellAddress;

export const FactorList = [
  "Regression",
  "Correlation",
  "Merton",
  "Credit Default Swap",
  "Moody's",
  "Z-score",
] as const;
export type FactorOption = (typeof FactorList)[number];

export const BasisList = [
  "Controlling and Marketable",
  "Controlling and Non-Marketable",
  "Non-Controlling and Marketable",
  "Non-Controlling and Non-Marketable",
] as const;
export type BasisOption = (typeof BasisList)[number];

export const MultipleList = ["P/S", "P/E", "P/B", "EV/S", "EV/EBIT", "EV/EBITDA"] as const;
export type MultipleOption = (typeof MultipleList)[number];

export type ComparableCompaniesMultipleWithResult = TypeWithOthers<MultipleOption> & {
  result?: number | typeof NotApplicableValue;
};

export type ComparableCompaniesMultiple = GeneralComparableCompany["list"][number] & {
  multiples: ComparableCompaniesMultipleWithResult[];
};
export type ComparableCompaniesMultipleList = ComparableCompaniesMultiple[];

export const ValuationScopeOrSubjectList = [
  "BEV / Equity Investment",
  "PPA",
  "Impairment",
  "ESO",
  "CB / CN",
  "Option / Warrant",
  "SPAC FI",
  "Preferred Shares",
  "ECL",
] as const;
export type ValuationScopeOrSubjectOption = (typeof ValuationScopeOrSubjectList)[number];

export const PrincipalBusinessLocationList = [
  "China",
  "Hong Kong",
  "Macau",
  "US",
  "UK",
  "Australia",
  "Canada",
  "Denmark",
  "France",
  "Germany",
  "Indonesia",
  "Japan",
  "Malaysia",
  "South Korea",
  "Switzerland",
  "Thailand",
  "Others",
] as const;
export type PrincipalBusinessLocationOption = (typeof PrincipalBusinessLocationList)[number];

export type ProjectBackgroundCommon = {
  valuationScopeOrSubject: TypeWithOthers<ValuationScopeOrSubjectOption>;
  targetCompanyEn: string;
  targetCompanyZh?: string;
  valuationDate: string;
  industry: IndustryOption;
  principalBusinessLocation: PrincipalBusinessLocationOption[];
  principalBusinessLocationOthers?: string;
  businessDescription: string;
  // suppose max 5 keyword
  keywords: string[];
  auditor: TypeWithOthers<AuditorOption>;
  completedBy: string;
  completedByDate: Date;
  checkedBy: string;
  checkedByDate: Date;
};

export type LatestFinancialYearData = {
  year: WithNA<number>;
  sales: number;
  ebitda: number;
  netProfit: number;
  nav: number;
  others: WithNA<number>;
  othersBenchmarkItem: string;
};

export type ForecastFinancialYearData = {
  year: WithNA<number>;
  sales: number;
  ebitda: number;
  netProfit: number;
};
export type UnderlyingFinancialData = {
  currency: TypeWithOthers<CurrencyOption>;
  latestFinancialYear: LatestFinancialYearData;
  forecastFinancialYear: ForecastFinancialYearData;
};

export const ValuationMethodologyBEVList = [
  "DCF",
  "Market Approach (Comps)",
  "Market Approach (Backsolve)",
  "DCF & Market Approach",
  "SOTP",
  "Asset-based Approach",
] as const;
export type ValuationMethodologyBEVOption = (typeof ValuationMethodologyBEVList)[number];

export const ValuationMethodologyFIList = [
  "Binomial Model",
  "Monte Carlo Model",
  "Black-Scholes Model",
  "DCF Model",
  "Backsolve Method",
  "Equity Allocation Model",
] as const;
export type ValuationMethodologyFIOption = (typeof ValuationMethodologyFIList)[number];

export const SelectedBenchmarkList = [
  "Min",
  "Max",
  "Median",
  "Average",
  "1st Quartile",
  "3rd Quartile",
] as const;
export type SelectedBenchmarkOption = (typeof SelectedBenchmarkList)[number];

export type ValuationResultMarketApproach = {
  hasRecord: YesNoNAOption;
  currency: TypeWithOthers<CurrencyOption>;
  adoptedMultiples: (TypeWithOthers<MultipleOption> & {
    result: number;
  })[];
  basisOfMultiple: BasisOption;
  lomd: WithNA<number>;
  cp: WithNA<number>;
  selectedBenchmarks: TypeWithOthers<SelectedBenchmarkOption>[];
  calibrationIncluded: YesNoNAOption;
  ifCalibrationIncludedDoWeConsiderAmortization: YesNoNAOption;
};
