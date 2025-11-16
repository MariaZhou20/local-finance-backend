import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function onJobDisbursementCapacityDefaultChanged(
  this: ActionCapturerController,
  jobId: string,
) {
  await this.jobService.updateJobDisbursementCapacity(jobId);
}
