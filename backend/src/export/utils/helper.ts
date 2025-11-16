import moment from "moment";
import { WorkSheetName } from "../export.const.js";

export const jobFeeCompare = (a, b) => {
  if (a.billingStage < b.billingStage) {
    return -1;
  }
  if (a.billingStage > b.billingStage) {
    return 1;
  }
  return 0;
};

export const endOfDay = (date: Date) => moment(date).endOf("day").toDate();

export const numberToCellAddress = (n: number) => {
  let s = "";
  let num = n;
  while (num > 0) {
    let i = num % 26;
    if (i === 0) i = 26;
    s = String.fromCharCode(i + 64) + s;
    num = Math.floor((num - i) / 26);
  }
  return s;
};

export const cellAddressToNumber = (str: string) => {
  if (str === "" || str.length === 0 || str === null) return 0;
  let n = 0;
  const s = str.split("");
  for (let i = str.length - 1, j = 1; i >= 0; i -= 1, j *= 26) {
    const c = s[i].toUpperCase();
    if (c < "A" || c > "Z") return 0;
    n += (c.charCodeAt(0) - 64) * j;
  }
  return n;
};

export const isEmptyArray = (arr: any[]) => {
  if (!arr || arr.length === 0) return true;
  return false;
};

export const vLookUp = (
  lookUpCell: string,
  workSheetName: WorkSheetName,
  tableStartCol: string,
  tableStartRow: number,
  tableEndCol: string,
  tableEndRow: number,
  colIndex: number,
) =>
  `VLOOKUP(${lookUpCell},'${workSheetName}'!$${tableStartCol}$${tableStartRow}:$${tableEndCol}$${tableEndRow},${colIndex},FALSE)`;
