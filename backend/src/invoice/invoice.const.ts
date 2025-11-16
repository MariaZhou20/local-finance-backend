import { Font, Worksheet } from "exceljs";
import { CompanyName, Language } from "../graphql-definition.js";

import {
  ConstCommonIssuerCompanyWord,
  ConstInvoice,
  ConstIssuerCompany,
} from "./invoice.interface.js";
import { issuerPayment } from "./invoice.utils.js";

export const FONT_ENG = "Noto Sans";
export const FONT_CHINESE = "Noto Sans TC";

export const EngFontSetting: Partial<Font> = {
  name: FONT_ENG,
  size: 8,
};

export const ChineseFontSetting: Partial<Font> = {
  name: FONT_CHINESE,
  size: 8,
};

export const commonIssuerCompanyWord: ConstCommonIssuerCompanyWord = {
  CHEQUE_HEADER_ZH_HK: "請用劃線支票抬頭",
  CHEQUE_HEADER_ZH_CN: "请用划线支票抬头",
  CHEQUE_HEADER_EN: "CHEQUE SHOULD BE CROSSED AND MAKE PAYABLE TO",
  PARAGRAPH_SPACE: "   ",
  SUBPARAGRAPH_SPACE: "       ",
  DEPOSITE_ACTION_EN: "PAYMENT IN BANK ACCOUNT",
  DEPOSITE_ACTION_ZH_HK: "請存入",
  DEPOSITE_ACTION_ZH_CN: "请存入",
  BANK_ADDRESS_ZH_HK: "銀行地址",
  BANK_ADDRESS_ZH_CN: "银行地址",
  BANK_ADDRESS_EN: "Bank Address",
  SWIFT_CODE_EN: "Swift Code",
  SWIFT_CODE_ZH_HK: "銀行代碼",
  SWIFT_CODE_ZH_CN: "银行代码",
  BANK_NO_EN: "A/C",
  BANK_NO_ZH_HK: "戶口號碼",
  BANK_NO_ZH_CN: "户口号码",
  BRANCH_CODE_EN: "Branch Code",
  BRANCH_CODE_ZH_HK: "開戶行行號",
  BRANCH_CODE_ZH_CN: "开户行行号",
  OR_EN: "OR",
  OR_ZH_HK: "或",
  OR_ZH_CN: "或",
  PAYMENT_ZH_HK: "請將付款收據連發票號碼電郵或傳真至",
  PAYMENT_ZH_CN: "请将付款收据连发票号码电邮或传真至",
};

export const INVOICE_CONST_STRING: Record<Language, ConstInvoice> = {
  [Language.EN]: {
    ADDRESS: "Address     : ",
    TELEPHONE: "Telephone : ",
    FAX: "Fax :",
    DISBURSEMENT_DESCRIPTION: {
      GENERAL_HEAD: "Disbursement (",
      GENERAL_TAIL: ")",
      ACCOMMODATION: "Accommodation",
      MEAL: "Meal",
      FLIGHT_TICKET: "Flight Ticket",
      OT_MEAL: "OT Meal",
      OT_TRANSPORTATION: "OT Transportation",
      PRINTING: "Printing & Courier Fee and etc.",
      SEARCH_FEE: "Search Fee",
      TRAIN_TICKET: "Train Ticket",
      TRANSPORTATION: "Transportation",
      SEPARATE_SIGN: ", ",
    },
    SERVICE_DESCRIPTION: {
      INSTALMENT: ({ no, percentage, isFinal }) => {
        const assessmentFee = "agreed fee";
        let feeStatement = "";

        switch (no) {
          case 1:
            feeStatement = "deposit of";
            if (isFinal) {
              feeStatement = "billing of";
            }
            break;
          default:
            feeStatement = "billing of";
            if (isFinal) {
              feeStatement = "balance of";
            }
            break;
        }

        return `${percentage} ${feeStatement} ${assessmentFee}`;
      },
      TITLE: {
        ADVISORY: "",
        VALUATION: "",
        SV: "",
        VA: "",
        STV: "",
      },
    },
    VAT_DESCRIPTION: (vat) => `VAT, Taxes & Add-ons(${Math.round(vat * 100 * 100) / 100}%)`,
  },
  [Language.ZH_HK]: {
    ADDRESS: "地址 : ",
    TELEPHONE: "電話 : ",
    FAX: "傳真 : ",
    DISBURSEMENT_DESCRIPTION: {
      GENERAL_HEAD: "代墊費用 (",
      GENERAL_TAIL: ") ",
      ACCOMMODATION: "住宿",
      MEAL: "餐飲費用",
      FLIGHT_TICKET: "機票",
      OT_MEAL: "加班餐費",
      OT_TRANSPORTATION: "加班交通費",
      PRINTING: "打印費﹑郵遞費及其他",
      SEARCH_FEE: "查冊費",
      TRAIN_TICKET: "火車票",
      TRANSPORTATION: "交通費用",
      SEPARATE_SIGN: "﹑",
    },
    SERVICE_DESCRIPTION: {
      INSTALMENT: ({ no, percentage, isFinal, isValuation }) => {
        const assessmentDesc = isValuation ? "評估" : "諮詢";
        const assessmentFee = `${assessmentDesc}費用`;
        const isFinalStatement = isFinal ? "最後" : "";
        const chineseNo = no.toLocaleString("zh-Hans-HK-u-nu-hanidec");

        if (no === 1 && isFinal) {
          return `${assessmentFee}的${percentage}`;
        }
        return `第${chineseNo}期 - ${assessmentFee}${isFinalStatement}的${percentage}`;
      },
      TITLE: {
        ADVISORY: "諮詢項目",
        VALUATION: "評估項目",
        SV: "資產評估項目",
        VA: "估值項目",
        STV: "資產評估項目",
      },
    },
    VAT_DESCRIPTION: (vat) => `增值稅、稅金及附加（${vat * 100}％）`,
  },
  [Language.ZH_CN]: {
    ADDRESS: "地址 : ",
    TELEPHONE: "电话 : ",
    FAX: "传真 : ",
    DISBURSEMENT_DESCRIPTION: {
      GENERAL_HEAD: "代垫费用 (",
      GENERAL_TAIL: ") ",
      ACCOMMODATION: "住宿",
      MEAL: "餐饮费用",
      FLIGHT_TICKET: "机票",
      OT_MEAL: "加班餐费",
      OT_TRANSPORTATION: "加班交通费",
      PRINTING: "打印费﹑邮递费及其他",
      SEARCH_FEE: "查册费",
      TRAIN_TICKET: "火车票",
      TRANSPORTATION: "交通费用",
      SEPARATE_SIGN: "﹑",
    },
    SERVICE_DESCRIPTION: {
      INSTALMENT: ({ no, percentage, isFinal, isValuation }) => {
        const assessmentDesc = isValuation ? "评估" : "谘询";
        const assessmentFee = `${assessmentDesc}费用`;
        const isFinalStatement = isFinal ? "最后" : "";
        const chineseNo = no.toLocaleString("zh-Hans-CN-u-nu-hanidec");

        if (no === 1 && isFinal) {
          return `${assessmentFee}的${percentage}`;
        }
        return `第${chineseNo}期 - ${assessmentFee}${isFinalStatement}的${percentage}`;
      },
      TITLE: {
        ADVISORY: "咨询项目",
        VALUATION: "评估项目",
        SV: "资产评估项目",
        VA: "估值项目",
        STV: "资产评估项目",
      },
    },
    VAT_DESCRIPTION: (vat) => `增值税、税金及附加（${vat * 100}％）`,
  },
};

export const CELL_ADDRESS = {
  PRINT_AREA: "B2:I57",
  ISSUER: {
    COMP_NAME: "C4",
    COMP_ADDRESS_EN: "D5",
    COMP_ADDRESS_ZH: "D6",
    COMP_TEL: "D7",
    COMP_FAX: "G7",
  },
  CUSTOMER: {
    COMP_NAME_CODE: "D11",
    COMP_NAME_EN: "D12",
    COMP_NAME_ZH: "D13",
    COMP_ADDRESS: "D14",
    CONTACT_NAME: "D17",
    CONTACT_TEL: "D18",
  },
  INVOICE: {
    DATE: "I13",
    NO: "I14",
  },
  SERVICE: {
    JOB_FEE_UNIT: "H21",
    AMOUNT_UNIT: "I21",
    SERVICE_TITLE: "B22",
    SERVICE_DESC: "D22",
    REFERENCE: "H15",
    MIC_CODE: "I16",
    JOB_FEE_FIRST_ADDRESS: "H26",
    JOB_DESC_FIRST_ADDRESS: "D26",
    DISBURSEMENT_DESC_ADDRESS: "D32",
    DISBURSEMENT_AMOUNT_ADDRESS: "I32",
    VAT_DESC_ADDRESS: "D35",
    VAT_AMOUNT_ADDRESS: "I35",
    PAYMENT_METHOD: "B37",
    TOTAL_AMOUNT: "I37",
    TOTAL_AMOUNT_SUM_ADDRESS: "I22:I35",
  },
  SIGN: {
    COMP_NAME: "C47",
    CHOP: {
      HK: {
        tl: {
          col: 3,
          row: 47,
        },
        editAs: "absolute",
        ext: { width: 98, height: 98 },
      } as Parameters<Worksheet["addImage"]>[1],
      PRC: {
        tl: {
          col: 3,
          row: 47,
        },
        editAs: "absolute",
        ext: { width: 156, height: 156 },
      } as Parameters<Worksheet["addImage"]>[1],
    },
  },
};

export const ISSUER_COMPANY: Record<CompanyName, ConstIssuerCompany> = {
  [CompanyName.HKVAL]: {
    NAME_EN: "AVISTA VALUATION ADVISORY LIMITED",
    NAME_ZH_HK: "艾華迪評估諮詢有限公司",
    NAME_ZH_CN: "艾华迪评估咨询有限公司",
    ADDRESS_EN:
      "Suites 2401-06, 24/F, Everbright Centre, No 108 Gloucester Road, Wan Chai, Hong Kong",
    ADDRESS_ZH_HK: "香港灣仔告士打道108號光大中心24樓2401-06室",
    ADDRESS_ZH_CN: "香港湾仔告士打道108号光大中心24楼2401-06室",
    TEL: "+852 3702 7338",
    FAX: "+852 3914 6388",
    ACCOUNT_NO: "614-020-899-838",
    BANK_NAME_EN: "The Hongkong and Shanghai Banking Corporation Limited",
    BANK_NAME_ZH_HK: "香港上海匯豐銀行有限公司",
    BANK_NAME_ZH_CN: "香港上海汇丰银行有限公司",
    BANK_ADDRESS_EN: "Head Office 1 Queen's Road Central Hong Kong",
    BANK_ADDRESS_ZH_HK: "匯豐總行 香港皇后大道中1號",
    BANK_ADDRESS_ZH_CN: "汇丰总行 香港皇后大道中1号",
    BRANCH_CODE: null,
    SWIFT_CODE: "HSBCHKHHHKH",
    PAYMENT: (lang) => issuerPayment(lang, ISSUER_COMPANY.HKVAL),
    SERVICE_TITLE: (lang) => INVOICE_CONST_STRING[lang].SERVICE_DESCRIPTION.TITLE.VALUATION,
    CHOP_PATH: "/assets/img/AVA_HKVAL_CHOP.png",
  },
  [CompanyName.SHVAL]: {
    NAME_EN: "Avista Business Consulting(Shanghai) Co.,Ltd.",
    NAME_ZH_HK: "艾華迪商務諮詢（上海）有限公司",
    NAME_ZH_CN: "艾华迪商务咨询（上海）有限公司",
    ADDRESS_EN:
      "Unit C, 23/F, PhaseⅡ, Sino-Ocean Tower, No.618 East Yan An Road, Huangpu District, Shanghai, PRC",
    ADDRESS_ZH_HK: "上海市黃浦區延安東路618號遠洋商業大廈二期23層C室",
    ADDRESS_ZH_CN: "上海市黄浦区延安东路618号远洋商业大厦二期23层C室",
    TEL: "+021 3316 0290",
    FAX: "+021 3316 0292",
    ACCOUNT_NO: "121909325210106",
    BANK_ADDRESS_EN: null,
    BANK_ADDRESS_ZH_HK: null,
    BANK_ADDRESS_ZH_CN: null,
    BANK_NAME_EN: "China Merchants Bank Shanghai Zhangyang sub-branch",
    BANK_NAME_ZH_HK: "招商銀行股份有限公司上海張楊支行",
    BANK_NAME_ZH_CN: "招商银行股份有限公司上海张杨支行",
    BRANCH_CODE: "308290003214",
    SWIFT_CODE: null,
    PAYMENT: (lang) => issuerPayment(lang, ISSUER_COMPANY.SHVAL),
    SERVICE_TITLE: (lang) => INVOICE_CONST_STRING[lang].SERVICE_DESCRIPTION.TITLE.VALUATION,
    CHOP_PATH: "/assets/img/AVA_SHVAL_CHOP.png",
  },
  [CompanyName.BJVAL]: {
    NAME_EN: "Avista Business Consulting(Beijing) Co.,Ltd.",
    NAME_ZH_HK: "艾華迪商務諮詢（北京）有限公司",
    NAME_ZH_CN: "艾华迪商务咨询（北京）有限公司",
    ADDRESS_EN:
      "Unit 2505, 25/F, Block C, Sino-Ocean Office Park, No.5, South Jinghua Road, Chaoyang District, Beijing, PRC",
    ADDRESS_ZH_HK: "北京市朝陽區景華南街5號遠洋光華國際C座25層2505室",
    ADDRESS_ZH_CN: "北京市朝阳区景华南街5号远洋光华国际C座25层2505室",
    TEL: "+010 8516 4996",
    FAX: "",
    ACCOUNT_NO: "110930831210501",
    BANK_ADDRESS_EN: null,
    BANK_ADDRESS_ZH_HK: null,
    BANK_ADDRESS_ZH_CN: null,
    BANK_NAME_EN: "China Merchants Bank Co., Ltd. Beijing Guomao East Sub-branch",
    BANK_NAME_ZH_HK: "招商銀行股份有限公司北京國貿東支行",
    BANK_NAME_ZH_CN: "招商银行股份有限公司北京国贸东支行",
    BRANCH_CODE: "308100005457",
    SWIFT_CODE: null,
    PAYMENT: (lang) => issuerPayment(lang, ISSUER_COMPANY.BJVAL),
    SERVICE_TITLE: (lang) => INVOICE_CONST_STRING[lang].SERVICE_DESCRIPTION.TITLE.VALUATION,
    CHOP_PATH: "/assets/img/AVA_BJVAL_CHOP.png",
  },
  [CompanyName.BJGF]: {
    NAME_EN: "AVISTA ASSET APPRAISAL (BEIJING) CO., LTD.",
    NAME_ZH_HK: "艾華迪資產評估（北京）有限公司",
    NAME_ZH_CN: "艾华迪资产评估（北京）有限公司",
    ADDRESS_EN:
      "Unit 2505, 25/F, Block C, Sino-Ocean Office Park, No.5, South Jinghua Road, Chaoyang District, Beijing, PRC",
    ADDRESS_ZH_HK: "北京市朝陽區景華南街5號遠洋光華國際C座25層2505室",
    ADDRESS_ZH_CN: "北京市朝阳区景华南街5号远洋光华国际C座25层2505室",
    TEL: "+010 8516 4996",
    FAX: "",
    ACCOUNT_NO: "110939784610501",
    BANK_ADDRESS_EN: null,
    BANK_ADDRESS_ZH_HK: null,
    BANK_ADDRESS_ZH_CN: null,
    BANK_NAME_EN: "China Merchants Bank Beijing east third ring sub-branch",
    BANK_NAME_ZH_HK: "招商銀行股份有限公司北京東三環支行",
    BANK_NAME_ZH_CN: "招商银行股份有限公司北京东三环支行",
    BRANCH_CODE: "308100005078",
    SWIFT_CODE: "CMBCCNBS",
    PAYMENT: (lang) => issuerPayment(lang, ISSUER_COMPANY.BJGF),
    SERVICE_TITLE: (lang) => INVOICE_CONST_STRING[lang].SERVICE_DESCRIPTION.TITLE.VALUATION,
    CHOP_PATH: "/assets/img/AVA_BJVAL_CHOP.png",
  },
  [CompanyName.RAL_ESG]: {
    NAME_EN: "AVISTA RISK ADVISORY LIMITED",
    NAME_ZH_HK: "艾華迪風險諮詢有限公司",
    NAME_ZH_CN: "艾华迪风险咨询有限公司",
    ADDRESS_EN:
      "Suites 2401-06, 24/F, Everbright Centre, No 108 Gloucester Road, Wan Chai, Hong Kong",
    ADDRESS_ZH_HK: "香港灣仔告士打道108號光大中心24樓2401-06室",
    ADDRESS_ZH_CN: "香港湾仔告士打道108号光大中心24楼2401-06室",
    TEL: "+852 3702 7338",
    FAX: "+852 3914 6388",
    ACCOUNT_NO: "499-873-313-838",
    BANK_ADDRESS_EN: "Head Office 1 Queen's Road Central Hong Kong",
    BANK_ADDRESS_ZH_HK: "匯豐總行 香港皇后大道中1號",
    BANK_ADDRESS_ZH_CN: "汇丰总行 香港皇后大道中1号",
    BANK_NAME_EN: "The Hongkong and Shanghai Banking Corporation Limited",
    BANK_NAME_ZH_HK: "香港上海匯豐銀行有限公司",
    BANK_NAME_ZH_CN: "香港上海汇丰银行有限公司",
    BRANCH_CODE: null,
    SWIFT_CODE: "HSBCHKHHHKH",
    PAYMENT: (lang) => issuerPayment(lang, ISSUER_COMPANY.RAL_ESG),
    SERVICE_TITLE: (lang) => INVOICE_CONST_STRING[lang].SERVICE_DESCRIPTION.TITLE.ADVISORY,
    CHOP_PATH: "/assets/img/AVA_RAL_CHOP.png",
  },
  [CompanyName.RAL_IC]: {
    NAME_EN: "AVISTA RISK ADVISORY LIMITED",
    NAME_ZH_HK: "艾華迪風險諮詢有限公司",
    NAME_ZH_CN: "艾华迪风险咨询有限公司",
    ADDRESS_EN:
      "Suites 2401-06, 24/F, Everbright Centre, No 108 Gloucester Road, Wan Chai, Hong Kong",
    ADDRESS_ZH_HK: "香港灣仔告士打道108號光大中心24樓2401-06室",
    ADDRESS_ZH_CN: "香港湾仔告士打道108号光大中心24楼2401-06室",
    TEL: "+852 3702 7338",
    FAX: "+852 3914 6388",
    ACCOUNT_NO: "499-873-313-838",
    BANK_ADDRESS_EN: "Head Office 1 Queen's Road Central Hong Kong",
    BANK_ADDRESS_ZH_HK: "匯豐總行 香港皇后大道中1號",
    BANK_ADDRESS_ZH_CN: "汇丰总行 香港皇后大道中1号",
    BANK_NAME_EN: "The Hongkong and Shanghai Banking Corporation Limited",
    BANK_NAME_ZH_HK: "香港上海匯豐銀行有限公司",
    BANK_NAME_ZH_CN: "香港上海汇丰银行有限公司",
    BRANCH_CODE: null,
    SWIFT_CODE: "HSBCHKHHHKH",
    PAYMENT: (lang) => issuerPayment(lang, ISSUER_COMPANY.RAL_IC),
    SERVICE_TITLE: (lang) => INVOICE_CONST_STRING[lang].SERVICE_DESCRIPTION.TITLE.ADVISORY,
    CHOP_PATH: "/assets/img/AVA_RAL_CHOP.png",
  },
  [CompanyName.CPV_SV]: {
    NAME_EN: "AVISTA ASSET APPRAISAL (BEIJING) CO., LTD.",
    NAME_ZH_HK: "艾華迪資產評估（北京）有限公司",
    NAME_ZH_CN: "艾华迪资产评估（北京）有限公司",
    ADDRESS_EN:
      "Unit 2505, 25/F, Block C, Sino-Ocean Office Park, No.5, South Jinghua Road, Chaoyang District, Beijing, PRC",
    ADDRESS_ZH_HK: "北京市朝陽區景華南街5號遠洋光華國際C座25層2505室",
    ADDRESS_ZH_CN: "北京市朝阳区景华南街5号远洋光华国际C座25层2505室",
    TEL: "+010 8516 4996",
    FAX: "",
    ACCOUNT_NO: "110939784610501",
    BANK_ADDRESS_EN: null,
    BANK_ADDRESS_ZH_HK: null,
    BANK_ADDRESS_ZH_CN: null,
    BANK_NAME_EN: "China Merchants Bank Beijing east third ring sub-branch",
    BANK_NAME_ZH_HK: "招商銀行股份有限公司北京東三環支行",
    BANK_NAME_ZH_CN: "招商银行股份有限公司北京东三环支行",
    BRANCH_CODE: "308100005078",
    SWIFT_CODE: "CMBCCNBS",
    PAYMENT: (lang) => issuerPayment(lang, ISSUER_COMPANY.CPV_SV),
    SERVICE_TITLE: (lang) => INVOICE_CONST_STRING[lang].SERVICE_DESCRIPTION.TITLE.SV,
    CHOP_PATH: "/assets/img/AVA_CPV_CHOP.png",
  },
  [CompanyName.CPV_VA]: {
    NAME_EN: "AVISTA ASSET APPRAISAL (BEIJING) CO., LTD.",
    NAME_ZH_HK: "艾華迪資產評估（北京）有限公司",
    NAME_ZH_CN: "艾华迪资产评估（北京）有限公司",
    ADDRESS_EN:
      "Unit 2505, 25/F, Block C, Sino-Ocean Office Park, No.5, South Jinghua Road, Chaoyang District, Beijing, PRC",
    ADDRESS_ZH_HK: "北京市朝陽區景華南街5號遠洋光華國際C座25層2505室",
    ADDRESS_ZH_CN: "北京市朝阳区景华南街5号远洋光华国际C座25层2505室",
    TEL: "+010 8516 4996",
    FAX: "",
    ACCOUNT_NO: "110939784610501",
    BANK_ADDRESS_EN: null,
    BANK_ADDRESS_ZH_HK: null,
    BANK_ADDRESS_ZH_CN: null,
    BANK_NAME_EN: "China Merchants Bank Beijing east third ring sub-branch",
    BANK_NAME_ZH_HK: "招商銀行股份有限公司北京東三環支行",
    BANK_NAME_ZH_CN: "招商银行股份有限公司北京东三环支行",
    BRANCH_CODE: "308100005078",
    SWIFT_CODE: "CMBCCNBS",
    PAYMENT: (lang) => issuerPayment(lang, ISSUER_COMPANY.CPV_VA),
    SERVICE_TITLE: (lang) => INVOICE_CONST_STRING[lang].SERVICE_DESCRIPTION.TITLE.VA,

    CHOP_PATH: "/assets/img/AVA_CPV_CHOP.png",
  },
  [CompanyName.CPV_STV]: {
    NAME_EN: "AVISTA ASSET APPRAISAL (BEIJING) CO., LTD.",
    NAME_ZH_HK: "艾華迪資產評估（北京）有限公司",
    NAME_ZH_CN: "艾华迪资产评估（北京）有限公司",
    ADDRESS_EN:
      "Unit 2505, 25/F, Block C, Sino-Ocean Office Park, No.5, South Jinghua Road, Chaoyang District, Beijing, PRC",
    ADDRESS_ZH_HK: "北京市朝陽區景華南街5號遠洋光華國際C座25層2505室",
    ADDRESS_ZH_CN: "北京市朝阳区景华南街5号远洋光华国际C座25层2505室",
    TEL: "+010 8516 4996",
    FAX: "",
    ACCOUNT_NO: "110939784610501",
    BANK_ADDRESS_EN: null,
    BANK_ADDRESS_ZH_HK: null,
    BANK_ADDRESS_ZH_CN: null,
    BANK_NAME_EN: "China Merchants Bank Beijing east third ring sub-branch",
    BANK_NAME_ZH_HK: "招商銀行股份有限公司北京東三環支行",
    BANK_NAME_ZH_CN: "招商银行股份有限公司北京东三环支行",
    BRANCH_CODE: "308100005078",
    SWIFT_CODE: "CMBCCNBS",
    PAYMENT: (lang) => issuerPayment(lang, ISSUER_COMPANY.CPV_SV),
    SERVICE_TITLE: (lang) => INVOICE_CONST_STRING[lang].SERVICE_DESCRIPTION.TITLE.STV,
    CHOP_PATH: "/assets/img/AVA_CPV_CHOP.png",
  },
  [CompanyName.SZVAL]: {
    NAME_EN: "Avista Business Consulting (ShenZhen) Co., Ltd",
    NAME_ZH_HK: "艾華迪商務諮詢（深圳）有限公司",
    NAME_ZH_CN: "艾华迪商务咨询（深圳）有限公司",
    ADDRESS_EN:
      "Unit 1904, 19/F, Centralcon Tower, No. 3088 Jintian Road, Futian District, Shenzhen, PRC",
    ADDRESS_ZH_HK: "深圳市福田區金田路3088號中洲大廈1904室",
    ADDRESS_ZH_CN: "深圳市福田区金田路3088号中洲大厦1904室",
    TEL: "+021 3316 0290",
    FAX: "+021 3316 0292",
    ACCOUNT_NO: "755955278110902",
    BANK_NAME_EN: "China Merchants Bank Co., LTD. Shenzhen Times Square Branch",
    BANK_NAME_ZH_HK: "招商銀行股份有限公司深圳時代廣場支行",
    BANK_NAME_ZH_CN: "招商银行股份有限公司深圳时代广场支行",
    BANK_ADDRESS_EN: null,
    BANK_ADDRESS_ZH_HK: null,
    BANK_ADDRESS_ZH_CN: null,
    BRANCH_CODE: "308584001522",
    SWIFT_CODE: "CMBCCNBS",
    PAYMENT: (lang) => issuerPayment(lang, ISSUER_COMPANY.SZVAL),
    SERVICE_TITLE: (lang) => INVOICE_CONST_STRING[lang].SERVICE_DESCRIPTION.TITLE.VALUATION,
    CHOP_PATH: "/assets/img/AVA_SZVAL_CHOP.png",
  },
  [CompanyName.CORP]: {
    NAME_EN: "Avista Corporate Advisory Limited",
    NAME_ZH_HK: "艾華迪企業諮詢有限公司",
    NAME_ZH_CN: "艾华迪企业咨询有限公司",
    ADDRESS_EN:
      "Suites 2401-06, 24/F, Everbright Centre, No 108 Gloucester Road, Wan Chai, Hong Kong",
    ADDRESS_ZH_HK: "香港灣仔告士打道108號光大中心24樓2401-06室",
    ADDRESS_ZH_CN: "香港湾仔告士打道108号光大中心24楼2401-06室",
    TEL: "+852 3702 7338",
    FAX: "+852 3914 6388",
    ACCOUNT_NO: "809-879927-838",
    BANK_NAME_EN: "The Hongkong and Shanghai Banking Corporation Limited",
    BANK_NAME_ZH_HK: "香港上海匯豐銀行有限公司",
    BANK_NAME_ZH_CN: "香港上海汇丰银行有限公司",
    BANK_ADDRESS_EN: "Head Office 1 Queen's Road Central Hong Kong",
    BANK_ADDRESS_ZH_HK: "匯豐總行 香港皇后大道中1號",
    BANK_ADDRESS_ZH_CN: "汇丰总行 香港皇后大道中1号",
    BRANCH_CODE: null,
    SWIFT_CODE: "HSBCHKHHHKH",
    PAYMENT: (lang) => issuerPayment(lang, ISSUER_COMPANY.CORP),
    SERVICE_TITLE: (lang) => INVOICE_CONST_STRING[lang].SERVICE_DESCRIPTION.TITLE.VALUATION,
    CHOP_PATH: "/assets/img/AVA_CORP_CHOP.png",
  },
};
