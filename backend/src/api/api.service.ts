import { AvistaJwt, defaultServerTokenParams } from "@avista/jwt-server";
import { WINSTON_MODULE_PROVIDER, WinstonLogger } from "@avista/nestjs-logger";
import { Inject } from "@nestjs/common/decorators/core/inject.decorator.js";
import { Injectable } from "@nestjs/common/decorators/core/injectable.decorator.js";
import { ConfigService } from "@nestjs/config/dist/config.service.js";
import fetch from "cross-fetch";
import { GraphQLClient } from "graphql-request";
import { RequestConfig } from "node_modules/graphql-request/build/legacy/helpers/types.js";
import { EnvironmentVariables } from "../config/configuration.js";
import { RabbitMQService } from "../rabbitmq/rabbitmq.service.js";
import {
  ClientWhereInput,
  ClientWhereUniqueInput,
  ContactWhereInput,
  getSdk as getCrmSdk,
} from "./generated/crm-sdk.js";
import { getSdk as getEngagementLetterSdk } from "./generated/engagement-letter-sdk.js";
import {
  InternalJobCodeWhereInput,
  InternalJobCodeWhereUniqueInput,
  QueryGetInternalJobCodeDropDownOptionsArgs,
  getSdk as getInternalJobCodeSdk,
} from "./generated/internal-job-code-sdk.js";
import { SendEmailInput, getSdk as getMsGraphHelperSdk } from "./generated/ms-graph-helper-sdk.js";
import {
  CreateNotificationArgs,
  ExchangeRateMonthlyQueryVariables,
  LeaderRole,
  NotificationStatus,
  TeamRole,
  UserWhereInput,
  UserWhereUniqueInput,
  getSdk as getResourceSdk,
} from "./generated/resource-sdk.js";
import {
  GetUserTimesheetRecordsQueryVariables,
  TimesheetWhereInput,
  getSdk as getTimesheetSdk,
} from "./generated/timesheet-sdk.js";

interface ApiServiceClientOption {
  // ms
  timeout?: number;
}

@Injectable()
export class ApiService {
  createFetchWithTimeout(timeout: number) {
    const asyncfetchWithCancelSignal: typeof fetch = async (input, init?) => {
      if (init.signal) {
        throw new Error("it looks like graphql-request started using AbortSignal on its own.");
      }

      const controller = new AbortController();

      const timerId = setTimeout(() => {
        controller.abort();
      }, timeout);
      try {
        return await fetch(input, { ...init, signal: controller.signal });
      } finally {
        clearTimeout(timerId);
      }
    };
    return asyncfetchWithCancelSignal;
  }

  private generateJwt() {
    return new AvistaJwt(this.configService.get("JWT_SECRET", { infer: true })).generateToken(
      defaultServerTokenParams,
    );
  }

  public async exchangeRateMonthly(options: ExchangeRateMonthlyQueryVariables) {
    return this.sdk.resource().exchangeRateMonthly(options);
  }

  public async exchangeRatesMonthly(options: { date: string }) {
    return this.sdk.resource().exchangeRatesMonthly(options);
  }

  public async createNotification(options: { createNotificationArgs: CreateNotificationArgs }) {
    this.logger.log("info", JSON.stringify(options.createNotificationArgs));
    return this.rabbitMQService.createNotification(options.createNotificationArgs);
  }

  public async changeNotificationStatus(ids: string[], status: NotificationStatus) {
    this.logger.log("info", JSON.stringify({ ids, status }));
    return this.sdk.resource().changeNotificationStatus({ ids, status });
  }

  public async getUser(options: { where: UserWhereUniqueInput }) {
    return this.sdk.resource().getUser(options);
  }

  public async getUsers(options?: { where: UserWhereInput }) {
    return this.sdk.resource().getUsers(options);
  }

  public async getUsersByTeamRoles(roles?: TeamRole[]) {
    return this.sdk.resource().getUsersByTeamRoles({ roles });
  }

  public async getUsersByLeaderRole(role: LeaderRole) {
    return this.sdk.resource().getUsersByLeaderRole({ role });
  }

  public async getProjectEmployees({
    afterLastEmploymentDate,
    beforeLastEmploymentDate,
  }: {
    beforeLastEmploymentDate?: Date;
    afterLastEmploymentDate?: Date;
  }) {
    return this.sdk.resource().getProjectEmployees({
      beforeLastEmploymentDate: beforeLastEmploymentDate?.toISOString(),
      afterLastEmploymentDate: afterLastEmploymentDate?.toISOString(),
    });
  }

  public async companyName(options: { where: ClientWhereUniqueInput }) {
    return this.sdk.crm().CompanyName(options);
  }

  public async clientsForJobExport(options: { where: ClientWhereInput }) {
    return this.sdk.crm().ClientsForJobExport(options);
  }

  public async clients() {
    return this.sdk.crm().Clients();
  }

  public async industries() {
    return this.sdk.crm().Industries();
  }

  public async contactsForCrmExport(options: { where: ContactWhereInput }) {
    return this.sdk.crm().ContactsForCrmExport(options);
  }

  public async getInternalJobCode(options: { where: InternalJobCodeWhereUniqueInput }) {
    return this.sdk.internalJobCode().GetInternalJobCode(options);
  }

  public async getInternalJobCodes(options?: { where: InternalJobCodeWhereInput }) {
    return this.sdk.internalJobCode().GetInternalJobCodes(options);
  }

  public async getInternalJobCodeDropDownOptions(args: QueryGetInternalJobCodeDropDownOptionsArgs) {
    return this.sdk.internalJobCode().GetInternalJobCodeDropDownOptions(args);
  }

  public async sendEmail(options: { sendEmailData: SendEmailInput }) {
    return this.sdk.msGraphHelper().SendEmail(options);
  }

  public async timesheets(options: { where: TimesheetWhereInput }) {
    return this.sdk.timesheet().Timesheets(options);
  }

  public async getEngagementLettersForExcel(options: { startDate: string; endDate: string }) {
    return this.sdk.engagementLetter().getEngagementLettersForExcel(options);
  }

  public async getEngagementLetterMic(options: { code: string }) {
    return this.sdk.engagementLetter().getEngagementLetterMic(options);
  }

  public async getUserTasksHours(options: { codes: string[] }) {
    return this.sdk.timesheet({ timeout: 1000 * 60 * 5 }).getUserTasksHours(options);
  }

  public async getTimesheetRecordByJobCode({
    jobCode,
    timeout = this.timeout,
  }: { jobCode: string } & ApiServiceClientOption) {
    return this.sdk.timesheet({ timeout }).getTimesheetRecordByJobCode({ jobCode });
  }

  public async getUserTimesheetRecords({
    from,
    to,
    userEmail,
    timeout = this.timeout,
  }: GetUserTimesheetRecordsQueryVariables & ApiServiceClientOption) {
    return this.sdk.timesheet({ timeout }).getUserTimesheetRecords({ from, to, userEmail });
  }

  public async getJobClosingAdminStageApprover() {
    return this.sdk.resource().getJobClosingAdminStageApprover();
  }

  public async getCpvJobFirstApprover() {
    return this.sdk.resource().getUsersByTeamRoles({ roles: TeamRole.CpvJobFirstApprover });
  }

  public async getCpvJobSecondApprover() {
    return this.sdk.resource().getUsersByTeamRoles({ roles: TeamRole.CpvJobSecondApprover });
  }

  timeout = 10000;

  client: {
    defaultRequestConfig: () => RequestConfig;
    resource: (timeout?: number) => GraphQLClient;
    crm: (timeout?: number) => GraphQLClient;
    internalJobCode: (timeout?: number) => GraphQLClient;
    timesheet: (timeout?: number) => GraphQLClient;
    engagementLetter: (timeout?: number) => GraphQLClient;
    msGraphHelper: (timeout?: number) => GraphQLClient;
  };

  sdk: {
    resource: (option?: ApiServiceClientOption) => ReturnType<typeof getResourceSdk>;
    crm: (option?: ApiServiceClientOption) => ReturnType<typeof getCrmSdk>;
    internalJobCode: (option?: ApiServiceClientOption) => ReturnType<typeof getInternalJobCodeSdk>;
    timesheet: (option?: ApiServiceClientOption) => ReturnType<typeof getTimesheetSdk>;
    engagementLetter: (
      option?: ApiServiceClientOption,
    ) => ReturnType<typeof getEngagementLetterSdk>;
    msGraphHelper: (option?: ApiServiceClientOption) => ReturnType<typeof getMsGraphHelperSdk>;
  };

  constructor(
    private readonly configService: ConfigService<EnvironmentVariables>,
    private readonly rabbitMQService: RabbitMQService,
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: WinstonLogger,
  ) {
    this.client = {
      defaultRequestConfig: () => ({
        headers: {
          authorization: `Bearer ${this.generateJwt()}`,
        },
        keepalive: true,
      }),
      resource: (timeout = this.timeout) =>
        new GraphQLClient(this.configService.get("URL.resourceServerGraphqlUrl", { infer: true }), {
          ...this.client.defaultRequestConfig(),
          fetch: this.createFetchWithTimeout(timeout),
        }),
      crm: (timeout = this.timeout) =>
        new GraphQLClient(this.configService.get("URL.crmServerGraphqlUrl", { infer: true }), {
          ...this.client.defaultRequestConfig(),
          fetch: this.createFetchWithTimeout(timeout),
        }),
      internalJobCode: (timeout = this.timeout) =>
        new GraphQLClient(
          this.configService.get("URL.internalJobCodeServerGraphqlUrl", { infer: true })!,
          {
            ...this.client.defaultRequestConfig(),
            fetch: this.createFetchWithTimeout(timeout),
          },
        ),
      timesheet: (timeout = this.timeout) =>
        new GraphQLClient(
          this.configService.get("URL.timesheetServerGraphqlUrl", { infer: true })!,
          {
            ...this.client.defaultRequestConfig(),
            fetch: this.createFetchWithTimeout(timeout),
          },
        ),
      engagementLetter: (timeout = this.timeout) =>
        new GraphQLClient(
          this.configService.get("URL.engagementLetterServerGraphqlUrl", { infer: true })!,
          {
            ...this.client.defaultRequestConfig(),
            fetch: this.createFetchWithTimeout(timeout),
          },
        ),
      msGraphHelper: (timeout = this.timeout) =>
        new GraphQLClient(
          this.configService.get("URL.msGraphHelperServerGraphqlUrl", { infer: true })!,
          {
            ...this.client.defaultRequestConfig(),
            fetch: this.createFetchWithTimeout(timeout),
          },
        ),
    };
    this.sdk = {
      resource: (option) => getResourceSdk(this.client.resource(option?.timeout)),
      crm: (option) => getCrmSdk(this.client.crm(option?.timeout)),
      internalJobCode: (option) =>
        getInternalJobCodeSdk(this.client.internalJobCode(option?.timeout)),
      timesheet: (option) => getTimesheetSdk(this.client.timesheet(option?.timeout)),
      engagementLetter: (option) =>
        getEngagementLetterSdk(this.client.engagementLetter(option?.timeout)),
      msGraphHelper: (option) => getMsGraphHelperSdk(this.client.msGraphHelper(option?.timeout)),
    };
  }
}
