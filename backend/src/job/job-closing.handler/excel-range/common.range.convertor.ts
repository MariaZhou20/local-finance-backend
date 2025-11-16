import exceljs, { Cell, CellValue, Worksheet } from "exceljs";
import isNumber from "lodash/isNumber.js";
import isString from "lodash/isString.js";
import {
  ComparableCompaniesMultipleList,
  ComparableCompaniesMultipleWithResult,
  NotApplicableValue,
  RangeAddress,
  ValuationResultMarketApproach,
} from "../types/common.types.js";
import { getDistance } from "../utils.js";
import { isMultipleType } from "./utils.js";

export function getRangeValues({
  rangeAddress,
  ws,
  mode,
}: {
  rangeAddress: RangeAddress;
  ws: Worksheet;
  mode: "row" | "col";
}) {
  const rangeValues = [];
  const startCell = ws.getCell(rangeAddress.startCellAddress);
  const distances = getDistance(rangeAddress.endCellAddress, rangeAddress.startCellAddress);
  const distance = mode === "row" ? distances.rowDistance : distances.colDistance;
  let currentCellRow = parseInt(startCell.row, 10);
  let currentCellCol = parseInt(startCell.col, 10);

  for (let index = 0; index <= distance; index += 1) {
    const cell = ws.getCell(currentCellRow, currentCellCol);
    const cellValue = cell.value;
    if (cellValue === "" || cellValue === undefined || cellValue === null) {
      break;
    }
    rangeValues.push(cellValue);
    if (mode === "row") {
      currentCellRow += 1;
    } else {
      currentCellCol += 1;
    }
  }
  return rangeValues;
}

export function getTableRangeValues({
  rangeAddress,
  ws,
  mode,
}: {
  rangeAddress: RangeAddress;
  ws: Worksheet;
  mode: "row" | "col";
}) {
  const rangeValues: CellValue[][] = [];
  const startCell = ws.getCell(rangeAddress.startCellAddress);
  const distances = getDistance(rangeAddress.endCellAddress, rangeAddress.startCellAddress);
  const currentCellRow = parseInt(startCell.row, 10);
  const currentCellCol = parseInt(startCell.col, 10);
  const parentMoveDistance = mode === "row" ? distances.rowDistance : distances.colDistance;
  const childrenMoveDistance = mode === "row" ? distances.colDistance : distances.rowDistance;

  for (let parentMoved = 0; parentMoved <= parentMoveDistance; parentMoved += 1) {
    const parentMovedCellRow = mode === "row" ? currentCellRow + parentMoved : currentCellRow;
    const parentMovedCellCol = mode === "row" ? currentCellCol : currentCellCol + parentMoved;

    const checkForBreak = ws.getCell(parentMovedCellRow, parentMovedCellCol).value;
    if (checkForBreak === "" || checkForBreak === undefined || checkForBreak === null) {
      break;
    }
    const rowValues: CellValue[] = [];
    for (let childMoved = 0; childMoved <= childrenMoveDistance; childMoved += 1) {
      const childCellRow = mode === "row" ? parentMovedCellRow : parentMovedCellRow + childMoved;
      const childCellCol = mode === "row" ? parentMovedCellCol + childMoved : parentMovedCellCol;

      const cell = ws.getCell(childCellRow, childCellCol);
      let cellValue = cell.value;
      if (cell.type === exceljs.ValueType.RichText) {
        cellValue = cell.text;
      }
      rowValues.push(cellValue);
    }
    rangeValues.push(rowValues);
  }
  return rangeValues;
}

export function getTableRangeCells({
  rangeAddress,
  ws,
  mode,
}: {
  rangeAddress: RangeAddress;
  ws: Worksheet;
  mode: "row" | "col";
}) {
  const rangeCells: Cell[][] = [];
  const startCell = ws.getCell(rangeAddress.startCellAddress);
  const distances = getDistance(rangeAddress.endCellAddress, rangeAddress.startCellAddress);
  const currentCellRow = parseInt(startCell.row, 10);
  const currentCellCol = parseInt(startCell.col, 10);
  const parentMoveDistance = mode === "row" ? distances.rowDistance : distances.colDistance;
  const childrenMoveDistance = mode === "row" ? distances.colDistance : distances.rowDistance;

  for (let parentMoved = 0; parentMoved <= parentMoveDistance; parentMoved += 1) {
    const parentMovedCellRow = mode === "row" ? currentCellRow + parentMoved : currentCellRow;
    const parentMovedCellCol = mode === "row" ? currentCellCol : currentCellCol + parentMoved;

    const checkForBreak = ws.getCell(parentMovedCellRow, parentMovedCellCol).value;
    if (checkForBreak === "" || checkForBreak === undefined || checkForBreak === null) {
      break;
    }
    const rowCells: Cell[] = [];
    for (let childMoved = 0; childMoved <= childrenMoveDistance; childMoved += 1) {
      const childCellRow = mode === "row" ? parentMovedCellRow : parentMovedCellRow + childMoved;
      const childCellCol = mode === "row" ? parentMovedCellCol + childMoved : parentMovedCellCol;

      const cell = ws.getCell(childCellRow, childCellCol);

      rowCells.push(cell);
    }
    rangeCells.push(rowCells);
  }
  return rangeCells;
}

export function validateExpectedRangeAddressDistance({
  rangeAddress,
  expectedRowDistance,
  expectedColDistance,
}: {
  rangeAddress: RangeAddress;
  expectedRowDistance: number;
  expectedColDistance: number;
}) {
  const { rowDistance, colDistance } = getDistance(
    rangeAddress.endCellAddress,
    rangeAddress.startCellAddress,
  );
  const errMsgStartToEndAddress = `${rangeAddress.startCellAddress} to ${rangeAddress.endCellAddress}`;
  if (rowDistance !== expectedRowDistance) {
    throw new Error(
      `${errMsgStartToEndAddress} row distance ${rowDistance} != ${expectedRowDistance}`,
    );
  } else if (colDistance !== expectedColDistance) {
    throw new Error(
      `${errMsgStartToEndAddress} col distance ${colDistance} != ${expectedColDistance}`,
    );
  }
}

export function getAdoptedMultiples(ws: Worksheet, rangeAddress: RangeAddress) {
  const startCell = ws.getCell(rangeAddress.startCellAddress);
  const distances = getDistance(rangeAddress.endCellAddress, rangeAddress.startCellAddress);
  const currentCellCol = parseInt(startCell.col, 10);
  const adportedResultCellRow = parseInt(startCell.row + 1, 10);

  type AdoptedMultiple = ValuationResultMarketApproach["adoptedMultiples"][number];
  const adoptedMultiples: AdoptedMultiple[] = [];
  for (let movedCol = 0; movedCol < distances.colDistance; movedCol += 3) {
    const cell = ws.getCell(startCell.row, currentCellCol + movedCol);
    const cellValue = cell.value;
    if (cellValue === "" || cellValue === undefined || cellValue === null) {
      break;
    }

    const resultValue = ws.getCell(adportedResultCellRow, currentCellCol + movedCol).value;

    const adoptedMultiple: AdoptedMultiple = {
      type: cellValue as AdoptedMultiple["type"],
      result: Number(resultValue),
    };
    if (adoptedMultiple.type === "Others") {
      adoptedMultiple.typeOthers = ws.getCell(cell.row, cell.col + 1).value as string;
    }
    adoptedMultiples.push(adoptedMultiple);
  }
  return adoptedMultiples;
}

export function getSelectedBenchmarks(ws: Worksheet, rangeAddress: RangeAddress) {
  const startCell = ws.getCell(rangeAddress.startCellAddress);
  const distances = getDistance(rangeAddress.startCellAddress, rangeAddress.endCellAddress);
  const currentCellCol = startCell.col;
  const currentCellRow = startCell.row;

  type SelectedBenchmark = ValuationResultMarketApproach["selectedBenchmarks"][number];
  const selectedBenchmarks: SelectedBenchmark[] = [];
  for (let movedCol = 0; movedCol < distances.colDistance; movedCol += 3) {
    const cell = ws.getCell(currentCellRow, currentCellCol + movedCol);
    const cellValue = cell.value;
    if (cellValue === "" || cellValue === undefined || cellValue === null) {
      break;
    }
    const selectedBenchmark: SelectedBenchmark = {
      type: cellValue as SelectedBenchmark["type"],
    };
    if (selectedBenchmark.type === "Others") {
      selectedBenchmark.typeOthers = ws.getCell(currentCellRow, currentCellCol + movedCol + 1)
        .value as string;
    }
    selectedBenchmarks.push(selectedBenchmark);
  }
  return selectedBenchmarks;
}

export function getComparableCompaniesMultiple(ws: Worksheet, rangeAddress: RangeAddress) {
  const tableRangeValues = getTableRangeValues({
    rangeAddress,
    ws,
    mode: "row",
  });
  const multipleTypesWithOthers = getTableRangeValues({
    rangeAddress: { startCellAddress: "D63", endCellAddress: "F64" },
    ws,
    mode: "col",
  });
  type ComparableCompaniesMultipleListItem = ComparableCompaniesMultipleList[number];

  return tableRangeValues.map<ComparableCompaniesMultipleListItem>((v) => {
    const multiples: ComparableCompaniesMultipleListItem["multiples"] = [];
    if (multipleTypesWithOthers.length) {
      for (let index = 2; index < v.length; index += 1) {
        const row = multipleTypesWithOthers[index - 2];
        if (!row) break;

        const [typeValue, typeOthersValue] = row;
        const resultValue = v[index];

        let result: ComparableCompaniesMultipleWithResult["result"];
        if (resultValue === NotApplicableValue) {
          result = NotApplicableValue;
        } else if (isNumber(resultValue)) {
          result = Number(resultValue);
        }

        multiples.push({
          type: isMultipleType(typeValue) ? typeValue : null,
          typeOthers: isString(typeOthersValue) ? typeOthersValue : undefined,
          result,
        });
      }
    }

    const companyNameValue = v[0];
    const stockCodeValue = v[1];
    const filteredNullMultiples = multiples.filter((m) => m.type !== null);

    return {
      companyName: isString(companyNameValue) ? companyNameValue : undefined,
      stockCode: isString(stockCodeValue) ? stockCodeValue : undefined,
      multiples: filteredNullMultiples,
    };
  });
}
