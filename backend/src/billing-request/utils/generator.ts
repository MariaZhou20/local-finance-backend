import { BadRequestException } from "@nestjs/common";
import moment from "moment";
import { PrismaService } from "../../prisma/prisma.service.js";

export const asyncGenInvoiceNo = async (code: string, prismaService: PrismaService) => {
  const yearCode = new Date().getFullYear().toString().substring(2);
  let companyCode;
  switch (code.substring(4, 6)) {
    case "00":
    case "90":
      companyCode = "HK";
      break;
    case "02":
      companyCode = "SH";
      break;
    case "03":
      companyCode = "BJ";
      break;
    case "04":
    case "94":
      companyCode = "SZ";
      break;
    case "06":
      companyCode = "CP";
      break;
    case "08":
    case "09":
      companyCode = "RA";
      break;
    case "10":
    case "11":
    case "12":
      companyCode = "CV";
      break;
    case "13":
      companyCode = "BJ_GF";
      break;
    default:
      throw new BadRequestException("Cannot generate Invoice Number with the given Job Code");
  }
  const prefix = `${companyCode}${yearCode}`;

  const latestBillingRequest = await prismaService.billingRequest.findFirst({
    where: { invoiceNo: { startsWith: prefix } },
    orderBy: { invoiceNo: "desc" },
    select: {
      invoiceNo: true,
    },
  });

  let newNoWithPadding = "0001";

  if (latestBillingRequest) {
    const newNo = parseInt(latestBillingRequest.invoiceNo.substring(4), 10) + 1;
    newNoWithPadding = newNo.toString().padStart(4, "0");
  }

  return `${prefix}${newNoWithPadding}`;
};

export const asyncGenBillingRequestNo = async (prismaService: PrismaService) => {
  const results = await prismaService.billingRequest.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
  let newNo = 1;
  if (results.length > 0) {
    const firstResult = results[0];
    const { code } = firstResult;
    const lastNo = parseInt(code.split("-")[2], 10);
    if (!Number.isNaN(lastNo)) {
      newNo = lastNo + 1;
    }
  }

  const newNoWithPadding = newNo.toString().padStart(5, "0");
  const outputNo = `BRQ-${moment().format("YYMMDD")}-${newNoWithPadding}`;
  return outputNo;
};

export const asyncGenBillingRecordNo = async (prismaService: PrismaService) => {
  const { code: latestBillingRecordCode } = await prismaService.billingRecord.findFirst({
    orderBy: {
      code: "desc",
    },
    select: {
      code: true,
    },
  });

  let newNo = 1;

  if (latestBillingRecordCode) {
    const lastNo = parseInt(latestBillingRecordCode.split("-")[2], 10);
    if (!Number.isNaN(lastNo)) {
      newNo = lastNo + 1;
    }
  }

  const newNoWithPadding = newNo.toString().padStart(5, "0");
  const outputNo = `BRC-${moment().format("YYMMDD")}-${newNoWithPadding}`;
  return outputNo;
};
