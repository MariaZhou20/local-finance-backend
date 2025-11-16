import { Cell, CellValue } from "exceljs";
import moment from "moment";
import {
  CurrencyList,
  CurrencyOption,
  IndustryList,
  IndustryOption,
  MultipleList,
  MultipleOption,
  Others,
  PrincipalBusinessLocationList,
  PrincipalBusinessLocationOption,
  TypeWithOthers,
} from "../types/common.types.js";
import {
  PPAIaList,
  PPAIaListOption,
  PPAValuationMethodList,
  PPAValuationMethodOption,
} from "../types/ppa.types.js";

export const MMDDYYYYFormat = "MM/DD/YYYY";

/**
 * Parse to Date object from text
 */
export const getDateFromText = (
  value: string,
  format: moment.MomentFormatSpecification,
): Date | null => {
  const momentDate = moment(value, format);
  return momentDate.isValid() ? momentDate.toDate() : null;
};

/**
 * Parse to Date object from cell value
 */
export const getDateFromCell = (
  cell: Cell,
  format: moment.MomentFormatSpecification,
): Date | null => {
  if (!cell.value) return null;

  if (cell.value instanceof Date) return cell.value;
  if (typeof cell.value !== "string") return null;

  return getDateFromText(cell.value, format);
};

type MultipleType = TypeWithOthers<MultipleOption>["type"];

export const isMultipleType = (value: CellValue): value is MultipleType =>
  [...MultipleList, Others].includes(value as MultipleType);

type PPAIaListType = TypeWithOthers<PPAIaListOption>["type"];

export const isIaListType = (value: CellValue): value is PPAIaListType =>
  [...PPAIaList, Others].includes(value as PPAIaListType);

type ValuationMethodType = TypeWithOthers<PPAValuationMethodOption>["type"];

export const isValuationMethodType = (value: CellValue): value is ValuationMethodType =>
  [...PPAValuationMethodList, Others].includes(value as ValuationMethodType);

export const isIndustryType = (value: CellValue): value is IndustryOption =>
  [...IndustryList].includes(value as IndustryOption);

type PrincipalBusinessLocationType = TypeWithOthers<PrincipalBusinessLocationOption>["type"];

export const isPrincipalBusinessLocationType = (
  value: CellValue,
): value is PrincipalBusinessLocationType =>
  [...PrincipalBusinessLocationList, Others].includes(value as PrincipalBusinessLocationType);

type CurrencyType = TypeWithOthers<CurrencyOption>["type"];

export const isCurrencyType = (value: CellValue): value is CurrencyType =>
  [...CurrencyList, Others].includes(value as CurrencyType);
