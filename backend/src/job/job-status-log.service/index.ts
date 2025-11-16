import { Injectable } from "@nestjs/common";
import { JobStatus } from "@prisma/client";
import { PrismaService } from "../../prisma/prisma.service.js";

@Injectable()
export class JobStatusLogService {
  // eslint-disable-next-line no-useless-constructor, no-empty-function
  constructor(private readonly prismaService: PrismaService) {}

  async createJobStatusLog(jobId: string, status: JobStatus) {
    await this.prismaService.jobStatusLog.create({
      data: { jobId, status },
    });
  }
}
