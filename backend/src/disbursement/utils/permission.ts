import { JwtPayload } from "@avista/jwt-common";
import { ForbiddenException } from "@nestjs/common";
import { DisbursementPurpose, JobMember, JobMic } from "@prisma/client";
import { ApiService } from "../../api/api.service.js";
import { UtilsService } from "../../utils/utils.service.js";

interface ReadOptions {
  user: JwtPayload;
  jobMics: JobMic[];
  jobMembers: JobMember[];
  purpose: DisbursementPurpose;
  applicantEmail: string;
  createdByUserEmail: string;
  engagementLetterMicEmail?: string;
  internalJobCode: string;
  utilsService: UtilsService;
  apiService: ApiService;
}

interface CreateOneOptions {
  user: JwtPayload;
  applicantEmail: string;
  utilsService: UtilsService;
}

interface UpdateOneOptions {
  user: JwtPayload;
  applicantEmail: string;
  createdByUserEmail: string;
  utilsService: UtilsService;
}

const read = async ({
  user,
  jobMics,
  jobMembers,
  purpose,
  applicantEmail,
  createdByUserEmail,
  engagementLetterMicEmail,
  internalJobCode,
  utilsService,
  apiService,
}: ReadOptions) => {
  switch (purpose) {
    case DisbursementPurpose.Client_Project:
      if (
        !utilsService.check.isFIN(user) &&
        !utilsService.check.isAdmin(user) &&
        !utilsService.check.isBVAdmin(user) &&
        !utilsService.check.isDisbursementMD(user) &&
        !utilsService.check.isJobMic(user, jobMics) &&
        !utilsService.check.isJobMember(user, jobMembers) &&
        user.email !== createdByUserEmail &&
        user.email !== applicantEmail
      ) {
        throw new ForbiddenException("You are not allowed to access this disbursement");
      }
      break;
    case DisbursementPurpose.EngagementLetter:
      if (
        !utilsService.check.isFIN(user) &&
        !utilsService.check.isAdmin(user) &&
        !utilsService.check.isBVAdmin(user) &&
        !utilsService.check.isDisbursementMD(user) &&
        user.email !== engagementLetterMicEmail &&
        user.email !== createdByUserEmail &&
        user.email !== applicantEmail
      ) {
        throw new ForbiddenException("You are not allowed to access this disbursement");
      }
      break;
    case DisbursementPurpose.Internal_Project: {
      if (
        !utilsService.check.isFIN(user) &&
        !utilsService.check.isAdmin(user) &&
        !utilsService.check.isBVAdmin(user) &&
        !utilsService.check.isDisbursementMD(user) &&
        user.email !== createdByUserEmail &&
        user.email !== applicantEmail
      ) {
        const { getInternalJobCode } = await apiService.getInternalJobCode({
          where: { jobCode: internalJobCode },
        });
        const { manhours } = getInternalJobCode;

        if (!manhours.some(({ User }) => User.email === user.email)) {
          throw new ForbiddenException("You are not allowed to access this disbursement");
        }
      }
      break;
    }
    default:
      if (
        !utilsService.check.isFIN(user) &&
        !utilsService.check.isAdmin(user) &&
        !utilsService.check.isBVAdmin(user) &&
        !utilsService.check.isDisbursementMD(user) &&
        user.email !== createdByUserEmail &&
        user.email !== applicantEmail
      ) {
        throw new ForbiddenException("You are not allowed to access this disbursement");
      }
      break;
  }
};

const createOne = ({ user, applicantEmail, utilsService }: CreateOneOptions) => {
  if (
    user.email !== applicantEmail &&
    !utilsService.check.isFIN(user) &&
    !utilsService.check.isAdmin(user) &&
    !utilsService.check.isBVAdmin(user) &&
    !utilsService.check.isDisbursementMD(user) &&
    !utilsService.check.isHR(user) &&
    !utilsService.check.isResearch(user) &&
    !utilsService.check.isMKT(user)
  ) {
    throw new ForbiddenException(
      "You are not allow to create disbursement with applicant other than yourself",
    );
  }
};

const updateOne = ({
  user,
  applicantEmail,
  createdByUserEmail,
  utilsService,
}: UpdateOneOptions) => {
  if (
    !utilsService.check.isFIN(user) &&
    !utilsService.check.isAdmin(user) &&
    !utilsService.check.isBVAdmin(user) &&
    !utilsService.check.isDisbursementMD(user) &&
    user.email !== createdByUserEmail &&
    user.email !== applicantEmail
  ) {
    throw new ForbiddenException("You are not allow to update this disbursement");
  }
};

export const checkPermission = {
  read,
  createOne,
  updateOne,
};
