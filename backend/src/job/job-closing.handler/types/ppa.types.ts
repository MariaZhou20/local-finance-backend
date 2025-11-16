import {
  BasisOption,
  CurrencyOption,
  GeneralComparableCompany,
  IndustryOption,
  NestedPartial,
  ProjectBackgroundCommon,
  TypeWithOthers,
  UnderlyingFinancialData,
  WithIndefinite,
  WithNA,
  YesNoNAOption,
} from "./common.types.js";

export const PPAAcquisitionTypeList = ["Subsidiary", "Associate"] as const;
export type PPAAcquisitionTypeOption = (typeof PPAAcquisitionTypeList)[number];
export interface PPAJobClosingFormDataProjectBackground extends ProjectBackgroundCommon {
  acquirerEn: string;
  acquirerZh?: string;
  acquisitionType: PPAAcquisitionTypeOption;
  // industryTargetCompany: string;
}

export const PPAValuationMethodList = [
  "MEEM",
  "RfR",
  "Cost Saving",
  "Incremental Cost",
  "Replacement Cost",
  "Cost-plus",
  "Market Approach",
] as const;
export type PPAValuationMethodOption = (typeof PPAValuationMethodList)[number];

export const PPAIaList = [
  "Trademark / Brand Name",
  "Customer Relationship",
  "Technology & Patent",
  "In-process R&D",
  "Backlog",
  "Supplier Relationship",
  "Non-compete Clause / Agreement",
  "Patent",
  "Software, System & Platform",
  "Mining Rights",
  "Favorable / Unfavorable Lease",
  "Licensed / Franchise Rights",
] as const;
export type PPAIaListOption = (typeof PPAIaList)[number];

export type PPADealBackgroundData = {
  acquirerEn: string;
  acquirerZh: string;
  acquiredStockCode: string;
  targetCompanyNameEn: string;
  targetCompanyNameZh: string;
  acquisitionDate: Date;
  industry: IndustryOption;
  principalBusinessLocation: TypeWithOthers<
    ProjectBackgroundCommon["principalBusinessLocation"][number]
  >;
  businessDescription: ProjectBackgroundCommon["businessDescription"];
  currency: TypeWithOthers<CurrencyOption>;
  consideration: number;
  percentageOfEquityInterestAcquired: number;
  nav: WithNA<number>;
  goodwill100PercentBasis: number;
};

export type PPAIaDetailRulYearsData = {
  isNA?: boolean;
  isIndefinite?: boolean;
  min?: number;
  max?: number;
};

export type PPAIaDetailData = {
  ia: TypeWithOthers<PPAIaListOption>;
  rulYears: PPAIaDetailRulYearsData;
  amount: number;
};

export type PPARoyaltyTranscationData = {
  ia: TypeWithOthers<PPAIaListOption>;
  dataSource: string;
  licensee: string;
  licensor: string;
  royaltyRateLowRangePercentage: number;
  royaltyRateHighRangePercentage: number;
  licensedPropertyOrDescription: string;
  compensationDetails: number;
  source: string;
  year: number;
  licenedPropertyIndustry: IndustryOption;
};

export interface PPAJobClosingFormData {
  projectBackground: PPAJobClosingFormDataProjectBackground;
  comparableCompanies: Omit<GeneralComparableCompany, "hasRecord">;
  valuationResults: {
    currency: TypeWithOthers<CurrencyOption>;
    consideration: number;
    percentageOfEquityInterestAcquired: number;
    goodwill100PercentBasis: number;
    intangibleAsset: {
      ia: TypeWithOthers<PPAIaListOption>;
      rulYears: WithIndefinite<number>;
      valuationMethod: TypeWithOthers<PPAValuationMethodOption>;
      amount: number;
      netRoyaltyRateAdopted: WithNA<number>;
    }[];
    wacc: number;
    csrp: number;
    costOfDebtPretax: number;
    terminalGrowthRate: WithNA<number>;
    oneHundredEnterpriseValueByDCF: number;
    oneHundredEquityValuebyDCF: number;
    basisOfEquityValue: BasisOption;
    withContingentConsideration: YesNoNAOption;
  };
  underlyingFinancialData: UnderlyingFinancialData;
  comparablePPAResearch: {
    hasRecord: YesNoNAOption;
    transactions: {
      dealBackground: PPADealBackgroundData;
      iaDetails: PPAIaDetailData[];
    }[];
  };
  royaltyRateResearch: {
    hasRecord: YesNoNAOption;
    transactions: PPARoyaltyTranscationData[];
  };
}

export type PartialPPAJobClosingFormData = NestedPartial<PPAJobClosingFormData>;
