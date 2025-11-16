import { Injectable, InternalServerErrorException } from "@nestjs/common";
import {
  BillingRecord,
  BillingRequest,
  CompanyName,
  Job,
  JobFee,
  JobMember,
  JobMic,
  Prisma,
  User,
} from "@prisma/client";
import { Alignment, Borders, Cell, Fill, Font, Worksheet } from "exceljs";
import moment from "moment";
import { ApiService } from "../api/api.service.js";
import { Currency } from "../api/generated/resource-sdk.js";
import { UserHours } from "../api/generated/timesheet-sdk.js";
import { PrismaService } from "../prisma/prisma.service.js";
import { CompanyLocationRegion } from "../utils/types.js";
import { UtilsService } from "../utils/utils.service.js";
import {
  CELL_ADDRESS,
  CELL_FORMATTING,
  ExportErrorMessage,
  ExportExcelCellValue,
  WorkSheetName,
} from "./export.const.js";
import { CraExport, CraFormattingType, StaffHoursSummary } from "./export.interface.js";
import { PipedDate } from "./pipe/toDate.pipe.js";
import { cellAddressToNumber, isEmptyArray, numberToCellAddress, vLookUp } from "./utils/helper.js";

@Injectable()
export class ExportCraService {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private readonly prismaService: PrismaService,
    private readonly apiService: ApiService,
    private readonly utilsService: UtilsService,
  ) {}
  /* eslint-enable */

  getBillingRecordQueryConditionByCompanyName(
    inputArgs: PipedDate,
    companyNames: CompanyName[],
  ): Prisma.BillingRecordWhereInput {
    return {
      createdAt: { gte: inputArgs.from, lte: inputArgs.to },
      BillingRequest: {
        Job: {
          companyName: {
            in: companyNames,
          },
        },
      },
    };
  }

  async getBillingRecord(
    location: CompanyLocationRegion,
    inputArgs: PipedDate,
  ): Promise<
    (BillingRecord & {
      BillingRequest: BillingRequest & {
        Job: Job & {
          JobFees: JobFee[];
        };
        JobFees: JobFee[];
      };
    })[]
  > {
    const companyName = this.utilsService.getCompanyNameListByLocation(location);
    const billingRecordQueryCondition = this.getBillingRecordQueryConditionByCompanyName(
      inputArgs,
      companyName,
    );
    const billingRecords = await this.prismaService.billingRecord.findMany({
      where: billingRecordQueryCondition,
      include: {
        BillingRequest: {
          include: {
            JobFees: { orderBy: { billingStage: "asc" } },
            Job: { include: { JobFees: { orderBy: { billingStage: "asc" } } } },
          },
        },
      },
    });

    return billingRecords;
  }

  async getJobsByJobCodes(jobCodes: string[]): Promise<
    (Job & {
      JobMics: (JobMic & {
        User: User;
      })[];
      JobMembers: (JobMember & {
        User: User;
      })[];
      JobFees: JobFee[];
      BillingRequests: (BillingRequest & {
        JobFees: JobFee[];
      })[];
    })[]
  > {
    const jobs = await this.prismaService.job.findMany({
      where: { code: { in: jobCodes } },
      include: {
        JobFees: { orderBy: { billingStage: "asc" } },
        BillingRequests: { include: { JobFees: { orderBy: { billingStage: "asc" } } } },
        JobMics: { include: { User: true } },
        JobMembers: { include: { User: true } },
      },
    });

    return jobs;
  }

  async getBillingRecordExchangeRate(
    billingRecords: (BillingRecord & {
      BillingRequest: BillingRequest & {
        Job: Job & {
          JobFees: JobFee[];
        };
        JobFees: JobFee[];
      };
    })[],
    jobFees: JobFee[],
    endDate,
    currency,
  ): Promise<number> {
    const exchangeRate = (
      await this.apiService.exchangeRateMonthly({
        date: moment(
          billingRecords.filter((billingRecord) =>
            billingRecord.billingRequestId.match(
              jobFees.sort((a, b) => b.billingStage - a.billingStage)[0].billingRequestId,
            ),
          )[0]?.createdAt || endDate,
        ).format("YYYY/MM/DD"),
        foreignCurrency: currency as Currency,
        localCurrency: Currency.Hkd,
      })
    ).exchangeRateMonthly.rate;
    return exchangeRate;
  }

  async getUserTasksHoursArray(craMap: Map<string, CraExport>) {
    const codes: string[] = [];
    craMap.forEach((cra) => codes.push(cra.code));
    const userTasksHours = (
      await this.apiService.getUserTasksHours({
        codes,
      })
    ).getUserTasksHours;

    if (isEmptyArray(userTasksHours))
      throw new InternalServerErrorException(ExportErrorMessage.noUserTasks);
    return userTasksHours;
  }

  async getUserTasksHoursMap(craMap: Map<string, CraExport>) {
    const userTasksHours = await this.getUserTasksHoursArray(craMap);
    const userTasksHoursMap = new Map<string, UserHours[]>(
      userTasksHours.map((userTasksHour) => [userTasksHour.code, userTasksHour.users]),
    );
    return userTasksHoursMap;
  }

  async getStaffAddress(userTasksHoursMap: Map<string, UserHours[]>) {
    const staffs: string[] = [];
    userTasksHoursMap.forEach((userTasksHour) => {
      userTasksHour.forEach((user) => {
        if (!staffs.some((staff) => staff === user.email)) staffs.push(user.email);
      });
    });

    const staffPositionandHourlyRate = (
      await this.apiService.getUsers({ where: { email: { in: staffs } } })
    ).findManyUser;

    if (isEmptyArray(staffPositionandHourlyRate))
      throw new InternalServerErrorException(ExportErrorMessage.noUsers);

    const staffAddressArray = staffPositionandHourlyRate
      .sort((a, b) => {
        const min = a.Positions[0]?.hourlyRate || 0;
        const max = b.Positions[0]?.hourlyRate || 0;
        return max - min;
      })
      .map((s, index) => ({
        staffCode: s.code,
        email: s.email,
        name: s.name,
        hourlyRate: s.Positions.sort((a, b) => b.hourlyRate - a.hourlyRate)[0]?.hourlyRate || 0,
        position: s.Positions.sort((a, b) => b.hourlyRate - a.hourlyRate)[0]?.name || "",
        cellAddress: numberToCellAddress(
          cellAddressToNumber(CELL_ADDRESS.HoursSummary.STAFF_START_COL) + index,
        ),
      }));

    const staffAddress = new Map<string, StaffHoursSummary>(
      staffAddressArray.map((staffAddr) => [staffAddr.email, staffAddr as StaffHoursSummary]),
    );

    return staffAddress;
  }

  async getCostsAndMarginMap(
    craMap: Map<string, CraExport>,
    staffAddress: Map<string, StaffHoursSummary>,
  ) {
    const userTasksHours = await this.getUserTasksHoursArray(craMap);
    const costsAndMarginMap = new Map(
      userTasksHours.map((userTasksHour) => {
        const { code } = userTasksHour;
        if (!craMap.has(code))
          throw new InternalServerErrorException(
            `${code} in userTaskHour cannot be find in craList!`,
          );

        const cost = userTasksHour.users.reduce(
          (pre, cur) =>
            cur.hour * (staffAddress.has(cur.email) ? staffAddress.get(cur.email).hourlyRate : 0) +
            pre,
          0,
        );
        const margin =
          cost === 0 ? ExportExcelCellValue.dividedByZero : craMap.get(code).jobFeeInTotalHK / cost;

        return [
          code,
          {
            code,
            cost,
            margin,
          },
        ];
      }),
    );
    return costsAndMarginMap;
  }

  async getCraMap(
    jobs: (Job & {
      JobMics: (JobMic & {
        User: User;
      })[];
      JobMembers: (JobMember & {
        User: User;
      })[];
      JobFees: JobFee[];
      BillingRequests: (BillingRequest & {
        JobFees: JobFee[];
      })[];
    })[],
    billingRecords: (BillingRecord & {
      BillingRequest: BillingRequest & { Job: Job & { JobFees: JobFee[] }; JobFees: JobFee[] };
    })[],
    endDate: any,
  ) {
    const craListsPromise = jobs
      .filter(
        (job) =>
          job.JobFees.reduce((total, fee) => total + fee.amount, 0) <=
          job.BillingRequests.reduce(
            (totalFee, billingRequest) =>
              totalFee + billingRequest.JobFees.reduce((total, fee) => total + fee.amount, 0),
            0,
          ),
      )
      .map<Promise<CraExport>>(async (job) => {
        const { code, elRefCode, engagementPartyName, currency, description } = job;
        const jobFees = job.JobFees;
        const jobMics = job.JobMics;
        const jobFeeInTotal = jobFees.reduce((total, fee) => total + fee.amount, 0);
        const exchangeRate =
          currency === Currency.Hkd
            ? 1
            : await this.getBillingRecordExchangeRate(billingRecords, jobFees, endDate, currency);

        const jobFeeInTotalHK = jobFeeInTotal / exchangeRate;
        const micName = jobMics.map((mic) => mic.User.name).join(",");

        return {
          code,
          elRefCode,
          engagementPartyName,
          currency: currency as Currency,
          description,
          jobFeeInTotal,
          jobFeeInTotalHK,
          micName,
          exchangeRate,
        };
      });
    const craLists = await Promise.all(craListsPromise);

    if (isEmptyArray(craLists))
      throw new InternalServerErrorException(ExportErrorMessage.noFinalJobs);

    const craMap = new Map<string, CraExport>(craLists.map((cra) => [cra.code, cra]));
    return craMap;
  }

  private setCellRangeFormatting(
    worksheet: Worksheet,
    startCol: string,
    startRow: number,
    endCol: string,
    endRow: number,
    formattingType: CraFormattingType,
  ) {
    const { font, fill, border, alignment, numFmt } = formattingType;

    const endColNumber = cellAddressToNumber(endCol);
    let cell: Cell;
    const ws = worksheet;
    for (let rowNumber = startRow; rowNumber <= endRow; rowNumber += 1) {
      for (
        let startColNumber = cellAddressToNumber(startCol);
        startColNumber <= endColNumber;
        startColNumber += 1
      ) {
        cell = ws.getCell(rowNumber, startColNumber);
        if (font) cell.font = font;
        if (fill) cell.fill = fill;
        if (border) cell.border = border;
        if (alignment) cell.alignment = alignment;
        if (numFmt) cell.numFmt = numFmt;
      }
    }
  }

  private setCellValue(
    worksheet: Worksheet,
    value: { craList?: CraExport; address?: StaffHoursSummary },
    workSheetName: WorkSheetName,
    indexOrSize: number,
  ) {
    const ws = worksheet;
    const { address, craList } = value;

    const hourlyRateStaffNameCol = CELL_ADDRESS.HourlyRate.STAFF_NAME_COL;
    const hourlyRateTitleCol = CELL_ADDRESS.HourlyRate.TITLE_COL;
    switch (workSheetName) {
      case WorkSheetName.jobFeeSummary:
        if (craList) {
          const jobFeeRow = CELL_ADDRESS.JobFeeSummary.START_ROW + indexOrSize;
          ws.getCell(`${CELL_ADDRESS.JobFeeSummary.JOB_CODE_COL}${jobFeeRow}`).value = craList.code;
          ws.getCell(`${CELL_ADDRESS.JobFeeSummary.EL_REF_CODE_COL}${jobFeeRow}`).value =
            craList.elRefCode;
          ws.getCell(`${CELL_ADDRESS.JobFeeSummary.ENGAGEMENT_PARTY_COL}${jobFeeRow}`).value =
            craList.engagementPartyName;
          ws.getCell(`${CELL_ADDRESS.JobFeeSummary.DESCRIPTION_COL}${jobFeeRow}`).value =
            craList.description;
          ws.getCell(`${CELL_ADDRESS.JobFeeSummary.MIC_COL}${jobFeeRow}`).value = craList.micName;

          ws.getCell(`${CELL_ADDRESS.JobFeeSummary.FEE_COL}${jobFeeRow}`).value =
            craList.jobFeeInTotal;
          ws.getCell(`${CELL_ADDRESS.JobFeeSummary.CURRENCY_COL}${jobFeeRow}`).value =
            craList.currency;
          ws.getCell(`${CELL_ADDRESS.JobFeeSummary.EXCHANGE_RATE_COL}${jobFeeRow}`).value =
            craList.exchangeRate;
          ws.getCell(`${CELL_ADDRESS.JobFeeSummary.HKD_FEE_COL}${jobFeeRow}`).value = {
            formula: `${CELL_ADDRESS.JobFeeSummary.FEE_COL}${jobFeeRow}*${CELL_ADDRESS.JobFeeSummary.EXCHANGE_RATE_COL}${jobFeeRow}`,
            result: craList.jobFeeInTotalHK,
            sharedFormula: "",
            date1904: true,
          };
        }

        break;
      case WorkSheetName.hoursSummary:
        if (address) {
          const hourlyRateRow = CELL_ADDRESS.HourlyRate.START_ROW + indexOrSize - 1;
          ws.getCell(`${address.cellAddress}${CELL_ADDRESS.HoursSummary.STAFF_CODE_ROW}`).value =
            address.staffCode;

          const hourlyRateVLOOKUPCellAddress =
            address.cellAddress + CELL_ADDRESS.HoursSummary.STAFF_CODE_ROW;

          const hourlyRateNameVLOOKUPIndex = cellAddressToNumber(hourlyRateStaffNameCol);
          const hourlyRateNameVLOOKUP = vLookUp(
            hourlyRateVLOOKUPCellAddress,
            WorkSheetName.hourlyRate,
            CELL_ADDRESS.HourlyRate.STAFF_CODE_COL,
            CELL_ADDRESS.HourlyRate.START_ROW,
            CELL_ADDRESS.HourlyRate.HOURLY_RATE_COL,
            hourlyRateRow,
            hourlyRateNameVLOOKUPIndex,
          );

          ws.getCell(`${address.cellAddress}${CELL_ADDRESS.HoursSummary.STAFF_NAME_ROW}`).value = {
            formula: hourlyRateNameVLOOKUP,
            result: address.name,
            sharedFormula: "",
            date1904: true,
          };

          const hourlyRatePositionVLOOKUPIndex = cellAddressToNumber(hourlyRateTitleCol);
          const hourlyRatePositionVLOOKUP = vLookUp(
            hourlyRateVLOOKUPCellAddress,
            WorkSheetName.hourlyRate,
            CELL_ADDRESS.HourlyRate.STAFF_CODE_COL,
            CELL_ADDRESS.HourlyRate.START_ROW,
            CELL_ADDRESS.HourlyRate.HOURLY_RATE_COL,
            hourlyRateRow,
            hourlyRatePositionVLOOKUPIndex,
          );
          ws.getCell(
            `${address.cellAddress}${CELL_ADDRESS.HoursSummary.STAFF_POSITION_ROW}`,
          ).value = {
            formula: hourlyRatePositionVLOOKUP,
            result: address.position,
            sharedFormula: "",
            date1904: true,
          };

          const hourlyRateVLOOKUPIndex = cellAddressToNumber(
            CELL_ADDRESS.HourlyRate.HOURLY_RATE_COL,
          );
          const hourlyRateVLOOKUP = vLookUp(
            hourlyRateVLOOKUPCellAddress,
            WorkSheetName.hourlyRate,
            CELL_ADDRESS.HourlyRate.STAFF_CODE_COL,
            CELL_ADDRESS.HourlyRate.START_ROW,
            CELL_ADDRESS.HourlyRate.HOURLY_RATE_COL,
            hourlyRateRow,
            hourlyRateVLOOKUPIndex,
          );
          ws.getCell(
            `${address.cellAddress}${CELL_ADDRESS.HoursSummary.STAFF_HOURLY_RATE_ROW}`,
          ).value = {
            formula: hourlyRateVLOOKUP,
            result: address.hourlyRate,
            sharedFormula: "",
            date1904: true,
          };
        }
        if (craList) {
          const hoursRow = CELL_ADDRESS.HoursSummary.START_ROW + indexOrSize;
          ws.getCell(`${CELL_ADDRESS.HoursSummary.JOB_CODE_COL}${hoursRow}`).value = craList.code;
          ws.getCell(`${CELL_ADDRESS.HoursSummary.EL_REF_CODE_COL}${hoursRow}`).value =
            craList.elRefCode;
          ws.getCell(`${CELL_ADDRESS.HoursSummary.ENGAGEMENT_PARTY_COL}${hoursRow}`).value =
            craList.engagementPartyName;
          ws.getCell(`${CELL_ADDRESS.HoursSummary.DESCRIPTION_COL}${hoursRow}`).value =
            craList.description;
          ws.getCell(`${CELL_ADDRESS.HoursSummary.MIC_COL}${hoursRow}`).value = craList.micName;
        }

        break;
      case WorkSheetName.hourlyRate:
        if (address) {
          const hourlyRateRow = CELL_ADDRESS.HourlyRate.START_ROW + indexOrSize;
          ws.getCell(`${CELL_ADDRESS.HourlyRate.STAFF_CODE_COL}${hourlyRateRow}`).value =
            address.staffCode;
          ws.getCell(`${hourlyRateStaffNameCol}${hourlyRateRow}`).value = address.name;
          ws.getCell(`${hourlyRateTitleCol}${hourlyRateRow}`).value = address.position;
          ws.getCell(`${CELL_ADDRESS.HourlyRate.HOURLY_RATE_COL}${hourlyRateRow}`).value =
            address.hourlyRate;
        }
        break;
      default:
        break;
    }
  }

  writingHoursSummarySheetData(
    worksheet: Worksheet,
    staffAddress: Map<string, StaffHoursSummary>,
    startDate: Date,
    endDate: Date,
    craData: Map<string, CraExport>,
    costsAndMarginList: Map<string, { code: string; cost: number; margin: string | number }>,
    userTasksHours: Map<string, UserHours[]>,
  ) {
    const wsHoursSummary = worksheet;
    wsHoursSummary.getCell(CELL_ADDRESS.HoursSummary.START_DATE).value =
      moment(startDate).format("YYYY/MM/DD");
    wsHoursSummary.getCell(CELL_ADDRESS.HoursSummary.END_DATE).value =
      moment(endDate).format("YYYY/MM/DD");
    staffAddress.forEach((address) => {
      this.setCellValue(wsHoursSummary, { address }, WorkSheetName.hoursSummary, staffAddress.size);
    });

    const hoursStaffEndCol = numberToCellAddress(
      cellAddressToNumber(CELL_ADDRESS.HoursSummary.STAFF_START_COL) + staffAddress.size - 1,
    );

    const bgColorAndFontFormatting: { font: Partial<Font>; fill: Fill } = {
      font: {
        name: CELL_FORMATTING.Font.name,
        size: CELL_FORMATTING.Font.size,
      },
      fill: {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: CELL_FORMATTING.Color.fontFrontGround },
      },
    };
    this.setCellRangeFormatting(
      wsHoursSummary,
      CELL_ADDRESS.HoursSummary.STAFF_START_COL,
      CELL_ADDRESS.HoursSummary.STAFF_CODE_ROW,
      hoursStaffEndCol,
      CELL_ADDRESS.HoursSummary.STAFF_HOURLY_RATE_ROW,
      bgColorAndFontFormatting,
    );

    const hoursBorder: { border: Partial<Borders> } = { border: { bottom: { style: "thin" } } };
    this.setCellRangeFormatting(
      wsHoursSummary,
      CELL_ADDRESS.HoursSummary.STAFF_START_COL,
      CELL_ADDRESS.HoursSummary.STAFF_HOURLY_RATE_ROW,
      hoursStaffEndCol,
      CELL_ADDRESS.HoursSummary.STAFF_HOURLY_RATE_ROW,
      hoursBorder,
    );

    let craIndex = 0;
    craData.forEach((cra) => {
      this.setCellValue(wsHoursSummary, { craList: cra }, WorkSheetName.hoursSummary, craIndex);

      const hoursRow = CELL_ADDRESS.HoursSummary.START_ROW + craIndex;
      const hoursCostResult =
        costsAndMarginList.get(cra.code).cost || ExportExcelCellValue.notApplicable;
      const hourCostFormula = `SUMPRODUCT($${CELL_ADDRESS.HoursSummary.STAFF_START_COL}$${CELL_ADDRESS.HoursSummary.STAFF_HOURLY_RATE_ROW}:$${hoursStaffEndCol}$${CELL_ADDRESS.HoursSummary.STAFF_HOURLY_RATE_ROW}, $${CELL_ADDRESS.HoursSummary.STAFF_START_COL}$${hoursRow}:$${hoursStaffEndCol}$${hoursRow})`;

      wsHoursSummary.getCell(`${CELL_ADDRESS.HoursSummary.HKD_COST_COL}${hoursRow}`).value = {
        formula: hourCostFormula,
        result: hoursCostResult,
        sharedFormula: "",
        date1904: true,
      };

      if (!userTasksHours.has(cra.code))
        throw new InternalServerErrorException(`${cra.code} not in userTasksHours`);
      userTasksHours.get(cra.code).forEach((user) => {
        if (staffAddress.has(user.email))
          wsHoursSummary.getCell(`${staffAddress.get(user.email).cellAddress}${hoursRow}`).value =
            user.hour;
      });
      craIndex += 1;
    });

    const hoursEndRow = CELL_ADDRESS.HoursSummary.START_ROW + craData.size - 1;

    const hoursFontFormatting: { font: Partial<Font> } = {
      font: {
        name: CELL_FORMATTING.Font.name,
        size: CELL_FORMATTING.Font.size,
      },
    };

    this.setCellRangeFormatting(
      wsHoursSummary,
      CELL_ADDRESS.HoursSummary.JOB_CODE_COL,
      CELL_ADDRESS.HoursSummary.START_ROW,
      hoursStaffEndCol,
      hoursEndRow,
      hoursFontFormatting,
    );

    const hoursNumFmt: { numFmt: string } = { numFmt: ExportExcelCellValue.numberFormula };
    this.setCellRangeFormatting(
      wsHoursSummary,
      CELL_ADDRESS.HoursSummary.HKD_COST_COL,
      CELL_ADDRESS.HoursSummary.START_ROW,
      CELL_ADDRESS.HoursSummary.HKD_COST_COL,
      hoursEndRow,
      hoursNumFmt,
    );
  }

  writingJobFeeSummarySheetData(
    worksheet: Worksheet,
    startDate: Date,
    endDate: Date,
    craData: Map<string, CraExport>,
    costsAndMarginList: Map<string, { code: string; cost: number; margin: string | number }>,
  ) {
    const wsJobFeeSummary = worksheet;
    wsJobFeeSummary.getCell(CELL_ADDRESS.JobFeeSummary.START_DATE).value =
      moment(startDate).format("YYYY/MM/DD");
    wsJobFeeSummary.getCell(CELL_ADDRESS.JobFeeSummary.END_DATE).value =
      moment(endDate).format("YYYY/MM/DD");

    let craIndex = 0;

    craData.forEach((cra) => {
      this.setCellValue(wsJobFeeSummary, { craList: cra }, WorkSheetName.jobFeeSummary, craIndex);
      const jobFeeRow = CELL_ADDRESS.JobFeeSummary.START_ROW + craIndex;
      const hoursEndRow = CELL_ADDRESS.HoursSummary.START_ROW + craData.size - 1;
      const jobFeeCostResult =
        costsAndMarginList.get(cra.code).cost || ExportExcelCellValue.notApplicable;

      const jobFeeCostVLOOKUPCellAddress = CELL_ADDRESS.JobFeeSummary.JOB_CODE_COL + jobFeeRow;
      const jobFeeCostVLOOKUPIndex = cellAddressToNumber(CELL_ADDRESS.HoursSummary.HKD_COST_COL);
      const jobFeeCostVLOOKUPFormula = vLookUp(
        jobFeeCostVLOOKUPCellAddress,
        WorkSheetName.hoursSummary,
        CELL_ADDRESS.HoursSummary.JOB_CODE_COL,
        CELL_ADDRESS.HoursSummary.START_ROW,
        CELL_ADDRESS.HoursSummary.HKD_COST_COL,
        hoursEndRow,
        jobFeeCostVLOOKUPIndex,
      );

      wsJobFeeSummary.getCell(`${CELL_ADDRESS.JobFeeSummary.HKD_COST_COL}${jobFeeRow}`).value = {
        formula: jobFeeCostVLOOKUPFormula,
        result: jobFeeCostResult,
        sharedFormula: "",
        date1904: true,
      };

      const jobFeeMarginResult =
        costsAndMarginList.get(cra.code).margin || ExportExcelCellValue.notApplicable;
      const jobFeeMarginFormula = `($${CELL_ADDRESS.JobFeeSummary.HKD_FEE_COL}${jobFeeRow}-$${CELL_ADDRESS.JobFeeSummary.HKD_COST_COL}${jobFeeRow})/$${CELL_ADDRESS.JobFeeSummary.HKD_FEE_COL}${jobFeeRow}`;
      wsJobFeeSummary.getCell(`${CELL_ADDRESS.JobFeeSummary.MARGIN_COL}${jobFeeRow}`).value = {
        formula: jobFeeMarginFormula,
        result: jobFeeMarginResult,
        sharedFormula: "",
        date1904: true,
      };

      craIndex += 1;
    });

    const jobFeeEndRow = CELL_ADDRESS.JobFeeSummary.START_ROW + craData.size - 1;

    const jobFeeFormatting: { font: Partial<Font>; alignment: Partial<Alignment> } = {
      font: { name: CELL_FORMATTING.Font.name, size: CELL_FORMATTING.Font.size },
      alignment: { vertical: "bottom", horizontal: "center" },
    };
    this.setCellRangeFormatting(
      wsJobFeeSummary,
      CELL_ADDRESS.JobFeeSummary.JOB_CODE_COL,
      CELL_ADDRESS.JobFeeSummary.START_ROW,
      CELL_ADDRESS.JobFeeSummary.MARGIN_COL,
      jobFeeEndRow,
      jobFeeFormatting,
    );

    wsJobFeeSummary.addConditionalFormatting({
      ref: `${CELL_ADDRESS.JobFeeSummary.MARGIN_COL}${CELL_ADDRESS.JobFeeSummary.START_ROW}:${CELL_ADDRESS.JobFeeSummary.MARGIN_COL}${jobFeeEndRow}`,
      rules: [
        {
          type: "colorScale",
          priority: 0,
          cfvo: [
            { type: "num", value: 1 },
            { type: "num", value: 0 },
            { type: "num", value: -0.01 },
          ],
          color: [{ argb: "F8696B" }, { argb: "FFEB84" }, { argb: "63BE7B" }],
        },
      ],
    });

    const jobFeeExchangeRateNumFmt: { numFmt: string } = { numFmt: "0.00" };
    this.setCellRangeFormatting(
      wsJobFeeSummary,
      CELL_ADDRESS.JobFeeSummary.EXCHANGE_RATE_COL,
      CELL_ADDRESS.JobFeeSummary.START_ROW,
      CELL_ADDRESS.JobFeeSummary.EXCHANGE_RATE_COL,
      jobFeeEndRow,
      jobFeeExchangeRateNumFmt,
    );

    const jobFeeNormalNumFmt: { numFmt: string } = { numFmt: ExportExcelCellValue.numberFormula };
    this.setCellRangeFormatting(
      wsJobFeeSummary,
      CELL_ADDRESS.JobFeeSummary.FEE_COL,
      CELL_ADDRESS.JobFeeSummary.START_ROW,
      CELL_ADDRESS.JobFeeSummary.FEE_COL,
      jobFeeEndRow,
      jobFeeNormalNumFmt,
    );

    this.setCellRangeFormatting(
      wsJobFeeSummary,
      CELL_ADDRESS.JobFeeSummary.HKD_FEE_COL,
      CELL_ADDRESS.JobFeeSummary.START_ROW,
      CELL_ADDRESS.JobFeeSummary.HKD_COST_COL,
      jobFeeEndRow,
      jobFeeNormalNumFmt,
    );

    const jobFeeMarginNumFmt: { numFmt: string } = { numFmt: "0%" };
    this.setCellRangeFormatting(
      wsJobFeeSummary,
      CELL_ADDRESS.JobFeeSummary.MARGIN_COL,
      CELL_ADDRESS.JobFeeSummary.START_ROW,
      CELL_ADDRESS.JobFeeSummary.MARGIN_COL,
      jobFeeEndRow,
      jobFeeMarginNumFmt,
    );
  }

  writingHourlyRateSheetData(worksheet: Worksheet, staffAddress: Map<string, StaffHoursSummary>) {
    const wsHourlyRate = worksheet;
    let staffAddressIndex = 0;

    staffAddress.forEach((address) => {
      this.setCellValue(wsHourlyRate, { address }, WorkSheetName.hourlyRate, staffAddressIndex);

      staffAddressIndex += 1;
    });
    const hourlyRateEndRow = CELL_ADDRESS.HourlyRate.START_ROW + staffAddress.size - 1;
    const hourlyRateFormatting: { font: Partial<Font>; alignment: Partial<Alignment> } = {
      font: { name: CELL_FORMATTING.Font.name, size: CELL_FORMATTING.Font.size },
      alignment: { vertical: "bottom", horizontal: "center" },
    };

    this.setCellRangeFormatting(
      wsHourlyRate,
      CELL_ADDRESS.HourlyRate.STAFF_CODE_COL,
      CELL_ADDRESS.HourlyRate.START_ROW,
      CELL_ADDRESS.HourlyRate.HOURLY_RATE_COL,
      hourlyRateEndRow,
      hourlyRateFormatting,
    );
  }
}
