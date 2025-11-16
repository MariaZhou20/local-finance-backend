import { JwtPayload } from "@avista/jwt-common";
import { WINSTON_MODULE_PROVIDER, WinstonLogger } from "@avista/nestjs-logger";
import {
  BadRequestException,
  Controller,
  ForbiddenException,
  Get,
  Inject,
  NotFoundException,
  Param,
  Res,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config/dist/config.service.js";
import { File } from "@prisma/client";
import { Response } from "express";
import path from "path";
import { CurrentUser } from "../common/decorators/user.decorator.js";
import { EnvironmentVariables } from "../config/configuration.js";
import { JobUtils } from "../job/job.utils.js";
import { PrismaService } from "../prisma/prisma.service.js";
import { getHighestPositionLevel } from "../utils/utils.js";
import { UtilsService } from "../utils/utils.service.js";

@Controller("download")
export class DownloadController {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private readonly prismaService: PrismaService,
    private readonly utilsService: UtilsService,
    private readonly configService: ConfigService<EnvironmentVariables>,
    private readonly jobUtils: JobUtils,
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: WinstonLogger,
  ) {}
  /* eslint-enable */

  @Get("job/:fileId")
  async downloadJobFile(
    @CurrentUser() user: JwtPayload,
    @Param("fileId") fileId: string,
    @Res() res: Response,
  ) {
    const file = await this.prismaService.file.findUnique({
      where: { id: fileId },
      include: {
        JobEngagementLetter: { include: { JobMembers: true, JobMics: true, JobPartner: true } },
        JobRoyaltyRatingSupport: { include: { JobMembers: true, JobMics: true, JobPartner: true } },
        JobFinalSignedReport: { include: { JobMembers: true, JobMics: true, JobPartner: true } },
        JobFinalExcelModel: { include: { JobMembers: true, JobMics: true, JobPartner: true } },
        JobFinalPptReport: { include: { JobMembers: true, JobMics: true, JobPartner: true } },
        JobDraftReport: { include: { JobMembers: true, JobMics: true, JobPartner: true } },
        JobDraftModel: { include: { JobMembers: true, JobMics: true, JobPartner: true } },
        Annex: { include: { JobMembers: true, JobMics: true, JobPartner: true } },
      },
    });

    if (!file) {
      throw new NotFoundException();
    }

    const {
      JobEngagementLetter,
      JobRoyaltyRatingSupport,
      JobFinalSignedReport,
      JobFinalExcelModel,
      JobFinalPptReport,
      JobDraftReport,
      JobDraftModel,
      Annex,
    } = file;

    const jobMembers =
      JobEngagementLetter?.JobMembers ||
      JobRoyaltyRatingSupport?.JobMembers ||
      JobFinalSignedReport?.JobMembers ||
      JobFinalExcelModel?.JobMembers ||
      JobFinalPptReport?.JobMembers ||
      JobDraftReport?.JobMembers ||
      JobDraftModel?.JobMembers ||
      Annex?.JobMembers;

    const jobMics =
      JobEngagementLetter?.JobMics ||
      JobRoyaltyRatingSupport?.JobMics ||
      JobFinalSignedReport?.JobMics ||
      JobFinalExcelModel?.JobMics ||
      JobFinalPptReport?.JobMics ||
      JobDraftReport?.JobMics ||
      JobDraftModel?.JobMics ||
      Annex?.JobMics;

    const jobPartner =
      JobEngagementLetter?.JobPartner ||
      JobRoyaltyRatingSupport?.JobPartner ||
      JobFinalExcelModel?.JobPartner ||
      JobFinalExcelModel?.JobPartner ||
      JobFinalPptReport?.JobPartner ||
      JobDraftReport?.JobPartner ||
      JobDraftModel?.JobPartner ||
      Annex?.JobPartner;

    if (
      !this.jobUtils.permission.generalAccessPermission(user) &&
      !this.jobUtils.permission.cpvJobApproverPermission(user) &&
      !this.jobUtils.permission.jobParticipantPermission(user, jobPartner, jobMics, jobMembers)
    ) {
      throw new ForbiddenException();
    }

    res.download(file.path, file.filename, (err) => {
      if (err) {
        this.logger.error(err);
        res.sendStatus(500);
      }
    });
  }

  @Get("disbursement/:fileId")
  async downloadDisbursement(
    @CurrentUser() user: JwtPayload,
    @Param("fileId") fileId: string,
    @Res() res: Response,
  ) {
    // TODO: Permission
    const file = await this.prismaService.file.findUnique({
      where: { id: fileId },
      include: {
        Disbursement: { include: { Job: { include: { JobMembers: true, JobMics: true } } } },
      },
    });

    if (!file || !file.Disbursement) {
      throw new NotFoundException();
    }

    res.download(file.path, file.filename, (err) => {
      if (err) {
        this.logger.error(err);
        res.sendStatus(500);
      }
    });
  }

  @Get("export/:craName")
  async downloadCra(
    @CurrentUser() user: JwtPayload,
    @Param("craName") craName: string,
    @Res() res: Response,
  ) {
    return res.download(
      path.resolve(
        `${this.configService.get("AppConFig.dirCra", {
          infer: true,
        })}`,
        craName,
      ),
      craName,
      (err) => {
        if (err) {
          this.logger.error(err);
          res.sendStatus(500);
        }
      },
    );
  }

  @Get("billing-request/:billingRequestId/invoice/:fileType")
  async downloadInvoice(
    @CurrentUser() user: JwtPayload,
    @Param("billingRequestId") billingRequestId: string,
    @Param("fileType") fileType: string,
    @Res() res: Response,
  ) {
    const billingRequest = await this.prismaService.billingRequest.findUnique({
      where: { id: billingRequestId },
      include: {
        Job: { include: { JobMembers: true, JobMics: true, JobPartner: true } },
        BillingRecord: { include: { InvoiceExcelFile: true, InvoicePdfFile: true } },
      },
    });

    if (!billingRequest.BillingRecord) {
      throw new BadRequestException();
    }

    const { Job, BillingRecord } = billingRequest;

    if (
      !this.utilsService.check.isFIN(user) &&
      !this.utilsService.check.isAdmin(user) &&
      !this.utilsService.check.isBVAdmin(user) &&
      !this.utilsService.check.isMD(user) &&
      !this.utilsService.check.isJobMic(user, Job.JobMics) &&
      !this.utilsService.check.isJobMember(user, Job.JobMembers) &&
      !this.utilsService.check.isJobPartner(user, Job.JobPartner) &&
      !this.utilsService.check.isCpvJobFirstApprover(user) &&
      !this.utilsService.check.isCpvJobSecondApprover(user)
    ) {
      throw new ForbiddenException();
    }

    let file: File;

    if (fileType === "excel" && BillingRecord.InvoiceExcelFile) {
      file = BillingRecord.InvoiceExcelFile;
    } else if (fileType === "pdf" && BillingRecord.InvoicePdfFile) {
      file = BillingRecord.InvoicePdfFile;
    } else {
      throw new BadRequestException(`No file type:${fileType}`);
    }

    return res.download(file.path, file.filename, (err) => {
      if (err) {
        this.logger.error(err);
        res.sendStatus(500);
      }
    });
  }

  @Get("report/:filename")
  async downloadReport(
    @CurrentUser() user: JwtPayload,
    @Param("filename") filename: string,
    @Res() res: Response,
  ) {
    const positionLevel = getHighestPositionLevel(user.positions);
    if (positionLevel > 5) {
      throw new ForbiddenException();
    }

    const reportPath = this.configService.get("AppConFig.dirReport", { infer: true });
    const reportFileFullPath = `${reportPath}/${filename}`;

    return res.download(reportFileFullPath, filename, (err) => {
      if (err) {
        this.logger.error(err);
        res.sendStatus(500);
      }
    });
  }

  @Get("job-closing-form/:jobCode/:filename")
  async downloadJobClosingForm(
    @Param("jobCode") jobCode: string,
    @Param("filename") filename: string,
    @Res() res: Response,
  ) {
    const { dirUpload } = this.configService.get("AppConFig", { infer: true });
    const jobClosingFormFileFolder = path.resolve(dirUpload, jobCode);
    const jobClosingFormFileFullPath = path.resolve(jobClosingFormFileFolder, filename);
    return res.download(jobClosingFormFileFullPath, filename, (err) => {
      if (err) {
        this.logger.error(err);
        res.sendStatus(500);
      }
    });
  }
}
