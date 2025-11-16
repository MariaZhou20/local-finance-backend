import { JwtPayload } from "@avista/jwt-common";
import { ForbiddenException } from "@nestjs/common";
import { UtilsService } from "../../utils/utils.service.js";

interface GeneralOptions {
  user: JwtPayload;
  utilsService: UtilsService;
}

const general = ({ user, utilsService }: GeneralOptions) => {
  if (!utilsService.check.isFIN(user) && !utilsService.check.isMD(user)) {
    throw new ForbiddenException("You are not allowed to access this receipt");
  }
};

export const checkPermission = {
  general,
};
