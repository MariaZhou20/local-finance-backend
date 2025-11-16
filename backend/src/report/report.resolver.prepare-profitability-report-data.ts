import { Prisma } from "@prisma/client";
import moment from "moment";
import { subMonths } from "node_modules/date-fns/subMonths.js";
import {
  ProjectProfitabilityReportData,
  ProjectProfitabilityReportJobRecord,
  ProfitabilityStaffRecord,
} from "./report.resolver.generator.interface.js";
import { ReportResolver } from "./report.resolver.js";
import { CustomGetProjectProfitabilityReportInput } from "../graphql-definition.js";
import { regionAndDeptPriority } from "./report.utils.js";
import { EmploymentStatus } from "../api/generated/resource-sdk.js";

export async function asyncPrepareProjectProfitabilityReportData(
  this: ReportResolver,
  reportInput: CustomGetProjectProfitabilityReportInput,
): Promise<ProjectProfitabilityReportData> {
  const { jobTypes, jobEndDate, micEmails } = reportInput;
  const isJobTypeReport = Boolean(jobTypes?.length);
  const financialYearPeriod = await this.utilsService.asyncGetFinancialYear();

  const getJobSelect: Prisma.JobSelect = {
    code: true,
    description: true,
    status: true,
    JobFees: { select: { amount: true } },
    currency: true,
    Disbursements: { select: { total: true } },
    isDisbursementInclusive: true,
    engagementPartyName: true,
    JobMics: {
      select: {
        User: {
          select: {
            name: true,
          },
        },
      },
    },
    updatedAt: true,
  };
  let jobUpdatedStartDate = financialYearPeriod.start;
  const jobUpdatedEndDate = moment(jobEndDate).endOf("month").toDate();

  if (jobUpdatedEndDate.getTime() < jobUpdatedStartDate.getTime()) {
    // if job end date < job start date = now is just started the new financial year, so we need to get the previous financial year
    jobUpdatedStartDate = subMonths(jobUpdatedStartDate, 12);
  }
  const jobs = await this.jobService.asyncGetJobForProfitabilityReport({
    forMic: !isJobTypeReport,
    filter: {
      jobTypes,
      micEmails,
      jobUpdatedStartDate,
      jobUpdatedEndDate,
    },
    select: getJobSelect,
  });

  const staffs = (await this.apiService.getProjectEmployees({})).getProjectEmployees;

  staffs.sort((a, b) => {
    if (
      a.employmentStatus === EmploymentStatus.Active &&
      b.employmentStatus === EmploymentStatus.Active
    ) {
      const aPriority = regionAndDeptPriority(a.workingLocation, a.departments[0]);
      const bPriority = regionAndDeptPriority(b.workingLocation, b.departments[0]);

      if (aPriority < bPriority) return -1;
      if (aPriority > bPriority) return 1;

      return 0;
    }
    if (
      a.employmentStatus === EmploymentStatus.Terminated &&
      b.employmentStatus === EmploymentStatus.Terminated
    )
      return 0;
    if (a.employmentStatus === EmploymentStatus.Terminated) return 1;
    if (b.employmentStatus === EmploymentStatus.Terminated) return -1;
    return 0;
  });

  const jobRecords: ProjectProfitabilityReportJobRecord[] = [];
  const promiseJobReocrdProcess: Promise<void>[] = [];
  const prevMonth = subMonths(new Date(), 1);

  const { exchangeRatesMonthly } = await this.apiService.exchangeRatesMonthly({
    date: prevMonth.toISOString(),
  });
  const toHKDsRate = exchangeRatesMonthly.filter((v) => v.localCurrency === "HKD");
  const toHKDsRateMap = new Map<string, number>();
  toHKDsRate.forEach((v) => toHKDsRateMap.set(v.foreignCurrency, v.rate));
  const setAvailableStaffs = new Set<string>();
  const jobCodeStaffData = new Map<string, ProjectProfitabilityReportJobRecord["staffHours"]>();

  let processCount = 0;
  for (let index = 0; index < jobs.length; index += 1) {
    const job = jobs[index];
    const {
      code,
      Disbursements,
      JobFees,
      currency,
      isDisbursementInclusive,
      status,
      description,
      engagementPartyName,
      JobMics,
      updatedAt,
    } = job;
    const jobMicNames = (JobMics as unknown as { User: { name: string } }[])
      .map((v) => v.User.name)
      .join(", ");

    const toHKDRate = toHKDsRateMap.get(currency);
    const jobRecord: ProjectProfitabilityReportJobRecord = {
      code,
      micName: jobMicNames,
      engagementPartyName,
      description,
      staffHours: [],
      currency,
      jobFee: JobFees.reduce((acc, jobFee) => acc + jobFee.amount, 0),
      disbursementTotalAmount: Disbursements.reduce(
        (acc, disbursement) => acc + disbursement.total,
        0,
      ),
      isDisbursementInclusive,
      status,
      toHKDRate: toHKDRate ?? 1,
      updatedAt,
    };

    const process = this.apiService
      .getTimesheetRecordByJobCode({ jobCode: code, timeout: 120000 }) // get all the timesheet records for a job code
      .then(({ getTimesheetRecordByJobCode: timesheets }) => {
        const staffData = [];
        jobCodeStaffData.set(jobRecord.code, staffData);
        // this code calculates the hours worked by each staff member on each job. It uses a reducer to sum the hours worked by each staff member, and then adds the hours to an array of staff hours for each job.
        timesheets
          .reduce((reducerStaffMap, timesheet) => {
            // use a reducer to sum the hours worked by each staff member
            const { email } = timesheet.Users[0];
            const hoursOnThisJob = reducerStaffMap.get(email);
            const { hour } = timesheet;
            if (!hoursOnThisJob) {
              reducerStaffMap.set(email, hour);
            } else {
              reducerStaffMap.set(email, hoursOnThisJob + hour);
            }
            return reducerStaffMap;
          }, new Map())
          .forEach((hour, email) => {
            staffData.push({ email, hours: hour });
            setAvailableStaffs.add(email);
          });
        jobRecords.push(jobRecord); // add the job record to the job records array
      });
    if (processCount % 3) {
      // eslint-disable-next-line no-await-in-loop
      await process;
    }

    promiseJobReocrdProcess.push(process); // add the process to the array of processes
    processCount += 1;
  }

  await Promise.all(promiseJobReocrdProcess).catch((err) => {
    throw new Error(err);
  });

  const mapProfitabilityStaffRecords = new Map<string, ProfitabilityStaffRecord>();
  let orderCount = 0;
  for (let index = 0; index < staffs.length; index += 1) {
    const staff = staffs[index];
    if (!setAvailableStaffs.has(staff.email)) {
      // eslint-disable-next-line no-continue
      continue;
    }
    const maxHourlyRate = Math.max(...staff.Positions.map((position) => position.hourlyRate));
    mapProfitabilityStaffRecords.set(staff.email, {
      name: staff.name,
      hourlyRate: maxHourlyRate,
      email: staff.email,
      order: orderCount,
      department: staff.departments[0],
      workingLocation: staff.workingLocation,
      employmentStatus: staff.employmentStatus,
    });
    orderCount += 1;
  }

  jobRecords.forEach((jobRecord) => {
    jobCodeStaffData.get(jobRecord.code).forEach(({ email, hours }) => {
      const staffRecord = mapProfitabilityStaffRecords.get(email);
      if (!staffRecord) {
        return;
      }
      jobRecord.staffHours.push({
        email,
        hours,
        order: staffRecord.order,
      });
    });
  });

  return {
    projectProfitabilityReportDataJobRecords: jobRecords.sort((a, b) =>
      a.code.localeCompare(b.code),
    ),
    staffRecords: mapProfitabilityStaffRecords,
    isForMic: !isJobTypeReport,
  };
}
