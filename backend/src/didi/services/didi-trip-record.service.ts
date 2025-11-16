import { Inject, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { DidiTripRecordStatus, Prisma } from "@prisma/client";
import moment from "moment";
import { JwtPayload } from "@avista/jwt-common";
import { TeamRole } from "@avista/jwt-common/resource-graphql.js";
import { WINSTON_MODULE_PROVIDER, WinstonLogger } from "@avista/nestjs-logger";
import { GetTableArgs, QueryMode, SortOrder } from "../../graphql-definition.js";
import { TableResult } from "../../utils/types.js";
import { PrismaService } from "../../prisma/prisma.service.js";
import { DidiApiService } from "./didi-api.service.js";
import { convertDidiOrderDetailToDidiTripRecordRaw } from "../utils/didi-trip-record-converter.utils.js";
import { KnexDidiTripRecordTable } from "../utils/knex.js";

@Injectable()
export class DidiTripRecordService {
  private readonly requireLevelMap: Record<string, string> = {
    "100": "舒适型",
    "200": "行政级",
    "400": "六座商务",
    "600": "普通快车",
    "900": "优享快车",
    "1000": "豪华车",
    "1100": "企业出租车",
    "2000": "优选出租车",
    "40600": "滴滴特价",
  };

  private getRequireLevelDescription(requireLevel: string | null): string {
    if (!requireLevel) {
      return "";
    }
    return this.requireLevelMap[requireLevel] || requireLevel;
  }

  constructor(
    private readonly didiApiService: DidiApiService,
    private readonly prismaService: PrismaService,
    private readonly configService: ConfigService,
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: WinstonLogger,
  ) {}

  async downloadTripRecordsAndSaveToDatabase(
    numOfDays: number = 1,
    skipDays: number = 1,
  ): Promise<boolean> {
    try {
      this.logger.info(
        `Downloading didi trip records for ${numOfDays} days, skipping ${skipDays} days`,
      );

      const endDate = new Date();
      endDate.setDate(endDate.getDate() - skipDays);
      const startDate = new Date(endDate);
      startDate.setDate(startDate.getDate() - numOfDays);

      const startDateStr = startDate.toISOString().split("T")[0];
      const endDateStr = endDate.toISOString().split("T")[0];

      this.logger.info(`get order list from ${startDateStr} to ${endDateStr}`);

      const responseLists = await this.didiApiService.getDidiOrderList(startDateStr, endDateStr);
      // const responseLists = await this.didiApiService.getDidiOrderList("2025-09-10", "2025-09-16");

      if (!responseLists || responseLists.errno !== 0) {
        this.logger.error(`get order list failed: ${JSON.stringify(responseLists)}`);
        return false;
      }

      const tripRecords = responseLists.data?.records || [];
      this.logger.info(`get ${responseLists.data.total} trip records`);

      const orderIds = tripRecords.map((record) => record.order_id).filter(Boolean);
      this.logger.info(`get ${orderIds.length} order ids`);

      const savePromises = orderIds.map((orderId) => this.saveDidiTripRecord(orderId));

      await Promise.all(savePromises);
      this.logger.info(`save ${tripRecords.length} trip records successfully`);
      return true;
    } catch (error) {
      this.logger.silly(`download didi trip records failed: ${error}`);
      return false;
    }
  }

  private async saveDidiTripRecord(orderId: any): Promise<void> {
    try {
      const existingTripRecord = await this.prismaService.didiTripRecordRaw.findUnique({
        where: { orderId },
      });

      if (existingTripRecord) {
        this.logger.warn(`trip record ${orderId} already exists`);
        return;
      }

      const orderDetailResponse = await this.didiApiService.getDidiOrderInfo(orderId);
      if (!orderDetailResponse || orderDetailResponse.errno !== 0) {
        this.logger.error(`get order detail failed: ${JSON.stringify(orderDetailResponse)}`);
        return;
      }

      const orderDetailData = orderDetailResponse.data;

      await this.prismaService.didiTripRecord.create({
        data: {
          tripRecordCode: this.generateTripRecordCode(
            orderDetailData.create_time,
            orderDetailData.order_id,
          ),
          applicantEmail: await this.getApplicantEmailByMemberId(orderDetailData.member_id),
          status: DidiTripRecordStatus.Pending,
          remark: orderDetailData?.remark || "",
          DidiTripRecordRaw: {
            create: convertDidiOrderDetailToDidiTripRecordRaw(orderDetailData),
          },
        },
      });
    } catch (error) {
      this.logger.error(`save trip record detail failed for orderId ${orderId}: ${error}`);
      throw error;
    }
  }

  private generateTripRecordCode(createTime: string, orderId: string): string {
    const formattedRequestDateLocal = moment(createTime).format("YYYYMMDD");
    return `${formattedRequestDateLocal}-${orderId}`;
  }

  private async getApplicantEmailByMemberId(memberId: number): Promise<string> {
    const didiMember = await this.prismaService.didiMember.findFirst({
      where: { memberId: memberId.toString() },
      include: {
        user: {
          select: {
            email: true,
          },
        },
      },
    });

    return didiMember?.user?.email;
  }

  async getTripRecords(user: JwtPayload, tripRecordCodes: string[]) {
    const isFIN = user.teamRoles[TeamRole.Accounting];
    const isAdmin = user.teamRoles[TeamRole.Administration];
    return this.prismaService.didiTripRecord.findMany({
      where: {
        tripRecordCode: { in: tripRecordCodes },
        ...(isFIN || isAdmin ? {} : { applicantEmail: user.email }),
      },
      include: { DidiTripRecordRaw: true },
    });
  }

  async getDidiTripRecordTable(
    user: JwtPayload,
    inputArgs: GetTableArgs,
  ): Promise<TableResult<KnexDidiTripRecordTable>> {
    const isFin = user.teamRoles[TeamRole.Accounting];
    const isAdmin = user.teamRoles[TeamRole.Administration];

    const where: Prisma.DidiTripRecordWhereInput = {
      ...(isFin || isAdmin ? {} : { applicantEmail: user.email }),
      ...(inputArgs.globalSearch
        ? {
            OR: [
              {
                DidiTripRecordRaw: {
                  remark: { contains: inputArgs.globalSearch, mode: QueryMode.insensitive },
                },
              },
              {
                tripRecordCode: { contains: inputArgs.globalSearch, mode: QueryMode.insensitive },
              },
              {
                applicantEmail: { contains: inputArgs.globalSearch, mode: QueryMode.insensitive },
              },
              {
                DidiTripRecordRaw: {
                  DidiJobBudgetCenter: {
                    Job: {
                      code: { contains: inputArgs.globalSearch, mode: QueryMode.insensitive },
                    },
                  },
                },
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
                case "passengerName": {
                  return {
                    DidiTripRecordRaw: {
                      passengerName: { contains: filter.value, mode: QueryMode.insensitive },
                    },
                  };
                }
                case "createTime": {
                  const parsed = JSON.parse(filter.value);
                  if (!parsed.from || !parsed.to) {
                    return null;
                  }
                  return {
                    DidiTripRecordRaw: {
                      createTime: {
                        gte: parsed.from,
                        lte: parsed.to,
                      },
                    },
                  };
                }
                case "status": {
                  return { status: { equals: DidiTripRecordStatus[filter.value] } };
                }
                case "remark": {
                  return { remark: { contains: filter.value, mode: QueryMode.insensitive } };
                }
                case "cityName": {
                  return {
                    DidiTripRecordRaw: {
                      cityName: { contains: filter.value, mode: QueryMode.insensitive },
                    },
                  };
                }
                case "useCarType": {
                  return {
                    DidiTripRecordRaw: {
                      useCarType: { contains: filter.value, mode: QueryMode.insensitive },
                    },
                  };
                }
                case "rule_name": {
                  return {
                    DidiTripRecordRaw: {
                      rule_name: { contains: filter.value, mode: QueryMode.insensitive },
                    },
                  };
                }
                case "purpose": {
                  return {
                    DisbursementClaimItem: {
                      Disbursement: {
                        purpose: { equals: filter.value as any },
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
      ? [{ DidiTripRecordRaw: { createTime: SortOrder.desc } }]
      : inputArgs.sortBy.map((sort) => {
          switch (sort.id) {
            case "tripRecordCode": {
              return {
                tripRecordCode: sort.desc ? SortOrder.desc : SortOrder.asc,
              };
            }
            case "jobCode": {
              return {
                DidiTripRecordRaw: {
                  DidiJobBudgetCenter: {
                    Job: {
                      code: sort.desc ? SortOrder.desc : SortOrder.asc,
                    },
                  },
                },
              };
            }
            case "applicantEmail": {
              return {
                applicantEmail: sort.desc ? SortOrder.desc : SortOrder.asc,
              };
            }
            case "createTime": {
              return {
                DidiTripRecordRaw: { createTime: sort.desc ? SortOrder.desc : SortOrder.asc },
              };
            }
            case "status": {
              return { status: sort.desc ? SortOrder.desc : SortOrder.asc };
            }

            case "remark": {
              return { remark: sort.desc ? SortOrder.desc : SortOrder.asc };
            }
            case "actualPrice": {
              return {
                DidiTripRecordRaw: { actualPrice: sort.desc ? SortOrder.desc : SortOrder.asc },
              };
            }
            case "requireLevel": {
              return {
                DidiTripRecordRaw: { requireLevel: sort.desc ? SortOrder.desc : SortOrder.asc },
              };
            }
            case "purpose": {
              return {
                DisbursementClaimItem: {
                  Disbursement: { purpose: sort.desc ? SortOrder.desc : SortOrder.asc },
                },
              };
            }
            case "disbursement": {
              return {
                DisbursementClaimItem: {
                  Disbursement: { refNo: sort.desc ? SortOrder.desc : SortOrder.asc },
                },
              };
            }
            default: {
              return null;
            }
          }
        });

    const [totalRecords, data] = await Promise.all([
      this.prismaService.didiTripRecord.count({ where }),
      this.prismaService.didiTripRecord.findMany({
        where,
        include: {
          DidiTripRecordRaw: true,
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
      data: data.map<KnexDidiTripRecordTable>((row) => ({
        id: row.id,
        tripRecordCode: row.tripRecordCode,
        applicantEmail: row.applicantEmail,
        jobCode: row.DisbursementClaimItem?.Disbursement?.Job?.code || null,
        disbursement: row.DisbursementClaimItem
          ? {
              id: row.DisbursementClaimItem.Disbursement.id,
              refNo: row.DisbursementClaimItem.Disbursement.refNo.toString(),
            }
          : null,
        status: row.status,
        remark: row.remark,
        createTime: row.DidiTripRecordRaw.createTime,
        requireLevel: this.getRequireLevelDescription(row.DidiTripRecordRaw.requireLevel),
        actualStartName: row.DidiTripRecordRaw.actualStartName,
        actualEndName: row.DidiTripRecordRaw.actualEndName,
        normalDistance: row.DidiTripRecordRaw.normalDistance,
        actualPrice: row.DidiTripRecordRaw.actualPrice,
        cityName: row.DidiTripRecordRaw.cityName,
        rule_name: row.DidiTripRecordRaw.rule_name,
        isInvoice: row.DidiTripRecordRaw.isInvoice,
        purpose: row.DisbursementClaimItem?.Disbursement?.purpose,
      })),
      totalRecords,
    };
  }
}
