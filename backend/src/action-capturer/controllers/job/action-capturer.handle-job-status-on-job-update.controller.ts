import { Job } from "@prisma/client";
import { ActionCapturerController } from "../../../action-capturer/action-capturer.controller.js";

export async function autoCreateRemainingBillingRequest(this: ActionCapturerController, data: Job) {
  const jobId = data.id;
  const { code, Contacts, defaultBillingLanguage, JobFees, UpdatedBy } =
    await this.jobService.getJob({
      id: jobId,
    });
  const remainingJobFees = JobFees.filter((jobFee) => !jobFee.billingRequestId);

  if (remainingJobFees.length) {
    await this.jobHandlers.autoCreateRemainingBillingRequestOnJobStatusChange(
      UpdatedBy.id,
      code,
      Contacts,
      defaultBillingLanguage,
      remainingJobFees,
    );
  }
}
