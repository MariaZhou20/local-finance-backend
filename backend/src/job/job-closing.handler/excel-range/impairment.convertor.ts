import { Worksheet } from "exceljs";
import {
  getAdoptedMultiples,
  getComparableCompaniesMultiple,
  getSelectedBenchmarks,
  getTableRangeValues,
} from "./common.range.convertor.js";
import { GeneralComparableCompany } from "../types/common.types.js";
import { impairmentFormRanges } from "./addresses/impairment.addresses.js";

export function getComparableCompaniesWaccList(ws: Worksheet) {
  return getTableRangeValues({
    rangeAddress: impairmentFormRanges.comparableCompaniesWACC.list,
    ws,
    mode: "row",
  }).map<GeneralComparableCompany["list"][number]>((v: string[]) => ({
    companyName: v[0],
    stockCode: v[1],
  }));
}

export function getValuationResultMarketApproachCocoAdoptedMultiples(ws: Worksheet) {
  const rangeAddress = impairmentFormRanges.valuationResultsMarketApproach.adoptedMultiples;
  return getAdoptedMultiples(ws, rangeAddress);
}

export function getComparableCompaniesMultipleList(ws: Worksheet) {
  const rangeAddress = impairmentFormRanges.comparableCompaniesMultiple.list;
  return getComparableCompaniesMultiple(ws, rangeAddress);
}

export function getValuationResultMarketApproachCocoSelectedBenchmarks(ws: Worksheet) {
  const rangeAddress = impairmentFormRanges.valuationResultsMarketApproach.selectedBenchmarks;
  return getSelectedBenchmarks(ws, rangeAddress);
}
