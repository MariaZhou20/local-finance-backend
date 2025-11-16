import { getRequestExecutionContext } from "@avista/nestjs-common";
import { CanActivate, ExecutionContext, Injectable, NotImplementedException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Observable } from "rxjs";
import { UtilsService } from "../utils/utils.service.js";

export const enum ExportGuardRole {
  HR = "HR",
}

@Injectable()
export class ExportGuard implements CanActivate {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private reflector: Reflector,
    private readonly utilsService: UtilsService,
  ) {}
  /* eslint-enable */

  canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
    const { user } = getRequestExecutionContext(context) as any;

    const role = this.reflector.get<ExportGuardRole>("role", context.getHandler());

    if (!role) {
      return (
        this.utilsService.check.isFIN(user) ||
        this.utilsService.check.isMD(user) ||
        this.utilsService.check.isCraRole(user)
      );
    }

    if (role === ExportGuardRole.HR) {
      return (
        this.utilsService.check.isHR(user) ||
        this.utilsService.check.isFIN(user) ||
        this.utilsService.check.isMD(user)
      );
    }

    throw new NotImplementedException(`Unknown role: ${role}`);
  }
}
