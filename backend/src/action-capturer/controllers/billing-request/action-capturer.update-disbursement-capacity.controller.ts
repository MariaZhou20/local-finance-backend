import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function updateDisbursmentCapOnFinalBillingRequestCreated(
  this: ActionCapturerController,
  billingRequestId: string,
) {
  const billingRequest =
    await this.billingRequestService.getBillingRequestWithNonOtDisbursementClaimItems(
      billingRequestId,
    );

  const totalDisbursementChargedToClient = billingRequest.Job.BillingRequests.reduce(
    (acc, { billingAmountForDisbursement }) => acc + (billingAmountForDisbursement ?? 0),
    0,
  );

  await this.jobService.setJobDisbursementCapacity(
    billingRequest.Job.id,
    totalDisbursementChargedToClient,
  );
}
