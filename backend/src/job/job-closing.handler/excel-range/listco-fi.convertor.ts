import { Worksheet } from "exceljs";
import { getTableRangeValues } from "./common.range.convertor.js";
import { listCoFormRanges } from "./addresses/listco-fi.addresses.js";
import { ListedCompanyFinancialInstrumentFormData } from "../types/listed-company-financial-instrument.types.js";
import { GeneralComparableCompany } from "../types/common.types.js";

export function getValuationMethod(ws: Worksheet) {
  type ValuationMethod = ListedCompanyFinancialInstrumentFormData["valuationMethodology"][number];
  return getTableRangeValues({
    rangeAddress: listCoFormRanges.valuationMethodology,
    ws,
    mode: "row",
  }).map<ValuationMethod>((v: string[]) => {
    const [type, typeOthers] = v;
    const valuationMethod: ValuationMethod = {
      type: type as ValuationMethod["type"],
    };
    if (type === "Others") {
      valuationMethod.typeOthers = typeOthers;
    }
    return valuationMethod;
  });
}

export function getComparableCompaniesList(ws: Worksheet) {
  return getTableRangeValues({
    rangeAddress: listCoFormRanges.comparableCompanies.list,
    ws,
    mode: "row",
  }).map<GeneralComparableCompany["list"][number]>((v: string[]) => ({
    companyName: v[0],
    stockCode: v[1],
  }));
}
