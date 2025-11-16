import { FormAddresses } from "../../types/common.types.js";
import { ImpairmentFormData } from "../../types/impairment.types.js";

export const impairmentFormRanges: FormAddresses<ImpairmentFormData> = {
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
    valuationMethodology: {
      type: "B10",
      typeOthers: "C10",
    },
    basisOfValue: {
      type: "B11",
      typeOthers: "C11",
    },
    auditor: {
      type: "B12",
      typeOthers: "C12",
    },
    completedBy: "B13",
    completedByDate: "C13",
    checkedBy: "B14",
    checkedByDate: "C14",
  },
  valuationResultsDCF: {
    hasRecord: "B16",
    currency: {
      type: "B17",
      typeOthers: "C17",
    },
    wacc: "B18",
    csrp: "B19",
    costOfDebtPretax: "B20",
    terminalGrowthRate: {
      isNA: "B21",
      value: "",
    },
    oneHundredPercentEnterpriseValuebyDCF: "B22",
    oneHundredPercentFullEquityValuebyDCF: "B23",
    basisOfEquityValue: "B24",
    lomd: {
      isNA: "B25",
      value: "",
    },
    locd: {
      isNA: "B26",
      value: "",
    },
  },
  comparableCompaniesWACC: {
    hasRecord: "C28",
    list: {
      startCellAddress: "B30",
      endCellAddress: "C49",
    },
  },
  valuationResultsMarketApproach: {
    hasRecord: "B51",
    currency: {
      type: "B52",
      typeOthers: "C52",
    },
    adoptedMultiples: {
      startCellAddress: "B53",
      endCellAddress: "I54",
    },
    basisOfMultiple: "B55",
    lomd: {
      isNA: "B56",
      value: "",
    },
    cp: {
      isNA: "B57",
      value: "",
    },
    selectedBenchmarks: {
      startCellAddress: "B58",
      endCellAddress: "I58",
    },
    calibrationIncluded: "B59",
    ifCalibrationIncludedDoWeConsiderAmortization: "B60",
  },
  comparableCompaniesMultiple: {
    hasRecord: "C62",
    list: {
      startCellAddress: "B65",
      endCellAddress: "F84",
    },
  },
  underlyingFinancialData: {
    currency: {
      type: "B87",
      typeOthers: "C87",
    },
    latestFinancialYear: {
      year: { isNA: "B88", value: "" },
      sales: "B89",
      ebitda: "B90",
      netProfit: "B91",
      nav: "B92",
      others: {
        isNA: "B93",
        value: "",
      },
      othersBenchmarkItem: "C93",
    },
    forecastFinancialYear: {
      year: { isNA: "B94", value: "" },
      sales: "B95",
      ebitda: "B96",
      netProfit: "B97",
    },
  },
};
