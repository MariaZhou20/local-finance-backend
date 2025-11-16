import { JobStatus } from "@prisma/client";

export const beforePendingToCloseStatus: JobStatus[] = [
  JobStatus.CPV_Applied_Wait_First_Approve,
  JobStatus.CPV_Applied_Wait_Second_Approve,
  JobStatus.CPV_Applied_Wait_Third_Approve,
  JobStatus.CPV_Rejected_By_First_Approver,
  JobStatus.CPV_Rejected_By_Second_Approver,
  JobStatus.CPV_Rejected_By_Third_Approver,
  JobStatus.Pending,
  JobStatus.Staff_Amend,
  JobStatus.Finance_Checked,
];

export const isJobEnded = (status: JobStatus) =>
  status === JobStatus.Closed || status === JobStatus.Terminated;
