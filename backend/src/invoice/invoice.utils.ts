import { Language } from "@prisma/client";
import { RichText } from "exceljs";
import {
  ChineseFontSetting,
  commonIssuerCompanyWord,
  EngFontSetting,
  ISSUER_COMPANY,
} from "./invoice.const.js";
import { ConstIssuerCompany } from "./invoice.interface.js";

const getFont = (lang: Language) => (lang === "EN" ? EngFontSetting : ChineseFontSetting);

const emailFaxReceiptStatement = (paymentReceipt: string) => {
  const result: Array<RichText> = [
    {
      text: `${commonIssuerCompanyWord.PARAGRAPH_SPACE}3. PLEASE EMAIL OR FAX THE RECEIPT AT accounting.hk@avaval.com / 852-3914 6388 \r\n`,
      font: EngFontSetting,
    },
    {
      text: `${commonIssuerCompanyWord.SUBPARAGRAPH_SPACE}WITH INVOICE NUMBER FOR RECEIPT REFERENCE \r\n`,
      font: EngFontSetting,
    },
    {
      text: `${commonIssuerCompanyWord.SUBPARAGRAPH_SPACE}{${paymentReceipt}}accounting.hk@avaval.com / 852-3914 6388`,
      font: ChineseFontSetting,
    },
    {
      text: "\r\n",
      font: EngFontSetting,
    },
  ];

  return result;
};

const chequePayeeStatement = ({ companyName, lang }: { companyName: string; lang: Language }) => {
  const result: Array<RichText> = [];
  if (lang !== "EN") {
    result.push({
      text: commonIssuerCompanyWord.SUBPARAGRAPH_SPACE,
      font: EngFontSetting,
    });
  }
  result.push(
    {
      text: commonIssuerCompanyWord[`CHEQUE_HEADER_${lang}`],
      font: getFont(lang),
    },
    {
      text: lang === "EN" ? `\r\n${commonIssuerCompanyWord.SUBPARAGRAPH_SPACE}" ` : ' " ',
      font: EngFontSetting,
    },
    {
      text:
        lang === "EN"
          ? companyName
          : Array.prototype.map.call(companyName, (w: any) => w).join(" "),
      font: getFont(lang),
    },
    {
      text: ' " ',
      font: EngFontSetting,
    },
    {
      text: commonIssuerCompanyWord[`OR_${lang}`],
      font: getFont(lang),
    },
    {
      text: ", \r\n",
      font: EngFontSetting,
    },
  );
  return result;
};

const branchCodeStatement = ({ branchCode, lang }: { branchCode: string; lang: Language }) => {
  const result: Array<RichText> = [];
  if (branchCode) {
    result.push(
      {
        text: commonIssuerCompanyWord.SUBPARAGRAPH_SPACE,
        font: EngFontSetting,
      },
      {
        text: `${commonIssuerCompanyWord[`BRANCH_CODE_${lang}`]}: `,
        font: getFont(lang),
      },
      {
        text: branchCode,
        font: getFont(lang),
      },
      {
        text: "\r\n",
        font: EngFontSetting,
      },
    );
  }
  return result;
};

const chequeBankAccountStatement = ({
  bankName,
  accountNo,
  bankAddress,
  swiftCode,
  lang,
}: {
  bankName: string;
  accountNo: string;
  swiftCode: string;
  lang: Language;
  bankAddress: string;
}) => {
  const result: Array<RichText> = [];
  if (lang === "EN") {
    result.push(
      {
        text: `${commonIssuerCompanyWord[`DEPOSITE_ACTION_${lang}`]}\r\n`,
        font: EngFontSetting,
      },
      {
        text: commonIssuerCompanyWord.SUBPARAGRAPH_SPACE,
        font: EngFontSetting,
      },
    );
  } else {
    result.push(
      {
        text: commonIssuerCompanyWord.SUBPARAGRAPH_SPACE,
        font: EngFontSetting,
      },
      {
        text: commonIssuerCompanyWord[`DEPOSITE_ACTION_${lang}`],
        font: getFont(lang),
      },
    );
  }

  result.push(
    {
      text: '" ',
      font: EngFontSetting,
    },
    {
      text: bankName,
      font: getFont(lang),
    },
    {
      text: ' " ',
      font: EngFontSetting,
    },
    {
      text: commonIssuerCompanyWord[`BANK_NO_${lang}`],
      font: getFont(lang),
    },
    {
      text: " # ",
      font: EngFontSetting,
    },
    {
      text: accountNo,
      font: EngFontSetting,
    },
    {
      text: " \r\n",
      font: EngFontSetting,
    },
  );
  if (bankAddress) {
    result.push(
      {
        text: commonIssuerCompanyWord.SUBPARAGRAPH_SPACE,
        font: EngFontSetting,
      },
      {
        text: `${commonIssuerCompanyWord[`BANK_ADDRESS_${lang}`]}: `,
        font: getFont(lang),
      },
      {
        text: bankAddress,
        font: getFont(lang),
      },
      {
        text: "\r\n",
        font: EngFontSetting,
      },
    );
  }

  if (swiftCode) {
    result.push(
      {
        text: commonIssuerCompanyWord.SUBPARAGRAPH_SPACE,
        font: EngFontSetting,
      },
      {
        text: `${commonIssuerCompanyWord[`SWIFT_CODE_${lang}`]}: `,
        font: getFont(lang),
      },
      {
        text: swiftCode,
        font: EngFontSetting,
      },
      {
        text: "\r\n",
        font: EngFontSetting,
      },
    );
  }
  return result;
};

export const issuerPayment = (lang: Language, issuerData: ConstIssuerCompany) => {
  const needFaxEmailReceipt =
    issuerData === ISSUER_COMPANY.RAL_ESG ||
    issuerData === ISSUER_COMPANY.RAL_IC ||
    issuerData === ISSUER_COMPANY.HKVAL ||
    issuerData === ISSUER_COMPANY.CORP;
  const chineseLang = lang === "EN" ? "ZH_HK" : lang;

  const chineseChequePayeeStatement = chequePayeeStatement({
    companyName: issuerData[`NAME_${chineseLang}`],
    lang: chineseLang,
  });

  const chineseChequeBankAccountStatement = chequeBankAccountStatement({
    accountNo: issuerData.ACCOUNT_NO,
    bankAddress: issuerData[`BANK_ADDRESS_${chineseLang}`],
    bankName: issuerData[`BANK_NAME_${chineseLang}`],
    lang: chineseLang,
    swiftCode: issuerData.SWIFT_CODE,
  });

  const chineseBranchCodeStatement = branchCodeStatement({
    branchCode: issuerData.BRANCH_CODE,
    lang: chineseLang,
  });

  const engChequePayeeStatement = chequePayeeStatement({
    companyName: issuerData.NAME_EN,
    lang: "EN",
  });

  const engChequeBankAccountStatement = chequeBankAccountStatement({
    accountNo: issuerData.ACCOUNT_NO,
    bankAddress: issuerData.BANK_ADDRESS_EN,
    bankName: issuerData.BANK_NAME_EN,
    lang: "EN",
    swiftCode: issuerData.SWIFT_CODE,
  });

  const engBranchCodeStatement = branchCodeStatement({
    branchCode: issuerData.BRANCH_CODE,
    lang: "EN",
  });

  let integratedRichTexts = [
    {
      text: "Payment Method ",
      font: EngFontSetting,
    },
    {
      text: "付款方式 :",
      font: ChineseFontSetting,
    },
    {
      text: " \r\n",
      font: EngFontSetting,
    },
    {
      text: `${commonIssuerCompanyWord.PARAGRAPH_SPACE}1. `,
      font: EngFontSetting,
    },
    ...engChequePayeeStatement,
    ...chineseChequePayeeStatement,
    {
      text: `${commonIssuerCompanyWord.PARAGRAPH_SPACE}2. `,
      font: EngFontSetting,
    },
    ...engChequeBankAccountStatement,
    ...chineseChequeBankAccountStatement,
    ...engBranchCodeStatement,
    ...chineseBranchCodeStatement,
  ];

  if (needFaxEmailReceipt) {
    const paymentReceipt = commonIssuerCompanyWord[`PAYMENT_${chineseLang}`];
    integratedRichTexts = integratedRichTexts.concat(emailFaxReceiptStatement(paymentReceipt));
  }

  const result: any[] = [];
  integratedRichTexts.reduce((prev: RichText, cur: RichText, i) => {
    if (prev.font === cur.font) {
      const next = { text: prev.text + cur.text, font: prev.font };
      if (i === integratedRichTexts.length - 1) {
        result.push(next);
      }
      return next;
    }
    result.push(prev);
    return cur;
  });
  return result;
};
