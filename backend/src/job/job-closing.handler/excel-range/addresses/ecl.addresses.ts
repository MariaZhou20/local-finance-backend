import { FormAddresses } from "../../types/common.types.js";
import { ECLFormData } from "../../types/ecl.types.js";

export const eclFormRanges: FormAddresses<ECLFormData> = {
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
  adoptedMethodologyForForwardLookingFactor: {
    macroeconomicFactors: {
      type: "B15",
      typeOthers: "C15",
    },
    industrialFactors: {
      isNA: "B16",
      value: {
        type: "",
        typeOthers: "C16",
      },
    },
  },
};
