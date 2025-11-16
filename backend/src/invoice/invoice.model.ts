import { Currency, JobType, Language } from "@prisma/client";
import { RichText } from "exceljs";
import { JobRow } from "./invoice.interface.js";

export default class InvoiceData {
  public elRefCode: string;

  public jobCode: string;

  public engagementPartyCode: string;

  public micCode: string;

  public invoiceNo: string;

  public invoiceDate: string;

  public issuerName: string;

  public issuerAddress: string;

  public issuerAddressZH: string;

  public issuerTelephone: string;

  public issuerFax: string;

  public issuerChopImagePath: string;

  public clientCompanyNameEN: string;

  public clientCompanyNameZH: string;

  public clientCompanyAddress: string;

  public clientContactTel: string;

  public clientContactName: string;

  public clientCompanyNameCode: string;

  public serviceTitle: string;

  public serviceDesc: string;

  public disbursementDesc: string;

  public disbursementAmount: number = 0;

  public amountUnit: Currency;

  public jobRows: JobRow[];

  public fileName: string;

  public invoiceAmount;

  public paymentMethodRichText: RichText[];

  public lang: Language;

  public vatValue;

  public vatAmount;

  public vatDesc: string;

  public isNew: boolean = true;

  public type: JobType;

  public totalPercentageOfJobFees: number = 0;

  public companyName: string;
}
