import { BadRequestException } from "@nestjs/common";
import { Disbursement, JobFee } from "@prisma/client";
import find from "lodash/find.js";

export const verifyAndGetJobFeesInput = (
  billingJobFees: string[],
  jobFees: JobFee[],
  billingRequestId?: string,
) =>
  billingJobFees.map((id) => {
    const billingJobFee = find(jobFees, (jf: JobFee) => jf.id === id);
    if (!billingJobFee) {
      throw new BadRequestException("The fee is not found in that job");
    }
    if (billingJobFee.billingRequestId && billingJobFee.billingRequestId !== billingRequestId) {
      throw new BadRequestException(
        "The proposed fee is already connected to other billing requests",
      );
    }
    return { id };
  });

export const verifyAndGetDisbursementsInput = (
  Disbursements: string[],
  jobDisbursement: Disbursement[],
  billingRequestId?: string,
) =>
  Disbursements.map((id) => {
    const disbursement: Disbursement = find(jobDisbursement, (d: Disbursement) => d.id === id);
    if (!disbursement) {
      throw new BadRequestException("The disbursement is not found in that job");
    }
    if (disbursement.billingRequestId && disbursement.billingRequestId !== billingRequestId) {
      throw new BadRequestException(
        "The disbursement is already connected to other billing requests",
      );
    }
    return { id };
  });
