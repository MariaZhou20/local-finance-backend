export interface UberPaths {
  employees: {
    add: string;
    remove: string;
    replace: string;
  };
  expenseCodes: string;
  tripRecords: string;
}

export enum UberRemotePathType {
  EmployeesAdd,
  EmployeesRemove,
  EmployeesReplace,
  ExpenseCodes,
  TripRecords,
}
