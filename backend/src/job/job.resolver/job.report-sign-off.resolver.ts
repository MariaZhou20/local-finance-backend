import { ConfigService } from "@nestjs/config";
import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { ApiService } from "../../api/api.service.js";
import { NotificationType, TeamRole } from "../../api/generated/resource-sdk.js";
import {
  BvJobReportSignOffCreateInput,
  BvJobReportSignOffWhereUniqueInput,
  CpvJobReportSignOffCreateInput,
  CpvJobReportSignOffWhereUniqueInput,
  FaJobReportSignOffCreateInput,
  FaJobReportSignOffWhereUniqueInput,
  IcJobReportSignOffCreateInput,
  IcJobReportSignOffWhereUniqueInput,
  JobType,
} from "../../graphql-definition.js";
import { JobService } from "../job.service/index.js";
import { JobReportSignOffService } from "../job.service/job.report-sign-off.service.js";

@Resolver("JobReportSignOff")
export class JobReportSignOffResolver {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private readonly jobReportSignOffService: JobReportSignOffService,
    private readonly apiService: ApiService,
    private readonly jobService: JobService,
    private readonly configService: ConfigService,
  ) {}
  /* eslint-enable */

  @Query("getBvJobReportSignOffByJobId")
  async getBvJobReportSignOffByJobId(
    @Args("jobId") jobId: BvJobReportSignOffWhereUniqueInput["jobId"],
  ) {
    return this.jobReportSignOffService.getBvJobReportSignOffByJobId(jobId);
  }

  @Mutation("upsertBvJobReportSignOffByJobId")
  async upsertBvJobReportSignOffByJobId(
    @Args("jobId") jobId: BvJobReportSignOffWhereUniqueInput["jobId"],
    @Args("data") data: BvJobReportSignOffCreateInput,
  ) {
    const result = await this.jobReportSignOffService.upsertBvJobReportSignOffByJobId(jobId, data);
    await this.sendNotificationToAdmin(jobId);
    return result;
  }

  @Query("getCpvJobReportSignOffByJobId")
  async getCpvJobReportSignOffByJobId(
    @Args("jobId") jobId: CpvJobReportSignOffWhereUniqueInput["jobId"],
  ) {
    return this.jobReportSignOffService.getCpvJobReportSignOffByJobId(jobId);
  }

  @Mutation("upsertCpvJobReportSignOffByJobId")
  async upsertCpvJobReportSignOffByJobId(
    @Args("jobId") jobId: CpvJobReportSignOffWhereUniqueInput["jobId"],
    @Args("data") data: CpvJobReportSignOffCreateInput,
  ) {
    const result = await this.jobReportSignOffService.upsertCpvJobReportSignOffByJobId(jobId, data);
    await this.sendNotificationToAdmin(jobId);
    return result;
  }

  @Query("getIcJobReportSignOffByJobId")
  async getIcJobReportSignOffByJobId(
    @Args("jobId") jobId: IcJobReportSignOffWhereUniqueInput["jobId"],
  ) {
    return this.jobReportSignOffService.getIcJobReportSignOffByJobId(jobId);
  }

  @Mutation("upsertIcJobReportSignOffByJobId")
  async upsertIcJobReportSignOffByJobId(
    @Args("jobId") jobId: IcJobReportSignOffWhereUniqueInput["jobId"],
    @Args("data") data: IcJobReportSignOffCreateInput,
  ) {
    const result = await this.jobReportSignOffService.upsertIcJobReportSignOffByJobId(jobId, data);
    await this.sendNotificationToAdmin(jobId);
    return result;
  }

  @Query("getFaJobReportSignOffByJobId")
  async getFaJobReportSignOffByJobId(
    @Args("jobId") jobId: FaJobReportSignOffWhereUniqueInput["jobId"],
  ) {
    return this.jobReportSignOffService.getFaJobReportSignOffByJobId(jobId);
  }

  @Mutation("upsertFaJobReportSignOffByJobId")
  async upsertFaJobReportSignOffByJobId(
    @Args("jobId") jobId: FaJobReportSignOffWhereUniqueInput["jobId"],
    @Args("data") data: FaJobReportSignOffCreateInput,
  ) {
    const result = await this.jobReportSignOffService.upsertFaJobReportSignOffByJobId(jobId, data);
    await this.sendNotificationToAdmin(jobId);
    return result;
  }

  async sendNotificationToAdmin(jobId: string) {
    const job = await this.jobService.getJob({ id: jobId });
    const jobType = job.type;
    const { jobRegion } = this.jobReportSignOffService.jobTypeTojobRegionAndJobTeam(
      jobType as JobType,
    );
    let teamRole;
    switch (jobRegion) {
      case "HK":
        teamRole = TeamRole.HongKongAdministration;
        break;
      case "SH":
        teamRole = TeamRole.ShanghaiAdministration;
        break;
      case "BJ":
        teamRole = TeamRole.BeijingAdministration;
        break;
      case "SZ":
        teamRole = TeamRole.ShenzhenAdministration;
        break;
      default:
        teamRole = TeamRole.HongKongAdministration;
    }
    const { getUsersByTeamRoles } = await this.apiService.getUsersByTeamRoles([teamRole]);

    await this.apiService.createNotification({
      createNotificationArgs: {
        title: `${job.code} - Ready to sign off`,
        content: `<a href="${this.configService.get("URL.jobFrontendUrl", {
          infer: true,
        })}/job/${jobId}" target="_blank">${job.code}</a> is pending to sign off.`,
        emails: getUsersByTeamRoles.map(({ email }) => email),
        type: NotificationType.AlertMessage,
      },
    });
  }
}
