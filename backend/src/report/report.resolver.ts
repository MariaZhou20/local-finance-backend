import { JwtPayload } from "@avista/jwt-common";
import { ConfigService } from "@nestjs/config";
import { Args, Query, Resolver } from "@nestjs/graphql";
import { isFriday, isMonday } from "date-fns";
import { toZonedTime } from "date-fns-tz";
import exceljs from "exceljs";
import moment from "moment";
import path from "path";
import { ApiService } from "../api/api.service.js";
import { CurrentUser } from "../common/decorators/user.decorator.js";
import {
  CustomGetPmrInput,
  CustomGetProjectProfitabilityReportInput,
} from "../graphql-definition.js";
import { JobService } from "../job/job.service/index.js";
import { UserService } from "../user/user.services.js";
import { UtilsService } from "../utils/utils.service.js";
import {
  GeneratePMRRecord,
  PMRReportData,
  ProjectProfitabilityReportData,
} from "./report.resolver.generator.interface.js";
import { ReportGenerator } from "./report.resolver.generator.js";
import { asyncPreparePMRData } from "./report.resolver.prepare-pmr-data.js";
import { asyncPrepareProjectProfitabilityReportData } from "./report.resolver.prepare-profitability-report-data.js";
import {
  formatWsToNotoSansFont,
  isClosedJob,
  isReqUserMicLevel,
  isReqUserPartner,
} from "./report.utils.js";

@Resolver("report")
export class ReportResolver {
  asyncPreparePMRData = asyncPreparePMRData;

  asyncPrepareProjectProfitabilityReportData = asyncPrepareProjectProfitabilityReportData;

  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    readonly jobService: JobService,
    readonly reportGenerator: ReportGenerator,
    readonly configService: ConfigService,
    readonly apiService: ApiService,
    readonly userService: UserService,
    readonly utilsService: UtilsService,
  ) {}
  /* eslint-enable */

  @Query()
  async getProjectManagementReport(
    @CurrentUser() reqUser: JwtPayload,
    @Args("data")
    { startDate: isoStartDate, endDate: isoEndDate }: CustomGetPmrInput,
  ) {
    const targetTimeZone = "Asia/Hong_Kong";

    const startDate = toZonedTime(isoStartDate, targetTimeZone);
    const endDate = toZonedTime(isoEndDate, targetTimeZone);

    if (!isMonday(startDate) || !isFriday(endDate)) {
      throw Error("startDate and endDate must be Monday and Friday");
    }

    const isMicLevel = isReqUserMicLevel(reqUser);
    const isPartnerLevel = isReqUserPartner(reqUser);
    if (!isMicLevel && !isPartnerLevel) {
      throw Error("You are not authorized to get project management report");
    }

    // able to generate more than one mic report
    const micEmailForReport = reqUser.email;
    const micUserInfoForReport = await this.userService.asyncGetUserBasicInfosByEmails([
      micEmailForReport,
    ]);

    const promiseReportDataProcess: Promise<GeneratePMRRecord>[] = [];
    for (let index = 0; index < micUserInfoForReport.length; index += 1) {
      const micUser = micUserInfoForReport[index];
      promiseReportDataProcess.push(this.asyncPreparePMRData(micUser, startDate, endDate));
    }
    const reportData: PMRReportData = {
      startDate,
      endDate,
      generateRecords: await Promise.all(promiseReportDataProcess),
    };
    const dirReport = this.configService.get("AppConFig.dirReport", { infer: true });
    const fileName = `${reqUser.name}-pmr-${new Date().toDateString()}.xlsx`;
    await this.reportGenerator.asyncGenerateMicReport(
      reportData,
      path.resolve(dirReport, fileName),
    );
    const downloadUrl = this.configService.get("URL.hostDownloadUrl", { infer: true });
    return `${downloadUrl}/report/${fileName}`;
  }

  @Query()
  async getProjectProfitabilityReport(
    @CurrentUser() reqUser: JwtPayload,
    @Args("data")
    reportInput: CustomGetProjectProfitabilityReportInput,
  ) {
    const isAuthorized = isReqUserMicLevel(reqUser);
    if (!isAuthorized) {
      throw new Error("You are not authorized to get profitability report");
    }
    if (!reportInput.jobTypes && !reportInput.micEmails) {
      throw new Error("jobTypes and micEmails cannot be empty at the same time");
    }
    const reportAsOfDate = new Date(reportInput.jobEndDate);
    const reportData = await this.asyncPrepareProjectProfitabilityReportData(reportInput);

    if (reportData.projectProfitabilityReportDataJobRecords.length === 0) {
      throw new Error("No job found");
    }

    let micNames: string[];
    if (reportData.isForMic)
      micNames = (await this.userService.asyncGetUserBasicInfosByEmails(reportInput.micEmails)).map(
        (v) => v.name,
      );

    const dirReport = this.configService.get("AppConFig.dirReport", { infer: true });
    const fileName = `${
      reportData.isForMic ? "MIC" : reportInput.deptName
    } project profitability report ${
      reportData.isForMic ? `- ${micNames.join(" and ")}` : ""
    } ${moment(reportAsOfDate).format("YYYYMM")}.xlsx`;

    const workbook = new exceljs.Workbook();
    // create a new sheet
    const activeJobWorksheet = workbook.addWorksheet("Active Jobs");
    const closedJobWorksheet = workbook.addWorksheet("Closed Jobs");
    const activeJobsReportData: ProjectProfitabilityReportData = {
      ...reportData,
      projectProfitabilityReportDataJobRecords:
        reportData.projectProfitabilityReportDataJobRecords.filter(
          (job) => !isClosedJob(job, reportAsOfDate),
        ),
    };
    const closedJobsReportData: ProjectProfitabilityReportData = {
      ...reportData,
      projectProfitabilityReportDataJobRecords:
        reportData.projectProfitabilityReportDataJobRecords.filter((job) =>
          isClosedJob(job, reportAsOfDate),
        ),
    };

    await this.reportGenerator.asyncGenProjectProfitabilityReport(
      activeJobsReportData,
      activeJobWorksheet,
    );

    await this.reportGenerator.asyncGenProjectProfitabilityReport(
      closedJobsReportData,
      closedJobWorksheet,
    );

    workbook.worksheets.forEach(formatWsToNotoSansFont);

    const file = path.resolve(dirReport, fileName);
    await workbook.xlsx.writeFile(file);
    const downloadUrl = this.configService.get("URL.hostDownloadUrl", { infer: true });
    return `${downloadUrl}/report/${fileName}`;
  }
}
