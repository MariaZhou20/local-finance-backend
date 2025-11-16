import { Injectable } from "@nestjs/common";
import exceljs, { Style, Worksheet } from "exceljs";
import { sentenceCase } from "sentence-case";
import { titleCase } from "title-case";
import { Department, EmploymentStatus, WorkingLocation } from "../api/generated/resource-sdk.js";
import { toNextRow } from "../utils/utils.js";
import {
  GeneratePMRRecord,
  PMRJobRecord,
  PMRReportData,
  ProjectProfitabilityReportData,
  projectProfitabilityReportColumnOrder,
} from "./report.resolver.generator.interface.js";
import {
  genJobTableContent,
  genTableTotalRow,
  getGenJobTableHeader,
} from "./report.resolver.generator.job-tables.js";

@Injectable()
export class ReportGenerator {
  minimizeRowHeight = 9;
  minimizeColWidth = 1;
  startColumn = 2;
  reportStartDate: Date;
  reportEndDate: Date;
  getGenJobTableHeader = getGenJobTableHeader;
  genTableTotalRow = genTableTotalRow;
  genJobTableContent = genJobTableContent;

  async asyncGenerateMicReport(reportData: PMRReportData, outputPath: string) {
    let cursorAddress = "B2";

    this.reportStartDate = reportData.startDate;
    this.reportEndDate = reportData.endDate;
    // create a new workbook
    const workbook = new exceljs.Workbook();
    // create a new sheet
    const worksheet = workbook.addWorksheet("Report");
    // set column width and row high
    worksheet.getColumn(1).width = this.minimizeColWidth;
    worksheet.getRow(1).height = this.minimizeRowHeight;
    worksheet.views = [{ state: "frozen", xSplit: 2, ySplit: 0 }];
    // generate report
    reportData.generateRecords.forEach((generateRecord) => {
      const deepestRow = this.genMicReport({
        ws: worksheet,
        generateRecord,
        startAddress: cursorAddress,
      });
      this.setMinimizedRowHeight(worksheet, deepestRow + 1);
      cursorAddress = worksheet.getCell(deepestRow + 2, 2).address;
    });

    // write to file
    await workbook.xlsx.writeFile(outputPath);
  }

  private genMicReport({
    ws,
    generateRecord,
    startAddress,
  }: {
    ws: exceljs.Worksheet;
    generateRecord: GeneratePMRRecord;
    startAddress: string;
  }) {
    let cursorAddress = startAddress;
    const { jobRecords, micName } = generateRecord;
    const cell = ws.getCell(cursorAddress);
    cell.value = micName;
    this.setMinimizedRowHeight(ws, <number>(<unknown>cell.row) + 1);
    cursorAddress = ws.getCell(cell.row + 2, cell.col + 1).address;

    return jobRecords.reduce((acc, jobRecord) => {
      const lastCellUsed = this.genMicJobTables({ ws, jobRecord, startAddress: cursorAddress });
      const lastRow = lastCellUsed.row as unknown as number;
      const lastCol = lastCellUsed.col as unknown as number;

      const cursorCell = ws.getCell(cursorAddress);
      cursorAddress = ws.getCell(cursorCell.row, lastCol + 2).address;

      if (lastRow > acc) {
        return lastRow;
      }
      return acc;
    }, 0);
  }

  private genMicJobTables(tablesData: {
    ws: exceljs.Worksheet;
    jobRecord: PMRJobRecord;
    startAddress: string;
  }) {
    const { ws, jobRecord, startAddress } = tablesData;
    const { code, description, members } = jobRecord;
    const jobCodeCell = ws.getCell(startAddress);
    jobCodeCell.value = code;
    const jobDescriptionCell = ws.getCell(jobCodeCell.row, jobCodeCell.col + 1);
    jobDescriptionCell.value = description;

    const jobCodeCellRow = jobCodeCell.row as unknown as number;
    const tableStartCell = ws.getCell(jobCodeCellRow + 1, jobCodeCell.col);
    const headers = this.getGenJobTableHeader(ws, tableStartCell);

    const allMemberTotalTotalHours: number[] = [];
    const allMemberTotalProposedHours: number[] = [];

    this.genJobTableContent({
      members,
      ws,
      tableStartCell,
      headers,
      allMemberTotalTotalHours,
      allMemberTotalProposedHours,
    });

    // return last cell used
    return this.genTableTotalRow({
      ws,
      tableStartCell,
      members,
      headers,
      allMemberTotalTotalHours,
      allMemberTotalProposedHours,
    });
  }

  async asyncGenProjectProfitabilityReport(
    reportData: ProjectProfitabilityReportData,
    worksheet: Worksheet,
  ) {
    const startAddress = "B2";
    // create a new workbook

    // set column width and row high
    // column A is 1, start from column B so add 2 to the col number
    worksheet.getColumn(1).width = this.minimizeColWidth;
    worksheet.getColumn(projectProfitabilityReportColumnOrder.jobFee + 2).width = 14;
    worksheet.getColumn(projectProfitabilityReportColumnOrder["profitability %"] + 2).width = 14;
    worksheet.getRow(1).height = this.minimizeRowHeight;

    const jobHeaderColumnNames = Object.getOwnPropertyNames(projectProfitabilityReportColumnOrder);
    const preserveColumnsNum = jobHeaderColumnNames.length;
    const preservedRowsNum = 1;

    // preserveXXXNum + 1, +2 bez of the first margin column and row
    worksheet.views = [
      { state: "frozen", xSplit: preserveColumnsNum + 1, ySplit: preservedRowsNum + 2 },
    ];

    // generate staff table header, no +1 bez start at B column (if startAddress is B2)
    const startCell = worksheet.getCell(startAddress);
    const startStaffCell = worksheet.getCell(startCell.row, startCell.col + preserveColumnsNum);

    reportData.staffRecords.forEach((staffRecord) => {
      const myCell = worksheet.getCell(startStaffCell.row, startStaffCell.col + staffRecord.order);
      myCell.value = staffRecord.name;
      const staffNameCellStyle = (fgColorArgb: string) =>
        <Style>{
          fill: {
            fgColor: {
              argb: fgColorArgb,
            },
            pattern: "solid",
            type: "pattern",
          },
          font: { color: { argb: "00FFFFFF" } },
        };
      if (staffRecord.employmentStatus === EmploymentStatus.Terminated) {
        myCell.style = staffNameCellStyle("00000000");
      } else {
        switch (staffRecord.department) {
          case Department.BusinessValuation:
            switch (staffRecord.workingLocation) {
              case WorkingLocation.HongKong:
                myCell.style = staffNameCellStyle("004F81BD");
                break;
              case WorkingLocation.Shanghai:
                myCell.style = staffNameCellStyle("00002060");
                break;
              case WorkingLocation.Beijing:
                myCell.style = staffNameCellStyle("004BACC6");
                break;
              default:
                myCell.style = staffNameCellStyle("00757171");
                break;
            }
            break;
          case Department.FixedAsset:
            switch (staffRecord.workingLocation) {
              case WorkingLocation.HongKong:
                myCell.style = staffNameCellStyle("00C00000");
                break;
              default:
                myCell.style = staffNameCellStyle("007030A0");
                break;
            }
            break;
          case Department.RiskAdvisory:
            myCell.style = staffNameCellStyle("00FFC000");
            break;
          case Department.RiskAdvisoryEnvironmental:
            myCell.style = staffNameCellStyle("009BBB59");
            break;
          case Department.CertifiedPublicValuer:
            myCell.style = staffNameCellStyle("00948A54");
            break;
          default:
            myCell.style = staffNameCellStyle("00757171");
            break;
        }
      }

      if (!reportData.isForMic) {
        const nextCell = toNextRow(myCell);
        nextCell.value = staffRecord.hourlyRate;
      }
    });
    // generate job table row by row
    // const for generate
    const startJobHeaderCell = worksheet.getCell(startCell.row + preservedRowsNum, startCell.col);
    jobHeaderColumnNames.forEach((columnName, index) => {
      const myCell = worksheet.getCell(startJobHeaderCell.row, startJobHeaderCell.col + index);
      let headerName = titleCase(sentenceCase(columnName));
      if (columnName === "isDisbursementInclusive") {
        headerName += "? True = Inclusive, False = Exclusive";
      }
      myCell.value = headerName;
      if (
        index > projectProfitabilityReportColumnOrder.jobFee &&
        index < projectProfitabilityReportColumnOrder["profitability %"]
      ) {
        worksheet.getColumn(myCell.col).outlineLevel = 2;
        worksheet.getColumn(myCell.col).hidden = true;
      }
    });

    const startJobBodyCell = toNextRow(startJobHeaderCell);
    reportData.projectProfitabilityReportDataJobRecords.forEach((jobRecord, jobRecordCount) => {
      const currentJobRow = startJobBodyCell.row + jobRecordCount;
      Object.keys(jobRecord).forEach(
        (propName: keyof typeof projectProfitabilityReportColumnOrder) => {
          const colNum = projectProfitabilityReportColumnOrder[propName];
          if (!colNum && colNum !== 0) return;
          const myCell = worksheet.getCell(currentJobRow, startJobBodyCell.col + colNum);
          // gen all staff hours on the current job
          const { staffHours } = jobRecord;
          staffHours.forEach(({ order, hours }) => {
            const staffHourCell = worksheet.getCell(currentJobRow, startStaffCell.col + order);
            staffHourCell.value = hours;
          });
          switch (propName) {
            case "jobFee": {
              myCell.value = jobRecord[propName];
              myCell.numFmt = `"${jobRecord.currency}"* #,##0`;
              return;
            }
            default:
              myCell.value = jobRecord[propName];
          }
        },
      );
      // composite column rendering
      const recoveryRateColNum = projectProfitabilityReportColumnOrder["profitability %"];
      const recoveryRateCell = worksheet.getCell(
        currentJobRow,
        startJobBodyCell.col + recoveryRateColNum,
      );

      const jobFeeInHKD = jobRecord.jobFee * jobRecord.toHKDRate;
      const jobFeeInHkdColNum = projectProfitabilityReportColumnOrder.jobFeeInHkd;
      const jobFeeCell = worksheet.getCell(currentJobRow, startJobBodyCell.col + jobFeeInHkdColNum);
      jobFeeCell.value = jobFeeInHKD;
      jobFeeCell.numFmt = `"HKD"* #,##0`;

      const staffCost = jobRecord.staffHours.reduce((acc, v) => {
        const { hourlyRate } = reportData.staffRecords.get(v.email);
        acc += v.hours * hourlyRate;
        return acc;
      }, 0);

      const actualCost = jobRecord.isDisbursementInclusive
        ? staffCost + jobRecord.disbursementTotalAmount * jobRecord.toHKDRate
        : staffCost;

      const recoveryRateValue = 1 - actualCost / jobFeeInHKD;
      recoveryRateCell.value = recoveryRateValue;
      recoveryRateCell.numFmt = "0%";
    });

    // setting data filtering
    worksheet.autoFilter = {
      from: {
        row: <number>(<unknown>startJobHeaderCell.row),
        column: <number>(<unknown>startJobHeaderCell.col),
      },
      to: {
        row: <number>(<unknown>startJobHeaderCell.row),
        column: worksheet.lastColumn.number,
      },
    };

    let columnShift = 0;
    if (reportData.isForMic) {
      worksheet.spliceColumns(projectProfitabilityReportColumnOrder.jobFee + 2, 1);
      columnShift = -1;
    }
    const projectProfitabilityReportColumnLetter = worksheet.getColumn(
      projectProfitabilityReportColumnOrder["profitability %"] + 2 + columnShift,
    ).letter;
    worksheet.addConditionalFormatting({
      ref: `${projectProfitabilityReportColumnLetter}:${projectProfitabilityReportColumnLetter}`,
      rules: [
        {
          type: "cellIs",
          operator: "lessThan",
          formulae: ["0"],
          style: {
            fill: {
              type: "pattern",
              pattern: "solid",
              bgColor: {
                argb: "00FFC7CE",
              },
            },
            font: {
              color: {
                argb: "009C0006",
              },
            },
          },
          priority: 1,
        },
        {
          type: "expression",
          formulae: [
            `AND(ISNUMBER(${projectProfitabilityReportColumnLetter}1), ${projectProfitabilityReportColumnLetter}1>=0, ${projectProfitabilityReportColumnLetter}1<=0.3)`,
          ],
          style: {
            fill: {
              type: "pattern",
              pattern: "solid",
              bgColor: {
                argb: "00FFFF9B",
              },
            },
          },
          priority: 2,
        },
      ],
    });

    return worksheet;
  }

  private setMinimizedRowHeight(ws: exceljs.Worksheet, row: number) {
    ws.getRow(row).height = this.minimizeRowHeight;
  }
}
