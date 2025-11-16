import { JwtPayload } from "@avista/jwt-common";
import { ForbiddenException } from "@nestjs/common";
import { JobMember, JobMic, JobStatus } from "@prisma/client";
import has from "lodash/has.js";
import { CustomBillingRequestUpdateInput } from "../../graphql-definition.js";
import { UtilsService } from "../../utils/utils.service.js";

export const billingRequestPermission = (
  user: JwtPayload,
  jobMics: JobMic[],
  jobMembers: JobMember[],
  jobStatus: JobStatus,
  utilsService: UtilsService,
) => {
  if (
    !utilsService.check.isFIN(user) &&
    !utilsService.check.isAdmin(user) &&
    !utilsService.check.isBVAdmin(user) &&
    !utilsService.check.isMD(user) &&
    !utilsService.check.isJobMic(user, jobMics) &&
    !utilsService.check.isJobMember(user, jobMembers) &&
    jobStatus !== JobStatus.Finance_Checked
  ) {
    throw new ForbiddenException("You are not allow to access this billing request");
  }
};

export const billingRequestsPermission = (user: JwtPayload, utilsService: UtilsService) => {
  if (!utilsService.check.isServerToken(user) && !user.id) {
    throw new ForbiddenException("You are not allow to use billingReqests query");
  }
};

export const createOneBillingRequestPermission = (
  user: JwtPayload,
  jobMics: JobMic[],
  jobMembers: JobMember[],
  utilsService: UtilsService,
) => {
  if (
    !utilsService.check.isFIN(user) &&
    !utilsService.check.isMD(user) &&
    !utilsService.check.isJobMic(user, jobMics) &&
    !utilsService.check.isJobMember(user, jobMembers)
  ) {
    throw new ForbiddenException("You are not allow to create this billing request");
  }
};

export const updateOneBillingRequestPermission = (
  user: JwtPayload,
  jobMics: JobMic[],
  jobMembers: JobMember[],
  inputArgs: CustomBillingRequestUpdateInput,
  utilsService: UtilsService,
) => {
  const restrictedFields = ["billingAmountForDisbursement", "currencyChange", "Disbursements"];

  if (restrictedFields.find((field) => has(inputArgs, field))) {
    if (
      !utilsService.check.isFIN(user) &&
      !utilsService.check.isMD(user) &&
      !utilsService.check.isJobMic(user, jobMics)
    ) {
      throw new ForbiddenException(`Only Mic can edit ${restrictedFields}`);
    }
  }

  if (
    !utilsService.check.isFIN(user) &&
    !utilsService.check.isAdmin(user) &&
    !utilsService.check.isBVAdmin(user) &&
    !utilsService.check.isMD(user) &&
    !utilsService.check.isJobMic(user, jobMics) &&
    !utilsService.check.isJobMember(user, jobMembers)
  ) {
    throw new ForbiddenException();
  }
};

export const approveBillingRequestPermission = (
  user: JwtPayload,
  jobMics: JobMic[],
  utilsService: UtilsService,
) => {
  if (
    !utilsService.check.isFIN(user) &&
    !utilsService.check.isMD(user) &&
    !utilsService.check.isJobMic(user, jobMics)
  ) {
    throw new ForbiddenException();
  }
};
