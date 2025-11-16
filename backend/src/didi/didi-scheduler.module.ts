import { Module } from "@nestjs/common";
import { ScheduleModule } from "@nestjs/schedule";
import { DidiSchedulerService } from "./services/didi-scheduler.service.js";
import { DidiModule } from "../didi/didi.module.js";

@Module({
  imports: [ScheduleModule.forRoot(), DidiModule],
  providers: [DidiSchedulerService],
})
export class DidiSchedulerModule {}
