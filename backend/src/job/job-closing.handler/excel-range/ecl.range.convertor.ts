import { Worksheet } from "exceljs";
import { eclFormRanges } from "./addresses/ecl.addresses.js";
import { FactorOption, YesNoNA } from "../types/common.types.js";
import { PartialECLFormData } from "../types/ecl.types.js";

export function getIndustrialFactors(ws: Worksheet) {
  type IndustrialFactors =
    PartialECLFormData["adoptedMethodologyForForwardLookingFactor"]["industrialFactors"];
  const returnObj: IndustrialFactors = {};
  const cellAddress =
    eclFormRanges.adoptedMethodologyForForwardLookingFactor.industrialFactors.isNA;
  const cell = ws.getCell(cellAddress);
  const cellValue = cell.value;
  returnObj.isNA = cellValue === YesNoNA.NA;
  if (!returnObj.isNA) {
    returnObj.value = {};
    returnObj.value.type = cellValue as FactorOption;
    const cellAddressTypeOthers =
      eclFormRanges.adoptedMethodologyForForwardLookingFactor.industrialFactors.value.typeOthers;
    const cellTypeOthers = ws.getCell(cellAddressTypeOthers);
    const cellValueTypeOthers = cellTypeOthers.value;
    returnObj.value.typeOthers = cellValueTypeOthers as string;
  }
  return returnObj;
}
