import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service.js";

@Injectable()
export class DisbursementExpenseService {
  // eslint-disable-next-line no-useless-constructor, no-empty-function
  constructor(private readonly prismaService: PrismaService) {}

  async getAllDisbursementExpenses() {
    const res = this.prismaService.disbursementExpense.findMany();
    return res;
  }
}
