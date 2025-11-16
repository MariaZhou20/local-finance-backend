import { Args, Query, Resolver } from "@nestjs/graphql";
import { JwtPayload } from "@avista/jwt-common/types.js";
import { TableResult } from "../utils/types.js";
import { KnexDidiTripRecordTable } from "./utils/knex.js";
import { CurrentUser } from "../common/decorators/user.decorator.js";
import { GetTableArgs } from "../graphql-definition.js";
import { DidiTripRecordService } from "./services/didi-trip-record.service.js";

@Resolver("DidiTripRecord")
export class DidiTripRecordResolver {
  constructor(private readonly didiTripRecordService: DidiTripRecordService) {}

  @Query()
  async getDidiTripRecords(
    @CurrentUser() user: JwtPayload,
    @Args("tripRecordCodes") tripRecordCodes: string[],
  ) {
    return this.didiTripRecordService.getTripRecords(user, tripRecordCodes);
  }

  @Query()
  async getDidiTripRecordTable(
    @CurrentUser() user: JwtPayload,
    @Args("data") inputArgs: GetTableArgs,
  ): Promise<TableResult<KnexDidiTripRecordTable>> {
    return this.didiTripRecordService.getDidiTripRecordTable(user, inputArgs);
  }
}
