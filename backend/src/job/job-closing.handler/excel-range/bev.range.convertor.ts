import { Worksheet } from "exceljs";
import { GeneralComparableCompany } from "../types/common.types.js";
import { bevFormRanges } from "./addresses/bev.addresses.js";
import {
  getAdoptedMultiples,
  getComparableCompaniesMultiple,
  getSelectedBenchmarks,
  getTableRangeValues,
} from "./common.range.convertor.js";

export function getComparableCompaniesWACCList(ws: Worksheet) {
  return getTableRangeValues({
    rangeAddress: bevFormRanges.comparableCompaniesWACC.list,
    ws,
    mode: "row",
  }).map<GeneralComparableCompany["list"][number]>((v: string[]) => ({
    companyName: v[0],
    stockCode: v[1],
  }));
}

export function getValuationResultsMarketApproachAdoptedMultiples(ws: Worksheet) {
  const rangeAddress = bevFormRanges.valuationResultsMarketApproachCoCo.adoptedMultiples;
  return getAdoptedMultiples(ws, rangeAddress);
}

export function getValuationResultsMarketApproachSelectedBenchmarks(ws: Worksheet) {
  const rangeAddress = bevFormRanges.valuationResultsMarketApproachCoCo.selectedBenchmarks;
  return getSelectedBenchmarks(ws, rangeAddress);
}

export function getComparableCompaniesMultipleList(ws: Worksheet) {
  return getComparableCompaniesMultiple(ws, bevFormRanges.comparableCompaniesMultiple.list);
}
