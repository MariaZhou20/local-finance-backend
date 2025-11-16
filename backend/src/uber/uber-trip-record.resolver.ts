import { JwtPayload } from "@avista/jwt-common/types.js";
import { ForbiddenException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { CurrentUser } from "../common/decorators/user.decorator.js";
import {
  CustomCreateUberTripRecordProgramConfigInput,
  GetTableArgs,
  UberAccount,
  UberTripRecordWhereInput,
} from "../graphql-definition.js";
import { TableResult } from "../utils/types.js";
import { UberTripRecordProgramConfigService } from "./services/uber-trip-record-program-config.service.js";
import { UberTripRecordService } from "./services/uber-trip-record.service/index.js";
import { KnexUberTripRecordTable } from "./utils/knex.js";

@Resolver("UberTripRecord")
export class UberTripRecordResolver {
  private readonly internalJobCodes: string[];
  // eslint-disable-next-line no-useless-constructor, no-empty-function
  constructor(
    private readonly uberTripRecordService: UberTripRecordService,
    private readonly uberTripRecordProgramConfigService: UberTripRecordProgramConfigService,
    private readonly configService: ConfigService,
  ) {
    this.internalJobCodes = this.configService.get("internalJobCodes");
  }

  @Query()
  async getUberTripRecordTable(
    @CurrentUser() user: JwtPayload,
    @Args("data") inputArgs: GetTableArgs,
  ): Promise<TableResult<KnexUberTripRecordTable>> {
    return this.uberTripRecordService.getUberTripRecordTable(user, inputArgs);
  }

  @Query()
  async getUnhandledTripRecords(
    @CurrentUser() user: JwtPayload,
    @Args("where") where: UberTripRecordWhereInput,
  ) {
    return this.uberTripRecordService.getUnhandledTripRecords(user, where);
  }

  @Query()
  async getTripRecords(
    @CurrentUser() user: JwtPayload,
    @Args("tripRecordCodes") tripRecordCodes: string[],
  ) {
    return this.uberTripRecordService.getTripRecords(user, tripRecordCodes);
  }

  @Mutation()
  async runDownloadUberTripRecordAndSaveToDatabase(
    @CurrentUser() user: JwtPayload,
    @Args("account") account: UberAccount,
    @Args("days") days: number,
    @Args("skip") skip: number,
  ) {
    if (!user.teamRoles.Administration) {
      throw new ForbiddenException("You are not allowed to run this operation");
    }
    await this.uberTripRecordService.downloadTripRecordAndSaveToDatabase(account, days, skip);
    return true;
  }

  @Mutation()
  async runUpdateExpenseCodes(@CurrentUser() user: JwtPayload) {
    if (!user.teamRoles.Administration) {
      throw new ForbiddenException("You are not allowed to run this operation");
    }
    await this.uberTripRecordService.companyDataHandlers.saveAllHkJobExpenseCodes();
    await this.uberTripRecordService.companyDataHandlers.saveExpenseCodesFromInternalJobCodes(
      this.internalJobCodes,
    );
    return true;
  }

  @Mutation()
  async runUploadEmployeesAndExpenseCodes(@CurrentUser() user: JwtPayload) {
    if (!user.teamRoles.Administration) {
      throw new ForbiddenException("You are not allowed to run this operation");
    }
    const serverConfigs = this.uberTripRecordService.getServerConfigs();
    const uberPaths = this.uberTripRecordService.getUberPaths();
    const tempDir = this.uberTripRecordService.getTempDir();
    await this.uberTripRecordService.uploadHandlers.uploadEmployees();
    await this.uberTripRecordService.uploadHandlers.uploadExpenseCodes(
      serverConfigs,
      uberPaths,
      tempDir,
    );
    return true;
  }

  @Query()
  async getUberTripRecordProgramConfig(@Args("program") program: string) {
    return this.uberTripRecordProgramConfigService.getConfig(program);
  }

  @Mutation()
  async createUberTripRecordProgramConfig(
    @Args("input") input: CustomCreateUberTripRecordProgramConfigInput,
  ) {
    return this.uberTripRecordProgramConfigService.createConfig(input);
  }
}
