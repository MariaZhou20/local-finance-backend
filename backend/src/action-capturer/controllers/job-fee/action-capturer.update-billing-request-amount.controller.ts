import { calculateBillingRequestAmounts } from "../../../billing-request/utils/disbursement.utils.js";
import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function updateBillingRequestAmountOnJobFeeChange(
  this: ActionCapturerController,
  oldBillingRequestId: string,
  newBillingRequestId: string,
) {
  const billingRequest = await this.billingRequestService.getBillingRequest({
    id: newBillingRequestId,
  });

  const { amount, outstandingAmount } = calculateBillingRequestAmounts(
    billingRequest,
    billingRequest.JobFees,
    billingRequest.Receipts,
    billingRequest.Job.vatValue,
  );

  await this.billingRequestService.updateOneBillingRequest(
    { id: oldBillingRequestId },
    { amount, outstandingAmount },
  );
}
