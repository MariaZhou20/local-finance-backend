import { Module } from "@nestjs/common";
import { ApiModule } from "../api/api.module.js";
import { ExportResolver } from "./export.resolver.js";
import { ExportCraService } from "./export.service.cra.js";
import { ExportService } from "./export.service.js";

@Module({
  providers: [ExportResolver, ExportService, ExportCraService],
  imports: [ApiModule],
  exports: [],
})
export class ExportModule {}
