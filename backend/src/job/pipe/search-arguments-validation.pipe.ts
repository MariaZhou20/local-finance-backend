import { Injectable, PipeTransform } from "@nestjs/common";
import { Filter, GetTableArgs } from "../../graphql-definition.js";

@Injectable()
export class GetJobsTableArgsPipe implements PipeTransform {
  transform(value: GetTableArgs) {
    const { globalSearch, filters, ...args } = value;
    const newGlobalSearch = globalSearch ? globalSearch.replace(/[\\/':*?"<>|%]/, "") : undefined;

    const newFilters = filters?.length
      ? filters.map<Filter>((filter) => ({ id: filter.id, value: filter.value }))
      : undefined;

    return { globalSearch: newGlobalSearch, filters: newFilters, ...args };
  }
}
