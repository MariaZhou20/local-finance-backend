import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function createInvoiceOnNewBillingRecord(
  this: ActionCapturerController,
  billingRequestId: string,
) {
  await this.invoiceService
    .genInvoice({ id: billingRequestId }, true)
    .catch((e) => this.logger.error(`Generate Invoice failed: ${e}`));
}

export async function updateBillingRequestOnBillingRecordStatusBadDebtCancel(
  this: ActionCapturerController,
  billingRequestId: string,
) {
  await this.prismaService.billingRequest
    .update({
      where: { id: billingRequestId },
      data: {
        outstandingAmount: 0,
      },
    })
    .catch(this.logger.error);
}

export async function updateBillingRequestOnBillingRecordStatusPendingBadDebtRecovered(
  this: ActionCapturerController,
  billingRequestId: string,
) {
  const billingRequest =
    await this.billingRequestService.getBillingRequestByIdWithReceipts(billingRequestId);

  const outstandingAmount =
    billingRequest.amount - billingRequest.Receipts.reduce((acc, r) => r.amount + acc, 0);

  await this.prismaService.billingRequest
    .update({
      where: { id: billingRequestId },
      data: {
        outstandingAmount,
      },
    })
    .catch(this.logger.error);
}
