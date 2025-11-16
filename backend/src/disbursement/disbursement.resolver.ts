import { GraphQLFileUpload } from "@avista/common-types";
import { JwtPayload } from "@avista/jwt-common";
import { ForbiddenException } from "@nestjs/common";
import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { ApiService } from "../api/api.service.js";
import { CurrentUser } from "../common/decorators/user.decorator.js";
import { JobCodeTempPipe } from "../common/pipe/job-code.temp.pipe.js";
import {
  ApproveInput,
  CustomDisbursementCreateInput,
  CustomDisbursementUpdateInput,
  DisbursementOrderByWithRelationInput,
  DisbursementWhereInput,
  DisbursementWhereUniqueInput,
  GetDisbursementsTableResults,
  GetTableArgs,
  SettleInput,
} from "../graphql-definition.js";
import { UtilsService } from "../utils/utils.service.js";
import { DisbursementExpenseService } from "./services/disbursement-expense.service.js";
import { DisbursementService } from "./services/disbursement.service/index.js";
import { knexToDisbursementTable, knexToOtDisbursementSummaryTable } from "./utils/knex.js";
import { checkPermission } from "./utils/permission.js";

@Resolver("Disbursement")
export class DisbursementResolver {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private readonly disbursementService: DisbursementService,
    private readonly disbursementExpenseService: DisbursementExpenseService,
    private readonly utilsService: UtilsService,
    private readonly apiService: ApiService,
  ) {}
  /* eslint-enable */

  @Query()
  async findUniqueDisbursement(
    @CurrentUser() user: JwtPayload,
    @Args("where") whereArgs: DisbursementWhereUniqueInput,
  ) {
    const result = await this.disbursementService.disbursement(whereArgs);

    await checkPermission.read({
      user,
      jobMics: result.Job?.JobMics,
      jobMembers: result.Job?.JobMembers,
      purpose: result.purpose,
      applicantEmail: result.applicantEmail,
      createdByUserEmail: result.createdByUserEmail,
      engagementLetterMicEmail: result.EngagementLetterMic?.email,
      internalJobCode: result.internalJobCode,
      utilsService: this.utilsService,
      apiService: this.apiService,
    });

    return result;
  }

  @Query()
  async findManyDisbursement(
    @Args("cursor") cursor?: DisbursementWhereUniqueInput,
    @Args("orderBy") orderBy?: DisbursementOrderByWithRelationInput[],
    @Args("skip") skip?: number,
    @Args("take") take?: number,
    @Args("where") where?: DisbursementWhereInput,
  ) {
    return this.disbursementService.disbursements(cursor, orderBy, skip, take, where);
  }

  @Query()
  async findManyDisbursementExpense() {
    return this.disbursementExpenseService.getAllDisbursementExpenses();
  }

  @Query()
  async getDisbursementsTable(
    @CurrentUser() user: JwtPayload,
    @Args("data", JobCodeTempPipe) inputArgs: GetTableArgs,
  ): Promise<GetDisbursementsTableResults> {
    const tableResult = await this.disbursementService.getDisbursementsTable(user, inputArgs);
    return knexToDisbursementTable(tableResult.data, tableResult.totalRecords);
  }

  @Query()
  async getOtDisbursementSummaryTable(
    @CurrentUser() user: JwtPayload,
    @Args("data", JobCodeTempPipe) inputArgs: GetTableArgs,
  ) {
    const tableResult = await this.disbursementService.getOtDisbursementSummaryTable(
      user,
      inputArgs,
    );
    return knexToOtDisbursementSummaryTable(tableResult.data, tableResult.totalRecords);
  }

  @Mutation()
  async createOneDisbursement(
    @CurrentUser() user: JwtPayload,
    @Args("data") inputArgs: CustomDisbursementCreateInput,
    @Args("attachmentFile") inputAttachmentFile: Promise<GraphQLFileUpload>,
  ) {
    checkPermission.createOne({
      user,
      applicantEmail: inputArgs.Applicant,
      utilsService: this.utilsService,
    });
    const result = await this.disbursementService.createOneDisbursement(
      user,
      inputArgs,
      inputAttachmentFile,
    );
    return result;
  }

  @Mutation()
  async updateOneDisbursement(
    @CurrentUser() user: JwtPayload,
    @Args("where") whereArgs: DisbursementWhereUniqueInput,
    @Args({ name: "data", nullable: true }) inputArgs?: CustomDisbursementUpdateInput,
    @Args({ name: "attachmentFile", nullable: true })
    inputAttachmentFile?: Promise<GraphQLFileUpload>,
  ) {
    const { Applicant } = inputArgs;

    if (
      Applicant &&
      Applicant.set !== user.email &&
      !this.utilsService.check.isFIN(user) &&
      !this.utilsService.check.isDisbursementMD(user) &&
      !this.utilsService.check.isAdmin(user) &&
      !this.utilsService.check.isBVAdmin(user) &&
      !this.utilsService.check.isHR(user) &&
      !this.utilsService.check.isResearch(user) &&
      !this.utilsService.check.isMKT(user)
    ) {
      throw new ForbiddenException(
        "You are not allow change the applicant to person other than yourself",
      );
    }

    return this.disbursementService.updateOneDisbursement(
      user,
      whereArgs,
      inputArgs,
      inputAttachmentFile,
    );
  }

  @Mutation()
  async approve(@CurrentUser() user: JwtPayload, @Args("data") inputArgs: ApproveInput) {
    return this.disbursementService.approve(user, inputArgs);
  }

  @Mutation()
  async settle(@CurrentUser() user: JwtPayload, @Args("data") inputArgs: SettleInput) {
    return this.disbursementService.settle(user, inputArgs);
  }
}
