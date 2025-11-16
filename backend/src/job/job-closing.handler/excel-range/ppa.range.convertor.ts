import { CellValue, Worksheet } from "exceljs";
import isNumber from "lodash/isNumber.js";
import isString from "lodash/isString.js";
import { GeneralComparableCompany, YesNoNA } from "../types/common.types.js";
import { PPAIaDetailRulYearsData, PartialPPAJobClosingFormData } from "../types/ppa.types.js";
import { ppaFormRanges } from "./addresses/ppa.addresses.js";
import {
  getTableRangeCells,
  getTableRangeValues,
  validateExpectedRangeAddressDistance,
} from "./common.range.convertor.js";
import {
  MMDDYYYYFormat,
  getDateFromCell,
  isCurrencyType,
  isIaListType,
  isIndustryType,
  isPrincipalBusinessLocationType,
  isValuationMethodType,
} from "./utils.js";

export const rulYearsRangeRegex = /^(\d+)\s*-\s*(\d+)$/;

/**
 * Acceptable values:
 * - "Indefinite"
 * - "N/A"
 * - number
 * - numbers range (format: "1 - 2")
 */
const getIaDetailRulYears = (iaArray: CellValue[], index: number): PPAIaDetailRulYearsData => {
  const defaultReturn = { isIndefinite: false, isNA: false };

  if (iaArray.length < index + 2 + 1) return defaultReturn;

  const value = iaArray[index + 2];
  if (!value) return defaultReturn;

  switch (typeof value) {
    case "number":
      return {
        isIndefinite: false,
        isNA: false,
        min: value,
        max: value,
      };
    case "string": {
      if (value.toLowerCase() === "indefinite") {
        return { isIndefinite: true, isNA: false };
      }
      if (value === YesNoNA.NA) return { isIndefinite: false, isNA: true };

      const match = value.match(rulYearsRangeRegex);
      if (match) {
        return {
          isIndefinite: false,
          isNA: false,
          min: parseFloat(match[1]),
          max: parseFloat(match[2]),
        };
      }

      return defaultReturn;
    }
    default:
      return defaultReturn;
  }
};

export function getComparableCompaniesList(ws: Worksheet) {
  return getTableRangeValues({
    rangeAddress: ppaFormRanges.comparableCompanies.list,
    ws,
    mode: "row",
  }).map<GeneralComparableCompany["list"][number]>((v: string[]) => ({
    companyName: v[0],
    stockCode: v[1],
  }));
}

export function getValuationResultsintangibleAsset(ws: Worksheet) {
  const rangeAddress = ppaFormRanges.valuationResults.intangibleAsset;
  const expectedRowDistance = 6;
  const expectedColDistance = 4;

  validateExpectedRangeAddressDistance({ rangeAddress, expectedRowDistance, expectedColDistance });
  const intangibleTable = getTableRangeValues({
    rangeAddress: ppaFormRanges.valuationResults.intangibleAsset,
    mode: "col",
    ws,
  });
  type intangiable = PartialPPAJobClosingFormData["valuationResults"]["intangibleAsset"][number];
  return intangibleTable.map<intangiable>((group) => {
    const [
      iaType,
      iaTypeOthers,
      rulYears,
      valuationMethod,
      otherValuationMethod,
      amount,
      netRoyaltyRateAdopted,
    ] = group;

    const intangiable: intangiable = {
      ia: {
        type: isIaListType(iaType) ? iaType : undefined,
      },
      rulYears: {
        isIndefinite: rulYears === "Indefinite",
      },
      amount: isNumber(amount) ? amount : undefined,
      valuationMethod: {
        type: isValuationMethodType(valuationMethod) ? valuationMethod : undefined,
      },
      netRoyaltyRateAdopted: {
        isNA: netRoyaltyRateAdopted === YesNoNA.NA,
      },
    };
    if (intangiable.ia.type === "Others") {
      intangiable.ia.typeOthers = isString(iaTypeOthers) ? iaTypeOthers : undefined;
    }
    if (!intangiable.rulYears.isIndefinite) {
      intangiable.rulYears.value = isNumber(rulYears) ? rulYears : undefined;
    }
    if (intangiable.valuationMethod.type === "Others") {
      intangiable.valuationMethod.typeOthers = isString(otherValuationMethod)
        ? otherValuationMethod
        : undefined;
    }
    if (!intangiable.netRoyaltyRateAdopted.isNA) {
      intangiable.netRoyaltyRateAdopted.value = isNumber(netRoyaltyRateAdopted)
        ? netRoyaltyRateAdopted
        : undefined;
    }
    return intangiable;
  });
}

export function getComparablePPAResearchTransactions(ws: Worksheet) {
  const rangeAddress = ppaFormRanges.comparablePPAResearch.transactions;
  const expectedRowDistance = 36;
  const expectedColDistance = 6;

  validateExpectedRangeAddressDistance({ rangeAddress, expectedRowDistance, expectedColDistance });

  const transactionTable = getTableRangeCells({
    rangeAddress: ppaFormRanges.comparablePPAResearch.transactions,
    mode: "col",
    ws,
  });
  type transaction = PartialPPAJobClosingFormData["comparablePPAResearch"]["transactions"][number];
  return transactionTable.map<transaction>((group) => {
    const dealBackgroundCellArray = group.slice(0, 16);
    const iaValueArray = group.slice(17, expectedRowDistance + 1).map((cell) => cell.value);

    const [
      acquirerEn,
      acquirerZh,
      acquiredStockCode,
      targetCompanyNameEn,
      targetCompanyNameZh,
      ,
      industry,
      principalBusinessLocation,
      principalBusinessLocationOthers,
      businessDescription,
      currency,
      currencyOthers,
      consideration,
      percentageOfEquityInterestAcquired,
      nav,
      goodwill100PercentBasis,
    ] = dealBackgroundCellArray.map((cell) => cell.value);
    const acquisitionDateCell = dealBackgroundCellArray[5];

    const dealBackground: transaction["dealBackground"] = {
      acquirerEn: isString(acquirerEn) ? acquirerEn : undefined,
      acquirerZh: isString(acquirerZh) ? acquirerZh : undefined,
      acquiredStockCode: isString(acquiredStockCode) ? acquiredStockCode : undefined,
      targetCompanyNameEn: isString(targetCompanyNameEn) ? targetCompanyNameEn : undefined,
      targetCompanyNameZh: isString(targetCompanyNameZh) ? targetCompanyNameZh : undefined,
      acquisitionDate: getDateFromCell(acquisitionDateCell, MMDDYYYYFormat),
      industry: isIndustryType(industry) ? industry : undefined,
      principalBusinessLocation: {
        type: isPrincipalBusinessLocationType(principalBusinessLocation)
          ? principalBusinessLocation
          : undefined,
      },
      businessDescription: isString(businessDescription) ? businessDescription : undefined,
      currency: {
        type: isCurrencyType(currency) ? currency : undefined,
      },
      consideration: isNumber(consideration) ? consideration : undefined,
      percentageOfEquityInterestAcquired: isNumber(percentageOfEquityInterestAcquired)
        ? percentageOfEquityInterestAcquired
        : undefined,
      nav: {
        isNA: nav === YesNoNA.NA,
      },
      goodwill100PercentBasis: isNumber(goodwill100PercentBasis)
        ? goodwill100PercentBasis
        : undefined,
    };
    if (dealBackground.principalBusinessLocation.type === "Others") {
      dealBackground.principalBusinessLocation.typeOthers = isString(
        principalBusinessLocationOthers,
      )
        ? principalBusinessLocationOthers
        : undefined;
    }
    if (dealBackground.currency.type === "Others") {
      dealBackground.currency.typeOthers = isString(currencyOthers) ? currencyOthers : undefined;
    }
    if (!dealBackground.nav.isNA) {
      dealBackground.nav.value = isNumber(nav) ? nav : undefined;
    }

    const iaDetails: transaction["iaDetails"] = [];
    for (let index = 0; index < iaValueArray.length; index += 4) {
      const iaTypeValue = iaValueArray[index];
      const iaTypeOthersValue = iaValueArray[index + 1];

      if (
        iaValueArray[index] === "" ||
        iaValueArray[index] === undefined ||
        iaValueArray[index] === null
      ) {
        break;
      }

      const ia: transaction["iaDetails"][number]["ia"] = {
        type: isIaListType(iaTypeValue) ? iaTypeValue : undefined,
      };
      if (ia.type === "Others") {
        ia.typeOthers = isString(iaTypeOthersValue) ? iaTypeOthersValue : undefined;
      }

      const rulYears = getIaDetailRulYears(iaValueArray, index);

      const amountValue = iaValueArray[index + 3];
      iaDetails.push({ ia, rulYears, amount: isNumber(amountValue) ? amountValue : undefined });
    }
    return { dealBackground, iaDetails };
  });
}

export function getRoyaltyRateResearch(ws: Worksheet) {
  const rangeAddress = ppaFormRanges.royaltyRateResearch.transactions;
  const expectedRowDistance = 11;
  const expectedColDistance = 6;
  validateExpectedRangeAddressDistance({ rangeAddress, expectedRowDistance, expectedColDistance });

  const transactionTable = getTableRangeValues({
    rangeAddress: ppaFormRanges.royaltyRateResearch.transactions,
    mode: "col",
    ws,
  });
  type transaction = PartialPPAJobClosingFormData["royaltyRateResearch"]["transactions"][number];
  return transactionTable.map<transaction>((group) => {
    const [
      type,
      typeOthers,
      dataSource,
      licensee,
      licensor,
      royaltyRateLowRangePercentage,
      royaltyRateHighRangePercentage,
      licensedPropertyOrDescription,
      compensationDetails,
      source,
      year,
      licenedPropertyIndustry,
    ] = group;
    const result: transaction = {
      ia: {
        type: isIaListType(type) ? type : undefined,
      },
      dataSource: isString(dataSource) ? dataSource : undefined,
      licensee: isString(licensee) ? licensee : undefined,
      licensor: isString(licensor) ? licensor : undefined,
      royaltyRateLowRangePercentage: isNumber(royaltyRateLowRangePercentage)
        ? royaltyRateLowRangePercentage
        : undefined,
      royaltyRateHighRangePercentage: isNumber(royaltyRateHighRangePercentage)
        ? royaltyRateHighRangePercentage
        : undefined,
      licensedPropertyOrDescription: isString(licensedPropertyOrDescription)
        ? licensedPropertyOrDescription
        : undefined,
      compensationDetails: isNumber(compensationDetails) ? compensationDetails : undefined,
      source: isString(source) ? source : undefined,
      year: isNumber(year) ? year : undefined,
      licenedPropertyIndustry: isIndustryType(licenedPropertyIndustry)
        ? licenedPropertyIndustry
        : undefined,
    };
    if (result.ia.type === "Others") {
      result.ia.typeOthers = isString(typeOthers) ? typeOthers : undefined;
    }
    return result;
  });
}
