import { Resolver, Query, Args, Mutation } from "@nestjs/graphql";
import { BadRequestException } from "@nestjs/common";
import { JwtPayload } from "@avista/jwt-common";
import {
  BillingRecordUpdateInput,
  BillingRecordWhereUniqueInput,
  GetTableArgs,
  GetBillingRecordTableResults,
  BillingRecordStatus,
} from "../graphql-definition.js";
import { BillingRecordService } from "./billing-record.service.js";
import { knexToBillingRecordTable } from "./utils/knex.js";
import { checkPermission } from "./utils/permission.js";
import { CurrentUser } from "../common/decorators/user.decorator.js";
import { JobCodeTempPipe } from "../common/pipe/job-code.temp.pipe.js";
import { UtilsService } from "../utils/utils.service.js";

@Resolver("BillingRecord")
export class BillingRecordResolver {
  /* eslint-disable no-useless-constructor,no-empty-function */
  constructor(
    private readonly billingRecordService: BillingRecordService,
    private readonly utilsService: UtilsService,
  ) {}
  /* eslint-enable */

  @Query()
  async findUniqueBillingRecord(
    @CurrentUser() user: JwtPayload,
    @Args("where") whereArgs: BillingRecordWhereUniqueInput,
  ) {
    const result = await this.billingRecordService.billingRecord(whereArgs);
    checkPermission.read({
      user,
      jobMembers: result.BillingRequest.Job.JobMembers,
      jobMics: result.BillingRequest.Job.JobMics,
      utilsService: this.utilsService,
    });

    return result;
  }

  @Query()
  async getBillingRecordTable(
    @CurrentUser() user: JwtPayload,
    @Args("data", JobCodeTempPipe) inputArgs: GetTableArgs,
  ): Promise<GetBillingRecordTableResults> {
    const tableResult = await this.billingRecordService.getBillingRecordTable(user, inputArgs);
    const result = knexToBillingRecordTable(tableResult.data, tableResult.totalRecords);
    return result;
  }

  @Mutation()
  async updateOneBillingRecord(
    @CurrentUser() user: JwtPayload,
    @Args("where") whereArgs: BillingRecordWhereUniqueInput,
    @Args({ name: "data", nullable: true }) inputArgs?: BillingRecordUpdateInput,
  ) {
    checkPermission.updateOne({ user, utilsService: this.utilsService });

    if (inputArgs.status.set === BillingRecordStatus.Settled) {
      throw new BadRequestException(
        `You can not update the status of billing record to "Settled"!`,
      );
    }

    return this.billingRecordService.updateOneBillingRecord(whereArgs, inputArgs);
  }
}
