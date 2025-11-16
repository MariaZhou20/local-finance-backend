import { Module } from "@nestjs/common";
import { RabbitMQModule } from "../rabbitmq/rabbitmq.module.js";

import { ApiService } from "./api.service.js";

@Module({
  imports: [RabbitMQModule],
  providers: [ApiService],
  exports: [ApiService],
})
export class ApiModule {}
