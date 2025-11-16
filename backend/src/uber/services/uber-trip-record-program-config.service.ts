import { Injectable } from "@nestjs/common";
import { CustomCreateUberTripRecordProgramConfigInput } from "../../graphql-definition.js";
import { PrismaService } from "../../prisma/prisma.service.js";

@Injectable()
export class UberTripRecordProgramConfigService {
  // eslint-disable-next-line no-useless-constructor, no-empty-function
  constructor(private readonly prismaService: PrismaService) {}

  async getConfigs() {
    return this.prismaService.uberTripRecordProgramConfig.findMany({
      include: {
        disbursementExpense: true,
      },
    });
  }

  async getConfig(program: string) {
    return this.prismaService.uberTripRecordProgramConfig.findUnique({
      where: {
        name: program,
      },
      include: {
        disbursementExpense: true,
      },
    });
  }

  async createConfig(input: CustomCreateUberTripRecordProgramConfigInput) {
    return this.prismaService.uberTripRecordProgramConfig.create({
      data: {
        name: input.name,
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
