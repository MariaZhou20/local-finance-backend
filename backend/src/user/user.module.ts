import { Module } from "@nestjs/common";
import { User } from "../graphql-definition.js";
import { UserService } from "./user.services.js";
import { UserResolver } from "./user.resolver.js";

export interface UserInput
  extends Pick<
    User,
    "code" | "email" | "id" | "name" | "hourlyRate" | "employmentStatus" | "positionLevel"
  > {}
@Module({
  providers: [UserService, UserResolver],
  exports: [UserService],
})
export class UserModule {}
