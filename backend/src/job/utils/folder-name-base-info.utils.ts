import { Job } from "@prisma/client";

export function getFolderNameBaseInfo(job: Job) {
  const { code: jobCode, folderName, companyName, isMbp } = job;
  return { jobCode, folderName, companyName, isMbp };
}
