import { BEVJobClosingFormData } from "./bev.types.js";
import {
  GeneralComparableCompany,
  NestedPartial,
  ProjectBackgroundCommon,
  TypeWithOthers,
  UnderlyingFinancialData,
  ValuationMethodologyBEVOption,
  ValuationResultMarketApproach,
} from "./common.types.js";

export const BasisOfValueList = ["FVLCD", "VIU", "Recoverable Amount", "Fair Value"] as const;
export type BasisOfValueOption = (typeof BasisOfValueList)[number];
interface ImpairmentProjectBackground extends ProjectBackgroundCommon {
  valuationMethodology: TypeWithOthers<ValuationMethodologyBEVOption>;
  basisOfValue: TypeWithOthers<BasisOfValueOption>;
}

export interface ImpairmentFormData {
  projectBackground: ImpairmentProjectBackground;
  valuationResultsDCF: BEVJobClosingFormData["valuationResultsDCF"];
  comparableCompaniesWACC: GeneralComparableCompany;
  valuationResultsMarketApproach: ValuationResultMarketApproach;
  comparableCompaniesMultiple: BEVJobClosingFormData["comparableCompaniesMultiple"];
  underlyingFinancialData: UnderlyingFinancialData;
}

export type PartialImpairmentFormData = NestedPartial<ImpairmentFormData>;
