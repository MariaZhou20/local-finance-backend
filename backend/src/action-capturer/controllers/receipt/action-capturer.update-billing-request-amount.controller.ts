import { BillingRecordStatus } from "@prisma/client";
import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function updateBillingRequestAmountOnReceiptChange(
  this: ActionCapturerController,
  billingRequestId: string,
) {
  const billingRequest = await this.billingRequestService.getBillingRequest({
    id: billingRequestId,
  });

  const { status } = billingRequest.BillingRecord;

  const outstandingAmount =
    billingRequest.amount - billingRequest.Receipts.reduce((acc, r) => r.amount + acc, 0);

  await this.prismaService.billingRequest
    .update({
      where: { id: billingRequestId },
      data:
        outstandingAmount <= 0
          ? {
              outstandingAmount,
              BillingRecord: {
                update: {
                  status:
                    status === BillingRecordStatus.Bad_Debt_Recovered
                      ? BillingRecordStatus.Bad_Debt_Recovered
                      : BillingRecordStatus.Settled,
                },
              },
            }
          : {
              outstandingAmount,
              BillingRecord:
                status === BillingRecordStatus.Settled
                  ? {
                      update: {
                        status: BillingRecordStatus.Pending,
                      },
                    }
                  : undefined,
            },
    })
    .catch(this.logger.error);
}
