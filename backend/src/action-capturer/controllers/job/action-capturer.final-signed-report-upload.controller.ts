import { JobProgress, JobStatus } from "@prisma/client";
import { ActionCapturerController } from "src/action-capturer/action-capturer.controller.js";

export async function onFinalSignedReportUpload(this: ActionCapturerController, jobId: string) {
  await this.jobService.updateStatus(JobStatus.Pending_To_Close, {
    id: jobId,
  });
  await this.jobService.updateProgress(JobProgress.Final_Report_Signed, {
    id: jobId,
  });
}
