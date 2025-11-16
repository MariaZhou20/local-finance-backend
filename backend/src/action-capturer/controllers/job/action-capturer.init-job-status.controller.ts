import { Job, JobStatus } from "@prisma/client";
import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function initJobStatus(this: ActionCapturerController, data: Job) {
  const isCpvJob = this.jobUtils.isCPVJob(data.companyName);
  const status = isCpvJob ? JobStatus.CPV_Applied_Wait_First_Approve : JobStatus.Pending;
  await this.jobService.updateStatus(status, { id: data.id });
}
