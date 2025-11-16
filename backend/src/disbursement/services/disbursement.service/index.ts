import { GraphQLFileUpload } from "@avista/common-types";
import { JwtPayload } from "@avista/jwt-common";
import { asyncSaveReadStream } from "@avista/server-system";
import {
  BadRequestException,
  ForbiddenException,
  HttpException,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import cuid from "@paralleldrive/cuid2";
import {
  ApprovalStatus,
  CompanyName,
  DisbursementStatus,
  Prisma,
  Disbursement as PrismaDisbursement,
  Job as PrismaJob,
} from "@prisma/client";
import fs from "fs";
import round from "lodash/round.js";
import moment from "moment";
import path from "path";
import { ApiService } from "../../../api/api.service.js";
import { CompanyLocation, Currency } from "../../../api/generated/resource-sdk.js";
import { EnvironmentVariables } from "../../../config/configuration.js";
import {
  ApproveInput,
  ClaimItemCreateNestedManyWithoutDisbursementInput,
  CustomDisbursementCreateInput,
  CustomDisbursementUpdateInput,
  DisbursementOrderByWithRelationInput,
  DisbursementPurpose,
  DisbursementWhereUniqueInput,
  GetTableArgs,
  JobStatus,
  QueryMode,
  SettleInput,
  SortOrder,
  DisbursementStatus as gqlDisbursementStatus,
} from "../../../graphql-definition.js";
import { JobService } from "../../../job/job.service/index.js";
import { JobUtils } from "../../../job/job.utils.js";
import { FullFieldNameBuilder } from "../../../job/utils/full-field-name-builder.js";
import { sortByToOrderByRaw, whereForFilter } from "../../../job/utils/jobs-table-filtering.js";
import { beforePendingToCloseStatus } from "../../../job/utils/status-allow-change-to-pending-to-close.js";
import { PrismaService } from "../../../prisma/prisma.service.js";
import { TableResult } from "../../../utils/types.js";
import { UtilsService } from "../../../utils/utils.service.js";
import { getCreateDisbursementApprovalsAndStatusInputFromPurpose } from "../../utils/create-disbursement.utils.js";
import { KnexDisbursementTable, KnexOtDisbursementSummaryTable } from "../../utils/knex.js";
import { checkPermission } from "../../utils/permission.js";
import { DisbursementApprovalService } from "../disbursement-approval.service.js";
import { createTripRecordLinkedDisbursement } from "./disbursement.uber.service.js";

@Injectable()
export class DisbursementService {
  private slugLength = 10;

  /** Generate CUID with specific length */
  private slug: () => string;

  public readonly uberConfig: EnvironmentVariables["Uber"];

  createTripRecordLinkedDisbursement = createTripRecordLinkedDisbursement;

  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    public readonly prismaService: PrismaService,
    public readonly utilsService: UtilsService,
    public readonly apiService: ApiService,
    public readonly jobUtils: JobUtils,
    public readonly jobService: JobService,
    public readonly disbursementApprovalService: DisbursementApprovalService,
    public readonly configService: ConfigService<EnvironmentVariables>,
  ) {
    this.slug = cuid.init({ length: this.slugLength });
    this.uberConfig = configService.get("Uber", { infer: true });
  }
  /* eslint-enable */

  public getDisbursementCompanyLocation = async (
    disbursement: PrismaDisbursement & {
      Job: PrismaJob;
    },
  ): Promise<CompanyLocation> => {
    const { Job, applicantEmail } = disbursement;
    if (Job) {
      switch (Job.companyName) {
        case CompanyName.SHVAL:
          return CompanyLocation.Shanghai;
        case CompanyName.BJVAL:
        case CompanyName.BJGF:
        case CompanyName.CPV_SV:
        case CompanyName.CPV_VA:
        case CompanyName.CPV_STV:
          return CompanyLocation.Beijing;
        case CompanyName.SZVAL:
          return CompanyLocation.Shenzhen;
        case CompanyName.HKVAL:
        case CompanyName.RAL_ESG:
        case CompanyName.RAL_IC:
        case CompanyName.CORP:
        default:
          return CompanyLocation.HongKong;
      }
    }

    const { findUniqueUser: user } = await this.apiService.getUser({
      where: { email: applicantEmail },
    });
    return user.Company.location;
  };

  private saveAttachment = async (options: {
    inputAttachmentFile: Promise<GraphQLFileUpload>;
    applicant: string;
  }): Promise<Prisma.FileCreateWithoutDisbursementInput> => {
    const { inputAttachmentFile, applicant } = options;
    const { dirUpload } = this.configService.get("AppConFig", { infer: true });
    const attachmentFile = await inputAttachmentFile;
    const filename = `${this.slug()}_${attachmentFile.filename}`;
    const folderPath = path.resolve(dirUpload, applicant);
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath);
    }
    const storeFilePath = path.resolve(folderPath, filename);

    await asyncSaveReadStream({
      filePath: storeFilePath,
      stream: attachmentFile.createReadStream(attachmentFile.filename),
    }).catch((err) => {
      throw new InternalServerErrorException(`STORE_RS fail: ${err}`);
    });

    return {
      filename: attachmentFile.filename,
      mimeType: attachmentFile.mimetype,
      path: storeFilePath,
    };
  };

  private checkClaimItems = async (options: {
    claimItems: ClaimItemCreateNestedManyWithoutDisbursementInput;
    total: number;
    localCurrency: string;
  }) => {
    const { claimItems, total, localCurrency } = options;
    let calTotal = 0;

    // ClaimItems
    for (let i = 0; i < claimItems.create.length; i += 1) {
      const { date, exchangeRate, foreignAmount, foreignCurrency } = claimItems.create[i];

      if (foreignCurrency === localCurrency) {
        if (exchangeRate !== 1) {
          throw new BadRequestException("Exchange rate doesn't match should be 1");
        }
      } else {
        // eslint-disable-next-line no-await-in-loop
        const { exchangeRateMonthly } = await this.apiService.exchangeRateMonthly({
          date,
          foreignCurrency: foreignCurrency as Currency,
          localCurrency: localCurrency as Currency,
        });

        if (exchangeRateMonthly.rate !== exchangeRate) {
          throw new BadRequestException(
            `Exchange rate doesn't match ${exchangeRateMonthly.rate} !== ${exchangeRate}`,
          );
        }
      }

      calTotal += round(foreignAmount * exchangeRate, 2);
    }

    calTotal = round(calTotal, 2);

    if (calTotal !== total) {
      throw new BadRequestException(`Total doesn't match: ${calTotal} !== ${total}`);
    }
  };

  // TODO: Shouldn't be hardcoded
  private disbursementInclude = Prisma.validator<Prisma.DisbursementInclude>()({
    Attachment: true,
    ClaimItems: {
      include: {
        DisbursementExpense: true,
        UberTripRecord: {
          include: {
            UberTripRecordRaw: true,
          },
        },
        DidiTripRecord: {
          include: {
            DidiTripRecordRaw: true,
          },
        },
      },
      orderBy: {
        id: "asc",
      },
    },
    Job: { include: { JobMembers: true, JobMics: true } },
    DisbursementApprovals: {
      orderBy: {
        id: "asc",
      },
      include: { Approver: true },
    },
    BillingRequest: true,
    Applicant: true,
    EngagementLetterMic: true,
  });

  async disbursement(whereArgs: DisbursementWhereUniqueInput) {
    const result = await this.prismaService.disbursement.findUnique({
      where: whereArgs,
      include: this.disbursementInclude,
    });

    if (!result) {
      throw new NotFoundException();
    }

    return result;
  }

  async disbursements(
    cursor?: DisbursementWhereUniqueInput,
    orderBy?: DisbursementOrderByWithRelationInput[],
    skip?: number,
    take?: number,
    where?: Prisma.DisbursementWhereInput,
  ) {
    return this.prismaService.disbursement.findMany({
      cursor,
      orderBy,
      skip,
      take,
      where: { ...where },
      include: { Applicant: true },
    });
  }

  async getDisbursementsTable(
    user: JwtPayload,
    inputArgs: GetTableArgs,
  ): Promise<TableResult<KnexDisbursementTable>> {
    const isRestrictedAccess =
      !this.utilsService.check.isFIN(user) &&
      !this.utilsService.check.isAdmin(user) &&
      !this.utilsService.check.isBVAdmin(user) &&
      !this.utilsService.check.isMD(user);

    const adminSearchString = this.configService.get("ADMIN_SEARCH_STRING");

    const normalFields = [
      "status",
      "refNo",
      "purpose",
      "localCurrency",
      "total",
      "createdAt",
      "createdByUserName",
    ];

    const elRefCodeMicNameMap = new Map<string, string[]>();

    const where: Prisma.DisbursementWhereInput = {
      AND: [
        isRestrictedAccess
          ? {
              OR: [
                { createdByUserEmail: { equals: user.email } },
                { applicantEmail: { equals: user.email } },
                { Job: { JobMics: { some: { email: { equals: user.email } } } } },
                { Job: { JobMembers: { some: { email: { equals: user.email } } } } },
                { EngagementLetterMic: { email: { equals: user.email } } },
              ],
            }
          : {},
        inputArgs.globalSearch
          ? {
              OR: [
                { id: { contains: inputArgs.globalSearch, mode: QueryMode.insensitive } },
                Number.isInteger(Number.parseInt(inputArgs.globalSearch, 10))
                  ? {
                      refNo: { equals: Number.parseInt(inputArgs.globalSearch, 10) },
                    }
                  : {},
                {
                  Applicant: {
                    name: { contains: inputArgs.globalSearch, mode: QueryMode.insensitive },
                  },
                },
                adminSearchString.includes(inputArgs.globalSearch.toUpperCase())
                  ? {
                      claimByAdmin: {
                        equals: adminSearchString.includes(inputArgs.globalSearch.toUpperCase()),
                      },
                    }
                  : {},
                {
                  localCurrency: { contains: inputArgs.globalSearch, mode: QueryMode.insensitive },
                },
                {
                  createdByUserEmail: {
                    contains: inputArgs.globalSearch,
                    mode: QueryMode.insensitive,
                  },
                },
                {
                  Job: {
                    JobMics: {
                      some: {
                        User: {
                          email: { contains: inputArgs.globalSearch, mode: QueryMode.insensitive },
                        },
                      },
                    },
                  },
                },
                {
                  Job: {
                    code: { contains: inputArgs.globalSearch, mode: QueryMode.insensitive },
                    JobMics: {
                      some: {
                        User: {
                          name: { contains: inputArgs.globalSearch, mode: QueryMode.insensitive },
                        },
                      },
                    },
                  },
                },
                {
                  Job: {
                    code: { contains: inputArgs.globalSearch, mode: QueryMode.insensitive },
                  },
                },
                {
                  BillingRequest: {
                    invoiceNo: { contains: inputArgs.globalSearch, mode: QueryMode.insensitive },
                  },
                },
                {
                  EngagementLetterMic: {
                    email: { contains: inputArgs.globalSearch, mode: QueryMode.insensitive },
                  },
                },
              ],
            }
          : {
              AND: inputArgs.filters
                .map<Prisma.DisbursementWhereInput>((filter) => {
                  switch (filter.id) {
                    case "status": {
                      return { status: { equals: DisbursementStatus[filter.value] } };
                    }
                    case "refNo": {
                      return { refNo: { equals: +filter.value } };
                    }
                    case "applicantName": {
                      if (adminSearchString.includes(filter.value.toUpperCase()))
                        return {
                          OR: [
                            {
                              Applicant: {
                                name: {
                                  contains: filter.value,
                                  mode: QueryMode.insensitive,
                                },
                              },
                            },
                            {
                              claimByAdmin: {
                                equals: adminSearchString.includes(filter.value.toUpperCase()),
                              },
                            },
                          ],
                        };
                      return {
                        Applicant: {
                          name: {
                            contains: filter.value,
                            mode: QueryMode.insensitive,
                          },
                        },
                      };
                    }
                    case "purpose": {
                      return { purpose: { equals: DisbursementPurpose[filter.value] } };
                    }
                    case "code": {
                      return {
                        Job: { code: { contains: filter.value, mode: QueryMode.insensitive } },
                      };
                    }
                    case "localCurrency": {
                      return {
                        localCurrency: { contains: filter.value, mode: QueryMode.insensitive },
                      };
                    }
                    case "total": {
                      return { total: { equals: +filter.value } };
                    }
                    case "invoiceNo": {
                      return {
                        BillingRequest: {
                          invoiceNo: { contains: filter.value, mode: QueryMode.insensitive },
                        },
                      };
                    }
                    case "createdAt": {
                      return { createdAt: { equals: filter.value } };
                    }
                    case "createdByUserEmail": {
                      return {
                        createdByUserEmail: {
                          contains: filter.value,
                          mode: QueryMode.insensitive,
                        },
                      };
                    }
                    case "micNames": {
                      return {
                        OR: [
                          {
                            Job: {
                              JobMics: {
                                some: {
                                  User: {
                                    email: {
                                      contains: filter.value,
                                      mode: QueryMode.insensitive,
                                    },
                                  },
                                },
                              },
                            },
                          },
                          {
                            EngagementLetterMic: {
                              email: {
                                contains: filter.value,
                                mode: QueryMode.insensitive,
                              },
                            },
                          },
                        ],
                      };
                    }
                    case "createdByUserName": {
                      return {
                        CreatedBy: {
                          name: {
                            contains: filter.value,
                            mode: QueryMode.insensitive,
                          },
                        },
                      };
                    }
                    case "uberTripRecords": {
                      return {
                        ClaimItems: {
                          some: {
                            UberTripRecord: {
                              tripRecordCode: {
                                contains: filter.value,
                                mode: QueryMode.insensitive,
                              },
                            },
                          },
                        },
                      };
                    }
                    default: {
                      return null;
                    }
                  }
                })
                .filter((x) => !!x),
            },
      ],
    };

    const orderBy = !inputArgs.sortBy?.length
      ? [{ refNo: SortOrder.desc }]
      : inputArgs.sortBy
          .map((sort) => {
            if (normalFields.includes(sort.id)) {
              return { [sort.id]: sort.desc ? SortOrder.desc : SortOrder.asc };
            }
            switch (sort.id) {
              case "code": {
                return { Job: { code: sort.desc ? SortOrder.desc : SortOrder.asc } };
              }
              case "invoiceNo": {
                return {
                  BillingRequest: { invoiceNo: sort.desc ? SortOrder.desc : SortOrder.asc },
                };
              }
              case "applicantName": {
                return {
                  Applicant: {
                    email: sort.desc ? SortOrder.desc : SortOrder.asc,
                  },
                };
              }
              default: {
                return null;
              }
            }
          })
          .filter((x) => !!x);

    const res = await this.prismaService.$transaction([
      this.prismaService.disbursement.count({
        where,
      }),
      this.prismaService.disbursement.findMany({
        where,
        include: {
          Job: {
            include: {
              JobMics: { include: { User: true } },
              JobMembers: { include: { User: true } },
            },
          },
          BillingRequest: true,
          EngagementLetterMic: true,
          Applicant: true,
          CreatedBy: true,
          ClaimItems: {
            include: {
              UberTripRecord: true,
            },
          },
        },
        skip: inputArgs.offset,
        take: inputArgs.limit,
        orderBy,
      }),
    ]);

    return {
      data: res[1]?.map((record) => {
        let micNames: string[] = record.Job?.JobMics.map((mic) => mic.User.name);

        if (record.purpose === DisbursementPurpose.EngagementLetter)
          micNames = record.EngagementLetterMic?.name
            ? [record.EngagementLetterMic.name]
            : elRefCodeMicNameMap.get(record.elRefCode);

        const uberTripRecords =
          record.ClaimItems?.filter((item) => item.UberTripRecord)
            ?.map((item) => item.UberTripRecord.tripRecordCode)
            .filter(Boolean) || [];

        return {
          id: record.id,
          status: gqlDisbursementStatus[record.status],
          refNo: record.refNo,
          applicantName: record.Applicant.name,
          purpose: DisbursementPurpose[record.purpose],
          code: record.Job?.code,
          localCurrency: record.localCurrency,
          total: record.total,
          invoiceNo: record.BillingRequest?.invoiceNo,
          createdAt: record.createdAt.toISOString(),
          createdByUserName: record.CreatedBy.name,
          micNames,
          claimByAdmin: record.claimByAdmin,
          uberTripRecords,
        };
      }),
      totalRecords: res[0],
    };
  }

  async getOtDisbursementSummaryTable(
    user: JwtPayload,
    inputArgs: GetTableArgs,
  ): Promise<TableResult<KnexOtDisbursementSummaryTable>> {
    const { knex } = this.prismaService;

    const selectedFields = [
      "id",
      "code",
      "disbursementCapacity",
      "currency",
      "folderName",
      "status",
    ];

    const {
      tableName: jobTableName,
      id: jobId,
      code: jobCode,
      disbursementCapacity: jobDisbursementCapacity,
      currency: jobCurrency,
      folderName: jobFolderName,
      status: jobStatus,
    } = new FullFieldNameBuilder("Job", selectedFields);

    const {
      tableName: jobFeeTableName,
      amount: jobFeeAmount,
      jobId: jobFeeJobId,
    } = new FullFieldNameBuilder("JobFee", ["amount", "jobId"]);

    const {
      tableName: disbursementTableName,
      id: disbursementId,
      jobId: disbursementJobId,
    } = new FullFieldNameBuilder("Disbursement", ["id", "jobId"]);

    const {
      tableName: claimItemTableName,
      disbursementId: claimItemDisbursementId,
      foreignAmount: claimItemForeignAmount,
      exchangeRate: claimItemExchangeRate,
      disbursementExpenseId: claimItemDisbursementExpenseId,
    } = new FullFieldNameBuilder("ClaimItem", [
      "disbursementId",
      "foreignAmount",
      "exchangeRate",
      "disbursementExpenseId",
    ]);

    const {
      tableName: disbursementExpenseTableName,
      id: disbursementExpenseId,
      code: disbursementExpenseCode,
    } = new FullFieldNameBuilder("DisbursementExpense", ["id", "code"]);

    const {
      tableName: jobStatusLogTableName,
      jobId: jobStatusLogJobId,
      status: jobStatusLogStatus,
      createdAt: jobStatusLogCreatedAt,
    } = new FullFieldNameBuilder("JobStatusLog", ["jobId", "status", "createdAt"]);

    const {
      tableName: micTableName,
      jobId: micJobId,
      email: micEmail,
    } = new FullFieldNameBuilder("JobMic", ["jobId", "email"]);

    const {
      tableName: memberTableName,
      jobId: memberJobId,
      email: memberEmail,
    } = new FullFieldNameBuilder("JobMember", ["jobId", "email"]);

    const { tableName: totalDisbursementTableName, id: totalDisbursementJobId } =
      new FullFieldNameBuilder("TotalDisbursement", ["id"]);

    const { tableName: totalJobFeeTableName, id: totalJobFeeJobId } = new FullFieldNameBuilder(
      "TotalJobFee",
      ["id"],
    );

    const { tableName: baseTableName, id: baseTableId } = new FullFieldNameBuilder("BaseTable", [
      "id",
    ]);

    const filterExpenseCode = this.uberConfig.otDisbursementExpenseCodes;
    const filterExpenseCodeQuery = `CASE WHEN ?? IN (${filterExpenseCode.map((code) => `'${code}'`).join(",")}) THEN ?? ELSE 0 END`;

    const totalDisbursementQuery = knex
      .select([
        jobId,
        knex.raw(`COALESCE(SUM(${filterExpenseCodeQuery} * ??), 0) as "totalDisbursement"`, [
          disbursementExpenseCode,
          claimItemForeignAmount,
          claimItemExchangeRate,
        ]),
        knex.raw(
          `CASE WHEN ?? = 0 THEN 0 ELSE COALESCE(SUM(${filterExpenseCodeQuery} * ??), 0) / ?? END as "disbursementQuota"`,
          [
            jobDisbursementCapacity,
            disbursementExpenseCode,
            claimItemForeignAmount,
            claimItemExchangeRate,
            jobDisbursementCapacity,
          ],
        ),
      ])
      .from(jobTableName)
      .leftJoin(disbursementTableName, disbursementJobId, jobId)
      .leftJoin(claimItemTableName, claimItemDisbursementId, disbursementId)
      .leftJoin(disbursementExpenseTableName, disbursementExpenseId, claimItemDisbursementExpenseId)
      .groupBy([jobId])
      .as(totalDisbursementTableName);

    const totalJobFeeQuery = knex
      .select([jobId, knex.raw(`COALESCE(SUM(??), 0) as "totalJobFee"`, [jobFeeAmount])])
      .from(jobTableName)
      .leftJoin(jobFeeTableName, jobFeeJobId, jobId)
      .groupBy([jobId])
      .as(totalJobFeeTableName);

    const baseQuery = knex
      .select([
        jobId,
        jobCode,
        jobDisbursementCapacity,
        jobCurrency,
        jobFolderName,
        jobStatus,
        micEmail,
        memberEmail,
      ])
      .distinctOn([jobId])
      .from(jobTableName)
      .leftJoin(jobStatusLogTableName, jobStatusLogJobId, jobId)
      .leftJoin(micTableName, micJobId, jobId)
      .leftJoin(memberTableName, memberJobId, jobId)
      .as(baseTableName);

    // Filter permission
    if (!this.jobUtils.permission.generalAccessPermission(user)) {
      baseQuery.where((builder) =>
        builder.where(micEmail, user.email).orWhere(memberEmail, user.email),
      );
    }

    // Filter job status
    baseQuery.where((builder) =>
      builder
        .whereIn(jobStatus, beforePendingToCloseStatus)
        .orWhere((subBuilder) =>
          subBuilder
            .where(jobStatusLogStatus, JobStatus.Pending_To_Close)
            .andWhere(jobStatusLogCreatedAt, ">=", moment().subtract(3, "months").toDate()),
        ),
    );

    // Add global search
    if (inputArgs.globalSearch) {
      baseQuery.where((builder) => {
        builder
          .where(jobCode, "ilike", `%${inputArgs.globalSearch}%`)
          .orWhere(jobFolderName, "ilike", `%${inputArgs.globalSearch}%`);
      });
    }

    const finalQuery = knex
      .select("*")
      .from(baseQuery)
      .leftJoin(totalDisbursementQuery, totalDisbursementJobId, baseTableId)
      .leftJoin(totalJobFeeQuery, totalJobFeeJobId, baseTableId);

    // Add filters
    if (inputArgs.filters?.length) {
      finalQuery.where(whereForFilter(inputArgs.filters));
    }

    // Add sorting
    const orderBys = sortByToOrderByRaw(inputArgs.sortBy);
    if (orderBys) {
      finalQuery.orderByRaw(orderBys);
    }

    // Get total count and paginated data
    const totalRecords = (await knex(finalQuery.clone().as("count")).count())[0].count as number;
    const data = await finalQuery.offset(inputArgs.offset).limit(inputArgs.limit);

    return {
      data: data.map((row) => ({
        id: row.id,
        jobCode: row.code,
        jobFolderName: row.folderName,
        jobStatus: row.status,
        disbursementQuota: {
          localCurrency: row.currency,
          totalJobFee: row.totalJobFee,
          totalDisbursement: row.totalDisbursement,
          disbursementCapacity: row.disbursementCapacity,
          disbursementSpentPercentage: row.disbursementQuota,
        },
      })),
      totalRecords,
    };
  }

  // TODO: Applicant problem
  async createOneDisbursement(
    user: JwtPayload,
    inputArgs: CustomDisbursementCreateInput,
    inputAttachmentFile?: Promise<GraphQLFileUpload>,
  ) {
    const { jobCode, ...inputsWithoutJobCode } = inputArgs;
    const {
      Applicant,
      purpose,
      total,
      description,
      ClaimItems,
      localCurrency,
      internalJobCode,
      elRefCode,
    } = inputsWithoutJobCode;

    await this.checkClaimItems({ claimItems: ClaimItems, total, localCurrency });
    let jobInput: Prisma.JobCreateNestedOneWithoutDisbursementsInput;
    let engagementLetterInput: Pick<
      Prisma.DisbursementCreateInput,
      "EngagementLetterMic" | "elRefCode"
    >;

    switch (purpose) {
      case DisbursementPurpose.Client_Project:
        {
          if (description) {
            throw new BadRequestException("Client_Project should not contain Description");
          }
          const job = await this.jobService.getJobWithInclude(
            { code: jobCode },
            {
              JobMics: true,
              JobMembers: true,
            },
          );
          if (
            !this.utilsService.check.isFIN(user) &&
            !this.utilsService.check.isAdmin(user) &&
            !this.utilsService.check.isBVAdmin(user) &&
            !this.utilsService.check.isDisbursementMD(user) &&
            !this.utilsService.check.isJobMic(user, job.JobMics) &&
            !this.utilsService.check.isJobMember(user, job.JobMembers)
          ) {
            throw new ForbiddenException("You are not allow to connect this job");
          }
          jobInput = { connect: { code: jobCode } };
        }
        break;
      case DisbursementPurpose.EngagementLetter:
        {
          // get job to check if job exist
          const job = await this.jobService.getJobByElRefCode(elRefCode);
          if (job) {
            throw new ForbiddenException(
              `Engagement Letter: ${elRefCode} is already connected with job: ${job.code}`,
            );
          }
          const { engagementLetterByCode: engagementLetter } =
            await this.apiService.getEngagementLetterMic({
              code: elRefCode,
            });
          engagementLetterInput = {
            elRefCode,
            EngagementLetterMic: { connect: { email: engagementLetter.MIC.email } },
          };
        }
        break;
      case DisbursementPurpose.Internal_Project:
        {
          if (description) {
            throw new BadRequestException("Internal_Project should not contain Description");
          }
          const { getInternalJobCodeDropDownOptions } =
            await this.apiService.getInternalJobCodeDropDownOptions({
              email: Applicant,
              where: {
                jobCode: { equals: internalJobCode },
              },
            });

          if (!getInternalJobCodeDropDownOptions.length) {
            throw new ForbiddenException("You are not allow to connect this internal job");
          }
        }
        break;
      default:
        break;
    }

    const createAttachmentInput = inputAttachmentFile
      ? {
          Attachment: {
            create: await this.saveAttachment({
              inputAttachmentFile,
              applicant: Applicant,
            }),
          },
        }
      : {};

    const { status, DisbursementApprovals } =
      getCreateDisbursementApprovalsAndStatusInputFromPurpose(purpose);

    const claimItems =
      inputsWithoutJobCode.ClaimItems as Prisma.ClaimItemUncheckedCreateNestedManyWithoutDisbursementInput;

    return this.prismaService.disbursement.create({
      data: {
        ...inputsWithoutJobCode,
        ...engagementLetterInput,
        ...createAttachmentInput,
        status,
        total,
        Job: jobInput,
        ClaimItems: claimItems,
        CreatedBy: {
          connect: {
            email: user.email,
          },
        },
        DisbursementApprovals,
        Applicant: { connect: { email: Applicant } },
      },
      include: { Job: { include: { JobMics: true } }, EngagementLetterMic: true },
    });
  }

  async updateOneDisbursement(
    user: JwtPayload,
    whereArgs: DisbursementWhereUniqueInput,
    inputArgs?: CustomDisbursementUpdateInput,
    inputAttachmentFile?: Promise<GraphQLFileUpload>,
  ) {
    const originalDisbursement = await this.prismaService.disbursement.findUnique({
      where: whereArgs,
      include: {
        DisbursementApprovals: {
          orderBy: { createdAt: "desc" },
          take: 2,
        },
        ClaimItems: true,
      },
    });
    if (!originalDisbursement) {
      throw new NotFoundException();
    }

    checkPermission.updateOne({
      user,
      applicantEmail: originalDisbursement.applicantEmail,
      createdByUserEmail: originalDisbursement.createdByUserEmail,
      utilsService: this.utilsService,
    });

    // Only take the latest 2 DisbursementApprovals
    const firstStepApprovedSecondPending = !!originalDisbursement.DisbursementApprovals.every(
      ({ step, status }) => (step === "First" ? status === "Approved" : status === "Pending"),
    );

    if (
      originalDisbursement.status === DisbursementStatus.Approved ||
      originalDisbursement.status === DisbursementStatus.Settled ||
      firstStepApprovedSecondPending
    ) {
      throw new BadRequestException(
        "The disbursement is waiting for seconal approval, approved or settled. You are not allowed to update it.",
      );
    }

    let updateInput: Prisma.DisbursementUpdateInput = {};
    if (inputArgs) {
      const { jobCode, elRefCode, ...inputsWithoutJobCode } = inputArgs;

      const {
        purpose: { set: purpose },
        description,
        Applicant,
      } = inputsWithoutJobCode;

      // if there is job
      if (jobCode.set) {
        const job = await this.jobService.getJobWithInclude(
          { code: jobCode.set },
          {
            JobMics: true,
            JobMembers: true,
          },
        );

        if (
          !this.utilsService.check.isFIN(user) &&
          !this.utilsService.check.isAdmin(user) &&
          !this.utilsService.check.isBVAdmin(user) &&
          !this.utilsService.check.isDisbursementMD(user) &&
          !this.utilsService.check.isJobMic(user, job.JobMics) &&
          !this.utilsService.check.isJobMember(user, job.JobMembers)
        ) {
          throw new HttpException(
            "Forbidden: You are not allow to connect this job",
            HttpStatus.FORBIDDEN,
          );
        }
      }

      let jobInput: Prisma.JobUpdateOneWithoutDisbursementsNestedInput;
      let engagementLetterInput: Pick<
        Prisma.DisbursementUpdateInput,
        "EngagementLetterMic" | "elRefCode"
      >;

      switch (purpose) {
        case DisbursementPurpose.Client_Project:
          if (description) {
            throw new BadRequestException("Client_Project should not contain BD Description");
          }
          // connect job
          jobInput = { connect: { code: jobCode.set } };
          break;
        case DisbursementPurpose.EngagementLetter:
          {
            const { engagementLetterByCode: engagementLetter } =
              await this.apiService.getEngagementLetterMic({
                code: elRefCode.set,
              });
            engagementLetterInput = {
              elRefCode,
              EngagementLetterMic: { connect: { email: engagementLetter.MIC.email } },
            };
          }
          break;
        default:
          break;
      }

      // disconnect job
      if (
        purpose !== DisbursementPurpose.Client_Project &&
        originalDisbursement.jobId &&
        jobCode.set === ""
      ) {
        jobInput = { disconnect: true };
      }

      if (
        purpose !== DisbursementPurpose.EngagementLetter &&
        originalDisbursement.elRefCode &&
        elRefCode.set === ""
      ) {
        engagementLetterInput = { elRefCode: null, EngagementLetterMic: { disconnect: true } };
      }

      const claimItems =
        inputsWithoutJobCode.ClaimItems as Prisma.ClaimItemUncheckedUpdateManyWithoutDisbursementNestedInput;

      updateInput = {
        ...inputsWithoutJobCode,
        ...engagementLetterInput,
        ClaimItems: claimItems,
        Job: jobInput,
        Applicant: { connect: { email: Applicant.set } },
      };
    }
    if (inputAttachmentFile) {
      // TODO: Remove the old file
      const attachment = {
        upsert: {
          create: await this.saveAttachment({
            inputAttachmentFile,
            applicant: user.email,
          }),
          update: await this.saveAttachment({
            inputAttachmentFile,
            applicant: user.email,
          }),
        },
      };
      updateInput = { Attachment: attachment, ...updateInput };
    }

    if (originalDisbursement.status === DisbursementStatus.Staff_Amend) {
      const isMicFlow =
        inputArgs.purpose.set === DisbursementPurpose.Client_Project ||
        inputArgs.purpose.set === DisbursementPurpose.EngagementLetter;

      updateInput = {
        status: isMicFlow ? "Pending_Mic" : "Pending_Fin",
        DisbursementApprovals: {
          create: [
            {
              step: "First",
              type: isMicFlow ? "MIC" : "FIN",
            },
            {
              step: "Second",
              type: isMicFlow ? "FIN" : "MD",
            },
          ],
        },
        ...updateInput,
      };
    }

    const disbursementAfterUpdate = await this.prismaService.disbursement.update({
      where: whereArgs,
      data: updateInput,
      include: { ClaimItems: true },
    });

    const updateTotal = disbursementAfterUpdate.ClaimItems.map(
      ({ foreignAmount, exchangeRate }) => foreignAmount * exchangeRate,
    ).reduce((acc, currentVal) => acc + currentVal);

    return this.prismaService.disbursement.update({
      where: whereArgs,
      data: { total: round(updateTotal, 2) },
      include: this.disbursementInclude,
    });
  }

  async approve(user: JwtPayload, inputArgs: ApproveInput) {
    const { id, approve, remark, updatedAt } = inputArgs;
    const approval = await this.disbursementApprovalService.getDisbursementApprovalById(id);

    if (!approval) {
      throw new NotFoundException();
    }

    const { status, Disbursement: approvalDisbursement, disbursementId, type, step } = approval;

    if (!moment(approvalDisbursement.updatedAt).isSame(updatedAt)) {
      throw new BadRequestException("Someone has updated the form, please reload your browser");
    }

    if (status !== "Pending") {
      throw new BadRequestException("Not Pending");
    }

    switch (type) {
      case "MIC": {
        if (approvalDisbursement.purpose === DisbursementPurpose.EngagementLetter) {
          if (approvalDisbursement.EngagementLetterMic.email !== user.email) {
            throw new HttpException("Forbidden", HttpStatus.FORBIDDEN);
          }
          break;
        }

        const job = await this.jobService.getJobWithInclude(
          { id: approvalDisbursement.jobId },
          {
            JobMics: true,
          },
        );

        if (!this.utilsService.check.isJobMic(user, job.JobMics)) {
          throw new HttpException("Forbidden", HttpStatus.FORBIDDEN);
        }
        break;
      }
      case "FIN": {
        if (!this.utilsService.check.isFIN(user)) {
          throw new HttpException("Forbidden", HttpStatus.FORBIDDEN);
        }
        if (
          step !== "First" &&
          (await this.disbursementApprovalService.checkPendingFirstApprovalExist(disbursementId))
        ) {
          throw new BadRequestException("First approval is still pending");
        }
        break;
      }
      case "MD": {
        if (!this.utilsService.check.isDisbursementMD(user)) {
          throw new HttpException("You are not MD", HttpStatus.FORBIDDEN);
        }
        if (await this.disbursementApprovalService.checkPendingFirstApprovalExist(disbursementId)) {
          throw new BadRequestException("First approval is still pending");
        }
        break;
      }
      default:
        break;
    }

    let updateStatus: DisbursementStatus;

    if (approve) {
      if (step === "First") {
        updateStatus =
          type === "MIC" ? DisbursementStatus.Pending_Fin : DisbursementStatus.Pending_MD;
      } else {
        updateStatus = DisbursementStatus.Approved;
      }
    } else {
      updateStatus = DisbursementStatus.Staff_Amend;
    }

    return this.prismaService.disbursement.update({
      data: {
        DisbursementApprovals: {
          update: {
            data: {
              approvedAt: new Date(),
              Approver: { connect: { email: user.email } },
              status: approve ? ApprovalStatus.Approved : ApprovalStatus.Rejected,
              remark,
            },
            where: { id },
          },
        },
        status: updateStatus,
      },
      where: {
        id: disbursementId,
      },
      include: this.disbursementInclude,
    });
  }

  async settle(user: JwtPayload, inputArgs: SettleInput) {
    if (!this.utilsService.check.isFIN(user)) {
      throw new HttpException("Forbidden", HttpStatus.FORBIDDEN);
    }

    const { id, settle } = inputArgs;
    const disbursement = await this.prismaService.disbursement.findUnique({
      where: { id },
    });

    if (!disbursement) {
      throw new NotFoundException();
    }

    if (disbursement.status !== "Approved") {
      throw new BadRequestException("Disbursement has not been approved!");
    }

    return this.prismaService.disbursement.update({
      data: {
        status: settle ? "Settled" : "Approved",
      },
      where: { id },
      include: this.disbursementInclude,
    });
  }

  async updateEngagementLetterDisbursementsToJobDisbursements(elRefCode: string, jobId: string) {
    return this.prismaService.disbursement.updateMany({
      where: { elRefCode },
      data: {
        purpose: DisbursementPurpose.Client_Project,
        elRefCode: null,
        engagementLetterMicId: null,
        jobId,
      },
    });
  }

  // uber
  async isInternalJobCodeValid(expenseCode: string) {
    return this.uberConfig.internalJobCodes.includes(expenseCode);
  }
}
