import { JwtPayload } from "@avista/jwt-common";
import { Injectable, NotFoundException } from "@nestjs/common";
import { Knex } from "knex";
import {
  BillingRecordUpdateInput,
  BillingRecordWhereUniqueInput,
  GetTableArgs,
} from "../graphql-definition.js";
import { PrismaService } from "../prisma/prisma.service.js";
import { TableResult } from "../utils/types.js";
import { UtilsService } from "../utils/utils.service.js";
import { KnexBillingRecordTable } from "./utils/knex.js";

@Injectable()
export class BillingRecordService {
  /* eslint-disable no-useless-constructor,no-empty-function */
  constructor(
    private readonly prismaService: PrismaService,
    private readonly utilsService: UtilsService,
  ) {}
  /* eslint-enable */

  async billingRecord(whereArgs: BillingRecordWhereUniqueInput) {
    const result = await this.prismaService.billingRecord.findUnique({
      where: whereArgs,
      include: {
        BillingRequest: {
          include: {
            Job: { include: { JobMembers: true, JobMics: true } },
            JobFees: { orderBy: { billingStage: "asc" } },
          },
        },
        InvoicePdfFile: true,
        InvoiceExcelFile: true,
      },
    });

    if (!result) {
      throw new NotFoundException();
    }

    return result;
  }

  async getBillingRecordTable(
    user: JwtPayload,
    inputArgs: GetTableArgs,
  ): Promise<TableResult<KnexBillingRecordTable>> {
    const { limit, offset, filters, globalSearch, sortBy } = inputArgs;
    const subQuerySelectedFields: (string | Knex.Raw<any>)[] = [
      "brec.id",
      this.prismaService.knex.ref("brec.code").as("billingRecordCode"),
      "brec.status",
      "breq.invoiceNo",
      "brec.createdAt",
      this.prismaService.knex.ref("j.id").as("jobId"),
      "j.code",
      "j.currency",
      "breq.amount",
      "breq.outstandingAmount",
      "brec.updatedAt",
      "jf.billingStage",
    ];

    const subQuery = this.prismaService.knex
      .select(subQuerySelectedFields)
      .from("BillingRecord as brec")
      .leftJoin("BillingRequest as breq", "brec.billingRequestId", "=", "breq.id")
      .leftJoin("Job as j", "j.id", "=", "breq.jobId")
      .leftJoin("JobFee as jf", "jf.billingRequestId", "=", "breq.id")
      .groupBy("breq.id", "j.currency", "brec.id", "j.id", "jf.billingStage")
      .as("sub");

    // TODO: should check permission in resolver
    if (
      !this.utilsService.check.isFIN(user) &&
      !this.utilsService.check.isAdmin(user) &&
      !this.utilsService.check.isBVAdmin(user) &&
      !this.utilsService.check.isMD(user)
    ) {
      subQuery
        .leftJoin("JobMic as jmic", "jmic.jobId", "=", "j.id")
        .leftJoin("JobMember as jmb", "jmb.jobId", "=", "j.id")
        .where(function isMemberOrMicEmail() {
          this.where({ "jmb.email": user.email }).orWhere({ "jmic.email": user.email });
        });
    }

    const selectedFields: (string | Knex.Raw<any>)[] = [
      "sub.id",
      "sub.billingRecordCode",
      "sub.jobId",
      "sub.status",
      "sub.invoiceNo",
      "sub.createdAt",
      "sub.code",
      "sub.currency",
      "sub.amount",
      "sub.outstandingAmount",
      "sub.updatedAt",
    ];

    const query = this.prismaService.knex
      .select(
        selectedFields.concat(
          this.prismaService.knex.raw(`ARRAY_AGG("sub"."billingStage") as "billingStages"`),
        ),
      )
      .from(subQuery)
      .groupBy<unknown>(selectedFields);

    const ambiguousField = ["id", "status", "createdAt", "updatedAt"];

    query.where(function isMatchSearch() {
      if (globalSearch) {
        selectedFields.forEach((field) => {
          const customField = `"${field}"`.replace(".", `"."`);
          this.orWhereRaw(`${customField}::text ILIKE '%${globalSearch}%'`);
        });
      } else if (filters && filters.length > 0) {
        filters.forEach((filter) => {
          const field = ambiguousField.includes(filter.id)
            ? `"sub"."${filter.id}"`
            : `"${filter.id}"`;
          this.andWhereRaw(`${field}::text ILIKE '%${filter.value}%'`);
        });
      }
    });

    if (sortBy?.length > 0) {
      query.orderBy(sortBy[0].id, sortBy[0].desc ? "desc" : "asc");
    }

    const totalRecords = (await this.prismaService.knex(query.clone().as("table")).count())[0]
      .count as number;
    const data = await query.offset(offset).limit(limit);
    return { data, totalRecords };
  }

  async updateOneBillingRecord(
    whereArgs: BillingRecordWhereUniqueInput,
    inputArgs: BillingRecordUpdateInput,
  ) {
    return this.prismaService.billingRecord.update({
      where: whereArgs,
      include: { BillingRequest: true },
      data: inputArgs,
    });
  }
}
