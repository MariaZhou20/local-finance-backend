import { Language } from "@prisma/client";
import { RichText } from "exceljs";

export interface ConstInvoice {
  ADDRESS: string;
  TELEPHONE: string;
  FAX: string;
  DISBURSEMENT_DESCRIPTION: {
    GENERAL_HEAD: string;
    GENERAL_TAIL: string;
    ACCOMMODATION: string;
    MEAL: string;
    FLIGHT_TICKET: string;
    OT_MEAL: string;
    OT_TRANSPORTATION: string;
    PRINTING: string;
    SEARCH_FEE: string;
    TRAIN_TICKET: string;
    TRANSPORTATION: string;
    SEPARATE_SIGN: string;
  };
  SERVICE_DESCRIPTION: {
    INSTALMENT: (options: {
      no: number;
      percentage: string;
      isFinal: boolean;
      isValuation: boolean;
    }) => string;
    TITLE: {
      ADVISORY: string;
      VALUATION: string;
      SV: string;
      VA: string;
      STV: string;
    };
  };
  VAT_DESCRIPTION: (vat: number) => string;
}

export interface ConstIssuerCompany {
  NAME_EN: string;
  NAME_ZH_HK: string;
  NAME_ZH_CN: string;
  ADDRESS_EN: string;
  ADDRESS_ZH_HK: string;
  ADDRESS_ZH_CN: string;
  BANK_NAME_ZH_HK: string;
  BANK_NAME_ZH_CN: string;
  BANK_NAME_EN: string;
  BANK_ADDRESS_ZH_HK?: string;
  BANK_ADDRESS_ZH_CN?: string;
  BANK_ADDRESS_EN?: string;
  BRANCH_CODE: string;
  SWIFT_CODE: string;
  ACCOUNT_NO: string;
  TEL: string;
  FAX: string;
  PAYMENT: (lang: Language) => RichText[];
  SERVICE_TITLE: (lang: Language) => string;
  CHOP_PATH: string;
  [key: string]: any;
}

export interface ConstCommonIssuerCompanyWord {
  CHEQUE_HEADER_ZH_HK: string;
  CHEQUE_HEADER_EN: string;
  CHEQUE_HEADER_ZH_CN: string;
  PARAGRAPH_SPACE: string;
  SUBPARAGRAPH_SPACE: string;
  DEPOSITE_ACTION_ZH_HK: string;
  DEPOSITE_ACTION_ZH_CN: string;
  DEPOSITE_ACTION_EN: string;
  SWIFT_CODE_EN: string;
  SWIFT_CODE_ZH_HK: string;
  SWIFT_CODE_ZH_CN: string;
  BANK_ADDRESS_ZH_HK: string;
  BANK_ADDRESS_ZH_CN: string;
  BANK_ADDRESS_EN: string;
  BANK_NO_EN: string;
  BANK_NO_ZH_HK: string;
  BANK_NO_ZH_CN: string;
  BRANCH_CODE_EN: string;
  BRANCH_CODE_ZH_HK: string;
  BRANCH_CODE_ZH_CN: string;
  OR_EN: string;
  OR_ZH_HK: string;
  OR_ZH_CN: string;
  PAYMENT_ZH_HK?: string;
  PAYMENT_ZH_CN?: string;
  [k: string]: any;
}

export interface JobRow {
  stage: number;
  amount: number;
  percentage: number;
  description: string;
  isFinal: boolean;
}

export interface UploadFileToAccountNsArgs {
  localFilePath: string;
}

export enum AccountSubfolder {
  VAL = "VAL",
  RAL = "RAL",
  PPL = "PPL",
  CORP = "CORP",
}
