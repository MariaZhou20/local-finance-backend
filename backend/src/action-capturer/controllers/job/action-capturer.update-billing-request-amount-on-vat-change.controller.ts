import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function updateBillingRequestAmountOnVatChange(
  this: ActionCapturerController,
  jobId: string,
  vatValue: number,
) {
  const billingRequests = await this.billingRequestService.findManyApprovedBillingRequests(jobId);

  try {
    await this.billingRequestService.bulkUpdateBillingRequestAmount(billingRequests, vatValue);
  } catch (error) {
    this.logger.error(error);
  }
}
