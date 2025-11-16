import { Worksheet } from "exceljs";
import {
  getAdoptedMultiples,
  getComparableCompaniesMultiple,
  getSelectedBenchmarks,
  getTableRangeValues,
} from "./common.range.convertor.js";
import { GeneralComparableCompany } from "../types/common.types.js";
import { unListCoFormRanges } from "./addresses/unlisted-fi.addresses.js";

export function getComparableCompaniesWaccList(ws: Worksheet) {
  const r = getTableRangeValues({
    rangeAddress: unListCoFormRanges.comparableCompaniesWACC.list,
    ws,
    mode: "row",
  });
  return r.map<GeneralComparableCompany["list"][number]>((v: string[]) => ({
    companyName: v[0],
    stockCode: v[1],
  }));
}

export function getValuationResultMarketApproachCocoAdoptedMultiples(ws: Worksheet) {
  const rangeAddress = unListCoFormRanges.valuationResultsMarketApproachCoCo.adoptedMultiples;
  return getAdoptedMultiples(ws, rangeAddress);
}

export function getValuationResultMarketApproachTransactionAdoptedMultiples(ws: Worksheet) {
  const rangeAddress =
    unListCoFormRanges.valuationResultsMarketApproachTransaction.adoptedMultiples;
  return getAdoptedMultiples(ws, rangeAddress);
}

export function getComparableCompaniesMultipleList(ws: Worksheet) {
  const rangeAddress = unListCoFormRanges.comparableCompaniesMultiple.list;
  return getComparableCompaniesMultiple(ws, rangeAddress);
}

export function getValuationResultMarketApproachCocoSelectedBenchmarks(ws: Worksheet) {
  const rangeAddress = unListCoFormRanges.valuationResultsMarketApproachCoCo.selectedBenchmarks;
  return getSelectedBenchmarks(ws, rangeAddress);
}

export function getValuationResultMarketApproachTransactionSelectedBenchmarks(ws: Worksheet) {
  const rangeAddress =
    unListCoFormRanges.valuationResultsMarketApproachTransaction.selectedBenchmarks;
  return getSelectedBenchmarks(ws, rangeAddress);
}
