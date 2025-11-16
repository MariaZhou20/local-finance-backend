import { HttpService } from "@nestjs/axios";
import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { CompanyName, Language } from "@prisma/client";
import Decimal from "decimal.js/decimal.mjs";
import excel from "exceljs";
import FormData from "form-data";
import { createReadStream, createWriteStream, promises, readFileSync } from "fs";
import moment from "moment";
import { Config, NodeSSH } from "node-ssh";
import path from "path";
import { ApiService } from "../api/api.service.js";
import { SendEmailInput } from "../api/generated/ms-graph-helper-sdk.js";
import {
  CreateNotificationArgs,
  Currency,
  NotificationType,
} from "../api/generated/resource-sdk.js";
import { EnvironmentVariables } from "../config/configuration.js";
import { BillingRequestWhereUniqueInput } from "../graphql-definition.js";
import { PrismaService } from "../prisma/prisma.service.js";
import { UtilsService } from "../utils/utils.service.js";
import { CELL_ADDRESS, INVOICE_CONST_STRING, ISSUER_COMPANY } from "./invoice.const.js";
import { AccountSubfolder, UploadFileToAccountNsArgs } from "./invoice.interface.js";
import InvoiceData from "./invoice.model.js";

@Injectable()
export class InvoiceService {
  private readonly jobFolderPermissionConfig: EnvironmentVariables["JobFolderPermissionConfig"];

  private readonly accountServerConfigs: EnvironmentVariables["AccountFolderConfig"];

  private readonly subfolder: Record<AccountSubfolder, string>;

  private readonly invoiceCode: Record<AccountSubfolder, string[]>;

  private readonly sshClientConfig: Config;

  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private readonly httpService: HttpService,
    private readonly prismaService: PrismaService,
    private readonly apiService: ApiService,
    private readonly configService: ConfigService<EnvironmentVariables>,
    private readonly utilsService: UtilsService,
  ) {
    this.jobFolderPermissionConfig = this.configService.get("JobFolderPermissionConfig", {
      infer: true,
    });

    this.accountServerConfigs = this.configService.get("AccountFolderConfig", {
      infer: true,
    });

    this.subfolder = {
      [AccountSubfolder.VAL]: this.accountServerConfigs.accountValPath,
      [AccountSubfolder.RAL]: this.accountServerConfigs.accountRalPath,
      [AccountSubfolder.PPL]: this.accountServerConfigs.accountPplPath,
      [AccountSubfolder.CORP]: this.accountServerConfigs.accountCorPath,
    };

    this.invoiceCode = {
      [AccountSubfolder.VAL]: this.accountServerConfigs.accountValCodes,
      [AccountSubfolder.RAL]: this.accountServerConfigs.accountRalCodes,
      [AccountSubfolder.PPL]: this.accountServerConfigs.accountPplCodes,
      [AccountSubfolder.CORP]: this.accountServerConfigs.accountCorCodes,
    };

    this.sshClientConfig = {
      host: this.accountServerConfigs.accountInvoiceIP,
      port: this.accountServerConfigs.accountInvoicePort,
      username: this.jobFolderPermissionConfig.AD_ADMIN,
      password: this.jobFolderPermissionConfig.AD_ADMIN_PWD,
      timeout: this.jobFolderPermissionConfig.SSH2_TIMEOUT,
    };
  }
  /* eslint-enable */

  private generateExcel({
    invoiceData,
    outputDir,
  }: {
    invoiceData: InvoiceData;
    outputDir: string;
  }) {
    const workbook = new excel.Workbook();
    const templatePath = `${this.configService.get("AppConFig.pathRoot", {
      infer: true,
    })}/assets/template/Invoice_Template_${invoiceData.lang}.xlsx`;

    return workbook.xlsx.readFile(templatePath).then(async () => {
      workbook.worksheets[0].pageSetup = {
        printArea: CELL_ADDRESS.PRINT_AREA,
        fitToPage: true,
        fitToHeight: 1,
        fitToWidth: 1,
        margins: {
          left: 0.25,
          right: 0.25,
          top: 0.75,
          bottom: 0.2,
          header: 0.3,
          footer: 0.3,
        },
        paperSize: 9,
        horizontalCentered: true,
        verticalCentered: true,
      };

      workbook.worksheets[0].getCell(CELL_ADDRESS.ISSUER.COMP_NAME).value = invoiceData.issuerName;
      workbook.worksheets[0].getCell(CELL_ADDRESS.ISSUER.COMP_ADDRESS_EN).value =
        invoiceData.issuerAddress;
      workbook.worksheets[0].getCell(CELL_ADDRESS.ISSUER.COMP_ADDRESS_ZH).value =
        invoiceData.issuerAddressZH;
      workbook.worksheets[0].getCell(CELL_ADDRESS.ISSUER.COMP_TEL).value =
        invoiceData.issuerTelephone;
      workbook.worksheets[0].getCell(CELL_ADDRESS.ISSUER.COMP_FAX).value = invoiceData.issuerFax;

      workbook.worksheets[0].getCell(CELL_ADDRESS.CUSTOMER.COMP_NAME_CODE).value =
        invoiceData.clientCompanyNameCode;

      if (this.utilsService.getCompanyLocation(CompanyName[invoiceData.companyName]) === "HK") {
        // Display both language in invoice
        workbook.worksheets[0].getCell(CELL_ADDRESS.CUSTOMER.COMP_NAME_EN).value =
          invoiceData.clientCompanyNameEN || invoiceData.clientCompanyNameZH;

        if (invoiceData.clientCompanyNameEN) {
          workbook.worksheets[0].getCell(CELL_ADDRESS.CUSTOMER.COMP_NAME_ZH).value =
            invoiceData.clientCompanyNameZH;
        }
      } else {
        // Only display chinese language in invoice. If no chinese name, display english name
        workbook.worksheets[0].getCell(CELL_ADDRESS.CUSTOMER.COMP_NAME_EN).value =
          invoiceData.clientCompanyNameZH || invoiceData.clientCompanyNameEN;
      }

      workbook.worksheets[0].getCell(CELL_ADDRESS.CUSTOMER.COMP_ADDRESS).value =
        invoiceData.clientCompanyAddress;
      workbook.worksheets[0].getCell(CELL_ADDRESS.CUSTOMER.CONTACT_NAME).value =
        invoiceData.clientContactName;
      workbook.worksheets[0].getCell(CELL_ADDRESS.CUSTOMER.CONTACT_TEL).value =
        invoiceData.clientContactTel;
      workbook.worksheets[0].getCell(CELL_ADDRESS.SERVICE.SERVICE_DESC).value =
        invoiceData.serviceDesc;
      if (invoiceData.serviceTitle !== "") {
        workbook.worksheets[0].getCell(CELL_ADDRESS.SERVICE.SERVICE_TITLE).value =
          invoiceData.serviceTitle;
      }
      workbook.worksheets[0].getCell(CELL_ADDRESS.SERVICE.AMOUNT_UNIT).value =
        invoiceData.amountUnit;
      workbook.worksheets[0].getCell(CELL_ADDRESS.SERVICE.JOB_FEE_UNIT).value =
        invoiceData.amountUnit;
      workbook.worksheets[0].getCell(CELL_ADDRESS.INVOICE.DATE).value = invoiceData.invoiceDate;
      workbook.worksheets[0].getCell(CELL_ADDRESS.INVOICE.NO).value = invoiceData.invoiceNo;

      invoiceData.jobRows.forEach((jobRow, index) => {
        if (jobRow.amount === 0) {
          return;
        }
        const jobFeeCol = CELL_ADDRESS.SERVICE.JOB_FEE_FIRST_ADDRESS.substring(0, 1);
        const jobFeeRow =
          parseInt(CELL_ADDRESS.SERVICE.JOB_FEE_FIRST_ADDRESS.substring(1), 10) + index;
        const jobDescCol = CELL_ADDRESS.SERVICE.JOB_DESC_FIRST_ADDRESS.substring(0, 1);
        const jobDescRow = jobFeeRow;

        const jobFeeAddress = jobFeeCol + jobFeeRow;
        const jobDescAddress = jobDescCol + jobDescRow;
        const jobFeeAmountAddress = String.fromCharCode(jobFeeCol.charCodeAt(0) + 1) + jobFeeRow;

        workbook.worksheets[0].getCell(jobDescAddress).value = jobRow.description;
        workbook.worksheets[0].getCell(jobFeeAddress).value = jobRow.amount;
        workbook.worksheets[0].getCell(jobFeeAmountAddress).value = jobRow.amount;
      });

      if (invoiceData.disbursementAmount) {
        workbook.worksheets[0].getCell(CELL_ADDRESS.SERVICE.DISBURSEMENT_DESC_ADDRESS).value =
          invoiceData.disbursementDesc;
        workbook.worksheets[0].getCell(CELL_ADDRESS.SERVICE.DISBURSEMENT_AMOUNT_ADDRESS).value =
          invoiceData.disbursementAmount;
      }

      if (invoiceData.vatValue) {
        workbook.worksheets[0].getCell(CELL_ADDRESS.SERVICE.VAT_DESC_ADDRESS).value =
          invoiceData.vatDesc;
        workbook.worksheets[0].getCell(CELL_ADDRESS.SERVICE.VAT_AMOUNT_ADDRESS).value =
          invoiceData.vatAmount;
      }
      workbook.worksheets[0].getCell(CELL_ADDRESS.SERVICE.REFERENCE).value =
        `(Ref. ${invoiceData.elRefCode}, ${invoiceData.jobCode})`;
      workbook.worksheets[0].getCell(CELL_ADDRESS.SERVICE.MIC_CODE).value =
        `(MIC: ${invoiceData.micCode})`;
      workbook.worksheets[0].getCell(CELL_ADDRESS.SERVICE.TOTAL_AMOUNT).value = {
        formula: `SUM(${CELL_ADDRESS.SERVICE.TOTAL_AMOUNT_SUM_ADDRESS})`,
        error: "#N/A",
        result: invoiceData.invoiceAmount,
      };
      workbook.worksheets[0].getCell(CELL_ADDRESS.SERVICE.PAYMENT_METHOD).value = {
        richText: invoiceData.paymentMethodRichText,
      };

      const chopImage = workbook.addImage({
        buffer: new Uint8Array(readFileSync(invoiceData.issuerChopImagePath)).buffer,
        extension: "png",
      });

      let chopImageSetting;
      switch (invoiceData.companyName) {
        case CompanyName.SHVAL:
        case CompanyName.BJVAL:
        case CompanyName.CPV_SV:
        case CompanyName.CPV_VA:
        case CompanyName.CPV_STV:
        case CompanyName.SZVAL:
        case CompanyName.BJGF:
          chopImageSetting = CELL_ADDRESS.SIGN.CHOP.PRC;
          break;
        case CompanyName.HKVAL:
        case CompanyName.CORP:
        case CompanyName.RAL_ESG:
        case CompanyName.RAL_IC:
        default:
          chopImageSetting = CELL_ADDRESS.SIGN.CHOP.HK;
          break;
      }

      workbook.worksheets[0].addImage(chopImage, chopImageSetting);

      workbook.worksheets[0].getCell(CELL_ADDRESS.SIGN.COMP_NAME).value = invoiceData.issuerName;

      const outputFilePath = `${outputDir}/${invoiceData.fileName}.xlsx`;
      await workbook.xlsx.writeFile(outputFilePath);

      return outputFilePath;
    });
  }

  private async prepareInvoiceData(
    billingRequestWhere: BillingRequestWhereUniqueInput,
    ignoreJobStatus: boolean = false,
  ): Promise<InvoiceData> {
    const invoiceData = new InvoiceData();
    const billingRequest = await this.prismaService.billingRequest.findUnique({
      where: billingRequestWhere,
      include: {
        Job: {
          include: {
            JobMics: { include: { User: true } },
            JobFees: { orderBy: { billingStage: "asc" } },
          },
        },
        JobFees: { orderBy: { billingStage: "asc" } },
        BillingRecord: true,
      },
    });

    const jobFeesTotal = billingRequest.Job.JobFees.reduce(
      (accum, current) => accum + current.amount,
      0,
    );

    const mic = billingRequest.Job.JobMics.find(({ isPrimary }) => isPrimary);

    // get actual currency -> where billingRequest.currencyChange notnull && currencyChange !== job.currency
    const isRealChangeCurrency =
      !!billingRequest.currencyChange &&
      billingRequest.currencyChange !== billingRequest.Job.currency;

    const exchangeRate = isRealChangeCurrency
      ? (
          await this.apiService.exchangeRateMonthly({
            date: billingRequest.BillingRecord.createdAt.toISOString(),
            foreignCurrency: billingRequest.currencyChange as Currency,
            localCurrency: billingRequest.Job.currency as Currency,
          })
        ).exchangeRateMonthly.rate
      : 1;

    invoiceData.isNew = !billingRequest.BillingRecord.invoiceExcelFileId;
    invoiceData.micCode = mic.User.code;
    invoiceData.elRefCode = billingRequest.Job.elRefCode;
    invoiceData.jobCode = billingRequest.Job.code;
    invoiceData.engagementPartyCode = billingRequest.Job.engagementPartyCode;
    invoiceData.invoiceNo = billingRequest.invoiceNo;
    invoiceData.invoiceDate = moment(billingRequest.BillingRecord.createdAt).format("DD/MM/YYYY");
    invoiceData.disbursementAmount =
      billingRequest.currencyChange && exchangeRate !== 1
        ? Math.ceil(billingRequest.billingAmountForDisbursement / exchangeRate)
        : billingRequest.billingAmountForDisbursement / exchangeRate;
    invoiceData.amountUnit = billingRequest.currencyChange || billingRequest.Job.currency;
    invoiceData.lang = billingRequest.language;
    invoiceData.serviceDesc = billingRequest.Job.description;
    invoiceData.companyName = billingRequest.Job.companyName;

    const { findUniqueClient: client } = await this.apiService.companyName({
      where: { customerCode: billingRequest.Job.engagementPartyCode },
    });

    invoiceData.clientCompanyNameEN = client.name;
    invoiceData.clientCompanyNameZH = client.chineseName;
    invoiceData.clientCompanyNameCode = billingRequest.Job.engagementPartyCode;
    invoiceData.clientCompanyAddress = billingRequest.billingAddress.split("\n").join("");
    invoiceData.clientContactTel = billingRequest.contactNo;
    invoiceData.clientContactName = billingRequest.contactPerson;

    const { DISBURSEMENT_DESCRIPTION, VAT_DESCRIPTION, SERVICE_DESCRIPTION } =
      INVOICE_CONST_STRING[invoiceData.lang];

    invoiceData.totalPercentageOfJobFees = 0;
    let totalDecimalPercentageOfJobFees = new Decimal(0);

    invoiceData.jobRows = billingRequest.JobFees.map(({ amount, billingStage }) => {
      const numberAmount = amount;
      const isFinal = billingStage === billingRequest.Job.JobFees.length;
      const percentage = new Decimal(numberAmount).div(jobFeesTotal);
      const isValuation = billingRequest.invoiceNo.substring(0, 2) !== "RA";

      totalDecimalPercentageOfJobFees = totalDecimalPercentageOfJobFees.add(percentage);

      return {
        amount: billingRequest.currencyChange
          ? Math.ceil(numberAmount / exchangeRate)
          : numberAmount / exchangeRate,
        isFinal,
        percentage: percentage.toNumber(),
        stage: billingStage,
        description: SERVICE_DESCRIPTION.INSTALMENT({
          no: billingStage,
          percentage: `${percentage.mul(100).toFixed(2)}%`,
          isFinal,
          isValuation,
        }),
      };
    });

    invoiceData.totalPercentageOfJobFees = totalDecimalPercentageOfJobFees.toNumber();

    invoiceData.vatValue = billingRequest.Job.vatValue;
    if (invoiceData.vatValue) {
      const totalBeforeVat =
        billingRequest.JobFees.reduce((accum, current) => accum + current.amount, 0) +
        invoiceData.disbursementAmount;

      if (!billingRequest.Job.isVatInclusive) {
        invoiceData.vatDesc = VAT_DESCRIPTION(invoiceData.vatValue);
        invoiceData.vatAmount = Math.round(totalBeforeVat * invoiceData.vatValue);
      }
    }

    invoiceData.disbursementDesc = billingRequest.disbursementDescriptions
      ? `${DISBURSEMENT_DESCRIPTION.GENERAL_HEAD}${billingRequest.disbursementDescriptions
          .map((desc) => DISBURSEMENT_DESCRIPTION[desc] || desc)
          .join(DISBURSEMENT_DESCRIPTION.SEPARATE_SIGN)}${DISBURSEMENT_DESCRIPTION.GENERAL_TAIL}`
      : "";

    const issueCompany = ISSUER_COMPANY[billingRequest.Job.companyName];
    invoiceData.issuerName = issueCompany[`NAME_${invoiceData.lang}`];
    invoiceData.issuerAddress = issueCompany.ADDRESS_EN;

    switch (invoiceData.lang) {
      case Language.ZH_CN:
        invoiceData.issuerAddressZH = issueCompany.ADDRESS_ZH_CN;
        break;
      case Language.EN:
      case Language.ZH_HK:
      default:
        invoiceData.issuerAddressZH = issueCompany.ADDRESS_ZH_HK;
        break;
    }

    invoiceData.issuerTelephone = issueCompany.TEL;
    invoiceData.issuerFax = issueCompany.FAX || null;
    invoiceData.issuerChopImagePath = `${this.configService.get("AppConFig.pathRoot", {
      infer: true,
    })}${issueCompany.CHOP_PATH}`;
    invoiceData.paymentMethodRichText = issueCompany.PAYMENT(invoiceData.lang);
    invoiceData.serviceTitle = issueCompany.SERVICE_TITLE(invoiceData.lang);

    const billingStages = `${billingRequest.JobFees.map(({ billingStage }) => billingStage).join(
      ",",
    )}billing`;

    invoiceData.fileName = `${invoiceData.invoiceNo}_${
      invoiceData.clientCompanyNameEN || invoiceData.clientCompanyNameZH
    }_${billingStages}_(${invoiceData.elRefCode},${invoiceData.jobCode})`.replace(/(\/)/g, "");

    return invoiceData;
  }

  private async prepareEmailAndNotiData(options: {
    invoiceData: InvoiceData;
    billingRequestId: string;
  }): Promise<{ sendEmailInput: SendEmailInput; createNotificationArgs: CreateNotificationArgs }> {
    const { invoiceData, billingRequestId } = options;

    const { CreatedBy, Job } = await this.prismaService.billingRequest.findUnique({
      where: { id: billingRequestId },
      include: {
        Job: { include: { JobMics: true, JobMembers: true } },
        CreatedBy: true,
      },
    });

    const revised = invoiceData.isNew ? "" : "REVISED: ";
    const isTestEmail = this.configService.get("email.test", { infer: true });
    const testingEnv = isTestEmail ? "[TESTING ONLY] " : "";
    const subject = `${testingEnv}${revised}${invoiceData.invoiceNo} (${new Decimal(
      invoiceData.totalPercentageOfJobFees,
    )
      .mul(100)
      .toFixed(2)}% of job fee), ${invoiceData.clientCompanyNameEN}, ${invoiceData.jobCode}`;

    // TODO: Get all defaultReceiverEmails by calling resources api / our own user table
    let defaultReceiverEmails: string[] = [];
    const { APW, CORP, SHVAL, BJVAL, CPV, HKVAL, SZVAL, BJGF } = this.configService.get(
      "email.invoiceDefaultEmailAddresses",
      { infer: true },
    );

    if (!isTestEmail) {
      switch (invoiceData.companyName) {
        case CompanyName.CORP:
          defaultReceiverEmails = CORP;
          break;
        case CompanyName.HKVAL:
          defaultReceiverEmails = HKVAL;
          break;
        case CompanyName.RAL_ESG:
        case CompanyName.RAL_IC:
          defaultReceiverEmails = APW;
          break;
        case CompanyName.SHVAL:
          defaultReceiverEmails = SHVAL;
          break;
        case CompanyName.BJGF:
          defaultReceiverEmails = BJGF;
          break;
        case CompanyName.SZVAL:
          defaultReceiverEmails = SZVAL;
          break;
        case CompanyName.BJVAL:
          defaultReceiverEmails = BJVAL;
          break;
        case CompanyName.CPV_SV:
        case CompanyName.CPV_VA:
        case CompanyName.CPV_STV:
          defaultReceiverEmails = CPV;
          break;
        default:
          break;
      }
    }

    const jobMicEmails = Job.JobMics.map(({ email }) => email);
    const jobMemberEmails = Job.JobMembers.map(({ email }) => email);

    const toRecipients = isTestEmail
      ? [
          {
            emailAddress: {
              address: this.configService.get("email.testingEmailAddress", { infer: true }),
            },
          },
        ]
      : [...jobMicEmails, ...jobMemberEmails].map((email) => ({
          emailAddress: { address: email },
        }));

    const ccRecipients = isTestEmail
      ? [
          {
            emailAddress: {
              address: this.configService.get("email.testingEmailAddress", { infer: true }),
            },
          },
        ]
      : defaultReceiverEmails.map((email) => ({ emailAddress: { address: email } }));

    return {
      sendEmailInput: {
        sender: this.configService.get("email.invoiceSender", { infer: true }),
        subject,
        body: {
          content: `
          <div style="font-family: Segoe UI, sans-serif; color: #44546A;">
            <p>Dear all,</p>
            <p>The billing of ${invoiceData.invoiceNo} is now available.</p>
            <p>Please check it and reply to us if there is any mistake.</p>
            <p>Kindly advise Admin / Finance Staff the delivery method. Admin Staff will handle posting the invoice upon receiving Project Team member’s request.  </p>
          </div>
        `,
          contentType: "HTML",
        },
        toRecipients,
        ccRecipients,
        saveToSentItems: false,
      },
      createNotificationArgs: {
        emails: [...jobMicEmails, ...jobMemberEmails, ...defaultReceiverEmails],
        title: "Invoice Available",
        content: `${subject}. (<a href="${this.configService.get("URL.hostDownloadUrl", {
          infer: true,
        })}/billing-request/${billingRequestId}/invoice/pdf">${invoiceData.invoiceNo}.pdf</a>)`,
        type: NotificationType.AlertMessage,
      },
    };
  }

  async genInvoice(
    billingRequestWhere: BillingRequestWhereUniqueInput,
    ignoreJobStatus: boolean = false,
  ) {
    const invoiceData = await this.prepareInvoiceData(billingRequestWhere, ignoreJobStatus);

    const excelFilePath = await this.generateExcel({
      invoiceData,
      outputDir: this.configService.get("AppConFig.dirInvoice", { infer: true }),
    });

    const { BillingRecord, id } = await this.prismaService.billingRequest.findUnique({
      where: billingRequestWhere,
      include: { BillingRecord: true },
    });

    const formData = new FormData();
    formData.append("file", createReadStream(excelFilePath));

    const res = await this.httpService.axiosRef.post(
      `${this.configService.get("URL.officeHelperServerUrl", {
        infer: true,
      })}/convert-excel-to-pdf`,
      formData,
      {
        headers: formData.getHeaders(),
        responseType: "stream",
      },
    );

    const pdfFilePath = `${this.configService.get("AppConFig.dirInvoice", { infer: true })}/${
      invoiceData.fileName
    }.pdf`;

    const pdfWrite = createWriteStream(pdfFilePath);

    res.data.pipe(pdfWrite);

    return new Promise<string | Error>((resolve, reject) => {
      pdfWrite.on("finish", async () => {
        try {
          await this.prismaService.billingRecord.update({
            data: {
              InvoiceExcelFile: {
                create: {
                  path: excelFilePath,
                  filename: `${invoiceData.fileName}.xlsx`,
                  mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                },
              },
              InvoicePdfFile: {
                create: {
                  path: pdfFilePath,
                  filename: `${invoiceData.fileName}.pdf`,
                  mimeType: "application/pdf",
                },
              },
            },
            where: {
              id: BillingRecord.id,
            },
          });

          const { sendEmailInput, createNotificationArgs } = await this.prepareEmailAndNotiData({
            invoiceData,
            billingRequestId: id,
          });

          const pdfFileBase64 = await promises.readFile(pdfFilePath, {
            encoding: "base64",
          });

          await this.apiService.sendEmail({
            sendEmailData: {
              ...sendEmailInput,
              fileAttachments: [
                {
                  name: `${invoiceData.fileName}.pdf`,
                  contentBytes: pdfFileBase64,
                },
              ],
            },
          });

          await this.apiService.createNotification({ createNotificationArgs });

          resolve(pdfFilePath);
        } catch (error) {
          reject(error);
        }
      });

      pdfWrite.on("error", (e) => reject(e));
    });
  }

  async uploadFileToAccountFolder({ localFilePath }: UploadFileToAccountNsArgs): Promise<boolean> {
    const fileName = path.basename(localFilePath);
    const { folder, yearFolder } = this.getAccountFolderFromJobCode(fileName);

    const basePath = this.accountServerConfigs.accountInvoiceRootPath;
    const subfolder = this.subfolder[folder];
    const remoteFilePath = path.join(basePath, subfolder, yearFolder);
    const remoteFilePathWithFileName = path.join(remoteFilePath, fileName);

    const connection = new NodeSSH();
    const config = this.sshClientConfig;
    const maxRetry = 3;

    try {
      await connection.connect(config).then(() => true);
    } catch (err) {
      await this.reconnectSsh2(connection, config, maxRetry, 0, err as Error);
    }

    try {
      await connection.putFile(localFilePath, remoteFilePathWithFileName);
      return true;
    } catch (error) {
      throw new Error(`Failed to upload file: ${(error as Error).message}`);
    } finally {
      connection.dispose();
    }
  }

  private async reconnectSsh2(
    connection: NodeSSH,
    config: any,
    maxRetry: number,
    retryCount: number,
    error?: Error,
  ) {
    if (retryCount >= maxRetry) {
      throw new Error(`ssh2 reconnect fail after ${maxRetry} times, error:${error}`);
    }
    await new Promise((resolve) => {
      setTimeout(resolve, 5000);
    });
    const result = await connection
      .connect(config)
      .then(() => Promise.resolve(true))
      .catch(() => this.reconnectSsh2(connection, config, maxRetry, retryCount + 1, error));
    return result;
  }

  private getAccountFolderFromJobCode(fileName: string): {
    folder: AccountSubfolder;
    yearFolder: string;
  } {
    const invoiceNumberMatch = fileName.match(/^([A-Z]{2,3}\d{2})\d{4}/);
    if (!invoiceNumberMatch) {
      throw new Error(`Invalid filename format: ${fileName}`);
    }

    const invoiceNumberPrefix = invoiceNumberMatch[1];
    const invoiceCategory = invoiceNumberPrefix.match(/^([A-Z]{2,3})/)?.[1];
    const invoiceYear = `20${invoiceNumberPrefix.match(/\d{2}$/)?.[0]}`;

    let folder: AccountSubfolder;
    if (this.invoiceCode[AccountSubfolder.VAL].includes(invoiceCategory)) {
      folder = AccountSubfolder.VAL;
    } else if (this.invoiceCode[AccountSubfolder.RAL].includes(invoiceCategory)) {
      folder = AccountSubfolder.RAL;
    } else if (this.invoiceCode[AccountSubfolder.PPL].includes(invoiceCategory)) {
      folder = AccountSubfolder.PPL;
    } else if (this.invoiceCode[AccountSubfolder.CORP].includes(invoiceCategory)) {
      folder = AccountSubfolder.CORP;
    } else {
      throw new Error(`Unknown Invoice prefix: ${invoiceCategory}`);
    }

    const yearFolder = `${invoiceYear}-AIR`;

    return { folder, yearFolder };
  }
}
