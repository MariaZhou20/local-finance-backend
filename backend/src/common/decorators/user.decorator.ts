import {
  ContextType,
  createParamDecorator,
  ExecutionContext,
  ServiceUnavailableException,
} from "@nestjs/common";
import { GqlContextType, GqlExecutionContext } from "@nestjs/graphql";

export const CurrentUser = createParamDecorator((data: unknown, context: ExecutionContext) => {
  const ctxType = context.getType<ContextType | GqlContextType>();
  switch (ctxType) {
    case "http":
      return context.switchToHttp().getRequest().user;
    case "graphql":
      return GqlExecutionContext.create(context).getContext().req.user;
    default:
      throw new ServiceUnavailableException();
  }
});
