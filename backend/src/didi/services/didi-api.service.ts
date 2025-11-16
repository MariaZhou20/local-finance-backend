import { Inject, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { EnvironmentVariables } from "src/config/configuration.js";
import { WINSTON_MODULE_PROVIDER, WinstonLogger } from "@avista/nestjs-logger";
import { generateMD5, objectToQueryString } from "../utils/didi-md5.utils.js";
import {
  CreateJobBudgetCenterResponse,
  CreatJobBudgetCenterRequest,
  updateJobBudgetCenterRequest,
  updateJobBudgetCenterResponse,
} from "../types/didi-job-budget-center.type.js";

const DIDI_API_PATHS = {
  AUTH_AUTHORIZE: "/river/Auth/authorize",
  BUDGET_CENTER_ADD: "/river/BudgetCenter/add",
  BUDGET_CENTER_EDIT: "/river/BudgetCenter/edit",
  MEMBER_GET: "/river/Member/get",
  ORDER_GET: "/river/Order/get",
  ORDER_DETAIL: "/river/Order/detail",
};

@Injectable()
export class DidiApiService {
  private didiApiConfig: EnvironmentVariables["DidiApiConfig"];

  constructor(
    private readonly configService: ConfigService<EnvironmentVariables>,
    @Inject(WINSTON_MODULE_PROVIDER) public readonly logger: WinstonLogger,
  ) {
    this.didiApiConfig = this.configService.get("DidiApiConfig");
  }

  async getDidiAccessToken(timestamp: number) {
    const baseAccessTokenParams: Record<string, string | number> = {
      client_id: this.didiApiConfig.clientId,
      client_secret: this.didiApiConfig.clientSecret,
      timestamp,
      grant_type: "client_credentials",
    };
    const baseAccessTokenParamsMD5 = {
      ...baseAccessTokenParams,
      sign_key: this.didiApiConfig.signKey,
    };
    const sign = generateMD5(objectToQueryString(baseAccessTokenParamsMD5));

    try {
      const baseAccessTokenParamsWithSign = {
        ...baseAccessTokenParams,
        sign,
      };
      const response = await fetch(
        `${this.didiApiConfig.baseUrl}${DIDI_API_PATHS.AUTH_AUTHORIZE}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(baseAccessTokenParamsWithSign),
        },
      );
      const responseData = await response.json();

      return responseData.access_token;
    } catch (error) {
      this.logger.error("get didi access token failed:", error);
      throw error;
    }
  }

  private async buildSignedParams(baseParams: Record<string, any>): Promise<Record<string, any>> {
    const timestamp = Math.floor(Date.now() / 1000);
    const accessToken = await this.getDidiAccessToken(timestamp);

    const params = {
      ...baseParams,
      client_id: this.didiApiConfig.clientId,
      timestamp,
      company_id: this.didiApiConfig.companyId,
      access_token: accessToken,
    };

    const paramsMD5 = { ...params, sign_key: this.didiApiConfig.signKey };
    const sign = generateMD5(objectToQueryString(paramsMD5));

    return { ...params, sign };
  }

  private async makeRequest<T>(
    url: string,
    params: Record<string, any>,
    method: "GET" | "POST" = "POST",
  ): Promise<T> {
    try {
      const signedParams = await this.buildSignedParams(params);

      const config: {
        method: string;
        headers: Record<string, string>;
        body?: string;
      } = {
        method,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      };

      if (method === "GET") {
        const queryString = objectToQueryString(signedParams);
        url = `${url}?${queryString}`;
      } else {
        config.body = JSON.stringify(signedParams);
      }

      const response = await fetch(url, config);
      const responseData = await response.json();

      this.logger.info(`API Response: ${JSON.stringify(responseData, null, 2)}`);
      return responseData;
    } catch (error) {
      this.logger.error(`API Request failed for ${url}:`, error);
      throw error;
    }
  }

  async createJobBudgetCenterApi(
    requestData: CreatJobBudgetCenterRequest,
  ): Promise<CreateJobBudgetCenterResponse> {
    try {
      return await this.makeRequest<CreateJobBudgetCenterResponse>(
        `${this.didiApiConfig.baseUrl}${DIDI_API_PATHS.BUDGET_CENTER_ADD}`,
        requestData,
        "POST",
      );
    } catch (error) {
      this.logger.error(`create didi job budget center failed:`, error);
      throw error;
    }
  }

  async updateJobBudgetCenterApi(
    requestData: updateJobBudgetCenterRequest,
  ): Promise<updateJobBudgetCenterResponse> {
    try {
      return await this.makeRequest<updateJobBudgetCenterResponse>(
        `${this.didiApiConfig.baseUrl}${DIDI_API_PATHS.BUDGET_CENTER_EDIT}`,
        requestData,
        "POST",
      );
    } catch (error) {
      this.logger.error(`update didi job budget center failed:`, error);
      throw error;
    }
  }

  async getDidiUserList(offset: number = 0, length: number = 100): Promise<any> {
    // TODO length有问题
    // const completeUrl = `${this.didiApiConfig.baseUrl}/river/Member/get?${queryString}`;
    try {
      return await this.makeRequest<any>(
        `${this.didiApiConfig.baseUrl}${DIDI_API_PATHS.MEMBER_GET}`,
        { offset, length },
        "GET",
      );
    } catch (error) {
      this.logger.error(`get didi user list failed:`, error);
      throw error;
    }
  }

  async getDidiOrderList(
    startDate: string,
    endDate: string,
    offset: number = 0,
    length: number = 100,
  ): Promise<any> {
    // const completeUrl = `${this.didiApiConfig.baseUrl}/river/Order/get?${queryString}`;
    try {
      return await this.makeRequest<any>(
        `${this.didiApiConfig.baseUrl}${DIDI_API_PATHS.ORDER_GET}`,
        { start_date: startDate, end_date: endDate, offset, length },
        "GET",
      );
    } catch (error) {
      this.logger.error(`get didi order list failed:`, error);
      throw error;
    }
  }

  async getDidiOrderInfo(orderId: string): Promise<any> {
    // const completeUrl = `${this.didiApiConfig.baseUrl}/river/Order/detail?${queryString}`;
    try {
      return await this.makeRequest<any>(
        `${this.didiApiConfig.baseUrl}${DIDI_API_PATHS.ORDER_DETAIL}`,
        { order_id: orderId, need_rule_info: 1 },
        "GET",
      );
    } catch (error) {
      this.logger.error(`get didi order info failed:`, error);
      throw error;
    }
  }
}
