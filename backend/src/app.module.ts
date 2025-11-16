import { InMemoryLRUCache } from "@apollo/utils.keyvaluecache";
import { ActionCapturerModule } from "@avista/nestjs-action-capturer";
import { JwtAuthGuard } from "@avista/nestjs-guard";
import { JWT_SECRET_INJECT_NAME, JwtConfig, JwtStrategy } from "@avista/nestjs-jwt";
import { LoggerModule } from "@avista/nestjs-logger";
import { ApolloDriver, ApolloDriverAsyncConfig, ApolloDriverConfig } from "@nestjs/apollo";
import { FactoryProvider, Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { APP_GUARD } from "@nestjs/core";
import { GraphQLModule } from "@nestjs/graphql";
import { PassportModule } from "@nestjs/passport";
import { ScheduleModule } from "@nestjs/schedule";
import { DateTimeISOResolver } from "graphql-scalars";
import GraphQLUpload from "graphql-upload/GraphQLUpload.mjs";
import { join } from "path";
import { ActionCapturerController } from "./action-capturer/action-capturer.controller.js";
import { ApiModule } from "./api/api.module.js";
import { BillingRecordModule } from "./billing-record/billing-record.module.js";
import { BillingRequestModule } from "./billing-request/billing-request.module.js";
import { EnvironmentVariables, envConfig } from "./config/configuration.js";
import { validationSchema } from "./config/validation-schema.js";
import { DisbursementModule } from "./disbursement/disbursement.module.js";
import { DownloadModule } from "./download/download.module.js";
import { ExportModule } from "./export/export.module.js";
import { InvoiceModule } from "./invoice/invoice.module.js";
import { JobModule } from "./job/job.module.js";
import { PrismaModule } from "./prisma/prisma.module.js";
import { RabbitMQController } from "./rabbitmq/rabbitmq.controller.js";
import { RabbitMQModule } from "./rabbitmq/rabbitmq.module.js";
import { ReceiptModule } from "./receipt/receipt.module.js";
import { ReportModule } from "./report/report.module.js";
import { UberSchedulerModule } from "./scheduler/uber-scheduler.module.js";
import { UberModule } from "./uber/uber.module.js";
import { UserModule } from "./user/user.module.js";
import { GraphQLContext } from "./utils/types.js";
import { UtilsModule } from "./utils/utils.module.js";
import { DidiModule } from "./didi/didi.module.js";
import { DidiSchedulerModule } from "./didi/didi-scheduler.module.js";

@Module({
  imports: [
    ConfigModule.forRoot({ load: [envConfig], isGlobal: true, validationSchema }),
    ScheduleModule.forRoot(),
    UtilsModule,
    GraphQLModule.forRootAsync<ApolloDriverAsyncConfig>({
      driver: ApolloDriver,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService<EnvironmentVariables>) =>
        ({
          csrfPrevention: true,
          playground: !configService.get("isProd"),
          introspection: configService.get("enableIntrospection"),
          subscriptions: {
            "graphql-ws": true,
          },
          typePaths: [join(configService.get("AppConFig.pathRoot" as any), "**", "*.graphql")],
          resolvers: {
            Upload: GraphQLUpload,
            DateTime: { ...DateTimeISOResolver, name: "DateTime" }, // original name is DateTimeISO, change to DateTime
          },
          context: (context: GraphQLContext) => ({ req: context?.req, res: context?.res }),
          cache: new InMemoryLRUCache(),
        }) as ApolloDriverConfig as ApolloDriverAsyncConfig,
    }),
    PrismaModule,
    InvoiceModule,
    DisbursementModule,
    DownloadModule,
    ApiModule,
    BillingRequestModule,
    BillingRecordModule,
    ReceiptModule,
    JobModule,
    PassportModule,
    UserModule,
    ExportModule,
    ActionCapturerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService<EnvironmentVariables>) => ({
        connectionString: configService.get("URL.dataBaseUrl", { infer: true })!,
        tables: [
          "BillingRequest",
          "BillingRecord",
          "Job",
          "JobFee",
          "Receipt",
          "JobMember",
          "JobMic",
          "Disbursement",
          "File",
          "User",
          "UberTripRecord",
        ],
      }),
    }),
    LoggerModule.forRootAsync({
      msGraphHelperServerUrl: process.env.MS_GRAPH_HELPER_SERVER_GRAPHQL_URL,
      sillyLevelRecipientEmail: process.env.SILLY_ERROR_EMAIL,
    }),
    RabbitMQModule,
    ReportModule,
    UberModule,
    UberSchedulerModule,
    DidiModule,
    DidiSchedulerModule,
  ],
  providers: [
    {
      provide: JWT_SECRET_INJECT_NAME,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService<EnvironmentVariables>) => ({
        jwtCookieName: configService.get("COOKIE_NAME", { infer: true }),
        secret: configService.get("JWT_SECRET", { infer: true }),
      }),
    } as FactoryProvider<JwtConfig>,
    JwtStrategy,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
  controllers: [RabbitMQController, ActionCapturerController],
})
export class AppModule {}
