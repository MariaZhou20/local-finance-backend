import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function updateEngagementLetterDisbursementsToJobDisbursements(
  this: ActionCapturerController,
  elRefCode: string,
  jobId: string,
) {
  await this.disbursementService.updateEngagementLetterDisbursementsToJobDisbursements(
    elRefCode,
    jobId,
  );
}
