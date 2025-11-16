import { RabbitMQClient, GroupKey } from "@avista/nestjs-rabbitmq";
import { Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { UserModule } from "../user/user.module.js";
import { RabbitMQController } from "./rabbitmq.controller.js";
import { RabbitMQService } from "./rabbitmq.service.js";

@Module({
  providers: [
    {
      provide: RabbitMQClient,
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const amqpUrl = configService.get("AMQP_URL", { infer: true })!;
        return new RabbitMQClient({
          urls: [amqpUrl],
          toGroupKeys: [GroupKey.AIR],
        });
      },
    },
    RabbitMQService,
  ],
  imports: [UserModule],
  controllers: [RabbitMQController],
  exports: [RabbitMQService],
})
export class RabbitMQModule {}
