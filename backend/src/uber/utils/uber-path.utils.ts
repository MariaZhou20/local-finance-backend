import { UberPaths, UberRemotePathType } from "../types/uber-path.type.js";

export const initUberPaths = (toUberBasePath: string, fromUberBasePath: string): UberPaths => ({
  employees: {
    add: `/${toUberBasePath}/employees/add`,
    remove: `/${toUberBasePath}/employees/remove`,
    replace: `/${toUberBasePath}/employees`,
  },
  expenseCodes: `/${toUberBasePath}/expense_codes`,
  tripRecords: `/${fromUberBasePath}/trips`,
});

export const uberRemotePath = (
  uberPaths: UberPaths,
  uberRemotePathType: UberRemotePathType,
): string => {
  switch (uberRemotePathType) {
    case UberRemotePathType.EmployeesAdd:
      return uberPaths.employees.add;
    case UberRemotePathType.EmployeesRemove:
      return uberPaths.employees.remove;
    case UberRemotePathType.EmployeesReplace:
      return uberPaths.employees.replace;
    case UberRemotePathType.ExpenseCodes:
      return uberPaths.expenseCodes;
    case UberRemotePathType.TripRecords:
      return uberPaths.tripRecords;
    default:
      throw new Error(`Invalid UberRemotePathType: ${uberRemotePathType}`);
  }
};
