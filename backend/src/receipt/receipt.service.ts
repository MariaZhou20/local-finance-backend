import { JwtPayload } from "@avista/jwt-common";
import { Injectable, NotImplementedException } from "@nestjs/common";
import { BillingRequestStatus } from "@prisma/client";
import moment from "moment";
import {
  CustomReceiptCreateInput,
  CustomReceiptUpdateInput,
  GetTableArgs,
} from "../graphql-definition.js";
import { PrismaService } from "../prisma/prisma.service.js";
import { TableResult } from "../utils/types.js";
import { KnexReceiptTable } from "./utils/knex.js";

@Injectable()
export class ReceiptService {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(private readonly prismaService: PrismaService) {}
  /* eslint-enable */

  async getReceiptsTable(inputArgs: GetTableArgs): Promise<TableResult<KnexReceiptTable>> {
    const { limit, offset, globalSearch, sortBy } = inputArgs;
    const selectedFields = [
      "r.id",
      "r.receiptNo",
      "r.date",
      "r.createdByUserEmail",
      "r.createdAt",
      "r.updatedAt",
      "r.amount",
      "j.code",
      "j.currency",
      "b.invoiceNo",
    ];

    const query = this.prismaService.knex
      .select(selectedFields)
      .from("Receipt as r")
      .leftJoin("BillingRequest as b", "b.id", "=", "r.billingRequestId")
      .leftJoin("Job as j", "j.id", "=", "b.jobId");

    query.where(function whereQuery() {
      if (globalSearch) {
        selectedFields.forEach((field) => {
          const customField = `"${field}"`.replace(".", `"."`);
          this.orWhereRaw(`${customField}::text ILIKE '%${globalSearch}%'`);
        });
      }
    });

    if (sortBy && sortBy.length > 0) {
      query.orderBy(sortBy[0].id, sortBy[0].desc ? "desc" : "asc");
    } else {
      query.orderBy("r.receiptNo", "desc");
    }

    const totalRecords = (await this.prismaService.knex(query.clone().as("table")).count())[0]
      .count as number;
    const data = await query.offset(offset).limit(limit);
    return { data, totalRecords };
  }

  async receipt(id: string) {
    return this.prismaService.receipt.findUnique({
      where: {
        id,
      },
      include: {
        BillingRequest: true,
      },
    });
  }

  private genReceiptNo = async () => {
    const receipts = await this.prismaService.receipt.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
    let newNo = 1;
    if (receipts.length > 0) {
      const firstReceipts = receipts[0];
      const { receiptNo } = firstReceipts;
      const lastNo = parseInt(receiptNo.split("-")[2], 10);
      if (!Number.isNaN(lastNo)) {
        newNo = lastNo + 1;
      }
    }

    const newReceiptNo = `REC-${moment(new Date()).format("YYMMDD")}-${newNo}`;
    return newReceiptNo;
  };

  async createReceipt(user: JwtPayload, inputArgs: CustomReceiptCreateInput) {
    const receiptNo = await this.genReceiptNo();

    const { invoiceNo, amount, ...rest } = inputArgs;

    // check if amount is valid
    const billingRequest = await this.prismaService.billingRequest.findUnique({
      where: {
        invoiceNo,
      },
    });
    if (amount < 0 || amount > billingRequest.outstandingAmount!) {
      throw new NotImplementedException(
        "Amount should be positive and less then outstanding amount",
      );
    }

    return this.prismaService.receipt.create({
      data: {
        ...rest,
        CreatedBy: {
          connect: {
            email: user.email,
          },
        },
        receiptNo,
        amount,
        BillingRequest: {
          connect: {
            invoiceNo,
          },
        },
      },
      include: { BillingRequest: true },
    });
  }

  async updateReceipt(user: JwtPayload, id: string, inputArgs: CustomReceiptUpdateInput) {
    const { amount, ...inputWithoutInvoice } = inputArgs;

    // update outstanding amount
    const oldReceipt = await this.prismaService.receipt.findUnique({
      where: {
        id,
      },
      include: {
        BillingRequest: true,
      },
    });

    const maxAmount = oldReceipt.amount + oldReceipt.BillingRequest.outstandingAmount;

    if (amount > maxAmount || amount <= 0) {
      throw new NotImplementedException(
        "Amount should be in less than or equals to the sum of outstanding amount + previous amount",
      );
    }

    return this.prismaService.receipt.update({
      where: {
        id,
      },
      data: { ...inputWithoutInvoice, amount },
      include: { BillingRequest: true },
    });
  }

  async invoices() {
    return this.prismaService.billingRequest.findMany({
      where: {
        status: {
          equals: BillingRequestStatus.Approved,
        },
      },
      include: {
        Job: true,
        BillingRecord: true,
      },
    });
  }
}
