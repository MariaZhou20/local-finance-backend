import { JwtPayload } from "@avista/jwt-common";
import { InternalServerErrorException, SetMetadata, UseGuards } from "@nestjs/common";
import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { CurrentUser } from "../common/decorators/user.decorator.js";
import { JobCodeTempPipe } from "../common/pipe/job-code.temp.pipe.js";
import {
  BillingRecordExport,
  BillingRequestExport,
  EngagementLetterExport,
  JobType,
  QueryGetStaffJobListArgs,
  ReceiptsExport,
} from "../graphql-definition.js";
import { CompanyLocationRegion } from "../utils/types.js";
import { UtilsService } from "../utils/utils.service.js";
import { ExportErrorMessage } from "./export.const.js";
import { ExportGuard, ExportGuardRole } from "./export.guard.js";
import { ExportCraService } from "./export.service.cra.js";
import { ExportService } from "./export.service.js";
import { PipedDate, ToDatePipe } from "./pipe/toDate.pipe.js";

@UseGuards(ExportGuard)
@Resolver("Export")
export class ExportResolver {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private readonly exportService: ExportService,
    private readonly utilsService: UtilsService,
    private readonly exportCraService: ExportCraService,
  ) {}
  /* eslint-enable */

  @Query()
  async getJobsExport(
    @CurrentUser() user: JwtPayload,
    @Args("data", ToDatePipe) inputArgs: PipedDate,
  ) {
    return this.exportService.getJobsExport(user, inputArgs);
  }

  @Query()
  async getDisbursementsTableExport(
    @CurrentUser() user: JwtPayload,
    @Args("data", ToDatePipe) inputArgs: PipedDate,
  ) {
    return this.exportService.getDisbursementsTableExport(user, inputArgs);
  }

  @Query()
  async getBillingRecordExport(
    @CurrentUser() user: JwtPayload,
    @Args("data", JobCodeTempPipe, ToDatePipe) inputArgs: PipedDate,
  ): Promise<BillingRecordExport[]> {
    return this.exportService.getBillingRecordExport(user, inputArgs);
  }

  @Query()
  async getEngagementLetterExport(
    @Args("data", JobCodeTempPipe, ToDatePipe) inputArgs: PipedDate,
  ): Promise<EngagementLetterExport[]> {
    return this.exportService.getEngagementLetterExport(inputArgs);
  }

  @Query()
  async getBillingRequestExport(
    @CurrentUser() user: JwtPayload,
    @Args("data", JobCodeTempPipe, ToDatePipe) inputArgs: PipedDate,
  ): Promise<BillingRequestExport[]> {
    return this.exportService.getBillingRequestExport(user, inputArgs);
  }

  @Query()
  async getReceiptsExport(
    @CurrentUser() user: JwtPayload,
    @Args("data", JobCodeTempPipe, ToDatePipe) inputArgs: PipedDate,
  ): Promise<ReceiptsExport[]> {
    return this.exportService.getReceiptsExport(user, inputArgs);
  }

  @Query()
  async getTimesheetExport(
    @CurrentUser() user: JwtPayload,
    @Args("data", ToDatePipe) inputArgs: PipedDate,
  ) {
    return this.exportService.getTimesheetExport(user, inputArgs);
  }

  @Query()
  async getRevSummary(
    @CurrentUser() user: JwtPayload,
    @Args("data", ToDatePipe) inputArgs: PipedDate,
  ) {
    return this.exportService.getRevSummary(user, inputArgs);
  }

  @Query()
  async getNewRevSummary(
    @CurrentUser() user: JwtPayload,
    @Args("data", ToDatePipe) inputArgs: PipedDate,
  ) {
    return this.exportService.getNewRevSummary(user, inputArgs);
  }

  @Query()
  async getJobClosing(
    @CurrentUser() user: JwtPayload,
    @Args("data", ToDatePipe) inputArgs: PipedDate,
  ) {
    return this.exportService.getJobClosing(user, inputArgs);
  }

  @Query()
  async getStaffExport() {
    return this.exportService.getStaffExport();
  }

  @Query()
  async getClientExport(@CurrentUser() user: JwtPayload) {
    return this.exportService.getClientExport(user);
  }

  @Mutation()
  async getCraHKExport(
    @CurrentUser() user: JwtPayload,
    @Args("data", ToDatePipe) inputArgs: PipedDate,
  ) {
    if (
      !this.utilsService.check.isHKCraRole(user) &&
      !this.utilsService.check.isAccountLeader(user)
    ) {
      throw new InternalServerErrorException(ExportErrorMessage.noPermission);
    }

    return this.exportService.getCraExport(inputArgs, CompanyLocationRegion.HK);
  }

  @Mutation()
  async getCraPRCExport(
    @CurrentUser() user: JwtPayload,
    @Args("data", ToDatePipe) inputArgs: PipedDate,
  ) {
    if (
      !this.utilsService.check.isPRCCraRole(user) &&
      !this.utilsService.check.isAccountLeader(user)
    )
      throw new InternalServerErrorException(ExportErrorMessage.noPermission);

    return this.exportService.getCraExport(inputArgs, CompanyLocationRegion.PRC);
  }

  @Query()
  async getCrmExport() {
    return this.exportService.getCrmExport();
  }

  @Query()
  @SetMetadata<string, ExportGuardRole>("role", ExportGuardRole.HR)
  async getHrJobList(
    @CurrentUser() user: JwtPayload,
    @Args("date", ToDatePipe) date: PipedDate,
    @Args("type") type: JobType[],
  ) {
    return this.exportService.getHrJobList(user, date, type);
  }

  @Query()
  @SetMetadata<string, ExportGuardRole>("role", ExportGuardRole.HR)
  async getStaffJobList(@Args() inputArgs: QueryGetStaffJobListArgs) {
    return this.exportService.getStaffJobList(inputArgs.email);
  }
}
