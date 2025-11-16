import dotenv from "dotenv";
import path from "path";
import { UberAccount } from "../graphql-definition.js";

export interface Env {
  NODE_ENV: string;
  HOST_URL: string;
  HOST_PORT: string;
  HOST_DOWNLOAD_URL: string;
  DATABASE_URL: string;
  DOMAIN: string;
  WHITE_LIST: string;
  AMQP_URL: string;
  ENABLE_PLAYGROUND: string;
  ENABLE_INTROSPECTION: string;

  JOB_FRONTEND_URL: string;
  FINANCE_FRONTEND_URL: string;
  OFFICE_HELPER_SERVER_URL: string;
  RESOURCE_SERVER_GRAPHQL_URL: string;
  CRM_SERVER_GRAPHQL_URL: string;
  INTERNAL_JOB_CODE_GRAPHQL_URL: string;
  TIMESHEET_SERVER_GRAPHQL_URL: string;
  ENGAGEMENT_LETTER_SERVER_GRAPHQL_URL: string;
  MS_GRAPH_HELPER_SERVER_GRAPHQL_URL: string;

  COOKIE_NAME: string;
  JWT_SECRET: string;
  AD_ADMIN: string;
  AD_ADMIN_PWD: string;

  ADMIN_SEARCH_STRING: string;
  INVOICE_SENDER: string;
  INVOICE_DEFAULT_EMAIL_ADDRESSES_HKVAL: string;
  INVOICE_DEFAULT_EMAIL_ADDRESSES_SHVAL: string;
  INVOICE_DEFAULT_EMAIL_ADDRESSES_BJVAL: string;
  INVOICE_DEFAULT_EMAIL_ADDRESSES_BJGF: string;
  INVOICE_DEFAULT_EMAIL_ADDRESSES_APW: string;
  INVOICE_DEFAULT_EMAIL_ADDRESSES_CPV: string;
  INVOICE_DEFAULT_EMAIL_ADDRESSES_SZVAL: string;
  INVOICE_DEFAULT_EMAIL_ADDRESSES_CORP: string;

  TESTING_EMAIL_ADDRESS: string;
  SILLY_ERROR_EMAIL: string;
  TEST_EMAIL: string;

  HOST_HK_IP: string;
  HOST_HK_SYNC_IP: string;
  HOST_SH_IP: string;
  SSH2_PORT: string;
  SYNC_SSH2_PORT: string;
  SSH2_TIMEOUT: string;
  SSH2_READYTIMEOUT: string;

  HK_BV_PROJECT_PATH: string;
  PRC_BV_PROJECT_PATH: string;
  PRC_BV_SYNC_PROJECT_PATH: string;
  HK_RA_PROJECT_PATH: string;
  HK_CP_PROJECT_PATH: string;
  PRC_CPV_PROJECT_PATH: string;
  PRC_CPV_SYNC_PROJECT_PATH: string;
  MBP_PROJECT_PATH: string;
  COMPLETED_HK_BV_PROJECT_PATH: string;
  COMPLETED_PRC_BV_PROJECT_PATH: string;
  COMPLETED_HK_RA_PROJECT_PATH: string;
  COMPLETED_PRC_CPV_PROJECT_PATH: string;
  COMPLETED_HK_CP_PROJECT_PATH: string;
  COMPLETED_MBP_PROJECT_PATH: string;

  ADD_PERMISSION_FILENAME: string;
  REMOVE_PERMISSION_FILENAME: string;
  VERIFY_PERMISSION_FILENAME: string;
  CREATE_FOLDER_FILENAME: string;
  MOVE_FOLDER_FILENAME: string;
  JOB_CLOSING_FORM_FILE_VERSION: string;
  CHECK_COMPLETED_FOLDER: number;

  UBER_SFTP_HOST: string;
  UBER_SFTP_PORT: string;
  UBER_SFTP_AVA_USERNAME: string;
  UBER_SFTP_ARA_USERNAME: string;
  UBER_SFTP_PRIVATE_KEY: string;
  UBER_TEMP_DIR: string;
  UBER_DOWNLOAD_TRIP_RECORD_DAYS: string;
  UBER_SFTP_TO_BASE_PATH: string;
  UBER_SFTP_FROM_BASE_PATH: string;
  UBER_INTERNAL_JOB_CODES: string;
  UBER_OT_DISBURSEMENT_EXPENSE_CODES: string;
  UBER_ENABLE_AUTO_UPLOAD: string;
  USER_JOB_PROGRAM: string;

  HK_ACCOUNT_INVOICE_IP: string;
  HK_ACCOUNT_INVOICE_PORT: string;
  HK_ACCOUNT_INVOICE_ROOT_PATH: string;
  HK_ACCOUNT_VAL_PATH: string;
  HK_ACCOUNT_VAL_CODES: string;
  HK_ACCOUNT_RAL_PATH: string;
  HK_ACCOUNT_RAL_CODES: string;
  HK_ACCOUNT_PPL_PATH: string;
  HK_ACCOUNT_PPL_CODES: string;
  HK_ACCOUNT_COR_PATH: string;
  HK_ACCOUNT_COR_CODES: string;

  DIDI_API_BASE_URL: string;
  DIDI_API_CLIENT_ID: string;
  DIDI_API_CLIENT_SECRET: string;
  DIDI_API_COMPANY_ID: string;
  DIDI_API_SIGN_KEY: string;
  DIDI_TEST_MODE: string;
}

export interface EnvironmentVariables {
  URL: {
    hostUrl: string;
    hostDownloadUrl: string;
    dataBaseUrl: string;
    officeHelperServerUrl: string;
    jobFrontendUrl: string;
    financeFrontendUrl: string;
    resourceServerGraphqlUrl: string;
    crmServerGraphqlUrl: string;
    internalJobCodeServerGraphqlUrl: string;
    timesheetServerGraphqlUrl: string;
    engagementLetterServerGraphqlUrl: string;
    msGraphHelperServerGraphqlUrl: string;
    amqpUrl: string;
  };
  email: {
    invoiceSender: string;
    test: boolean;
    testingEmailAddress: string;
    invoiceDefaultEmailAddresses: {
      HKVAL: string[];
      SHVAL: string[];
      BJVAL: string[];
      APW: string[];
      CPV: string[];
      SZVAL: string[];
      CORP: string[];
      BJGF: string[];
    };
  };
  AppConFig: {
    pathRoot: string;
    dirUpload: string;
    dirInvoice: string;
    dirCra: string;
    dirReport: string;
    rmqQueue: string;
  };
  domain: string;
  whiteList: RegExp[];
  enablePlayground: boolean;
  enableIntrospection: boolean;
  NODE_ENV: string;
  isProd: boolean;
  COOKIE_NAME: string;
  JWT_SECRET: string;
  HOST_PORT: number;
  ADMIN_SEARCH_STRING: string;
  JobFolderPermissionConfig: {
    AD_ADMIN: string;
    AD_ADMIN_PWD: string;
    HOST_HK_IP: string;
    HOST_SH_IP: string;
    HOST_HK_SYNC_IP: string;
    SYNC_SSH2_PORT: number;
    SSH2_PORT: number;
    HK_BV_PROJECT_PATH: string;
    PRC_BV_PROJECT_PATH: string;
    PRC_BV_SYNC_PROJECT_PATH: string;
    HK_RA_PROJECT_PATH: string;
    PRC_CPV_PROJECT_PATH: string;
    PRC_CPV_SYNC_PROJECT_PATH: string;
    HK_CP_PROJECT_PATH: string;
    MBP_PROJECT_PATH: string;
    COMPLETED_HK_BV_PROJECT_PATH: string;
    COMPLETED_PRC_BV_PROJECT_PATH: string;
    COMPLETED_HK_RA_PROJECT_PATH: string;
    COMPLETED_PRC_CPV_PROJECT_PATH: string;
    COMPLETED_HK_CP_PROJECT_PATH: string;
    COMPLETED_MBP_PROJECT_PATH: string;
    ADD_PERMISSION_FILENAME: string;
    REMOVE_PERMISSION_FILENAME: string;
    VERIFY_PERMISSION_FILENAME: string;
    CREATE_FOLDER_FILENAME: string;
    MOVE_FOLDER_FILENAME: string;
    CHECK_COMPLETED_FOLDER: number;
    SSH2_TIMEOUT: number;
    SSH2_READYTIMEOUT: number;
  };
  JobClosingFormFileVersion: string;

  Uber: {
    SftpConfig: {
      host: string;
      port: number;
      username: {
        [UberAccount.AVISTA_Valuation_Advisory_Limited]: string;
        [UberAccount.AVISTA_Risk_Advisory_Limited]: string;
      };
      privateKey: string;
    };
    tempDir: string;
    downloadTripRecordDays: number;
    toUberBasePath: string;
    fromUberBasePath: string;
    internalJobCodes: string[];
    otDisbursementExpenseCodes: string[];
    enableAutoUpload: boolean;
    jobProgram: string;
  };

  AccountFolderConfig: {
    accountInvoiceIP: string;
    accountInvoicePort: number;
    accountInvoiceRootPath: string;
    accountValPath: string;
    accountValCodes: string[];
    accountRalPath: string;
    accountRalCodes: string[];
    accountPplPath: string;
    accountPplCodes: string[];
    accountCorPath: string;
    accountCorCodes: string[];
  };

  DidiApiConfig: {
    baseUrl: string;
    clientId: string;
    clientSecret: string;
    companyId: string;
    signKey: string;
  };
  DIDI_TEST_MODE: string;
}

export const envConfig = (): EnvironmentVariables => {
  const env = process.env as unknown as Env;

  const isProd = env.NODE_ENV.toLowerCase() === "production";
  if (!isProd) {
    dotenv.config();
  }

  return {
    URL: {
      hostUrl: `${env.HOST_URL}:${env.HOST_PORT}`,
      hostDownloadUrl: env.HOST_DOWNLOAD_URL,
      dataBaseUrl: env.DATABASE_URL,
      officeHelperServerUrl: env.OFFICE_HELPER_SERVER_URL,
      jobFrontendUrl: env.JOB_FRONTEND_URL,
      financeFrontendUrl: env.FINANCE_FRONTEND_URL,
      resourceServerGraphqlUrl: env.RESOURCE_SERVER_GRAPHQL_URL!,
      crmServerGraphqlUrl: env.CRM_SERVER_GRAPHQL_URL!,
      internalJobCodeServerGraphqlUrl: env.INTERNAL_JOB_CODE_GRAPHQL_URL!,
      timesheetServerGraphqlUrl: env.TIMESHEET_SERVER_GRAPHQL_URL!,
      engagementLetterServerGraphqlUrl: env.ENGAGEMENT_LETTER_SERVER_GRAPHQL_URL!,
      msGraphHelperServerGraphqlUrl: env.MS_GRAPH_HELPER_SERVER_GRAPHQL_URL!,
      amqpUrl: env.AMQP_URL!,
    },
    email: {
      invoiceSender: env.INVOICE_SENDER,
      test: env.TEST_EMAIL ? env.TEST_EMAIL.toLowerCase() === "true" : true,
      testingEmailAddress: env.TESTING_EMAIL_ADDRESS,
      invoiceDefaultEmailAddresses: {
        HKVAL: env.INVOICE_DEFAULT_EMAIL_ADDRESSES_HKVAL.split(","),
        SHVAL: env.INVOICE_DEFAULT_EMAIL_ADDRESSES_SHVAL.split(","),
        BJGF: env.INVOICE_DEFAULT_EMAIL_ADDRESSES_BJGF.split(","),
        BJVAL: env.INVOICE_DEFAULT_EMAIL_ADDRESSES_BJVAL.split(","),
        APW: env.INVOICE_DEFAULT_EMAIL_ADDRESSES_APW.split(","),
        CPV: env.INVOICE_DEFAULT_EMAIL_ADDRESSES_CPV.split(","),
        SZVAL: env.INVOICE_DEFAULT_EMAIL_ADDRESSES_SZVAL.split(","),
        CORP: env.INVOICE_DEFAULT_EMAIL_ADDRESSES_CORP.split(","),
      },
    },

    AppConFig: {
      pathRoot: path.join(process.cwd(), isProd ? "dist" : "src"),
      dirUpload: path.resolve(process.cwd(), "upload"),
      dirInvoice: path.resolve(process.cwd(), "invoice"),
      dirCra: path.resolve(process.cwd(), "cra"),
      dirReport: path.resolve(process.cwd(), "report"),
      rmqQueue: "pm",
    },

    domain: env.DOMAIN,
    whiteList: env.WHITE_LIST.split(",")
      .map((v) => v.trim())!
      .map((str) => new RegExp(str)),
    enablePlayground: env.ENABLE_PLAYGROUND.toLowerCase() === "true",
    enableIntrospection: env.ENABLE_INTROSPECTION.toLowerCase() === "true",
    NODE_ENV: env.NODE_ENV,
    isProd,
    COOKIE_NAME: env.COOKIE_NAME,
    JWT_SECRET: env.JWT_SECRET,
    HOST_PORT: parseInt(env.HOST_PORT, 10),
    ADMIN_SEARCH_STRING: env.ADMIN_SEARCH_STRING,
    JobFolderPermissionConfig: {
      AD_ADMIN: env.AD_ADMIN,
      AD_ADMIN_PWD: env.AD_ADMIN_PWD,
      HOST_HK_IP: env.HOST_HK_IP,
      HOST_HK_SYNC_IP: env.HOST_HK_SYNC_IP,
      HOST_SH_IP: env.HOST_SH_IP,
      SSH2_PORT: parseInt(env.SSH2_PORT, 10) || 22,
      SYNC_SSH2_PORT: parseInt(env.SYNC_SSH2_PORT, 10) || 222,
      HK_BV_PROJECT_PATH: env.HK_BV_PROJECT_PATH,
      PRC_BV_PROJECT_PATH: env.PRC_BV_PROJECT_PATH,
      PRC_BV_SYNC_PROJECT_PATH: env.PRC_BV_SYNC_PROJECT_PATH,
      HK_RA_PROJECT_PATH: env.HK_RA_PROJECT_PATH,
      PRC_CPV_PROJECT_PATH: env.PRC_CPV_PROJECT_PATH,
      PRC_CPV_SYNC_PROJECT_PATH: env.PRC_CPV_SYNC_PROJECT_PATH,
      HK_CP_PROJECT_PATH: env.HK_CP_PROJECT_PATH,
      MBP_PROJECT_PATH: env.MBP_PROJECT_PATH,
      COMPLETED_HK_BV_PROJECT_PATH: env.COMPLETED_HK_BV_PROJECT_PATH,
      COMPLETED_PRC_BV_PROJECT_PATH: env.COMPLETED_PRC_BV_PROJECT_PATH,
      COMPLETED_HK_RA_PROJECT_PATH: env.COMPLETED_HK_RA_PROJECT_PATH,
      COMPLETED_PRC_CPV_PROJECT_PATH: env.COMPLETED_PRC_CPV_PROJECT_PATH,
      COMPLETED_HK_CP_PROJECT_PATH: env.COMPLETED_HK_CP_PROJECT_PATH,
      COMPLETED_MBP_PROJECT_PATH: env.COMPLETED_MBP_PROJECT_PATH,
      ADD_PERMISSION_FILENAME: env.ADD_PERMISSION_FILENAME,
      REMOVE_PERMISSION_FILENAME: env.REMOVE_PERMISSION_FILENAME,
      VERIFY_PERMISSION_FILENAME: env.VERIFY_PERMISSION_FILENAME,
      CREATE_FOLDER_FILENAME: env.CREATE_FOLDER_FILENAME,
      MOVE_FOLDER_FILENAME: env.MOVE_FOLDER_FILENAME,
      CHECK_COMPLETED_FOLDER: env.CHECK_COMPLETED_FOLDER,
      SSH2_TIMEOUT: parseInt(env.SSH2_TIMEOUT, 10) || 30000,
      SSH2_READYTIMEOUT: parseInt(env.SSH2_READYTIMEOUT, 10) || 30000,
    },
    JobClosingFormFileVersion: env.JOB_CLOSING_FORM_FILE_VERSION,

    Uber: {
      SftpConfig: {
        host: env.UBER_SFTP_HOST,
        port: parseInt(env.UBER_SFTP_PORT, 10) || 2222,
        username: {
          [UberAccount.AVISTA_Valuation_Advisory_Limited]: env.UBER_SFTP_AVA_USERNAME,
          [UberAccount.AVISTA_Risk_Advisory_Limited]: env.UBER_SFTP_ARA_USERNAME,
        },
        privateKey: env.UBER_SFTP_PRIVATE_KEY,
      },
      tempDir: path.resolve(process.cwd(), env.UBER_TEMP_DIR),
      downloadTripRecordDays: parseInt(env.UBER_DOWNLOAD_TRIP_RECORD_DAYS, 10) || 14,
      toUberBasePath: env.UBER_SFTP_TO_BASE_PATH,
      fromUberBasePath: env.UBER_SFTP_FROM_BASE_PATH,
      internalJobCodes: env.UBER_INTERNAL_JOB_CODES.split(","),
      otDisbursementExpenseCodes: env.UBER_OT_DISBURSEMENT_EXPENSE_CODES.split(","),
      enableAutoUpload: env.UBER_ENABLE_AUTO_UPLOAD.toLowerCase() === "true",
      jobProgram: env.USER_JOB_PROGRAM,
    },

    AccountFolderConfig: {
      accountInvoiceIP: env.HK_ACCOUNT_INVOICE_IP,
      accountInvoicePort: parseInt(env.HK_ACCOUNT_INVOICE_PORT, 10) || 222,
      accountInvoiceRootPath: env.HK_ACCOUNT_INVOICE_ROOT_PATH,
      accountValPath: env.HK_ACCOUNT_VAL_PATH,
      accountValCodes: env.HK_ACCOUNT_VAL_CODES.split(","),
      accountRalPath: env.HK_ACCOUNT_RAL_PATH,
      accountRalCodes: env.HK_ACCOUNT_RAL_CODES.split(","),
      accountPplPath: env.HK_ACCOUNT_PPL_PATH,
      accountPplCodes: env.HK_ACCOUNT_PPL_CODES.split(","),
      accountCorPath: env.HK_ACCOUNT_COR_PATH,
      accountCorCodes: env.HK_ACCOUNT_COR_CODES.split(","),
    },

    DidiApiConfig: {
      baseUrl: env.DIDI_API_BASE_URL,
      clientId: env.DIDI_API_CLIENT_ID,
      clientSecret: env.DIDI_API_CLIENT_SECRET,
      companyId: env.DIDI_API_COMPANY_ID,
      signKey: env.DIDI_API_SIGN_KEY,
    },
    DIDI_TEST_MODE: env.DIDI_TEST_MODE,
  };
};
