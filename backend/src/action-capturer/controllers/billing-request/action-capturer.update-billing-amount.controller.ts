import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function updateBillingAmountOnBillingAmountForDisbursementChange(
  this: ActionCapturerController,
  billingRequestId: string,
  jobId: string,
  oldBillingAmountForDisbursement: number,
  newBillingAmountForDisbursement: number,
) {
  const { vatValue, isVatInclusive } = await this.prismaService.job.findUnique({
    where: { id: jobId },
    select: { vatValue: true, isVatInclusive: true },
  });
  const billingAmountForDisbursementDiff = isVatInclusive
    ? newBillingAmountForDisbursement - oldBillingAmountForDisbursement
    : newBillingAmountForDisbursement -
      oldBillingAmountForDisbursement +
      Math.round(newBillingAmountForDisbursement * vatValue) -
      Math.round(oldBillingAmountForDisbursement * vatValue);

  await this.prismaService.billingRequest
    .update({
      data: {
        amount: {
          increment: billingAmountForDisbursementDiff,
        },
        outstandingAmount: {
          increment: billingAmountForDisbursementDiff,
        },
      },
      where: { id: billingRequestId },
    })
    .catch(this.logger.error);
}
