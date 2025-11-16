import {
  CanActivate,
  ContextType,
  ExecutionContext,
  Injectable,
  ServiceUnavailableException,
} from "@nestjs/common";
import { GqlContextType, GqlExecutionContext } from "@nestjs/graphql";
import { Request } from "express";

/**
 * Guard to allow only localhost requests
 *
 * Acceptable host name (assuming domain is `avaval.com`):
 * - localhost
 * - localhost.avaval.com
 */
@Injectable()
export class LocalhostGuard implements CanActivate {
  private locahostRegex: RegExp;

  constructor() {
    this.locahostRegex = /^localhost(.avaval.com)*$/;
  }

  canActivate(context: ExecutionContext) {
    let req: Request<any, any, any, any, Record<string, any>>;
    const ctxType = context.getType<ContextType | GqlContextType>();

    switch (ctxType) {
      case "http":
        req = context.switchToHttp().getRequest();
        break;
      case "graphql":
        req = GqlExecutionContext.create(context).getContext<{ req: Request }>().req;
        break;
      default:
        throw new ServiceUnavailableException();
    }

    return this.locahostRegex.test(req.hostname);
  }
}
