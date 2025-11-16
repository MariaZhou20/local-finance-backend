import { JwtPayload } from "@avista/jwt-common";
import { WINSTON_MODULE_NEST_PROVIDER, WinstonLogger } from "@avista/nestjs-logger";
import { Inject, Injectable, NotImplementedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Args } from "@nestjs/graphql";
import {
  BillingRequestStatus,
  Currency,
  Prisma,
  Job as PrismaJob,
  Prisma as TPrisma,
} from "@prisma/client";
import excel from "exceljs";
import moment, { Moment } from "moment-timezone";
import path from "path";
import { TeamRole } from "@avista/jwt-common/resource-graphql.js";
import { CompanyLocation, Department, EmploymentStatus } from "../api/generated/resource-sdk.js";
import {
  BillingRecordExport,
  BillingRecordStatus,
  BillingRequestExport,
  ClientExport,
  DisbursementExport,
  EngagementLetterExport,
  HrJobList,
  JobClosingExport,
  JobExport,
  JobStatus,
  JobType,
  NewRevSummary,
  ReceiptsExport,
  RevSummary,
  StaffJobList,
  TimesheetExport,
  UserExport,
} from "../graphql-definition.js";

import { ApiService } from "../api/api.service.js";
import { JobType as TimeSheetJobType } from "../api/generated/timesheet-sdk.js";
import { EnvironmentVariables } from "../config/configuration.js";
import { PrismaService } from "../prisma/prisma.service.js";
import { CompanyLocationRegion } from "../utils/types.js";
import { UtilsService } from "../utils/utils.service.js";
import { PurposeType, WorkSheetName } from "./export.const.js";
import { ClientsType, JobsExport, SortedJobFee, UserMapValue } from "./export.interface.js";
import { ExportCraService } from "./export.service.cra.js";
import { PipedDate } from "./pipe/toDate.pipe.js";
import { jobFeeCompare } from "./utils/helper.js";

@Injectable()
export class ExportService {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private readonly prismaService: PrismaService,
    private readonly apiService: ApiService,
    private readonly utilsService: UtilsService,
    private readonly exportCraService: ExportCraService,
    private readonly configService: ConfigService<EnvironmentVariables>,
    @Inject(WINSTON_MODULE_NEST_PROVIDER)
    private readonly logger: WinstonLogger,
  ) {}
  /* eslint-enable */

  private async getUsersMap() {
    const { findManyUser: users } = await this.apiService.getUsers();

    type userMapValue = {
      location: CompanyLocation;
      code: string;
      teams: string[];
      bu: string[];
      name: string;
      employmentStatus: EmploymentStatus;
    };

    return new Map<string, userMapValue>(
      users.map(({ email, Company: { location }, code, departments, name, employmentStatus }) => {
        const teams = departments.map((department) => `${location}_${department}`);
        const bu = departments.map((department) => this.getBU(location, department));
        return [
          email,
          {
            location,
            code,
            teams,
            bu,
            name,
            employmentStatus,
          },
        ];
      }),
    );
  }

  // TODO: should create an api in resource to do this
  private async getExchangeRatesMap(from: Moment, to: Moment): Promise<Map<string, number>> {
    to.endOf("month");
    const monthCount = Math.ceil(to.diff(from, "month", true)) + 1;

    const promises = Array(monthCount)
      .fill(0)
      .map((_, i) =>
        this.apiService.exchangeRatesMonthly({
          date: from.clone().add(i, "month").toISOString(),
        }),
      );
    const exchangeRatesMap = new Map<string, number>();

    const values = await Promise.all(promises);

    values.forEach(({ exchangeRatesMonthly }) => {
      exchangeRatesMonthly.forEach(({ date, foreignCurrency, localCurrency, rate }) => {
        exchangeRatesMap.set(
          `${moment(date).format("YYYYMM")}${foreignCurrency}${localCurrency}`,
          rate,
        );
      });
    });

    return exchangeRatesMap;
  }

  private getDDMMYYYY(date: moment.MomentInput): string {
    if (!date) {
      return "";
    }
    return moment(date).format("DD/MM/YYYY");
  }

  private dateToFinancialPeriod = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    let outputYear: number;
    let outputMonth: number;
    if (month >= 7) {
      outputMonth = month - 6;
      outputYear = year + 1;
    } else {
      outputMonth = month + 6;
      outputYear = year;
    }
    // add 0
    const outputMonthWithZero = String(outputMonth).padStart(3, "0");

    return `${outputYear}/${outputMonthWithZero}`;
  };

  private getBU = (location: CompanyLocation, department: Department) => {
    if (department === Department.ManagingDirector) {
      return "MD";
    }

    const shortForm = department
      .trim()
      .split("_")
      .map((str) => str[0])
      .join("");

    switch (location) {
      case CompanyLocation.Beijing:
        return `BJ${shortForm}`;
      case CompanyLocation.HongKong:
        return `HK${shortForm}`;
      case CompanyLocation.Shanghai:
        return `SH${shortForm}`;
      case CompanyLocation.Shenzhen:
        return `SZ${shortForm}`;
      default:
        throw new NotImplementedException(`No CompanyLocation: ${location}`);
    }
  };

  private getAccountReceivableAc = (options: {
    currency: PrismaJob["currency"];
    location: "HK" | "PRC";
  }) => {
    const { currency, location } = options;
    switch (currency) {
      case Currency.HKD:
        return "1-3110";
      case Currency.USD:
        return "1-3120";
      case Currency.CNY:
        switch (location) {
          case "PRC":
            return "1131";
          case "HK":
          default:
            return "1-3130";
        }

      case Currency.GBP:
        return "1-3140";
      default:
        throw new NotImplementedException(`No ${currency} account code`);
    }
  };

  private getOtherAc = (options: {
    type: "disbursement" | "revenue" | "vat";
    location: "HK" | "PRC";
  }) => {
    const { type, location } = options;
    switch (location) {
      case "HK":
        switch (type) {
          case "revenue":
            return "4-1000";
          case "disbursement":
            return "4-1100";
          case "vat":
          default:
            throw new NotImplementedException(`No ${type} account code`);
        }
      case "PRC":
        return "5101";
      default:
        throw new NotImplementedException(`No ${location} account code`);
    }
  };

  async getJobClosing(jwtUser: JwtPayload, inputArgs: PipedDate): Promise<JobClosingExport[]> {
    const jobClosingQueryCondition: TPrisma.JobClosingWhereInput = {
      AND: [{ endDate: { lte: inputArgs.to } }, { endDate: { gte: inputArgs.from } }],
    };
    // don't need to filter for PRC
    /* if (!this.utilsService.check.isHKFIN(jwtUser))
      jobClosingQueryCondition.Job = {
        companyName: {
          in: this.utilsService.getCompanyNameListByLocation(CompanyLocationRegion.PRC),
        },
      }; */

    const jobClosings = await this.prismaService.jobClosing.findMany({
      where: jobClosingQueryCondition,
      include: {
        Job: true,
        CreatedBy: true,
        JobClosingApprovals: true,
      },
    });

    return jobClosings.map(
      ({
        type,
        endDate,
        createdAt,
        terminationReason,
        stage,
        CreatedBy,
        Job,
        JobClosingApprovals,
      }) => {
        let approvalStatus;
        if (JobClosingApprovals.find(({ status }) => status === "Rejected")) {
          approvalStatus = "Rejected";
        } else if (JobClosingApprovals.find(({ status }) => status === "Pending")) {
          approvalStatus = `Pending ${stage}`;
        } else {
          approvalStatus = "Approved";
        }

        return {
          approvalStatus,
          type,
          endDate: this.getDDMMYYYY(endDate),
          createdAt: this.getDDMMYYYY(createdAt),
          staffCode: CreatedBy.code,
          createdBy: CreatedBy.name,
          jobCode: Job.code,
          terminationReason,
        };
      },
    );
  }

  async getJobsExport(jwtUser: JwtPayload, inputArgs: PipedDate): Promise<JobsExport> {
    const jobQueryCondition: TPrisma.JobWhereInput = {
      AND: [{ createdAt: { lte: inputArgs.to } }, { createdAt: { gte: inputArgs.from } }],
    };
    // don't need to filter for PRC
    const jobs = await this.prismaService.job.findMany({
      orderBy: { createdAt: "asc" },
      where: jobQueryCondition,
      include: {
        JobFees: { orderBy: { billingStage: "asc" } },
        BillingRequests: true,
        Disbursements: true,
        ScopeOfWorks: {
          include: {
            valuationDates: true,
          },
        },
        JobMics: {
          include: {
            User: true,
          },
        },
      },
    });

    const { findManyClient: clients } = await this.apiService.clientsForJobExport({
      where: { customerCode: { in: jobs.map((job) => job.engagementPartyCode) } },
    });

    const clientsMap = new Map(
      clients.map(({ customerCode, HoldingCompany, ClientIndustry }) => [
        customerCode,
        { HoldingCompany, ClientIndustry },
      ]),
    );

    const { findManyIndustry: industries } = await this.apiService.industries();
    const industryMap = new Map<string, string>(
      industries.map((industry) => [industry.code, industry.name]),
    );

    const exchangeRatesMap = await this.getExchangeRatesMap(
      moment(inputArgs.from),
      moment(inputArgs.to),
    );

    const customJob: JobExport[] = [];
    jobs.forEach(async (jobItem) => {
      const {
        BillingRequests,
        Disbursements,
        JobFees,
        JobMics,
        type,
        ScopeOfWorks,
        disbursementCapacity,
        finalSignedReportId,
        ...jobRest
      } = jobItem;
      const totalJobFee = JobFees.reduce((total, feeItem) => total + feeItem.amount, 0);
      const billingRequestCode = BillingRequests.map((billingItem) => billingItem.code).join(", ");
      const disbursementsRefNo = Disbursements.map(
        (disbursementItem) => disbursementItem.refNo,
      ).join(", ");

      const sortedJobFees: SortedJobFee[] = JSON.parse(JSON.stringify(JobFees)).sort(jobFeeCompare);
      const paymentTerms = sortedJobFees.map((item) => (item.amount / totalJobFee) * 10).join("-");
      const client = clientsMap.get(jobItem.engagementPartyCode);
      if (!client) {
        this.logger.error(`${jobItem.engagementPartyCode} doesn't exist in CRM`);
        return;
      }
      const { HoldingCompany, ClientIndustry } = client;
      const industryInfo = ClientIndustry ? industryMap.get(ClientIndustry.code) : "";

      let exchangeRate = 1;
      if (jobRest.currency !== "HKD") {
        exchangeRate =
          exchangeRatesMap.get(
            `${moment(jobRest.createdAt).format("YYYYMM")}${jobRest.currency}HKD`,
          ) || 0;
      }

      ScopeOfWorks.forEach((scopeOfWorkItem) => {
        customJob.push({
          ...jobRest,
          disbursementCapacity,
          scopeOfWorkCode: scopeOfWorkItem.code,
          holdingChineseName: HoldingCompany?.chineseName,
          holdingEngName: HoldingCompany?.name,
          holdingCode: HoldingCompany?.code,
          engagementPartyIndustry: industryInfo,
          billingRequestCode,
          disbursementsRefNo,
          paymentTerms,
          totalJobFee,
          isFinalSignedReport: !!finalSignedReportId,
          mainMic: JobMics.find((micItem) => micItem.isPrimary).User.code,
          otherMics: JobMics.filter((micItem) => !micItem.isPrimary)
            .map((micItem) => micItem.User.code)
            .join(", "),
          type: type.replace(/\s/g, ""),
          purposes: scopeOfWorkItem.purposes.sort((a, b) => a.localeCompare(b)).join(", "),
          descriptionOfEngagements: scopeOfWorkItem.descriptionOfEngagements
            .sort((a, b) => a.localeCompare(b))
            .join(", "),
          startDate: this.getDDMMYYYY(jobItem.startDate),
          endDate: this.getDDMMYYYY(jobItem.endDate),
          valuationDates: scopeOfWorkItem?.valuationDates
            ?.map(
              (x) =>
                `${this.getDDMMYYYY(new Date(x.startDate))} - ${this.getDDMMYYYY(
                  new Date(x.endDate),
                )}`,
            )
            ?.join(", "),
          createdAt: this.getDDMMYYYY(jobItem.createdAt),
          updatedAt: this.getDDMMYYYY(jobItem.updatedAt),
          engagementLetterSignDate: this.getDDMMYYYY(jobItem.engagementLetterSignDate),
          internalDeadLine: this.getDDMMYYYY(jobItem.internalDeadLine),
          jobFolderName: jobItem.folderName,
          exchangeRate,
        });
      });
    });

    const jobMics = await this.prismaService.jobMic.findMany({
      where: {
        Job: {
          code: { in: jobs.map(({ code }) => code) },
        },
      },
      include: {
        Job: true,
        User: true,
      },
    });
    const customJobMics = jobMics.map((item) => {
      const { email, isPrimary, hourlyRate, proposedHours, allocation, Job, User: userData } = item;
      return {
        email,
        isPrimary,
        hourlyRate,
        proposedHours,
        allocation,
        jobCode: Job.code,
        staffCode: userData.code,
        name: userData.name,
      };
    });

    const jobMembers = await this.prismaService.jobMember.findMany({
      where: {
        Job: {
          code: { in: jobs.map(({ code }) => code) },
        },
      },
      include: {
        Job: true,
        User: true,
      },
    });

    const jobCodesSet = new Set<string>();
    jobMembers.forEach((item) => jobCodesSet.add(item.Job.code));
    const { getUserTasksHours } = await this.apiService.getUserTasksHours({
      codes: Array.from(jobCodesSet),
    });

    const a = getUserTasksHours.flatMap(({ code, users }) =>
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      users.map((user) => ({ ...user, code })),
    );

    const customMembers = jobMembers.map((jobMember) => {
      const { Job, User: jobUser, hourlyRate, proposedHours } = jobMember;
      const timesheetObj = a.find(
        (timesheetItem) => timesheetItem.email === jobUser.email && timesheetItem.code === Job.code,
      );
      const actualHour = timesheetObj && timesheetObj.hour ? timesheetObj.hour : 0;
      return {
        staffCode: jobUser.code,
        email: jobUser.email,
        hourlyRate,
        proposedHours,
        actualHour,
        jobCode: Job.code,
        name: jobUser.name,
      };
    });

    return {
      jobs: customJob,
      jobMics: customJobMics,
      jobMembers: customMembers,
    };
  }

  // TODO: applicant connect problem
  async getDisbursementsTableExport(
    jwtUser: JwtPayload,
    @Args("data") inputArgs: PipedDate,
  ): Promise<DisbursementExport[]> {
    // don't need to filter for PRC
    const data = await this.prismaService.disbursement.findMany({
      where: {
        createdAt: {
          gte: inputArgs.from,
          lte: inputArgs.to,
        },
      },
      include: {
        Applicant: true,
        ClaimItems: {
          include: {
            DisbursementExpense: true,
          },
        },
        Job: true,
      },
    });

    const result = [];
    data.forEach((item) => {
      item.ClaimItems.forEach((claimItem) => {
        result.push({
          status: item.status,
          refNo: item.refNo,
          applicantEmail: item.applicantEmail,
          claimByAdmin: item.claimByAdmin,
          travelRecord: item.travelRecord,
          purpose: item.purpose,
          jobId: item.jobId,
          internalJobCode: item.internalJobCode,
          description: claimItem.description,
          basicRemark: item.basicRemark,
          localCurrency: item.localCurrency,
          total: item.total,
          createdByUserEmail: item.createdByUserEmail,
          createdAt: this.getDDMMYYYY(item.createdAt),
          updatedAt: this.getDDMMYYYY(item.updatedAt),
          staffCode: item.Applicant.code,
          jobCode: item.Job?.code || "",
          foreignCurrency: claimItem.foreignCurrency,
          foreignAmount: claimItem.foreignAmount,
          expenseType: `${claimItem.DisbursementExpense.code}-${claimItem.DisbursementExpense.name}`,
          eventDate: this.getDDMMYYYY(claimItem.date),
        });
      });
    });

    return result;
  }

  async getBillingRecordExport(
    jwtUser: JwtPayload,
    inputArgs: PipedDate,
  ): Promise<BillingRecordExport[]> {
    const billingRecordQueryCondition: Prisma.BillingRecordWhereInput = {
      AND: [{ createdAt: { lte: inputArgs.to } }, { createdAt: { gte: inputArgs.from } }],
    };
    // don't need to filter for PRC

    const billingRecords = await this.prismaService.billingRecord.findMany({
      where: billingRecordQueryCondition,
      include: {
        BillingRequest: {
          include: {
            JobFees: { orderBy: { billingStage: "asc" } },
            Job: { include: { JobMics: { include: { User: true } } } },
          },
        },
      },
    });

    const { findManyClient: clients } = await this.apiService.clientsForJobExport({
      where: {
        customerCode: {
          in: billingRecords.map(({ BillingRequest }) => BillingRequest.Job.engagementPartyCode),
        },
      },
    });

    const clientsMap = new Map(
      clients.map(({ customerCode, HoldingCompany, ClientIndustry }) => [
        customerCode,
        { HoldingCompany, ClientIndustry },
      ]),
    );

    const exchangeRatesMap = await this.getExchangeRatesMap(
      moment(inputArgs.from),
      moment(inputArgs.to),
    );

    const { findManyIndustry: industries } = await this.apiService.industries();

    const industryMap: Map<string, string> = new Map<string, string>(
      industries.map((industry) => [industry.code, industry.name]),
    );

    return billingRecords.map(
      ({
        code,
        status,
        badDebtAmount,
        badDebtDate,
        billingRequestId,
        createdAt,
        updatedAt,
        BillingRequest,
      }) => {
        const jobFee = BillingRequest.JobFees.reduce((total, feeItem) => total + feeItem.amount, 0);
        const disbursementAmount = BillingRequest.billingAmountForDisbursement;
        const vatAmount = Math.round((jobFee + disbursementAmount) * BillingRequest.Job.vatValue);
        const { HoldingCompany, ClientIndustry } = clientsMap.get(
          BillingRequest.Job.engagementPartyCode,
        );
        const industryInfo = ClientIndustry ? industryMap.get(ClientIndustry.code) : "";

        let exchangeRate = 1;
        if (BillingRequest.Job.currency !== "HKD") {
          exchangeRate =
            exchangeRatesMap.get(
              `${moment(createdAt).format("YYYYMM")}${BillingRequest.Job.currency}HKD`,
            ) || 0;
        }

        return {
          code,
          status,
          badDebtAmount,
          badDebtDate: this.getDDMMYYYY(badDebtDate),
          billingRequestId,
          invoiceDate: this.getDDMMYYYY(createdAt),
          updatedAt: this.getDDMMYYYY(updatedAt),
          invoiceNo: BillingRequest.invoiceNo,
          jobCode: BillingRequest.Job.code,
          jobType: BillingRequest.Job.type,
          jobFee,
          disbursementAmount: disbursementAmount || 0,
          vatAmount,
          invoiceAmount: BillingRequest.amount,
          stages: BillingRequest.JobFees.map((jf) => jf.billingStage).join(" / "),
          mainMic: BillingRequest.Job.JobMics.find((micItem) => micItem.isPrimary).User.code,
          otherMics: BillingRequest.Job.JobMics.filter((micItem) => !micItem.isPrimary)
            .map((micItem) => micItem.User.code)
            .join(", "),
          isCancelled: status === BillingRecordStatus.Cancel,
          holdingCode: HoldingCompany?.code,
          holdingEngName: HoldingCompany?.name,
          holdingChineseName: HoldingCompany?.chineseName,
          engagementPartyCode: BillingRequest.Job.engagementPartyCode,
          engagementPartyName: BillingRequest.Job.engagementPartyName,
          engagementPartyIndustry: industryInfo,
          engagementPartyStockCode: BillingRequest.Job.engagementPartyStockCode,
          invoiceCurrency: BillingRequest.Job.currency,
          currencyChange: BillingRequest.currencyChange,
          exchangeRate,
          jobDescription: BillingRequest.Job.description,
        };
      },
    );
  }

  async getEngagementLetterExport(inputArgs: PipedDate): Promise<EngagementLetterExport[]> {
    const engagementLettersQueryResult = await this.apiService.getEngagementLettersForExcel({
      startDate: inputArgs.from.toISOString(),
      endDate: inputArgs.to.toISOString(),
    });

    const user = await this.prismaService.user.findMany({
      select: {
        email: true,
        name: true,
        code: true,
      },
    });
    const userMap: Map<string, UserMapValue> = new Map<string, UserMapValue>(
      user.map(({ email, name, code }) => [email, { name, code }]),
    );

    const { findManyClient: clients } = await this.apiService.clientsForJobExport({
      where: {
        id: {
          in: engagementLettersQueryResult.engagementLettersWithScopesByDateRange.map(
            ({ engagementLetter }) => engagementLetter.Client.clientId,
          ),
        },
      },
    });

    const clientsMap = new Map(clients.map(({ id, customerCode }) => [id, customerCode]));

    return engagementLettersQueryResult.engagementLettersWithScopesByDateRange.map<EngagementLetterExport>(
      ({ engagementLetter }) => {
        const engagementLetterTitle: string =
          engagementLetter.name ||
          engagementLetter.Purposes.map((purpose) => purpose.title).join(",");

        const purposeSet = new Set(
          engagementLetter.Purposes.map((p) => {
            if (p.Circular?.id) return PurposeType.circular;
            if (p.FinancialReport?.id) return PurposeType.financialReport;
            if (p.InternalReference?.id) return PurposeType.internalReference;
            if (p.AutoGenerateCode.purpose) return p.AutoGenerateCode.purpose;
            return "";
          }),
        );
        const purpose = Array.from(purposeSet).join(",");

        const engagementLetterMicEmail = engagementLetter.MIC.email.toLocaleLowerCase();

        const micName = userMap.get(engagementLetterMicEmail).name || engagementLetterMicEmail;
        const micCode = userMap.get(engagementLetterMicEmail).code || engagementLetterMicEmail;
        const engagementPartyCode = clientsMap.get(engagementLetter.Client.clientId) || "";
        const submissionDate = this.getDDMMYYYY(engagementLetter.date);

        return {
          submissionDate,
          elRefCode: engagementLetter.code,
          micName,
          micCode,
          purpose,
          engagementLetterTitle,
          engagementPartyCode,
          engagementPartyName: engagementLetter.Client.name,
          currency: engagementLetter.Fee.currency,
          totalProposedFee: engagementLetter.Fee.totalPrice,
          createdBy: engagementLetter.createdBy,
        };
      },
    );
  }

  async getBillingRequestExport(
    jwtUser: JwtPayload,
    inputArgs: PipedDate,
  ): Promise<BillingRequestExport[]> {
    const billingRequestQueryCondition: TPrisma.BillingRequestWhereInput = {
      // filtered by the invoice date instead of createdAt
      BillingRecord: {
        createdAt: {
          gte: inputArgs.from,
          lte: inputArgs.to,
        },
      },
    };
    // don't need to filter for PRC

    const data = await this.prismaService.billingRequest.findMany({
      where: billingRequestQueryCondition,
      include: {
        JobFees: { orderBy: { billingStage: "asc" } },
        BillingRecord: true,
        Job: {
          include: {
            JobMics: {
              include: {
                User: true,
              },
            },
          },
        },
      },
    });
    const { findManyClient: clients } = await this.apiService.clientsForJobExport({
      where: {
        customerCode: {
          in: data.map(({ Job }) => Job.engagementPartyCode),
        },
      },
    });
    const clientsMap = new Map(
      clients.map(({ customerCode, HoldingCompany, ClientIndustry }) => [
        customerCode,
        { HoldingCompany, ClientIndustry },
      ]),
    );
    const { findManyIndustry: industries } = await this.apiService.industries();
    const industryMap: Map<string, string> = new Map<string, string>(
      industries.map((industry) => [industry.code, industry.name]),
    );

    const result: BillingRequestExport[] = [];
    data.forEach((item) => {
      const {
        Job,
        amount,
        JobFees,
        BillingRecord: BillingRecordData,
        billingAmountForDisbursement,
        ...rest
      } = item;
      const jobFee = JobFees.reduce((total, feeItem) => total + feeItem.amount, 0);
      const disbursementFee = billingAmountForDisbursement;
      const vatAmount = Math.round((jobFee + disbursementFee) * Job.vatValue);
      const { HoldingCompany, ClientIndustry } = clientsMap.get(Job.engagementPartyCode);
      const industryInfo = ClientIndustry ? industryMap.get(ClientIndustry.code) : "";

      result.push({
        ...rest,
        outstandingAmount: item.outstandingAmount ? item.outstandingAmount : 0,
        createdAt: this.getDDMMYYYY(item.createdAt),
        updatedAt: this.getDDMMYYYY(item.updatedAt),
        approvedDate: this.getDDMMYYYY(item.BillingRecord?.createdAt),
        financialYearStart: this.getDDMMYYYY(item.financialYearStart),
        financialYearEnd: this.getDDMMYYYY(item.financialYearEnd),
        holdingCode: HoldingCompany?.code,
        holdingEngName: HoldingCompany?.name,
        holdingChineseName: HoldingCompany?.chineseName,
        engagementPartyCode: Job.engagementPartyCode,
        engagementPartyName: Job.engagementPartyName,
        engagementPartyIndustry: industryInfo,
        engagementPartyStockCode: Job.engagementPartyStockCode,
        mainMic: Job.JobMics.find((micItem) => micItem.isPrimary).User.code,
        otherMics: Job.JobMics.filter((micItem) => !micItem.isPrimary)
          .map((micItem) => micItem.User.code)
          .join(", "),
        jobDescription: Job.description,
        invoiceCurrency: Job.currency,
        jobFee,
        jobCode: Job.code,
        jobType: Job.type,
        disbursementFee,
        VAT: vatAmount,
        invoiceAmount: amount,
        isCancelled: BillingRecordData && BillingRecordData.status === BillingRecordStatus.Cancel,
      });
    });

    return result;
  }

  async getReceiptsExport(jwtUser: JwtPayload, inputArgs: PipedDate): Promise<ReceiptsExport[]> {
    const receiptQueryCondition: TPrisma.ReceiptWhereInput = {
      AND: [{ createdAt: { lte: inputArgs.to } }, { createdAt: { gte: inputArgs.from } }],
    };
    // don't need to filter for PRC
    const receipts = await this.prismaService.receipt.findMany({
      where: receiptQueryCondition,
      include: {
        BillingRequest: {
          include: {
            Job: true,
          },
        },
        CreatedBy: true,
      },
    });

    return receipts.map((receipt) => ({
      receiptNo: receipt.receiptNo,
      date: this.getDDMMYYYY(receipt.date),
      receiptMethod: receipt.bankName,
      remarks: receipt.remarks,
      bankChargeAmount: receipt.bankChargeAmount,
      receiptDetail: receipt.chequeNo,
      billingRequestId: receipt.billingRequestId,
      createdBy: receipt.CreatedBy.name,
      createdAt: this.getDDMMYYYY(receipt.createdAt),
      updatedAt: this.getDDMMYYYY(receipt.updatedAt),
      typeInAmount: receipt.amount,
      invoiceCurrency: receipt.BillingRequest.Job.currency,
      invoiceNo: receipt.BillingRequest.invoiceNo,
    }));
  }

  async getTimesheetExport(jwtUser: JwtPayload, inputArgs: PipedDate): Promise<TimesheetExport[]> {
    const timesheetsApi = await this.apiService.timesheets({
      where: {
        AND: [
          { date: { lte: inputArgs.to.toISOString() } },
          { date: { gte: inputArgs.from.toISOString() } },
        ],
      },
    });

    const usersMap = await this.getUsersMap();

    // don't need to filter for PRC
    /* // for not letting mainland colleague to get the data of HK
    if (!this.utilsService.check.isHKFIN(jwtUser)) {
      timesheetsApi.findManyTimesheet = timesheetsApi.findManyTimesheet.filter((timesheet) =>
        timesheet.Users.every(
          (user) => usersMap.get(user.email).location !== CompanyLocation.HongKong,
        ),
      );
    } */

    // for below case JobType.Job:
    const jobs = await this.prismaService.job.findMany({
      where: {},
      select: {
        code: true,
        engagementPartyName: true,
      },
    });
    // transfer jobs to jobsMap for time optimization.
    // from O(nm) to O(n),
    // n: length of timesheetsApi.timesheets
    // m: length of jobs
    const jobsMap: Map<string, string> = new Map<string, string>(
      jobs.map(({ code, engagementPartyName }) => [code, engagementPartyName]),
    );

    // for case case JobType.Internal
    const internalJobs = await this.apiService.getInternalJobCodes();
    // transfer internalJobs to internalJobsMap for time optimization.
    // from O(nm) to O(n),
    // n: length of timesheetsApi.timesheets
    // m: length of internalJobs
    const internalJobsMap: Map<string, string> = new Map<string, string>(
      internalJobs.getInternalJobCodes.map(({ jobCode, jobDescription }) => [
        jobCode,
        jobDescription,
      ]),
    );

    return timesheetsApi.findManyTimesheet.flatMap((eachItem) => {
      let reference: string = "";
      let jobCode: string = "";
      switch (eachItem.Job.type) {
        case TimeSheetJobType.Job: {
          if (jobsMap.get(eachItem.Job.jobCode)) {
            reference = jobsMap.get(eachItem.Job.jobCode);
          }
          jobCode = eachItem.Job.jobCode;
          break;
        }

        case TimeSheetJobType.Internal: {
          if (internalJobsMap.get(eachItem.Job.jobCode)) {
            reference = internalJobsMap.get(eachItem.Job.jobCode);
            jobCode = eachItem.Job.jobCode;
          }
          break;
        }
        case TimeSheetJobType.Holiday: {
          break;
        }
        default: {
          reference = eachItem.Job.jobName;
          jobCode = eachItem.Job.jobCode;
        }
      }

      return eachItem.Users.map((user) => ({
        description: eachItem.description,
        hour: eachItem.hour,
        jobCode,
        reference,
        eventDate: this.getDDMMYYYY(eachItem.date),
        type: eachItem.Job.type,
        staffName: usersMap.get(user.email).name,
        staffCode: usersMap.get(user.email).code,
      }));
    });
  }

  async getRevSummary(jwtUser: JwtPayload, inputArgs: PipedDate): Promise<RevSummary[]> {
    const billingRequestQueryCondition: TPrisma.BillingRequestWhereInput = {
      AND: [
        {
          // filtered by the invoice date instead of createdAt
          BillingRecord: {
            createdAt: {
              gte: inputArgs.from,
              lte: inputArgs.to,
            },
          },
        },
        {
          status: BillingRequestStatus.Approved,
        },
      ],
    };

    if (!this.utilsService.check.isHKFIN(jwtUser))
      billingRequestQueryCondition.Job = {
        companyName: {
          in: this.utilsService.getCompanyNameListByLocation(CompanyLocationRegion.PRC),
        },
      };

    const billingRequests = await this.prismaService.billingRequest.findMany({
      where: billingRequestQueryCondition,
      include: {
        JobFees: { orderBy: { billingStage: "asc" } },
        Job: {
          include: {
            JobMics: {
              include: {
                User: true,
              },
            },
          },
        },
        BillingRecord: true,
        Disbursements: true,
      },
    });

    const usersMap = await this.getUsersMap();

    const list: RevSummary[] = [];

    billingRequests.forEach((billingRequest) => {
      const totalJobFee = billingRequest.JobFees.reduce(
        (total, feeItem) => total + feeItem.amount,
        0,
      );

      const disbursementAmount = billingRequest.billingAmountForDisbursement || 0;
      const vatAmount = Math.ceil((totalJobFee + disbursementAmount) * billingRequest.Job.vatValue);

      billingRequest.Job.JobMics.forEach((jobMicItem) => {
        list.push({
          invoiceDate: this.getDDMMYYYY(billingRequest.BillingRecord.createdAt),
          invoiceCode: billingRequest.invoiceNo,
          jobCode: billingRequest.Job.code,
          jobType: billingRequest.Job.type,
          invoiceAmountCurrency: billingRequest.Job.currency,
          invoiceAmount: billingRequest.amount,
          jobFee: totalJobFee,
          disbursementAmount,
          vatAmount,
          staffCode: jobMicItem.User.code,
          bu: usersMap.get(jobMicItem.User.email).bu.join(", "),
          staffDistribute: jobMicItem.allocation,
          staffDistributeAmount: billingRequest.amount * (jobMicItem.allocation / 100),
          isCancelled: billingRequest.BillingRecord.status === BillingRecordStatus.Cancel,
        });
      });
    });

    return list;
  }

  async getNewRevSummary(jwtUser: JwtPayload, inputArgs: PipedDate) {
    const billingRequestQueryCondition: TPrisma.BillingRequestWhereInput = {
      AND: [
        {
          // filtered by the invoice date instead of createdAt
          BillingRecord: {
            createdAt: {
              gte: inputArgs.from,
              lte: inputArgs.to,
            },
          },
        },
        {
          status: BillingRequestStatus.Approved,
        },
      ],
    };

    if (!this.utilsService.check.isHKFIN(jwtUser))
      billingRequestQueryCondition.Job = {
        companyName: {
          in: this.utilsService.getCompanyNameListByLocation(CompanyLocationRegion.PRC),
        },
      };

    const billingRequests = await this.prismaService.billingRequest.findMany({
      where: billingRequestQueryCondition,
      include: {
        Job: {
          include: {
            JobFees: { orderBy: { billingStage: "asc" } },
            JobMics: {
              include: {
                User: true,
              },
            },
          },
        },
        BillingRecord: true,
        Disbursements: {
          include: {
            ClaimItems: true,
          },
        },
        JobFees: { orderBy: { billingStage: "asc" } },
      },
    });

    const usersMap = await this.getUsersMap();

    let results: NewRevSummary[] = [];

    billingRequests.forEach((billingRequest) => {
      let rows: NewRevSummary[] = [];
      const location = this.utilsService.getCompanyLocation(billingRequest.Job.companyName);
      const totalJobFees = billingRequest.JobFees.reduce((acc, jf) => jf.amount + acc, 0);
      const amountBeforeVat = totalJobFees + billingRequest.billingAmountForDisbursement;
      const vatAmount = Math.round(amountBeforeVat * billingRequest.Job.vatValue);
      const accountReceivable = amountBeforeVat + vatAmount;
      const wholeJobTotalJobFee = billingRequest.Job.JobFees.reduce(
        (accum, current) => accum + current.amount,
        0,
      );
      const totalPercentageOfJobFees = Math.ceil((totalJobFees / wholeJobTotalJobFee) * 100);

      const primaryMic = billingRequest.Job.JobMics.find((micItem) => micItem.isPrimary);
      const primaryT0BU = usersMap.get(primaryMic.User.email).bu.join(", ");
      const primaryT1MIC = primaryMic.User.code;

      const commonFields: Omit<
        NewRevSummary,
        "ac" | "desc" | "transactionAmount" | "t0BU" | "t1MIC"
      > = {
        period: this.dateToFinancialPeriod(billingRequest.BillingRecord.createdAt),
        date: this.getDDMMYYYY(billingRequest.BillingRecord.createdAt),
        reference: billingRequest.invoiceNo,
        currency: billingRequest.Job.currency,
        baseAmount: "",
        transactionToBaseRate: "",
        reportAmountHKD: "",
        transactionToReportHKDReportRate: "",
        t2PJCODE: billingRequest.Job.code,
        t3STAFF: "",
        t4REFNO: "",
        t5CUSTOMER: billingRequest.Job.engagementPartyCode,
        t6PAYEE: "",
      };

      rows.push({
        ...commonFields,
        ac: this.getAccountReceivableAc({
          currency: billingRequest.Job.currency,
          location,
        }),
        desc: `${totalPercentageOfJobFees}% of job fee`,
        transactionAmount: accountReceivable,
        t0BU: primaryT0BU,
        t1MIC: primaryT1MIC,
      });

      // Revenue Rows
      billingRequest.Job.JobMics.forEach((mic) => {
        rows.push({
          ...commonFields,
          ac: this.getOtherAc({
            type: "revenue",
            location,
          }),
          desc: "Revenue",
          transactionAmount: (-totalJobFees * mic.allocation) / 100,
          t0BU: usersMap.get(mic.User.email).bu.join(", "),
          t1MIC: mic.User.code,
        });
      });

      // Disbursement Row
      if (billingRequest.billingAmountForDisbursement) {
        rows.push({
          ...commonFields,
          ac: this.getOtherAc({
            type: "disbursement",
            location,
          }),
          desc: "Disbursement",
          transactionAmount: -billingRequest.billingAmountForDisbursement,
          t0BU: primaryT0BU,
          t1MIC: primaryT1MIC,
        });
      }

      // VAT Row
      if (vatAmount) {
        rows.push({
          ...commonFields,
          ac: this.getOtherAc({
            type: "vat",
            location,
          }),
          desc: "VAT",
          transactionAmount: -vatAmount,
          t0BU: primaryT0BU,
          t1MIC: primaryT1MIC,
        });
      }

      if (billingRequest.BillingRecord.status === "Cancel") {
        const invoiceCancelRows = rows.map<NewRevSummary>(
          ({ desc, transactionAmount, ...rest }) => ({
            ...rest,
            desc: `Invoice Cancel_${desc}`,
            transactionAmount: -transactionAmount,
          }),
        );
        rows = rows.concat(invoiceCancelRows);
      }
      results = results.concat(rows);
    });

    return results;
  }

  async getStaffExport(): Promise<UserExport[]> {
    // don't need to filter for PRC
    const usersMap = await this.getUsersMap();

    return [...usersMap].map(([, user]) => {
      const { code, name, location, employmentStatus, teams, bu } = user;
      return {
        code,
        name,
        teams: teams.join(", "),
        region: location,
        existing: employmentStatus !== EmploymentStatus.Terminated,
        bu: bu.join(", "),
      };
    });
  }

  getHoldingAuditors(clientsArray: ClientsType[]) {
    const holdingCodeToAuditorMap = new Map<string, string>();
    const clients = clientsArray.filter((client) => client.HoldingCompany?.code);
    const clientsGroupByHoldingCompany = new Map<
      string,
      { name: string; chineseName: string; clients: ClientsType[] }
    >();

    clients.forEach((client) => {
      const foundHoldingCompany = clientsGroupByHoldingCompany.get(client.HoldingCompany.code);
      if (foundHoldingCompany) foundHoldingCompany.clients.push(client);
      else {
        const chineseName = client.HoldingCompany.chineseName ?? "";
        const name = client.HoldingCompany.name ?? "";
        clientsGroupByHoldingCompany.set(client.HoldingCompany.code, {
          name,
          chineseName,
          clients: [client],
        });
      }
    });

    clientsGroupByHoldingCompany.forEach((clientsUnderHolding, holdingCompanyCode) => {
      const foundClient = clientsUnderHolding.clients.find(
        (client) =>
          (client.HoldingCompany?.name && client.name === clientsUnderHolding.name) ||
          (client.HoldingCompany?.chineseName &&
            client.chineseName === clientsUnderHolding.chineseName &&
            client.auditor),
      );

      if (foundClient) {
        const { auditor } = foundClient;
        holdingCodeToAuditorMap.set(holdingCompanyCode, auditor);
      } else {
        const clientsGroupByAuditor = new Map<string, number>();

        clientsUnderHolding.clients.forEach((client) => {
          const { auditor } = client;
          if (auditor) {
            const foundAuditor = clientsGroupByAuditor.get(auditor) ?? 0;
            clientsGroupByAuditor.set(auditor, foundAuditor + 1);
          }
        });

        if (clientsGroupByAuditor.size === 1) {
          holdingCodeToAuditorMap.set(
            holdingCompanyCode,
            clientsGroupByAuditor.keys().next().value,
          );
        } else {
          const countAuditor: number[] = [...clientsGroupByAuditor.values()];
          const maxCount = Math.max(...countAuditor);
          const maxCountLength = countAuditor.filter((v) => v === maxCount).length;
          if (maxCountLength === 1) {
            const maxCountIndex = countAuditor.indexOf(maxCount);
            const maxAuditor = [...clientsGroupByAuditor.keys()][maxCountIndex];
            holdingCodeToAuditorMap.set(holdingCompanyCode, maxAuditor);
          }
        }
      }
    });

    return holdingCodeToAuditorMap;
  }

  async getClientExport(jwtUser: JwtPayload): Promise<ClientExport[]> {
    const { findManyClient: clients } = await this.apiService.clients();
    const users = await this.prismaService.user.findMany({ select: { name: true, email: true } });
    const nameEmailMap: Map<string, string> = new Map<string, string>(
      users.map((user) => [user.email, user.name]),
    );
    const { findManyIndustry: industries } = await this.apiService.industries();
    const industryMap: Map<string, string> = new Map<string, string>(
      industries.map((industry) => [industry.code, industry.name]),
    );
    // don't need to filter for PRC
    const holdingAuditors = this.getHoldingAuditors(clients);

    return clients.map<ClientExport>(
      ({
        customerCode,
        name,
        chineseName,
        createdBy,
        createdAt,
        ClientIndustry,
        serviceLine,
        HoldingCompany,
        ListedInfo,
        auditor,
        postalAddress,
        registeredAddress,
        chinesePostalAddress,
        chineseRegisteredAddress,
      }) => {
        const industryInfo = ClientIndustry ? industryMap.get(ClientIndustry.code) : "";
        const stockCode = ListedInfo.map((item) => `${item.stockExchange}-${item.code}`).join(", ");
        const holdingStockCode = HoldingCompany?.ListedInfo.map(
          (item) => `${item.stockExchange}-${item.code}`,
        ).join(", ");
        const serviceLineResult = serviceLine.map((serviceLineItem) => serviceLineItem).join(", ");
        const creationDate = this.getDDMMYYYY(createdAt);
        const createdByUserName = nameEmailMap.get(createdBy) || createdBy.toLocaleLowerCase();
        const holdingCrmMicName = HoldingCompany?.CrmMics?.map((mic) => mic.name).join(", ");
        const holdingCrmMicEmail = HoldingCompany?.CrmMics?.map((mic) => mic.email).join(", ");
        const holdingTier = HoldingCompany?.VipTier || "";
        const holdingIndustry = HoldingCompany?.HoldingCompanyIndustry?.name || "";
        const holdingType = HoldingCompany?.type || "";
        const holdingCreatedAt = HoldingCompany ? this.getDDMMYYYY(HoldingCompany.createdAt) : "";
        const holdingCode = HoldingCompany?.code || "";

        const holdingAuditor = holdingAuditors.get(holdingCode) || "";

        return {
          code: customerCode,
          englishName: name,
          chineseName,
          stockCode,
          postalAddress,
          registeredAddress,
          chinesePostalAddress,
          chineseRegisteredAddress,
          industry: industryInfo,
          auditor,
          serviceLine: serviceLineResult,
          creationDate,
          createdBy: createdByUserName,
          holdingCode,
          holdingEngName: HoldingCompany?.name,
          holdingChineseName: HoldingCompany?.chineseName,
          holdingStockCode,
          holdingTier,
          holdingCrmMicName,
          holdingCrmMicEmail,
          holdingIndustry,
          holdingType,
          holdingAuditor,
          holdingCreatedAt,
        };
      },
    );
  }

  async getCraExport(inputArgs: PipedDate, location: CompanyLocationRegion) {
    const startDate = new Date(inputArgs.from);
    const endDate = new Date(inputArgs.to);

    const billingRecords = await this.exportCraService.getBillingRecord(location, inputArgs);

    const jobCodes = billingRecords
      .filter((billingRecord) =>
        billingRecord.BillingRequest.JobFees.some(
          (jobFee) => jobFee.billingStage === billingRecord.BillingRequest.Job.JobFees.length,
        ),
      )
      .map((billingRecord) => billingRecord.BillingRequest.Job.code);

    const jobs = await this.exportCraService.getJobsByJobCodes(jobCodes);

    const craMap = await this.exportCraService.getCraMap(jobs, billingRecords, endDate);

    const userTasksHoursMap = await this.exportCraService.getUserTasksHoursMap(craMap);

    const staffAddress = await this.exportCraService.getStaffAddress(userTasksHoursMap);

    const costsAndMarginListMap = await this.exportCraService.getCostsAndMarginMap(
      craMap,
      staffAddress,
    );

    const workbook = new excel.Workbook();
    const templatePath = `${this.configService.get("AppConFig.pathRoot", {
      infer: true,
    })}/assets/template/Cra_Template.xlsx`;

    await workbook.xlsx.readFile(templatePath);

    const wsJobFeeSummary = workbook.getWorksheet(WorkSheetName.jobFeeSummary);
    const wsHoursSummary = workbook.getWorksheet(WorkSheetName.hoursSummary);
    const wsHourlyRate = workbook.getWorksheet(WorkSheetName.hourlyRate);

    this.exportCraService.writingJobFeeSummarySheetData(
      wsJobFeeSummary,
      startDate,
      endDate,
      craMap,
      costsAndMarginListMap,
    );
    this.exportCraService.writingHoursSummarySheetData(
      wsHoursSummary,
      staffAddress,
      startDate,
      endDate,
      craMap,
      costsAndMarginListMap,
      userTasksHoursMap,
    );
    this.exportCraService.writingHourlyRateSheetData(wsHourlyRate, staffAddress);

    const resultName = `Client_Recovery_Assessment(${location})${moment(startDate).format(
      "YYYYMMDD",
    )}${moment(endDate).format("YYYYMMDD")}.xlsx`;
    const outputFilePath = path.resolve(
      `${this.configService.get("AppConFig.dirCra", {
        infer: true,
      })}`,
      resultName,
    );
    await workbook.xlsx.writeFile(outputFilePath);
    return resultName;
  }

  async getCrmExport() {
    const { findManyContact: contacts } = await this.apiService.contactsForCrmExport({
      where: { isCrmContact: { equals: true } },
    });
    return contacts;
  }

  async getHrJobList(jwtUser: JwtPayload, date: PipedDate, type: JobType[]): Promise<HrJobList[]> {
    const jobs = await this.prismaService.job.findMany({
      where: {
        type: type.length > 0 ? { in: type } : undefined,
        BillingRequests: {
          some: {
            OR: [{ JobFees: { some: { billingStage: 2 } } }, { isFinal: true }],
            BillingRecord: {
              createdAt: {
                gte: date.from,
                lte: date.to,
              },
            },
          },
        },
      },
      include: {
        JobMembers: {
          include: { User: true },
        },
        JobMics: {
          include: { User: true },
        },
        BillingRequests: {
          include: { JobFees: true, BillingRecord: true },
          where: { status: "Approved" },
          orderBy: { createdAt: "asc" },
        },
      },
    });

    const jobCodesSet = new Set<string>(jobs.map(({ code }) => code));
    const { getUserTasksHours } = await this.apiService.getUserTasksHours({
      codes: Array.from(jobCodesSet),
    });

    const jobCodeUserActualHoursMap = new Map<string, number>();

    getUserTasksHours.forEach(({ code, users }) =>
      users.forEach((user) => jobCodeUserActualHoursMap.set(`${user.email}${code}`, user.hour)),
    );

    const usersMap = await this.getUsersMap();

    const results: HrJobList[] = [];

    jobs.forEach(async (job) => {
      const { code: jobCode, folderName: jobFolderName } = job;
      const jobStartDate = this.getDDMMYYYY(job.startDate);
      const jobEndDate = this.getDDMMYYYY(job.endDate);
      const micCode = job.JobMics.find((micItem) => micItem.isPrimary).User.code;
      const micName = job.JobMics.find((micItem) => micItem.isPrimary).User.name;
      const isFinalBill = job.BillingRequests.some(({ isFinal }) => isFinal) ? "Yes" : "No";
      const latestInvoiceDate = this.getDDMMYYYY(
        job.BillingRequests[job.BillingRequests.length - 1].BillingRecord.createdAt,
      );
      const jobStage = job.BillingRequests.flatMap(({ JobFees }) =>
        JobFees.map(({ billingStage }) => billingStage),
      )
        .sort()
        .join(", ");
      const jobType = job.type;

      if (job.JobMics?.length) {
        job.JobMics.forEach((jobMic) => {
          results.push({
            staffCode: jobMic.User.code,
            jobCode,
            proposedHours: jobMic.proposedHours,
            actualHours: jobCodeUserActualHoursMap.get(`${jobMic.User.email}${job.code}`) || 0,
            staffName: jobMic.User.name,
            jobFolderName,
            jobStartDate,
            jobEndDate,
            micCode,
            micName,
            latestInvoiceDate,
            isFinalBill,
            jobStage,
            jobType,
          });
        });
      }

      if (job.JobMembers?.length) {
        job.JobMembers.forEach((jobMember) => {
          results.push({
            staffCode: jobMember.User.code,
            jobCode,
            proposedHours: jobMember.proposedHours,
            actualHours: jobCodeUserActualHoursMap.get(`${jobMember.User.email}${job.code}`) || 0,
            staffName: jobMember.User.name,
            jobFolderName,
            jobStartDate,
            jobEndDate,
            micCode,
            micName,
            latestInvoiceDate,
            isFinalBill,
            jobStage,
            jobType,
          });
        });
      }
    });

    return results;
  }

  async getStaffJobList(email: string): Promise<StaffJobList[]> {
    const jobs = await this.prismaService.job.findMany({
      where: {
        OR: [
          {
            JobMembers: {
              some: {
                email: { equals: email },
              },
            },
          },
          {
            JobMics: {
              some: {
                email: { equals: email },
              },
            },
          },
        ],
      },
      select: {
        code: true,
        folderName: true,
        status: true,
        JobMics: {
          select: {
            User: {
              select: { name: true },
            },
            isPrimary: true,
          },
        },
      },
    });

    return jobs.map<StaffJobList>((job) => ({
      code: job.code,
      folderName: job.folderName,
      status: job.status as JobStatus,
      micName: job.JobMics.find((micItem) => micItem.isPrimary).User.name,
    }));
  }
}
