import { JobType } from "@prisma/client";

export enum Region {
  HK = "HK",
  BJ = "BJ",
  SH = "SH",
  SZ = "SZ",
}

export const hkJobTypes: JobType[] = [
  JobType.HK_BV,
  JobType.HK_CP,
  JobType.HK_ESG,
  JobType.HK_FA,
  JobType.HK_IC,
];

export const BJJobTypes: JobType[] = [
  JobType.BJ_BV,
  JobType.BJ_FA,
  JobType.BJ_STV,
  JobType.BJ_SV,
  JobType.BJ_VA,
  JobType.BJ_GF,
];

export const shJobTypes: JobType[] = [JobType.SH_BV, JobType.SH_FA];

export const szJobTypes: JobType[] = [JobType.SZ_BV, JobType.SZ_FA, JobType.SZ_IC, JobType.SZ_ESG];

export const getJobTypesByRegion = (region: Region) => {
  switch (region) {
    case Region.HK:
      return hkJobTypes;
    case Region.BJ:
      return BJJobTypes;
    case Region.SH:
      return shJobTypes;
    case Region.SZ:
      return szJobTypes;
    default:
      throw new Error(`Invalid region: ${region}`);
  }
};

export function isJobTypeHK(jobType: JobType) {
  return getJobTypesByRegion(Region.HK).includes(jobType);
}
