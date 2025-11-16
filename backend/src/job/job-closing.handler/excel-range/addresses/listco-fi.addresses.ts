import { FormAddresses } from "../../types/common.types.js";
import { ListedCompanyFinancialInstrumentFormData } from "../../types/listed-company-financial-instrument.types.js";

export const listCoFormRanges: FormAddresses<ListedCompanyFinancialInstrumentFormData> = {
  projectBackground: {
    valuationScopeOrSubject: {
      type: "B2",
      typeOthers: "C2",
    },
    targetCompanyEn: "B3",
    targetCompanyZh: "B4",
    valuationDate: "B5",
    industry: "B6",
    principalBusinessLocation: {
      startCellAddress: "B7",
      endCellAddress: "F7",
    },
    principalBusinessLocationOthers: "G7",
    businessDescription: "B8",
    keywords: {
      startCellAddress: "B9",
      endCellAddress: "F9",
    },
    auditor: {
      type: "B10",
      typeOthers: "C10",
    },
    completedBy: "B11",
    completedByDate: "C11",
    checkedBy: "B12",
    checkedByDate: "C12",
  },
  valuationMethodology: {
    startCellAddress: "B15",
    endCellAddress: "C17",
  },
  comparableCompanies: {
    hasRecord: "C19",
    list: {
      startCellAddress: "B21",
      endCellAddress: "C40",
    },
  },
};
