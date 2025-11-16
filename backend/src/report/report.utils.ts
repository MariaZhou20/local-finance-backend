import { JwtPayload } from "@avista/jwt-common";
import { differenceInBusinessDays, isAfter, isBefore, isEqual, startOfDay } from "date-fns";
import { JobStatus } from "@prisma/client";
import { Worksheet } from "exceljs";
import moment from "moment";
import { getHighestPositionLevel } from "../utils/utils.js";
import { Department, WorkingLocation } from "../api/generated/resource-sdk.js";
import { ProjectProfitabilityReportJobRecord } from "./report.resolver.generator.interface.js";

export function getWeekOnRange(startDate: Date, endDate: Date) {
  return (Math.abs(differenceInBusinessDays(startOfDay(startDate), startOfDay(endDate))) + 1) / 5;
}

export function withinTheDayRange(date: Date, startDate: Date, endDate: Date) {
  return (
    isEqual(date, startDate) ||
    isEqual(date, endDate) ||
    (isAfter(date, startDate) && isBefore(date, endDate))
  );
}

export function isReqUserMicLevel(reqUser: JwtPayload) {
  const positionLevel = getHighestPositionLevel(reqUser.positions);
  return positionLevel <= 5;
}

export function isReqUserPartner(reqUser: JwtPayload) {
  const positionLevel = getHighestPositionLevel(reqUser.positions);
  return positionLevel === 1;
}

/* eslint-disable no-fallthrough */
/* eslint-disable default-case */
export const regionAndDeptPriority = (region: WorkingLocation, dept: Department) => {
  switch (region) {
    case WorkingLocation.HongKong: {
      switch (dept) {
        case Department.BusinessValuation:
          return 1;
        case Department.FixedAsset:
          return 2;
        case Department.RiskAdvisory:
          return 8;
        case Department.RiskAdvisoryEnvironmental:
          return 9;
      }
    }
    case WorkingLocation.Shenzhen: {
      switch (dept) {
        case Department.BusinessValuation:
          return 3;
        case Department.FixedAsset:
          return 4;
        case Department.RiskAdvisory:
          return 10;
      }
    }
    case WorkingLocation.Shanghai:
      switch (dept) {
        case Department.BusinessValuation:
          return 5;
      }
    case WorkingLocation.Beijing:
      switch (dept) {
        case Department.BusinessValuation:
          return 6;
        case Department.CertifiedPublicValuer:
          return 7;
      }
  }
  return 99;
};

export const jobClosedStatus: JobStatus[] = [JobStatus.Closed, JobStatus.Terminated];

export const isClosedJob = (job: ProjectProfitabilityReportJobRecord, reportAsOfDate: Date) => {
  const reportAsOfEndOfMonthDate = moment(reportAsOfDate).endOf("month").toDate();
  const isClosedStatus = jobClosedStatus.includes(job.status);
  if (isClosedStatus) {
    return job.updatedAt <= reportAsOfEndOfMonthDate;
  }
  return false;
};

export const formatWsToNotoSansFont = (worksheet: Worksheet): void => {
  worksheet.eachRow((row) => {
    row.eachCell((cell) => {
      const cellFont = cell?.font;
      if (cellFont) {
        cellFont.name = "Noto Sans SC";
      } else {
        cell.font = {
          name: "Noto Sans SC",
        };
      }
    });
  });
};
