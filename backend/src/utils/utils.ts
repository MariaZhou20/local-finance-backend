import { JwtPayload } from "@avista/jwt-common";
import { Cell } from "exceljs";

export function getHighestPositionLevel(positions: JwtPayload["positions"]) {
  return positions.reduce((acc, position) => Math.min(acc, position.level), 10);
}
export function toNextRow(cell: Cell): Cell {
  return cell.worksheet.getCell(cell.row + 1, cell.col);
}
export function toPrevRow(cell: Cell): Cell {
  return cell.worksheet.getCell(cell.row + -1, cell.col);
}
export function toPreCol(cell: Cell): Cell {
  return cell.worksheet.getCell(cell.row, cell.col + -1);
}
export function toNextCol(cell: Cell): Cell {
  return cell.worksheet.getCell(cell.row, cell.col + 1);
}

// TODO: will be removed after merging AIMP changes
/**
 * Similar to `path.join`, but for Windows style paths.
 * i.e., using backslash `\` as the path separator.
 */
export function joinPathAsWindowsStyle(...paths: string[]) {
  return paths
    .map((p) => {
      p = p.replace(/\//g, "\\");

      if (p.startsWith("\\")) {
        p = p.slice(1);
      }

      if (p.endsWith("\\")) {
        p = p.slice(0, -1);
      }

      return p;
    })
    .join("\\");
}
