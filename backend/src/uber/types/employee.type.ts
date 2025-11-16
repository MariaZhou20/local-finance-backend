export interface Employee {
  firstName: string;
  lastName: string;
  email: string;
  employeeId?: string;
  group?: string;
  reviewer?: string;
  mobileCountryCode?: string;
  mobileNumber?: string;
}

export type EmployeeHeader =
  | "firstName"
  | "lastName"
  | "email"
  | "employeeId"
  | "group"
  | "reviewer"
  | "mobileCountryCode"
  | "mobileNumber";

export const employeeHeader: EmployeeHeader[] = [
  "firstName",
  "lastName",
  "email",
  "employeeId",
  "group",
  "reviewer",
  "mobileCountryCode",
  "mobileNumber",
];
