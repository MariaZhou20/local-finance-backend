import { JwtPayload } from "@avista/jwt-common";
import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { Prisma } from "@prisma/client";
import { CurrentUser } from "../common/decorators/user.decorator.js";
import { JobCodeTempPipe } from "../common/pipe/job-code.temp.pipe.js";
import {
  CustomReceiptCreateInput,
  CustomReceiptUpdateInput,
  GetReceiptsTableResults,
  GetTableArgs,
} from "../graphql-definition.js";
import { UtilsService } from "../utils/utils.service.js";
import { ReceiptService } from "./receipt.service.js";
import { knexToReceiptTable } from "./utils/knex.js";
import { checkPermission } from "./utils/permission.js";

@Resolver("Receipt")
export class ReceiptResolver {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private readonly receiptService: ReceiptService,
    private readonly utilsService: UtilsService,
  ) {}
  /* eslint-enable */

  @Query()
  async getReceiptsTable(
    @CurrentUser() user: JwtPayload,
    @Args("data", JobCodeTempPipe) inputArgs: GetTableArgs,
  ): Promise<GetReceiptsTableResults> {
    checkPermission.general({ user, utilsService: this.utilsService });

    const tableResult = await this.receiptService.getReceiptsTable(inputArgs);
    const result = knexToReceiptTable(tableResult.data, tableResult.totalRecords);
    return result;
  }

  @Query()
  async findUniqueReceipt(
    @CurrentUser() user: JwtPayload,
    @Args("where") args: Prisma.ReceiptWhereUniqueInput,
  ) {
    checkPermission.general({ user, utilsService: this.utilsService });
    return this.receiptService.receipt(args.id);
  }

  @Query()
  async invoices(@CurrentUser() user: JwtPayload) {
    checkPermission.general({ user, utilsService: this.utilsService });
    return this.receiptService.invoices();
  }

  @Mutation()
  async createReceipt(
    @CurrentUser() user: JwtPayload,
    @Args("data") inputArgs: CustomReceiptCreateInput,
  ) {
    checkPermission.general({ user, utilsService: this.utilsService });
    return this.receiptService.createReceipt(user, inputArgs);
  }

  @Mutation()
  async updateReceipt(
    @CurrentUser() user: JwtPayload,
    @Args("data") inputArgs: CustomReceiptUpdateInput,
    @Args("id") id: string,
  ) {
    checkPermission.general({ user, utilsService: this.utilsService });
    return this.receiptService.updateReceipt(user, id, inputArgs);
  }
}
