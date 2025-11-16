import {
  LoggerInterceptor,
  NestWinstonLogger,
  WINSTON_MODULE_NEST_PROVIDER,
} from "@avista/nestjs-logger";
import { AirPatternName, AirQueueName, GroupKey, RabbitMQServer } from "@avista/nestjs-rabbitmq";
import { ConfigService } from "@nestjs/config";
import { NestFactory, Reflector } from "@nestjs/core";
import cookie from "cookie-parser";
import graphqlUploadExpress from "graphql-upload/graphqlUploadExpress.mjs";
import moment from "moment-timezone/index.js";
import pg from "pg";
import { AppModule } from "./app.module.js";
import { EnvironmentVariables } from "./config/configuration.js";

async function bootstrap() {
  // https://60devs.com/working-with-postgresql-timestamp-without-timezone-in-node.html
  const TIMESTAMP_OID = 1114;
  pg.types.setTypeParser(TIMESTAMP_OID, (val) => `${val.replace(" ", "T")}Z`);
  moment.tz.setDefault("Asia/Hong_Kong");

  const app = await NestFactory.create(AppModule);
  const logger: NestWinstonLogger = await app.resolve(WINSTON_MODULE_NEST_PROVIDER);
  // eslint-disable-next-line import/no-unresolved
  app.use(cookie());
  app.use(graphqlUploadExpress());
  app.useGlobalInterceptors(new LoggerInterceptor(logger, new Reflector()));
  app.useLogger(logger);
  process.on("unhandledRejection", (reason, promise) => {
    logger.error(reason);
    logger.error(promise);
  });
  const configService: ConfigService<EnvironmentVariables> = app.get(ConfigService);
  const hostPort = configService.get("HOST_PORT", { infer: true });
  const amqpUrl = configService.get("URL.amqpUrl", { infer: true });
  const whiteList = configService.get("whiteList", { infer: true });

  app.enableCors({
    origin: whiteList,
    credentials: true,
  });

  if (amqpUrl) {
    app.connectMicroservice({
      strategy: new RabbitMQServer({
        urls: [amqpUrl],
        routingKeys: [
          {
            acceptablePatternNames: [
              AirPatternName.resourceUpdatedUser,
              AirPatternName.engagementLetterUpdated,
            ],
            groupKey: GroupKey.AIR,
            queueName: AirQueueName.pm,
          },
        ],
      }),
    });
  }

  await app.startAllMicroservices();
  await app.listen(hostPort);

  logger.log(`listening port: ${hostPort}`);
}

bootstrap();
