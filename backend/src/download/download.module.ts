import { Module } from "@nestjs/common";
import { JobModule } from "../job/job.module.js";
import { DownloadController } from "./download.controller.js";

@Module({
  controllers: [DownloadController],
  imports: [JobModule],
})
export class DownloadModule {}
