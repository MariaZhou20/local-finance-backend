import { AirPatternName, AirPatternPayload, User } from "@avista/nestjs-rabbitmq";
import { Controller } from "@nestjs/common";
import { EventPattern } from "@nestjs/microservices";
import { PrismaService } from "../prisma/prisma.service.js";
import { UserService } from "../user/user.services.js";

@Controller("rabbitmq")
export class RabbitMQController {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private readonly userService: UserService,
    private readonly prismaService: PrismaService,
  ) {}
  /* eslint-enable */

  @EventPattern(AirPatternName.resourceUpdatedUser)
  async resourceUpdatedUser(user: AirPatternPayload["resourceUpdatedUser"]) {
    const { code, email, id, name, Positions, employmentStatus } = user as User;
    const { level, hourlyRate } = Positions.reduce(
      (acc, curr) => (curr.hourlyRate > acc.hourlyRate ? curr : acc),
      { hourlyRate: 0, level: 10 },
    );

    this.userService.asyncUpsertUser({
      code,
      email,
      id,
      name,
      hourlyRate,
      employmentStatus,
      positionLevel: level,
    });
  }

  @EventPattern(AirPatternName.engagementLetterUpdated)
  async engagementLetterUpdatedMic(engagementLetter: AirPatternPayload["engagementLetterUpdated"]) {
    const { code, micEmail } = engagementLetter;

    const disbursement = await this.prismaService.disbursement.findFirst({
      where: { elRefCode: code },
    });

    if (!disbursement) {
      return;
    }

    this.prismaService.disbursement.update({
      data: {
        EngagementLetterMic: {
          connect: {
            email: micEmail,
          },
        },
      },
      where: { id: disbursement.id },
    });
  }
}
