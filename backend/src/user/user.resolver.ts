import { Args, Query, Resolver } from "@nestjs/graphql";
import { Prisma } from "@prisma/client";
import { UserService } from "./user.services.js";

@Resolver()
export class UserResolver {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(private readonly userService: UserService) {}
  /* eslint-enable */

  @Query()
  async getActiveUser(@Args("name") name: string, @Args("isMicLevel") isMicLevel?: boolean) {
    const nameFilter: Prisma.StringFilter = {
      contains: name,
      mode: "insensitive",
    };
    if (isMicLevel) {
      return this.userService.asyncGetActiveUsers({
        name: nameFilter,
        positionLevel: {
          lte: 5,
        },
      });
    }
    return this.userService.asyncGetActiveUsers({
      name: nameFilter,
    });
  }
}
