/* eslint-disable no-case-declarations */

import { Knex } from "knex";
import { SortBy, Filter } from "../../graphql-definition.js";

export const sortByToOrderByRaw = (sortBy: SortBy[]) =>
  sortBy
    ?.map((sortByObj) => {
      const field = sortByObj.id;
      const desc = sortByObj.desc ? " desc" : "";
      return `"${field}"${desc}`;
    })
    .join(",");

export function whereForGlobal(
  selectedFields: string[],
  globalSearch: string,
  mapper?: Record<any, string>,
) {
  return function addOrWhereClause(this: Knex.QueryBuilder) {
    selectedFields.forEach((field) => {
      if (field !== "id") {
        const property = mapper?.[field] ?? field;
        this.orWhereRaw("??::text ILIKE ?", [property, `%${globalSearch}%`]);
      }
    });
  };
}

export function whereForFilter(filters: Filter[]) {
  return function addAndWhereClause(this: Knex.QueryBuilder) {
    filters.forEach((filter) => {
      // handle closed status case in job table
      if (filter.id === "status") {
        this.andWhereRaw("??::text = ?", [filter.id, filter.value]);
      } else {
        this.andWhereRaw("??::text ILIKE ?", [filter.id, `%${filter.value}%`]);
      }
    });
  };
}

export function whereForFilterWithoutIdQuote(filters: Filter[]) {
  return function addAndWhereClause(this: Knex.QueryBuilder) {
    filters.forEach((filter) => {
      this.andWhereRaw("?? ~* ?", [filter.id, filter.value]);
    });
  };
}
