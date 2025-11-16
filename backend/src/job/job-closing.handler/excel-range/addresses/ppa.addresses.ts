import { FormAddresses } from "../../types/common.types.js";
import { PPAJobClosingFormData } from "../../types/ppa.types.js";

export const ppaFormRanges: FormAddresses<PPAJobClosingFormData> = {
  projectBackground: {
    valuationScopeOrSubject: {
      type: "B2",
      typeOthers: "C2",
    },
    targetCompanyEn: "B3",
    targetCompanyZh: "B4",
    acquirerEn: "B5",
    acquirerZh: "B6",
    valuationDate: "B7",
    acquisitionType: "B8",
    industry: "B9",
    principalBusinessLocation: {
      startCellAddress: "B10",
      endCellAddress: "F10",
    },
    principalBusinessLocationOthers: "G10",
    businessDescription: "B11",
    keywords: {
      startCellAddress: "B12",
      endCellAddress: "F12",
    },
    auditor: {
      type: "B13",
      typeOthers: "C13",
    },
    completedBy: "B14",
    completedByDate: "C14",
    checkedBy: "B15",
    checkedByDate: "C15",
  },
  comparableCompanies: {
    list: {
      startCellAddress: "B19",
      endCellAddress: "C38",
    },
  },
  valuationResults: {
    currency: {
      type: "B41",
      typeOthers: "C41",
    },
    consideration: "B42",
    percentageOfEquityInterestAcquired: "B43",
    goodwill100PercentBasis: "B44",
    intangibleAsset: {
      startCellAddress: "B46",
      endCellAddress: "F52",
    },
    wacc: "B53",
    csrp: "B54",
    costOfDebtPretax: "B55",
    terminalGrowthRate: {
      isNA: "B56",
      value: "",
    },
    oneHundredEnterpriseValueByDCF: "B57",
    oneHundredEquityValuebyDCF: "B58",
    basisOfEquityValue: "B59",
    withContingentConsideration: "B60",
  },
  underlyingFinancialData: {
    currency: {
      type: "B63",
      typeOthers: "C63",
    },
    latestFinancialYear: {
      year: { isNA: "B64", value: "" },
      sales: "B65",
      ebitda: "B66",
      netProfit: "B67",
      nav: "B68",
      others: {
        isNA: "B69",
        value: "",
      },
      othersBenchmarkItem: "C69",
    },
    forecastFinancialYear: {
      year: { isNA: "B70", value: "" },
      sales: "B71",
      ebitda: "B72",
      netProfit: "B73",
    },
  },
  comparablePPAResearch: {
    hasRecord: "B75",
    transactions: {
      startCellAddress: "B77",
      endCellAddress: "H113",
    },
  },
  royaltyRateResearch: {
    hasRecord: "B115",
    transactions: {
      startCellAddress: "B117",
      endCellAddress: "H128",
    },
  },
};
