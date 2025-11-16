import { JwtPayload } from "@avista/jwt-common";
import { CompanyLocation } from "@avista/jwt-common/resource-graphql.js";
import { WINSTON_MODULE_PROVIDER, WinstonLogger } from "@avista/nestjs-logger";
import { BadRequestException, Inject, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { CompanyName, Job, JobMember, JobMic, JobPartner } from "@prisma/client";
import fs from "fs";
import path from "path";
import { EnvironmentVariables } from "../config/configuration.js";
import { PrismaService } from "../prisma/prisma.service.js";
import { CompanyLocationRegion, FinancialYear, NotificationContentType } from "./types.js";

interface UtilsCheck {
  isAccountLeader: (user: JwtPayload) => boolean;
  isHKCraRole: (user: JwtPayload) => boolean;
  isPRCCraRole: (user: JwtPayload) => boolean;
  isDisbursementMD: (user: JwtPayload) => boolean;
  isMD: (user: JwtPayload) => boolean;
  isFIN: (user: JwtPayload) => boolean;
  isHKFIN: (user: JwtPayload) => boolean;
  isHR: (user: JwtPayload) => boolean;
  isResearch: (user: JwtPayload) => boolean;
  isMKT: (user: JwtPayload) => boolean;
  isAdmin: (user: JwtPayload) => boolean;
  isBVAdmin: (user: JwtPayload) => boolean;
  isJobPartner: (user: JwtPayload, jobPartner: JobPartner) => boolean;
  isJobMic: (user: JwtPayload, jobMics: JobMic[]) => boolean;
  isJobMember: (user: JwtPayload, jobMembers: JobMember[]) => boolean;
  isServerToken: (user: JwtPayload) => boolean;
  isCraRole: (user: JwtPayload) => boolean;
  isCpvJobFirstApprover: (user: JwtPayload) => boolean;
  isCpvJobSecondApprover: (user: JwtPayload) => boolean;
}

@Injectable()
export class UtilsService {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private readonly prismaService: PrismaService,
    private readonly configService: ConfigService<EnvironmentVariables>,
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: WinstonLogger,
  ) {}
  /* eslint-enable */

  check: UtilsCheck = new (function init(this: UtilsCheck) {
    this.isCraRole = (user: JwtPayload) => this.isHKCraRole(user) || this.isPRCCraRole(user);
    this.isPRCCraRole = (user: JwtPayload) => user.teamRoles.Export_Client_Recovery_Rate_PRC;
    this.isHKCraRole = (user: JwtPayload) => user.teamRoles.Export_Client_Recovery_Rate_HK;
    this.isAccountLeader = (user: JwtPayload) =>
      user.leaderRoles.Accounting_Leader || this.isMD(user);
    this.isDisbursementMD = (user: JwtPayload) =>
      user.leaderRoles.Accounting_Leader || this.isMD(user);
    this.isMD = (user: JwtPayload) => !!user.leaderRoles.Managing_Director_Leader;
    this.isFIN = (user: JwtPayload) => !!user.teamRoles.Accounting;
    this.isHKFIN = (user: JwtPayload) =>
      user.company.location === CompanyLocation.Hong_Kong && this.isFIN(user);
    this.isAdmin = (user: JwtPayload) => !!user.teamRoles.Administration;
    this.isBVAdmin = (user: JwtPayload) => !!user.teamRoles.BV_Admin;
    this.isHR = (user: JwtPayload) => !!user.teamRoles.Human_Resources;
    this.isResearch = (user: JwtPayload) => !!user.teamRoles.Research;
    this.isMKT = (user: JwtPayload) => !!user.teamRoles.Marketing;
    this.isJobPartner = (user: JwtPayload, jobPartner: JobPartner) =>
      jobPartner && jobPartner.email === user.email;
    this.isJobMic = (user: JwtPayload, jobMics: JobMic[]) =>
      jobMics.some(({ email }) => email === user.email);
    this.isJobMember = (user: JwtPayload, jobMembers: JobMember[]) =>
      jobMembers.some(({ email }) => email === user.email);
    this.isServerToken = (user: JwtPayload) => !!user.teamRoles.Server;
    this.isCpvJobFirstApprover = (user: JwtPayload) => user.teamRoles.CPV_Job_First_Approver;
    this.isCpvJobSecondApprover = (user: JwtPayload) => user.teamRoles.CPV_Job_Second_Approver;
  })();

  sillyLogErrors(errors: PromiseRejectedResult[], errorMessage: string) {
    errors.forEach((err: PromiseRejectedResult) =>
      this.logger.silly(`${err.reason}, ${errorMessage}`),
    );
  }

  createNotificationContent(
    contentType: NotificationContentType,
    notificationContentData: {
      id?: string;
      refNoOrCode?: number | string;
      statusOrFolderName?: string;
    },
  ) {
    const financeFrontendUrl = this.configService.get("URL.financeFrontendUrl", {
      infer: true,
    });
    const jobFrontendUrl = this.configService.get("URL.jobFrontendUrl", {
      infer: true,
    });

    const disbursementId = notificationContentData.id;
    const disbursementRefNo = notificationContentData.refNoOrCode.toString();
    const disbursementStatus = notificationContentData.statusOrFolderName;
    const dataId = notificationContentData.id;
    const dataCode = notificationContentData.refNoOrCode.toString();
    const dataFolderName = notificationContentData.statusOrFolderName;

    switch (contentType) {
      case NotificationContentType.CpvJobWaitingApprove:
        return `<a href="${jobFrontendUrl}/job/${dataId}/edit" target="_blank">${dataCode}</a> is waiting for approval, please take a further action`;
      case NotificationContentType.CpvJobFirstApproved:
        return `<a href="${jobFrontendUrl}/job/${dataId}/edit" target="_blank">${dataCode}</a> is approved by first approver`;
      case NotificationContentType.CpvJobSecondApproved:
        return `<a href="${jobFrontendUrl}/job/${dataId}/edit" target="_blank">${dataCode}</a> is approved by second approver`;
      case NotificationContentType.CpvJobThirdApproved:
        return `<a href="${jobFrontendUrl}/job/${dataId}/edit" target="_blank">${dataCode}</a> is approved by job partner`;
      case NotificationContentType.CpvJobRejectedByFirstApprover:
        return `<a href="${jobFrontendUrl}/job/${dataId}/edit" target="_blank">${dataCode}</a> is rejected by first approver, please update information and re-submit`;
      case NotificationContentType.CpvJobRejectedBySecondApprover:
        return `<a href="${jobFrontendUrl}/job/${dataId}/edit" target="_blank">${dataCode}</a> is rejected by second approver, please update information and re-submit`;
      case NotificationContentType.CpvJobRejectedByThirdApprover:
        return `<a href="${jobFrontendUrl}/job/${dataId}/edit" target="_blank">${dataCode}</a> is rejected by job partner, please update information and re-submit`;
      case NotificationContentType.DisbursementApprovedorRejected:
        return `<a href="${financeFrontendUrl}/disbursement/${disbursementId}/edit" target="_blank">${disbursementRefNo}</a> is ${disbursementStatus}`;
      case NotificationContentType.JobClosingApprovedByAdmin:
        return `<a href="${jobFrontendUrl}/job/${dataId}/job-closing" target="_blank">${dataCode}</a> is approved by MIC, please take a further action`;
      case NotificationContentType.JobClosingApprovedByMic:
        return `<a href="${jobFrontendUrl}/job/${dataId}/job-closing" target="_blank">${dataCode}</a> is pending to close, please take a further action`;
      case NotificationContentType.JobClosingRejected:
        return `<a href="${jobFrontendUrl}/job/${dataId}/job-closing" target="_blank">${dataCode}</a> is rejected. Please submit the job closing again`;
      case NotificationContentType.Terminated:
        return `Please archive ${dataCode} - ${dataFolderName} on file server`;
      case NotificationContentType.JobClosingOldDataStatusRejected:
        return `Updated, please approve <a href="${financeFrontendUrl}/disbursement/${disbursementId}/edit" target="_blank">${disbursementRefNo}</a>`;
      case NotificationContentType.JobClosingOldDataStatusNotRejected:
        return `Please approve <a href="${financeFrontendUrl}/disbursement/${disbursementId}/edit" target="_blank">${disbursementRefNo}</a>`;
      default:
        throw new BadRequestException(`Undefined content type: ${contentType}`);
    }
  }

  public async asyncGetFinancialYear(date = new Date()): Promise<FinancialYear> {
    const financialYearPeriod = await this.prismaService.financialYearPeriod.findFirst();

    let year = date.getFullYear();
    const month = date.getMonth() + 1;
    if (month < financialYearPeriod.startMonth) {
      year -= 1;
    }

    return {
      start: new Date(year, financialYearPeriod.startMonth - 1, financialYearPeriod.startDay),
      end: new Date(year + 1, financialYearPeriod.endMonth - 1, financialYearPeriod.endDay),
    };
  }

  gesertUploadFilePath(uploadDirPath: string, targetFolderName: string, fileName: string) {
    const targetFolder = path.resolve(uploadDirPath, targetFolderName);
    const fileUrl = path.resolve(targetFolder, fileName);

    fs.mkdir(targetFolder, { recursive: true }, (err) => {
      if (err) throw new BadRequestException(err);
    });
    return fileUrl;
  }

  public getCompanyLocation = (companyName: Job["companyName"]): CompanyLocationRegion => {
    if (this.getCompanyNameListByLocation(CompanyLocationRegion.HK).includes(companyName))
      return CompanyLocationRegion.HK;
    if (this.getCompanyNameListByLocation(CompanyLocationRegion.PRC).includes(companyName))
      return CompanyLocationRegion.PRC;
    throw new BadRequestException(`Not HK or PRC companyName: ${companyName}`);
  };

  public getCompanyNameListByLocation = (location: CompanyLocationRegion): CompanyName[] => {
    if (location === CompanyLocationRegion.HK)
      return [CompanyName.RAL_ESG, CompanyName.RAL_IC, CompanyName.HKVAL, CompanyName.CORP];
    if (location === CompanyLocationRegion.PRC)
      return [
        CompanyName.BJVAL,
        CompanyName.CPV_SV,
        CompanyName.CPV_VA,
        CompanyName.CPV_STV,
        CompanyName.SHVAL,
        CompanyName.SZVAL,
        CompanyName.BJGF,
      ];
    return [];
  };
}
