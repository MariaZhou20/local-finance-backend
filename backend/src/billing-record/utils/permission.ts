import { JwtPayload } from "@avista/jwt-common";
import { ForbiddenException } from "@nestjs/common";
import { JobMember, JobMic } from "@prisma/client";
import { UtilsService } from "../../utils/utils.service.js";

interface UpdateOneOptions {
  user: JwtPayload;
  utilsService: UtilsService;
}

interface ReadOptions {
  user: JwtPayload;
  jobMics: JobMic[];
  jobMembers: JobMember[];
  utilsService: UtilsService;
}

const updateOne = ({ user, utilsService }: UpdateOneOptions) => {
  if (!utilsService.check.isFIN(user) && !utilsService.check.isMD(user)) {
    throw new ForbiddenException("You are not allowed to update this billing record");
  }
};

const read = ({ user, jobMics, jobMembers, utilsService }: ReadOptions) => {
  if (
    !utilsService.check.isFIN(user) &&
    !utilsService.check.isAdmin(user) &&
    !utilsService.check.isBVAdmin(user) &&
    !utilsService.check.isMD(user) &&
    !utilsService.check.isJobMic(user, jobMics) &&
    !utilsService.check.isJobMember(user, jobMembers)
  ) {
    throw new ForbiddenException("You are not allowed to access this billing record");
  }
};

export const checkPermission = {
  updateOne,
  read,
};
