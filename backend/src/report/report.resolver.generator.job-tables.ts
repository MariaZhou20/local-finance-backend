import { add, format } from "date-fns";
import exceljs from "exceljs";
import { PMRMemberData } from "./report.resolver.generator.interface.js";
import { ReportGenerator } from "./report.resolver.generator.js";
import { getWeekOnRange } from "./report.utils.js";

export function getGenJobTableHeader(
  this: ReportGenerator,
  ws: exceljs.Worksheet,
  tableStartCell: exceljs.Cell,
) {
  const weeks = getWeekOnRange(this.reportStartDate, this.reportEndDate);
  const fixedHeaders = ["Accumulated", "Total Hours", "Proposed Hours"];
  const dateHeaders = [];
  for (let i = 0; i < weeks; i += 1) {
    const headerStartDate = add(this.reportStartDate, { days: i * 7 });
    const headerEndDate = add(headerStartDate, { days: 4 });
    const stringDateHeader = `${format(headerStartDate, "d MMM")} - ${format(
      headerEndDate,
      "d MMM",
    )}`;
    dateHeaders.push(stringDateHeader);
  }
  const headers = dateHeaders.concat(fixedHeaders);
  for (let i = 0; i < headers.length; i += 1) {
    const headerCell = ws.getCell(tableStartCell.row, tableStartCell.col + i + 1);
    headerCell.value = headers[i];
  }
  return headers;
}

export function genTableTotalRow(
  this: ReportGenerator,
  tableTotalRow: {
    ws: exceljs.Worksheet;
    tableStartCell: exceljs.Cell;
    members: PMRMemberData[];
    headers: string[];
    allMemberTotalTotalHours: number[];
    allMemberTotalProposedHours: number[];
  },
) {
  const {
    allMemberTotalProposedHours,
    allMemberTotalTotalHours,
    headers,
    members,
    tableStartCell,
    ws,
  } = tableTotalRow;

  const memberTotalCell = ws.getCell(
    tableStartCell.row + members.length + 1,
    tableStartCell.col + (headers.length - 2),
  );
  memberTotalCell.value = "Total";

  const totalTotalHoursCell = ws.getCell(memberTotalCell.row, memberTotalCell.col + 1);
  const firstTotalHoursCell = ws.getCell(
    parseInt(totalTotalHoursCell.row, 10) - allMemberTotalTotalHours.length,
    totalTotalHoursCell.col,
  );
  const lastTotalHoursCell = ws.getCell(
    parseInt(totalTotalHoursCell.row, 10) - 1,
    totalTotalHoursCell.col,
  );
  totalTotalHoursCell.value = members.length
    ? {
        formula: `SUM(${firstTotalHoursCell.address}:${lastTotalHoursCell.address})`,
        result: allMemberTotalTotalHours.reduce((a, b) => a + b, 0),
        date1904: true,
      }
    : 0;

  const totalProposedHoursCell = ws.getCell(memberTotalCell.row, memberTotalCell.col + 2);
  const firstProposedHoursCell = ws.getCell(
    parseInt(totalProposedHoursCell.row, 10) - allMemberTotalProposedHours.length,
    totalProposedHoursCell.col,
  );
  const lastProposedHoursCell = ws.getCell(
    parseInt(totalProposedHoursCell.row, 10) - 1,
    totalProposedHoursCell.col,
  );
  totalProposedHoursCell.value = members.length
    ? {
        formula: `SUM(${firstProposedHoursCell.address}:${lastProposedHoursCell.address})`,
        result: allMemberTotalProposedHours.reduce((a, b) => a + b, 0),
        date1904: true,
      }
    : 0;
  return totalProposedHoursCell;
}

export function genJobTableContent(
  this: ReportGenerator,
  tableContentData: {
    members: PMRMemberData[];
    ws: exceljs.Worksheet;
    tableStartCell: exceljs.Cell;
    headers: string[];
    allMemberTotalTotalHours: number[];
    allMemberTotalProposedHours: number[];
  },
) {
  const {
    ws,
    allMemberTotalProposedHours,
    allMemberTotalTotalHours,
    headers,
    members,
    tableStartCell,
  } = tableContentData;

  members.sort((a, b) => (a.isMIC > b.isMIC ? -1 : 1));

  for (let i = 0; i < members.length; i += 1) {
    const member = members[i];
    const memberStartCell = ws.getCell(tableStartCell.row + i + 1, tableStartCell.col);
    const { memberName } = member;

    memberStartCell.value = memberName;
    const memberDataStartCell = ws.getCell(memberStartCell.row, memberStartCell.col + 1);
    const { withinActualHours: actualHours, accumulatedHours, proposedHours } = member;
    const cellAddressForTotalHours: string[] = [];

    for (let c = 0; c < headers.length; c += 1) {
      const memberDataCell = ws.getCell(memberDataStartCell.row, memberDataStartCell.col + c);
      if (c < actualHours.length) {
        memberDataCell.value = actualHours[c];
        cellAddressForTotalHours.push(memberDataCell.address);
      } else if (c === headers.length - 2 - 1) {
        memberDataCell.value = accumulatedHours;
        cellAddressForTotalHours.push(memberDataCell.address);
      } else if (c === headers.length - 1 - 1) {
        const totalHours = actualHours.reduce((a, b) => a + b, 0) + accumulatedHours;
        memberDataCell.value = {
          formula: `SUM(${cellAddressForTotalHours.join(",")})`,
          result: totalHours,
          date1904: true,
        };
        allMemberTotalTotalHours.push(totalHours);
      } else {
        memberDataCell.value = proposedHours;
        allMemberTotalProposedHours.push(proposedHours);
      }
    }
  }
}
