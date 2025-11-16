import { Injectable } from "@nestjs/common";
import {
  BvJobReportSignOffWhereUniqueInput,
  CpvJobReportSignOffWhereUniqueInput,
  CustomBvJobReportSignOffUpsertInput,
  CustomCpvJobReportSignOffUpsertInput,
  CustomFaJobReportSignOffUpsertInput,
  CustomIcJobReportSignOffUpsertInput,
  CustomJobClosingCreateInput,
  CustomJobClosingUpdateInput,
  FaJobReportSignOffWhereUniqueInput,
  IcJobReportSignOffWhereUniqueInput,
  JobType,
} from "../../graphql-definition.js";
import { PrismaService } from "../../prisma/prisma.service.js";

@Injectable()
export class JobReportSignOffService {
  /* eslint-disable-next-line no-useless-constructor, no-empty-function */
  constructor(private readonly prismaService: PrismaService) {}
  /* eslint-enable */

  jobTypeTojobRegionAndJobTeam = (jobType: JobType): { jobRegion: string; jobTeam: string } => {
    const jobRegion = jobType.split("_")[0];
    const jobTeam = jobType.split("_")[1];
    return { jobRegion, jobTeam };
  };

  async getBvJobReportSignOffByJobId(jobId: BvJobReportSignOffWhereUniqueInput["jobId"]) {
    return this.prismaService.bvJobReportSignOff.findUnique({
      where: {
        jobId,
      },
    });
  }

  async upsertBvJobReportSignOffByJobId(
    jobId: BvJobReportSignOffWhereUniqueInput["jobId"],
    data: CustomBvJobReportSignOffUpsertInput,
  ) {
    return this.prismaService.bvJobReportSignOff.upsert({
      where: {
        jobId,
      },
      update: data,
      create: {
        ...data,
        Job: {
          connect: {
            id: jobId,
          },
        },
      },
    });
  }

  async getCpvJobReportSignOffByJobId(jobId: CpvJobReportSignOffWhereUniqueInput["jobId"]) {
    return this.prismaService.cpvJobReportSignOff.findUnique({
      where: {
        jobId,
      },
    });
  }

  async upsertCpvJobReportSignOffByJobId(
    jobId: CpvJobReportSignOffWhereUniqueInput["jobId"],
    data: CustomCpvJobReportSignOffUpsertInput,
  ) {
    return this.prismaService.cpvJobReportSignOff.upsert({
      where: {
        jobId,
      },
      update: data,
      create: {
        ...data,
        Job: {
          connect: {
            id: jobId,
          },
        },
      },
    });
  }

  async getIcJobReportSignOffByJobId(jobId: IcJobReportSignOffWhereUniqueInput["jobId"]) {
    return this.prismaService.icJobReportSignOff.findUnique({
      where: {
        jobId,
      },
    });
  }

  async upsertIcJobReportSignOffByJobId(
    jobId: IcJobReportSignOffWhereUniqueInput["jobId"],
    data: CustomIcJobReportSignOffUpsertInput,
  ) {
    return this.prismaService.icJobReportSignOff.upsert({
      where: {
        jobId,
      },
      update: data,
      create: {
        ...data,
        Job: {
          connect: {
            id: jobId,
          },
        },
      },
    });
  }

  async getFaJobReportSignOffByJobId(jobId: FaJobReportSignOffWhereUniqueInput["jobId"]) {
    return this.prismaService.faJobReportSignOff.findUnique({
      where: {
        jobId,
      },
    });
  }

  async upsertFaJobReportSignOffByJobId(
    jobId: FaJobReportSignOffWhereUniqueInput["jobId"],
    data: CustomFaJobReportSignOffUpsertInput,
  ) {
    return this.prismaService.faJobReportSignOff.upsert({
      where: {
        jobId,
      },
      update: data,
      create: {
        ...data,
        Job: {
          connect: {
            id: jobId,
          },
        },
      },
    });
  }

  async upsertJobReportSignOffByJobIdAndJobType(
    jobId: string,
    jobType: JobType,
    jobData: CustomJobClosingCreateInput | CustomJobClosingUpdateInput,
  ) {
    const { jobTeam } = this.jobTypeTojobRegionAndJobTeam(jobType);
    switch (jobTeam) {
      case "BV":
        await this.upsertBvJobReportSignOffByJobId(
          jobId,
          jobData.bvJobReportSignOffData as CustomBvJobReportSignOffUpsertInput,
        );
        break;
      case "FA":
        await this.upsertFaJobReportSignOffByJobId(
          jobId,
          jobData.faJobReportSignOffData as CustomFaJobReportSignOffUpsertInput,
        );
        break;
      case "IC":
        await this.upsertIcJobReportSignOffByJobId(
          jobId,
          jobData.icJobReportSignOffData as CustomIcJobReportSignOffUpsertInput,
        );
        break;
      case "STV":
      case "VA":
      case "SV":
        await this.upsertCpvJobReportSignOffByJobId(
          jobId,
          jobData.cpvJobReportSignOffData as CustomCpvJobReportSignOffUpsertInput,
        );
        break;
      default:
        break;
    }
  }
}
