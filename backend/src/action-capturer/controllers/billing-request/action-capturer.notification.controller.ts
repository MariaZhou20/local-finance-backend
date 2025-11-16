import { NotificationType } from "../../../api/generated/resource-sdk.js";
import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function createNotificationOnNewBillingRequest(
  this: ActionCapturerController,
  jobId: string,
  billingRequestCode: string,
) {
  const job = await this.prismaService.job.findUnique({
    where: { id: jobId },
    select: {
      id: true,
      code: true,
      JobMics: true,
    },
  });
  await this.apiService.createNotification({
    createNotificationArgs: {
      title: `Billing Request (new)`,
      content: `${job.code} is submitted. Click <a href="${this.configService.get(
        "URL.jobFrontendUrl",
        { infer: true },
      )}/job/${job.id}/billing-request/${billingRequestCode}" target="_blank">here</a>.`,
      emails: job.JobMics.map(({ email }) => email),
      type: NotificationType.AlertMessage,
    },
  });
}
