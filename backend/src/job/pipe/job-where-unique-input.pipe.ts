import { BadRequestException, Injectable, PipeTransform } from "@nestjs/common";
import { JobWhereUniqueInput } from "../../graphql-definition.js";

@Injectable()
export class JobWhereUniqueInputPipe implements PipeTransform {
  transform(value: JobWhereUniqueInput) {
    const isAtLeastOneField = value.code || value.id || value.elRefCode;
    if (!isAtLeastOneField) {
      throw new BadRequestException("code || id || elRefCode should not be empty");
    }
    return value;
  }
}
