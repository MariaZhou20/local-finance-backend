import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service.js";
import { CreateDidiTripRecordRuleConfigInput } from "../../graphql-definition.js";

@Injectable()
export class DidiTripRecordRuleConfigService {
  constructor(private readonly prismaService: PrismaService) {}

  async getConfigs() {
    return this.prismaService.didiTripRecordRuleConfig.findMany({
      include: {
        disbursementExpense: true,
      },
    });
  }

  async getConfig(ruleName: string) {
    return this.prismaService.didiTripRecordRuleConfig.findUnique({
      where: {
        ruleName,
      },
      include: {
        disbursementExpense: true,
      },
    });
  }

  async createConfig(input: CreateDidiTripRecordRuleConfigInput) {
    return this.prismaService.didiTripRecordRuleConfig.create({
      data: {
        ruleName: input.ruleName,
        disbursementExpense: {
          connect: {
            code: input.disbursementExpenseCode,
          },
        },
        disbursementPurpose: input.disbursementPurpose,
        disbursementDescription: input.disbursementDescription,
      },
      include: {
        disbursementExpense: true,
      },
    });
  }
}
