import { JwtPayload } from "@avista/jwt-common";
import { ForbiddenException } from "@nestjs/common";
import { ApprovalStep, JobMember, JobMic } from "@prisma/client";
import { UtilsService } from "../../utils/utils.service.js";

export interface GeneralPermissionOptions {
  user: JwtPayload;
  jobMics: JobMic[];
  jobMembers: JobMember[];
  utilsService: UtilsService;
}

export interface GeneralPermissionWithoutJobMemberAndJobMicOptions {
  user: JwtPayload;
  utilsService: UtilsService;
}

export interface ApproveJobClosingPermissionOptions {
  user: JwtPayload;
  step: ApprovalStep;
  jobMics: JobMic[];
  utilsService: UtilsService;
}

export const generalPermission = ({
  user,
  jobMics,
  jobMembers,
  utilsService,
}: GeneralPermissionOptions) => {
  if (
    !utilsService.check.isServerToken(user) &&
    !utilsService.check.isFIN(user) &&
    !utilsService.check.isAdmin(user) &&
    !utilsService.check.isBVAdmin(user) &&
    !utilsService.check.isMD(user) &&
    !utilsService.check.isResearch(user) &&
    !utilsService.check.isMKT(user) &&
    !utilsService.check.isJobMic(user, jobMics) &&
    !utilsService.check.isJobMember(user, jobMembers)
  ) {
    throw new ForbiddenException("You are not allowed to access this job");
  }
};

export const generalPermissionWithoutJobMemberAndJobMic = ({
  user,
  utilsService,
}: GeneralPermissionWithoutJobMemberAndJobMicOptions) => {
  if (
    !utilsService.check.isServerToken(user) &&
    !utilsService.check.isFIN(user) &&
    !utilsService.check.isAdmin(user) &&
    !utilsService.check.isBVAdmin(user) &&
    !utilsService.check.isMD(user) &&
    !utilsService.check.isResearch(user) &&
    !utilsService.check.isMKT(user)
  ) {
    throw new ForbiddenException("You are not allowed to access this job");
  }
};

export const approveJobClosingPermission = ({
  user,
  step,
  jobMics,
  utilsService,
}: ApproveJobClosingPermissionOptions) => {
  if (
    step === ApprovalStep.First &&
    !utilsService.check.isFIN(user) &&
    !utilsService.check.isAdmin(user) &&
    !utilsService.check.isBVAdmin(user) &&
    !utilsService.check.isMD(user)
  ) {
    throw new ForbiddenException("Please ask admin to approve this job closing");
  }
  if (
    step === ApprovalStep.Second &&
    !utilsService.check.isJobMic(user, jobMics) &&
    !utilsService.check.isMD(user)
  ) {
    throw new ForbiddenException("Please ask job MIC to approve this job closing");
  }
};

export const isRolePermitted = ({
  user,
  utilsService,
}: GeneralPermissionWithoutJobMemberAndJobMicOptions) =>
  utilsService.check.isServerToken(user) ||
  utilsService.check.isFIN(user) ||
  utilsService.check.isAdmin(user) ||
  utilsService.check.isBVAdmin(user) ||
  utilsService.check.isMD(user) ||
  utilsService.check.isResearch(user) ||
  utilsService.check.isMKT(user);
