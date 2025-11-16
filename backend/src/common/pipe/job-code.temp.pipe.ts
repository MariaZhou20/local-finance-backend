import { PipeTransform, Injectable } from "@nestjs/common";
import { GetTableArgs } from "../../graphql-definition.js";

const chnageJobCodeToCode = (obj: { id: string; value: string }) => {
  if (obj.id === "jobCode") {
    obj.id = "code";
  }
};

const changeIdInSortFilter = ({ filters, sortBy }: GetTableArgs) => {
  if (filters) {
    filters.forEach(chnageJobCodeToCode);
  }
  if (sortBy) {
    sortBy.forEach(chnageJobCodeToCode);
  }
};

// all jobCode be a code, temp solution
@Injectable()
export class JobCodeTempPipe implements PipeTransform {
  // eslint-disable-next-line class-methods-use-this
  transform(value: any) {
    if (value?.jobCode) {
      value.code = value.jobCode;
      delete value.jobCode;
    } else {
      changeIdInSortFilter(value);
    }
    return value;
  }
}
