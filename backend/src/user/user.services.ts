import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service.js";
import { UserInput } from "./user.module.js";

@Injectable()
export class UserService {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(private readonly prismaService: PrismaService) {}
  /* eslint-enable */

  async asyncUpsertUser(userInput: UserInput) {
    const { id, ...restUserInput } = userInput;
    return this.prismaService.user.upsert({
      create: {
        ...restUserInput,
        id,
      },
      update: {
        ...restUserInput,
      },
      where: {
        id,
      },
    });
  }

  async asyncGetUserHourlyRate(userUnique: Prisma.UserWhereUniqueInput) {
    return this.prismaService.user.findUnique({
      where: userUnique,
      select: {
        hourlyRate: true,
      },
    });
  }

  async asyncGetUserBasicInfosByEmails(emails: string[]) {
    return this.prismaService.user.findMany({
      where: {
        email: {
          in: emails,
        },
      },
      select: {
        name: true,
        email: true,
        id: true,
        code: true,
      },
    });
  }

  async asyncGetAllUsers(select?: Prisma.UserSelect) {
    return this.prismaService.user.findMany({
      select,
    });
  }

  async asyncGetActiveUsers(where?: Pick<Prisma.UserWhereInput, "positionLevel" | "name">) {
    return this.prismaService.user.findMany({
      where: {
        ...where,
        employmentStatus: {
          not: "Terminated",
        },
      },
    });
  }

  async asyncIsUniqueUserActive(email: string) {
    const user = await this.prismaService.user.findUnique({ where: { email } });
    if (!user || user?.employmentStatus === "Terminated") {
      return false;
    }
    return true;
  }
}
