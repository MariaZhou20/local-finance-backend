import { BEVJobClosingFormData } from "./bev.types.js";
import {
  NestedPartial,
  TypeWithOthers,
  ValuationMethodologyBEVOption,
  ValuationMethodologyFIOption,
} from "./common.types.js";
import { ListedCompanyFinancialInstrumentFormData } from "./listed-company-financial-instrument.types.js";

export type UnlistedCompanyFinancialInstrumentValuationMethodology = {
  valuationMethodologyBEV: TypeWithOthers<ValuationMethodologyBEVOption>;
  valuationMethodologyFI: TypeWithOthers<ValuationMethodologyFIOption>;
};

export interface UnlistedCompanyFinancialInstrumentFormData
  extends Omit<BEVJobClosingFormData, "projectBackground"> {
  projectBackground: ListedCompanyFinancialInstrumentFormData["projectBackground"] &
    UnlistedCompanyFinancialInstrumentValuationMethodology;
}

export type PartialUnlistedCompanyFinancialInstrumentFormData =
  NestedPartial<UnlistedCompanyFinancialInstrumentFormData>;
