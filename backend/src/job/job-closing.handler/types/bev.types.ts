import {
  CurrencyOption,
  GeneralComparableCompany,
  ProjectBackgroundCommon,
  TypeWithOthers,
  UnderlyingFinancialData,
  YesNoNAOption,
  ValuationMethodologyBEVOption,
  BasisOption,
  ValuationResultMarketApproach,
  NestedPartial,
  ComparableCompaniesMultipleList,
  WithNA,
} from "./common.types.js";

export interface BEVProjectBackground extends ProjectBackgroundCommon {
  valuationMethodology: TypeWithOthers<ValuationMethodologyBEVOption>;
  circularOrAnnouncementLinkage: string;
}

export interface BEVComparableCompaniesMultiple {
  hasRecord: GeneralComparableCompany["hasRecord"];
  list: ComparableCompaniesMultipleList;
}

export interface BEVJobClosingFormData {
  projectBackground: BEVProjectBackground;
  valuationResultsDCF: {
    hasRecord: YesNoNAOption;
    currency: TypeWithOthers<CurrencyOption>;
    wacc: number;
    csrp: number;
    costOfDebtPretax: number;
    terminalGrowthRate: WithNA<number>;
    oneHundredPercentEnterpriseValuebyDCF: number;
    oneHundredPercentFullEquityValuebyDCF: number;
    basisOfEquityValue: BasisOption;
    lomd: WithNA<number>;
    locd: WithNA<number>;
  };
  comparableCompaniesWACC: GeneralComparableCompany;
  valuationResultsMarketApproachCoCo: ValuationResultMarketApproach;
  comparableCompaniesMultiple: BEVComparableCompaniesMultiple;
  valuationResultsMarketApproachTransaction: ValuationResultMarketApproach;
  underlyingFinancialData: UnderlyingFinancialData;
}

export type PartialBEVJobClosingFormData = NestedPartial<BEVJobClosingFormData>;
