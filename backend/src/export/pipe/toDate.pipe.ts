import { PipeTransform, Injectable } from "@nestjs/common";
import { ExportInput } from "../../graphql-definition.js";
import { endOfDay } from "../utils/helper.js";

export interface PipedDate {
  from?: Date;
  to?: Date;
}
@Injectable()
export class ToDatePipe implements PipeTransform {
  transform(value: ExportInput) {
    const newValue = {
      from: value.from ? new Date(value.from) : undefined,
      to: value.to ? new Date(value.to) : undefined,
    };
    if (newValue?.to) {
      newValue.to = endOfDay(newValue.to);
    }
    return newValue;
  }
}
