import { Injectable } from "@nestjs/common";
import { Job } from "@prisma/client";
import { PrismaService } from "../../prisma/prisma.service.js";
import { ExpenseCode } from "../types/expense-codes.type.js";

@Injectable()
export class UberJobExpenseCodeService {
  // eslint-disable-next-line no-useless-constructor, no-empty-function
  constructor(private readonly prismaService: PrismaService) {}

  async removeExpenseCodesByJobCode(jobCode: string) {
    return this.prismaService.uberJobExpenseCode.deleteMany({
      where: {
        code: jobCode,
      },
    });
  }

  /**
   * Upserts a job expense code record.
   *
   * If a job is provided:
   * - The expense code will be connected to that job
   * - The job code must match the expense code
   *
   * If no job is provided:
   * - The expense code is treated as an internal job expense code
   * - No connection to a job will be created
   */
  async upsertJobExpenseCode(expenseCode: ExpenseCode, job?: Job) {
    const { code, description, employeeEmails } = expenseCode;

    if (job && job.code !== code) {
      throw new Error("Job code and expense code do not match");
    }

    const connectMembers = employeeEmails.split(",").map((email) => ({ email }));
    const data = {
      code,
      name: description,
      members: {
        connect: connectMembers,
      },
      ...(job && {
        Job: {
          connect: {
            code: job.code,
          },
        },
      }),
    };

    return this.prismaService.uberJobExpenseCode.upsert({
      where: {
        code,
      },
      create: data,
      update: data,
    });
  }

  async getAllExpenseCodesWithMembers() {
    return this.prismaService.uberJobExpenseCode.findMany({
      include: {
        members: true,
      },
    });
  }
}
