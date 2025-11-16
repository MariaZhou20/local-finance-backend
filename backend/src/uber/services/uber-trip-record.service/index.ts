import { JwtPayload } from "@avista/jwt-common";
import { TeamRole } from "@avista/jwt-common/resource-graphql.js";
import { WINSTON_MODULE_PROVIDER, WinstonLogger } from "@avista/nestjs-logger";
import { ForbiddenException, Inject, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config/dist/config.service.js";
import { DisbursementPurpose, Prisma, UberAccount, UberTripRecordStatus } from "@prisma/client";
import path from "node:path";
import { FetchUberTripRecordResult } from "src/uber/types/fetch-record-operation.js";
import {
  FetchUberTripRecordOptions,
  SaveUberTripRecordInputs,
} from "src/uber/types/uber-download.type.js";
import { ApiService } from "../../../api/api.service.js";
import { EnvironmentVariables } from "../../../config/configuration.js";
import {
  GetTableArgs,
  QueryMode,
  SortOrder,
  UberTripRecordWhereInput,
} from "../../../graphql-definition.js";
import { JobService } from "../../../job/job.service/index.js";
import { PrismaService } from "../../../prisma/prisma.service.js";
import { TableResult } from "../../../utils/types.js";
import { UberPaths, UberRemotePathType } from "../../types/uber-path.type.js";
import { KnexUberTripRecordTable } from "../../utils/knex.js";
import { UberEmployeesGeneratorUtils } from "../../utils/uber-employees-generator.utils.js";
import { UberExpenseCodesGeneratorUtils } from "../../utils/uber-expense-codes-generator.utils.js";
import { initUberPaths } from "../../utils/uber-path.utils.js";
import { UberSftpConfigs, UberSftpUtils } from "../../utils/uber-sftp.utils.js";
import { UberTripRecordCsvUtils } from "../../utils/uber-trip-record-csv.utils.js";
import { UberJobExpenseCodeService } from "../uber-job-expense-code.service.js";
import { UberTripRecordRawService } from "../uber-trip-record-raw.service.js";
import {
  downloadUberTripRecord,
  findManyUberTripRecordsOnDate,
  parseUberTripRecordsFromDownloadedFiles,
  saveUberTripRecord,
} from "./uber-trip-record.download-trip-record.service.js";
import {
  debouncedUploadEmployees,
  debouncedUploadExpenseCodes,
  prepareExpenseCodeFiles,
  removeExpenseCodesFromJobCode,
  saveAllHkJobExpenseCodes,
  saveExpenseCodesFromInternalJobCodes,
  saveExpenseCodesFromJobCode,
  uploadEmployees,
  uploadEmployeesImpl,
  uploadEmployeesRemove,
  uploadExpenseCodes,
  uploadExpenseCodesImpl,
} from "./uber-trip-record.upload-company-data.service.js";
import { GroupedUberExpenseCodeService } from "../grouped-action/grouped-uber-expense-code.service.js";

@Injectable()
export class UberTripRecordService {
  private uberConfig: EnvironmentVariables["Uber"];
  private tempDir: string;
  private serverConfigs: UberSftpConfigs;
  private uberPaths: UberPaths;

  prepareExpenseCodeFiles = prepareExpenseCodeFiles;
  saveExpenseCodesFromJobCode = saveExpenseCodesFromJobCode;
  saveExpenseCodesFromInternalJobCodes = saveExpenseCodesFromInternalJobCodes;
  saveAllHkJobExpenseCodes = saveAllHkJobExpenseCodes;
  removeExpenseCodesFromJobCode = removeExpenseCodesFromJobCode;

  // Company Data Handlers
  companyDataHandlers = {
    prepareExpenseCodeFiles: (tempDir: string) => this.prepareExpenseCodeFiles(tempDir),
    saveExpenseCodesFromJobCode: (jobCode: string) => this.saveExpenseCodesFromJobCode(jobCode),
    saveExpenseCodesFromInternalJobCodes: (internalJobCodes: string[]) =>
      this.saveExpenseCodesFromInternalJobCodes(internalJobCodes),
    saveAllHkJobExpenseCodes: () => this.saveAllHkJobExpenseCodes(),
    removeExpenseCodesFromJobCode: (jobCode: string) => this.removeExpenseCodesFromJobCode(jobCode),
  };

  parseUberTripRecordsFromDownloadedFiles = parseUberTripRecordsFromDownloadedFiles;
  saveUberTripRecord = saveUberTripRecord;
  findManyUberTripRecordsOnDate = findManyUberTripRecordsOnDate;
  downloadUberTripRecord = downloadUberTripRecord;

  // Trip Record Handlers
  tripRecordHandlers = {
    parseUberTripRecordsFromDownloadedFiles: (results: FetchUberTripRecordResult[]) =>
      this.parseUberTripRecordsFromDownloadedFiles(results),
    saveUberTripRecord: (input: SaveUberTripRecordInputs) => this.saveUberTripRecord(input),
    findManyUberTripRecordsOnDate: (date: Date) => this.findManyUberTripRecordsOnDate(date),
    downloadUberTripRecord: (
      account: UberAccount,
      _serverConfigs: UberSftpConfigs,
      _uberPaths: UberPaths,
      _date: Date,
      options: FetchUberTripRecordOptions,
    ) =>
      this.downloadUberTripRecord(account, this.serverConfigs, this.uberPaths, new Date(), options),
  };

  uploadEmployees = uploadEmployees;
  uploadEmployeesRemove = uploadEmployeesRemove;
  uploadExpenseCodes = uploadExpenseCodes;
  uploadEmployeesImpl = uploadEmployeesImpl;
  uploadExpenseCodesImpl = uploadExpenseCodesImpl;
  debouncedUploadEmployees = debouncedUploadEmployees;
  debouncedUploadExpenseCodes = debouncedUploadExpenseCodes;

  // Upload Handlers
  uploadHandlers = {
    uploadEmployees: () => this.uploadEmployees(),
    uploadEmployeesRemove: (email: string) => this.uploadEmployeesRemove(email),
    uploadExpenseCodes: (serverConfigs: UberSftpConfigs, uberPaths: UberPaths, tempDir: string) =>
      this.uploadExpenseCodes(serverConfigs, uberPaths, tempDir),
    uploadEmployeesImpl: () => this.uploadEmployeesImpl(),
    uploadExpenseCodesImpl: (
      serverConfigs: UberSftpConfigs,
      uberPaths: UberPaths,
      tempDir: string,
    ) => this.uploadExpenseCodesImpl(serverConfigs, uberPaths, tempDir),
    debouncedUploadEmployees: () => this.debouncedUploadEmployees(),
    debouncedUploadExpenseCodes: (
      serverConfigs: UberSftpConfigs,
      uberPaths: UberPaths,
      tempDir: string,
    ) => this.debouncedUploadExpenseCodes(serverConfigs, uberPaths, tempDir),
  };

  // eslint-disable-next-line no-useless-constructor, no-empty-function
  constructor(
    public readonly employeesGenerator: UberEmployeesGeneratorUtils,
    public readonly expenseCodesGenerator: UberExpenseCodesGeneratorUtils,
    public readonly prismaService: PrismaService,
    public readonly apiService: ApiService,
    public readonly configService: ConfigService<EnvironmentVariables>,
    public readonly uberTripRecordCsvUtils: UberTripRecordCsvUtils,
    public readonly uberJobExpenseCodeService: UberJobExpenseCodeService,
    public readonly jobService: JobService,
    public readonly uberSftpUtils: UberSftpUtils,
    public readonly uberTripRecordRawService: UberTripRecordRawService,
    public readonly groupedUberExpenseCodeService: GroupedUberExpenseCodeService,
    @Inject(WINSTON_MODULE_PROVIDER) public readonly logger: WinstonLogger,
    // eslint-disable-next-line no-empty-function
  ) {
    this.uberConfig = this.configService.get("Uber");
    this.tempDir = this.uberConfig.tempDir;
    this.serverConfigs = {
      [UberAccount.AVISTA_Valuation_Advisory_Limited]: {
        host: this.uberConfig.SftpConfig.host,
        port: this.uberConfig.SftpConfig.port,
        username:
          this.uberConfig.SftpConfig.username[UberAccount.AVISTA_Valuation_Advisory_Limited],
        privateKey: this.uberConfig.SftpConfig.privateKey,
      },
      [UberAccount.AVISTA_Risk_Advisory_Limited]: {
        host: this.uberConfig.SftpConfig.host,
        port: this.uberConfig.SftpConfig.port,
        username: this.uberConfig.SftpConfig.username[UberAccount.AVISTA_Risk_Advisory_Limited],
        privateKey: this.uberConfig.SftpConfig.privateKey,
      },
    };
    this.uberPaths = initUberPaths(
      this.uberConfig.toUberBasePath,
      this.uberConfig.fromUberBasePath,
    );
  }

  getServerConfigs() {
    return this.serverConfigs;
  }

  getUberPaths() {
    return this.uberPaths;
  }

  getTempDir(account?: UberAccount) {
    switch (account) {
      case UberAccount.AVISTA_Valuation_Advisory_Limited:
        return path.join(this.tempDir, "ava");
      case UberAccount.AVISTA_Risk_Advisory_Limited:
        return path.join(this.tempDir, "ara");
      default:
        return this.tempDir;
    }
  }

  async getUberTripRecordByDisbursementId(disbursementId: string) {
    return this.prismaService.uberTripRecord.findMany({
      where: {
        DisbursementClaimItem: { disbursementId },
      },
      include: {
        DisbursementClaimItem: true,
      },
    });
  }

  async getUberTripRecordTable(
    user: JwtPayload,
    inputArgs: GetTableArgs,
  ): Promise<TableResult<KnexUberTripRecordTable>> {
    const isFIN = user.teamRoles[TeamRole.Accounting];
    const isAdmin = user.teamRoles[TeamRole.Administration];
    const where: Prisma.UberTripRecordWhereInput = {
      ...(isFIN || isAdmin ? {} : { applicantEmail: user.email }),
      ...(inputArgs.globalSearch
        ? {
            OR: [
              {
                UberTripRecordRaw: {
                  expenseCode: { contains: inputArgs.globalSearch, mode: QueryMode.insensitive },
                },
              },
              {
                UberTripRecordRaw: {
                  expenseMemo: { contains: inputArgs.globalSearch, mode: QueryMode.insensitive },
                },
              },
              {
                tripRecordCode: { contains: inputArgs.globalSearch, mode: QueryMode.insensitive },
              },
              {
                applicantEmail: { contains: inputArgs.globalSearch, mode: QueryMode.insensitive },
              },
              {
                remark: { contains: inputArgs.globalSearch, mode: QueryMode.insensitive },
              },
            ],
          }
        : {
            AND: inputArgs.filters.map((filter) => {
              switch (filter.id) {
                case "tripRecordCode": {
                  return {
                    tripRecordCode: { contains: filter.value, mode: QueryMode.insensitive },
                  };
                }
                case "applicantEmail": {
                  return {
                    applicantEmail: { contains: filter.value, mode: QueryMode.insensitive },
                  };
                }
                case "account": {
                  return {
                    account: { equals: UberAccount[filter.value] },
                  };
                }
                case "expenseCode": {
                  return {
                    UberTripRecordRaw: {
                      expenseCode: { contains: filter.value, mode: QueryMode.insensitive },
                    },
                  };
                }
                case "requestTime": {
                  const parsed = JSON.parse(filter.value);
                  if (!parsed.from || !parsed.to) {
                    return null;
                  }
                  return {
                    UberTripRecordRaw: {
                      requestTime: {
                        gte: parsed.from,
                        lte: parsed.to,
                      },
                    },
                  };
                }
                case "status": {
                  return { status: { equals: UberTripRecordStatus[filter.value] } };
                }
                case "remark": {
                  return { remark: { contains: filter.value, mode: QueryMode.insensitive } };
                }
                case "expenseMemo": {
                  return {
                    UberTripRecordRaw: {
                      expenseMemo: { contains: filter.value, mode: QueryMode.insensitive },
                    },
                  };
                }
                case "service": {
                  return {
                    UberTripRecordRaw: {
                      service: { contains: filter.value, mode: QueryMode.insensitive },
                    },
                  };
                }
                case "purpose": {
                  return {
                    DisbursementClaimItem: {
                      Disbursement: {
                        purpose: { equals: filter.value as DisbursementPurpose },
                      },
                    },
                  };
                }
                case "jobCode": {
                  return {
                    DisbursementClaimItem: {
                      Disbursement: {
                        Job: { code: { contains: filter.value, mode: QueryMode.insensitive } },
                      },
                    },
                  };
                }
                default:
                  return null;
              }
            }),
          }),
    };

    const orderBy = !inputArgs.sortBy?.length
      ? [{ UberTripRecordRaw: { requestTime: SortOrder.desc } }]
      : inputArgs.sortBy.map((sort) => {
          switch (sort.id) {
            case "tripRecordCode": {
              return {
                tripRecordCode: sort.desc ? SortOrder.desc : SortOrder.asc,
              };
            }
            case "applicantEmail": {
              return {
                applicantEmail: sort.desc ? SortOrder.desc : SortOrder.asc,
              };
            }
            case "account": {
              return {
                account: sort.desc ? SortOrder.desc : SortOrder.asc,
              };
            }
            case "disbursement": {
              return {
                DisbursementClaimItem: {
                  Disbursement: { refNo: sort.desc ? SortOrder.desc : SortOrder.asc },
                },
              };
            }
            case "expenseCode": {
              return {
                UberTripRecordRaw: { expenseCode: sort.desc ? SortOrder.desc : SortOrder.asc },
              };
            }
            case "requestTime": {
              return {
                UberTripRecordRaw: { requestTime: sort.desc ? SortOrder.desc : SortOrder.asc },
              };
            }
            case "status": {
              return { status: sort.desc ? SortOrder.desc : SortOrder.asc };
            }
            case "remark": {
              return { remark: sort.desc ? SortOrder.desc : SortOrder.asc };
            }
            case "fareInHKD": {
              return {
                UberTripRecordRaw: { fareInHKD: sort.desc ? SortOrder.desc : SortOrder.asc },
              };
            }
            case "expenseMemo": {
              return {
                UberTripRecordRaw: { expenseMemo: sort.desc ? SortOrder.desc : SortOrder.asc },
              };
            }
            case "service": {
              return {
                UberTripRecordRaw: { service: sort.desc ? SortOrder.desc : SortOrder.asc },
              };
            }
            case "purpose": {
              return {
                DisbursementClaimItem: {
                  Disbursement: { purpose: sort.desc ? SortOrder.desc : SortOrder.asc },
                },
              };
            }
            case "jobCode": {
              return {
                DisbursementClaimItem: {
                  Disbursement: { Job: { code: sort.desc ? SortOrder.desc : SortOrder.asc } },
                },
              };
            }
            default: {
              return null;
            }
          }
        });

    const res = await this.prismaService.$transaction([
      this.prismaService.uberTripRecord.count({ where }),
      this.prismaService.uberTripRecord.findMany({
        where,
        include: {
          UberTripRecordRaw: true,
          DisbursementClaimItem: {
            include: {
              Disbursement: {
                include: {
                  Job: true,
                },
              },
            },
          },
        },
        skip: inputArgs.offset,
        take: inputArgs.limit,
        orderBy,
      }),
    ]);

    return {
      data: res[1].map<KnexUberTripRecordTable>((row) => ({
        id: row.id,
        userId: user.id,
        tripRecordCode: row.tripRecordCode,
        applicantEmail: row.applicantEmail,
        account: row.account,
        disbursement: row.DisbursementClaimItem
          ? {
              id: row.DisbursementClaimItem.Disbursement.id,
              refNo: row.DisbursementClaimItem.Disbursement.refNo.toString(),
            }
          : null,
        requestTime: row.UberTripRecordRaw.requestTime.toISOString(),
        fareInHKD: row.UberTripRecordRaw.fareInHKD,
        expenseCode: row.UberTripRecordRaw.expenseCode,
        expenseMemo: row.UberTripRecordRaw.expenseMemo,
        duration: row.UberTripRecordRaw.duration,
        distance: row.UberTripRecordRaw.distance,
        startLocation: row.UberTripRecordRaw.pickupAddress,
        endLocation: row.UberTripRecordRaw.dropOffAddress,
        city: row.UberTripRecordRaw.city,
        service: row.UberTripRecordRaw.service,
        purpose: row.DisbursementClaimItem?.Disbursement?.purpose,
        status: row.status,
        remark: row.remark,
        jobCode:
          row.DisbursementClaimItem?.Disbursement?.Job?.code ||
          row.DisbursementClaimItem?.Disbursement?.internalJobCode,
      })),
      totalRecords: res[0],
    };
  }

  async getUnhandledTripRecords(user: JwtPayload, where: UberTripRecordWhereInput) {
    if (where.applicantEmail && where.applicantEmail.equals !== user.email) {
      throw new ForbiddenException();
    }

    return this.prismaService.uberTripRecord.findMany({
      where: {
        status: UberTripRecordStatus.Failed,
        ...where,
      },
      include: {
        UberTripRecordRaw: true,
      },
    });
  }

  async getTripRecords(user: JwtPayload, tripRecordCodes: string[]) {
    const isFIN = user.teamRoles[TeamRole.Accounting];
    const isAdmin = user.teamRoles[TeamRole.Administration];
    return this.prismaService.uberTripRecord.findMany({
      where: {
        tripRecordCode: { in: tripRecordCodes },
        ...(isFIN || isAdmin ? {} : { applicantEmail: user.email }),
      },
      include: { UberTripRecordRaw: true },
    });
  }

  async changeTripRecordStatus({
    tripRecordId,
    status,
    remark,
    disbursementClaimItemId,
  }: {
    tripRecordId: string;
    status: UberTripRecordStatus;
    remark?: string;
    disbursementClaimItemId?: string;
  }) {
    await this.prismaService.uberTripRecord.update({
      where: { id: tripRecordId },
      data: {
        ...{
          status,
          remark,
          disbursementClaimItemId,
        },
      },
    });
  }

  async downloadTripRecordAndSaveToDatabase(
    account: UberAccount,
    numOfDays: number,
    skipDays?: number,
  ): Promise<boolean> {
    const results = await this.tripRecordHandlers.downloadUberTripRecord(
      account,
      this.serverConfigs,
      this.uberPaths,
      new Date(),
      {
        numOfDays,
        // uber record available from 2 days ago due to timezone difference
        skipDays: Math.max(skipDays ?? 2, 2),
      },
    );
    const uberDailyTripRecords =
      await this.tripRecordHandlers.parseUberTripRecordsFromDownloadedFiles(results);
    this.logger.info(`Found ${uberDailyTripRecords.length} trip records`);
    const saveUberTripRecordPromises = uberDailyTripRecords.map(async (t) => {
      await this.tripRecordHandlers.saveUberTripRecord({
        account,
        tripRecord: t,
        success: true,
      });
    });
    await Promise.all(saveUberTripRecordPromises);
    return true;
  }

  // SFTP
  async uploadFile(
    account: UberAccount,
    serverConfigs: UberSftpConfigs,
    uberPaths: UberPaths,
    localFilePath: string,
    uberRemotePathType: UberRemotePathType,
  ): Promise<ReturnType<typeof UberSftpUtils.prototype.uploadFile>> {
    return this.uberSftpUtils.uploadFile(
      account,
      serverConfigs,
      uberPaths,
      localFilePath,
      uberRemotePathType,
    );
  }
}
