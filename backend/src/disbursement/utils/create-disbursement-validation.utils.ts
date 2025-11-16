import round from "lodash/round.js";
import { GetUsersByTeamRolesQuery } from "src/api/generated/resource-sdk.js";
import { JobService } from "../../job/job.service/index.js";
import { disbursementCapacityToleranceRatio } from "./conts.js";
import { CheckJobDisbursementCapacityArgs } from "./uber-disbursement.type.js";

export function checkUserJobPermission(
  job: Awaited<ReturnType<typeof JobService.prototype.getJobWithInclude>>,
  users: GetUsersByTeamRolesQuery["getUsersByTeamRoles"],
  userEmail: string,
) {
  const jobMics = job?.JobMics?.map((mic) => mic.email) ?? [];
  const jobMembers = job?.JobMembers?.map((member) => member.email) ?? [];
  return (
    users.some((u) => u.email === userEmail) ||
    jobMics.includes(userEmail) ||
    jobMembers.includes(userEmail)
  );
}

export function getTotalClaimAmount(exchangeRate: number, claimAmount: number) {
  return round(claimAmount * exchangeRate, 2);
}

export function checkJobDisbursementCapacity({
  totalClaimAmount,
  totalDisbursementAmount,
  jobDisbursementCapacity,
}: CheckJobDisbursementCapacityArgs) {
  if (!jobDisbursementCapacity || !totalDisbursementAmount) {
    return false;
  }

  const maxClaimAmount = jobDisbursementCapacity * disbursementCapacityToleranceRatio;
  return totalDisbursementAmount + totalClaimAmount > maxClaimAmount;
}
