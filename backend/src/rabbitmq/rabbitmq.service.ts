import { LoggerDecorator } from "@avista/nestjs-flow-logger";
import { AirPatternName, AirPatternPayload, RabbitMQClient } from "@avista/nestjs-rabbitmq";
import { Injectable } from "@nestjs/common";
import { Job } from "@prisma/client";
import { DecorateAll } from "decorate-all";
import { CreateNotificationArgs } from "../api/generated/resource-sdk.js";
import { PrismaService } from "../prisma/prisma.service.js";
import { JobType as PMGraphqlJobType } from "../graphql-definition.js";

@DecorateAll(LoggerDecorator())
@Injectable()
export class RabbitMQService {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private readonly rabbitMQClient: RabbitMQClient,
    private readonly prismaService: PrismaService,
  ) {}
  /* eslint-enable */

  createdJob(job: Job) {
    this.rabbitMQClient.emit<void, AirPatternPayload["pmJobCreated"]>(AirPatternName.pmJobCreated, {
      jobId: job.id,
      jobType: job.type as PMGraphqlJobType,
      engagementPartyCode: job.engagementPartyCode,
      code: job.code,
      elRefCode: job.elRefCode,
      folderName: job.folderName,
      // FIXME: added in AIMP-develop branch, but not used currently
      primaryJobMicEmail: "",
      updatedByUserEmail: job.updatedByUserEmail,
    });
  }

  jobMemberUpdated(pmJobMemberUpdated: AirPatternPayload["pmJobMemberUpdated"]) {
    this.rabbitMQClient.emit<void, AirPatternPayload["pmJobMemberUpdated"]>(
      AirPatternName.pmJobMemberUpdated,
      pmJobMemberUpdated,
    );
  }

  jobEnd({ elRefCode, jobCode }: AirPatternPayload["pmJobEnd"]) {
    this.rabbitMQClient.emit<void, AirPatternPayload["pmJobEnd"]>(AirPatternName.pmJobEnd, {
      elRefCode,
      jobCode,
    });
  }

  createNotification(notification: CreateNotificationArgs) {
    this.rabbitMQClient.emit<void, AirPatternPayload["resourceCreateNotification"]>(
      AirPatternName.resourceCreateNotification,
      notification,
    );
  }
}
