import { GraphQLFileUpload } from "@avista/common-types";
import { JwtPayload } from "@avista/jwt-common";
import { WINSTON_MODULE_PROVIDER, WinstonLogger } from "@avista/nestjs-logger";
import { asyncSaveReadStream } from "@avista/server-system";
import { BadRequestException, Inject, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import {
  ApprovalStep,
  CompanyName,
  JobClosingApproval,
  JobClosingFormFileType,
  JobMember,
  JobMic,
  JobPartner,
  JobStatus,
} from "@prisma/client";
import fs from "fs";
import flatMapDeep from "lodash/flatMapDeep.js";
import isObject from "lodash/isObject.js";
import { ValidationError } from "yup";
import { ApiService } from "../api/api.service.js";
import { EnvironmentVariables } from "../config/configuration.js";
import {
  JobStatus as GqlJobStatus,
  JobClosingFormFileDto,
  JobWhereInput,
} from "../graphql-definition.js";
import { PrismaService } from "../prisma/prisma.service.js";
import { UtilsService } from "../utils/utils.service.js";
import { IsFinanceRelatedFieldsChanged } from "./interface.js";
import { JobClosingConverter } from "./job-closing.handler/converter.js";
import { bevSchema } from "./job-closing.handler/validation-schema/bev.schema.js";
import { eclSchema } from "./job-closing.handler/validation-schema/ecl.schema.js";
import { impairmentSchema } from "./job-closing.handler/validation-schema/impairment.schema.js";
import { listedSchema } from "./job-closing.handler/validation-schema/listed.schema.js";
import { ppaSchema } from "./job-closing.handler/validation-schema/ppa.schema.js";
import { unlistedSchema } from "./job-closing.handler/validation-schema/unlisted.schema.js";
import {
  checkBillingContactIsChanged,
  createOneJobValidation,
  isUserExist,
} from "./utils/validation.js";

@Injectable()
export class JobUtils {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private readonly prismaService: PrismaService,
    private readonly utilsService: UtilsService,
    private readonly apiService: ApiService,
    private readonly configService: ConfigService<EnvironmentVariables>,
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: WinstonLogger,
  ) {}
  /* eslint-enable */

  validation = {
    createOneJobValidation,
    checkBillingContactIsChanged,
    checkTerminatedStaffsExisting: (staffEmails: string[]) =>
      Promise.all(staffEmails.map(async (staff) => this.isUserExist(staff))),
  };

  permission = {
    generalAccessPermission: (user: JwtPayload) =>
      this.utilsService.check.isServerToken(user) ||
      this.utilsService.check.isFIN(user) ||
      this.utilsService.check.isAdmin(user) ||
      this.utilsService.check.isBVAdmin(user) ||
      this.utilsService.check.isMD(user) ||
      this.utilsService.check.isResearch(user) ||
      this.utilsService.check.isMKT(user),

    jobClosingSetPendingToClosePermission: (user: JwtPayload) =>
      this.utilsService.check.isFIN(user),

    cpvJobApproverPermission: (user: JwtPayload) =>
      this.utilsService.check.isCpvJobFirstApprover(user) ||
      this.utilsService.check.isCpvJobSecondApprover(user),

    generalModifyPermission: (user: JwtPayload) =>
      this.utilsService.check.isServerToken(user) ||
      this.utilsService.check.isFIN(user) ||
      this.utilsService.check.isAdmin(user) ||
      this.utilsService.check.isBVAdmin(user) ||
      this.utilsService.check.isMD(user),

    jobParticipantPermission: (
      user: JwtPayload,
      jobPartner: JobPartner,
      jobMics: JobMic[],
      jobMembers: JobMember[],
    ) =>
      this.utilsService.check.isJobPartner(user, jobPartner) ||
      this.utilsService.check.isJobMic(user, jobMics) ||
      this.utilsService.check.isJobMember(user, jobMembers),

    approveJobClosingPermission: (user: JwtPayload, step: ApprovalStep, jobMics: JobMic[]) => {
      switch (step) {
        case ApprovalStep.First:
          return (
            this.utilsService.check.isJobMic(user, jobMics) || this.utilsService.check.isMD(user)
          );
        case ApprovalStep.Second:
          return (
            this.utilsService.check.isFIN(user) ||
            this.utilsService.check.isAdmin(user) ||
            this.utilsService.check.isBVAdmin(user) ||
            this.utilsService.check.isMD(user)
          );
        default:
          return false;
      }
    },

    approveOrRejectJobPermission: (user: JwtPayload, status: JobStatus, jobPartner: JobPartner) => {
      switch (status) {
        case JobStatus.CPV_Applied_Wait_First_Approve:
          return this.utilsService.check.isCpvJobFirstApprover(user);
        case JobStatus.CPV_Applied_Wait_Second_Approve:
          return this.utilsService.check.isCpvJobSecondApprover(user);
        case JobStatus.CPV_Applied_Wait_Third_Approve:
          return this.utilsService.check.isJobPartner(user, jobPartner);
        case JobStatus.Pending:
          return this.utilsService.check.isFIN(user);
        default:
          return false;
      }
    },
  };

  filter = {
    appliedWaitApproveStatusFilter: ({ teamRoles }: JwtPayload): JobWhereInput => ({
      status: {
        in:
          teamRoles.CPV_Job_First_Approver || teamRoles.CPV_Job_Second_Approver
            ? [
                GqlJobStatus.CPV_Applied_Wait_First_Approve,
                GqlJobStatus.CPV_Applied_Wait_Second_Approve,
                GqlJobStatus.CPV_Applied_Wait_Third_Approve,
                GqlJobStatus.CPV_Rejected_By_First_Approver,
                GqlJobStatus.CPV_Rejected_By_Second_Approver,
                GqlJobStatus.CPV_Rejected_By_Third_Approver,
              ]
            : [],
      },
    }),

    jobParticipantFilters: (user: JwtPayload): JobWhereInput[] => [
      { JobPartner: { email: { equals: user.email } } },
      { JobMics: { some: { email: { equals: user.email } } } },
      { JobMembers: { some: { email: { equals: user.email } } } },
    ],
  };

  getAllStaffEmails = (keyName: string, ...inputArray: object[]) => {
    const array = inputArray.filter((input) => input);
    if (!array?.length) return array;

    const getEmail = (value: object) => {
      if (value[keyName]) return value[keyName];
      if (isObject(value)) return flatMapDeep(value, getEmail);
      return "";
    };
    return flatMapDeep(array, getEmail);
  };

  isUserExist = async (userEmail: string) => isUserExist(userEmail, this.apiService);

  isCPVJob = (companyName: CompanyName) =>
    companyName === CompanyName.CPV_SV ||
    companyName === CompanyName.CPV_VA ||
    companyName === CompanyName.CPV_STV ||
    companyName === CompanyName.BJGF;

  asyncGenJobClosingFormFileCode = async ({
    jobClosingFormFileType,
    offset,
  }: {
    jobClosingFormFileType: JobClosingFormFileType;
    offset: number;
  }) => {
    const currYear = new Date().getFullYear().toString();
    const yearCode = currYear.substring(2);
    let typeAbbreviation = "01";
    switch (jobClosingFormFileType) {
      case JobClosingFormFileType.ECL:
        typeAbbreviation = "02";
        break;
      case JobClosingFormFileType.Impairment:
        typeAbbreviation = "03";
        break;
      case JobClosingFormFileType.Listed:
        typeAbbreviation = "04";
        break;
      case JobClosingFormFileType.PPA:
        typeAbbreviation = "05";
        break;
      case JobClosingFormFileType.UnListed:
        typeAbbreviation = "06";
        break;
      default:
        break;
    }
    const prefix = `F${yearCode}-${typeAbbreviation}`;
    const latestJobClosingFormFileCode = await this.prismaService.file.findFirst({
      where: { jobClosingFormFileCode: { startsWith: prefix } },
      orderBy: { jobClosingFormFileCode: "desc" },
      select: { jobClosingFormFileCode: true },
    });
    let newFileCode = "0001";
    if (latestJobClosingFormFileCode) {
      const fileCodeNumber = parseInt(
        latestJobClosingFormFileCode.jobClosingFormFileCode.slice(-4),
        10,
      );
      newFileCode = `${(fileCodeNumber + offset).toString().padStart(4, "0")}`;
    } else {
      newFileCode = `${offset.toString().padStart(4, "0")}`;
    }
    return prefix + newFileCode;
  };

  getJobClosingApprovalByStep = (jobClosingApprovals: JobClosingApproval[], step: ApprovalStep) =>
    jobClosingApprovals.find((approval) => approval.step === step);

  removeFileFromPath = async (filePath: string, errCallback?: (e) => void) => {
    if (fs.existsSync(filePath))
      fs.unlink(`${filePath}`, (e) =>
        errCallback(`Error deleting file: ${filePath} ${e && e.message}`),
      );
  };

  validateExcelFormList = async (file: JobClosingFormFileDto) => {
    const graphqlFile: GraphQLFileUpload = await file.file;
    if (graphqlFile.filename.split(".").pop() !== "xlsx") {
      throw new BadRequestException("Only Excel file is accepted.");
    }

    const stream = graphqlFile.createReadStream(graphqlFile.filename);
    const workbook = await JobClosingConverter.validateWorkbook(
      graphqlFile.filename,
      stream,
      this.configService.get("JobClosingFormFileVersion"),
    );

    switch (file.type) {
      case JobClosingFormFileType.BEV: {
        const bevJson = await JobClosingConverter.asyncConvertBEV(workbook);
        await bevSchema.validate(bevJson, { abortEarly: false }).catch((e) => {
          const { filename } = graphqlFile;
          const addresses = e.errors
            ? e.errors.reduce((prev, error) => prev.concat(error, ", "), "").slice(0, -2)
            : e;
          const message = this.genJobClosingFormErrorCellMsg(filename, addresses);
          throw new ValidationError(message);
        });
        return bevJson;
      }
      case JobClosingFormFileType.ECL: {
        const eclJson = await JobClosingConverter.asyncConvertECL(workbook);
        await eclSchema
          .validate(eclJson, {
            abortEarly: false,
          })
          .catch((e) => {
            const { filename } = graphqlFile;
            const addresses = e.errors
              ? e.errors.reduce((prev, error) => prev.concat(error, ", "), "").slice(0, -2)
              : e;
            const message = this.genJobClosingFormErrorCellMsg(filename, addresses);
            throw new ValidationError(message);
          });
        return eclJson;
      }
      case JobClosingFormFileType.Impairment: {
        const impairmentJson = await JobClosingConverter.asyncConvertImpairment(workbook);
        await impairmentSchema
          .validate(impairmentJson, {
            abortEarly: false,
          })
          .catch((e) => {
            const { filename } = graphqlFile;
            const addresses = e.errors
              ? e.errors.reduce((prev, error) => prev.concat(error, ", "), "").slice(0, -2)
              : e;
            const message = this.genJobClosingFormErrorCellMsg(filename, addresses);
            throw new ValidationError(message);
          });
        return impairmentJson;
      }
      case JobClosingFormFileType.Listed: {
        const listedJson = await JobClosingConverter.asyncConvertListCoFi(workbook);
        await listedSchema
          .validate(listedJson, {
            abortEarly: false,
          })
          .catch((e) => {
            const { filename } = graphqlFile;
            const addresses = e.errors
              ? e.errors.reduce((prev, error) => prev.concat(error, ", "), "").slice(0, -2)
              : e;
            const message = this.genJobClosingFormErrorCellMsg(filename, addresses);
            throw new ValidationError(message);
          });
        return listedJson;
      }
      case JobClosingFormFileType.PPA: {
        const ppaJson = await JobClosingConverter.asyncConvertPPA(workbook);
        await ppaSchema
          .validate(ppaJson, {
            abortEarly: false,
          })
          .catch((e) => {
            const { filename } = graphqlFile;
            const addresses = e.errors
              ? e.errors.reduce((prev, error) => prev.concat(error, ", "), "").slice(0, -2)
              : e;
            const message = this.genJobClosingFormErrorCellMsg(filename, addresses);
            throw new ValidationError(message);
          });
        return ppaJson;
      }
      case JobClosingFormFileType.UnListed: {
        const unlistedJson = await JobClosingConverter.asyncConvertUnListCoFi(workbook);
        await unlistedSchema
          .validate(unlistedJson, {
            abortEarly: false,
          })
          .catch((e) => {
            const { filename } = graphqlFile;
            const addresses = e.errors
              ? e.errors.reduce((prev, error) => prev.concat(error, ", "), "").slice(0, -2)
              : e;
            const message = this.genJobClosingFormErrorCellMsg(filename, addresses);
            throw new ValidationError(message);
          });
        return unlistedJson;
      }
      default:
        throw new ValidationError("Invalid file type");
    }
  };

  genJobClosingFormErrorCellMsg = (filename: string, addresses: string) =>
    `Error in ${filename}, please check the error cells: [${addresses}]`;

  isFinanceRelatedFieldsChanged(conditions: IsFinanceRelatedFieldsChanged) {
    return Object.values(conditions).some(Boolean);
  }

  async replaceFile(fileName: string, filePath: string, newFile: GraphQLFileUpload) {
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await asyncSaveReadStream({
      stream: newFile.createReadStream(fileName),
      filePath,
    });
  }
}
