import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function updateLastBillingRequestisFinalWhenPendingToClose(
  this: ActionCapturerController,
  jobId: string,
) {
  const lastBillingRequest = await this.prismaService.billingRequest.findFirst({
    where: {
      jobId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
  if (lastBillingRequest && !lastBillingRequest.isFinal) {
    await this.prismaService.billingRequest.update({
      where: {
        id: lastBillingRequest.id,
      },
      data: {
        isFinal: true,
      },
    });
  }
}
