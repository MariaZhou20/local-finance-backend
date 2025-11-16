import { Module, Global } from "@nestjs/common";
import { UtilsService } from "./utils.service.js";

@Global()
@Module({
  providers: [UtilsService],
  exports: [UtilsService],
})
export class UtilsModule {}
