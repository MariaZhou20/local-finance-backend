/* eslint-disable no-undef */
export class FullFieldNameBuilder {
  [key: string]: string;

  tableName: string;

  constructor(tableName: string, fieldNames: string[]) {
    this.tableName = tableName;
    fieldNames.forEach((field) => {
      this[field] = `${this.tableName}.${field}`;
    });
  }
}
