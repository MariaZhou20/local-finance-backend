import { FormAddresses } from "../../types/common.types.js";
import { UnlistedCompanyFinancialInstrumentFormData } from "../../types/unlisted-company-financial-instrument.types.js";

export const unListCoFormRanges: FormAddresses<UnlistedCompanyFinancialInstrumentFormData> = {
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
    valuationMethodologyBEV: {
      type: "B10",
      typeOthers: "C10",
    },
    valuationMethodologyFI: {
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
  valuationResultsMarketApproachCoCo: {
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
  valuationResultsMarketApproachTransaction: {
    hasRecord: "B86",
    currency: {
      type: "B87",
      typeOthers: "C87",
    },
    adoptedMultiples: {
      startCellAddress: "B88",
      endCellAddress: "I89",
    },
    basisOfMultiple: "B90",
    lomd: {
      isNA: "B91",
      value: "",
    },
    cp: {
      isNA: "B92",
      value: "",
    },
    selectedBenchmarks: {
      startCellAddress: "B93",
      endCellAddress: "I93",
    },
    calibrationIncluded: "B94",
    ifCalibrationIncludedDoWeConsiderAmortization: "B95",
  },
  underlyingFinancialData: {
    currency: {
      type: "B98",
      typeOthers: "C98",
    },
    latestFinancialYear: {
      year: { isNA: "B99", value: "" },
      sales: "B100",
      ebitda: "B101",
      netProfit: "B102",
      nav: "B103",
      others: {
        isNA: "B104",
        value: "",
      },
      othersBenchmarkItem: "C104",
    },
    forecastFinancialYear: {
      year: { isNA: "B105", value: "" },
      sales: "B106",
      ebitda: "B107",
      netProfit: "B108",
    },
  },
};
