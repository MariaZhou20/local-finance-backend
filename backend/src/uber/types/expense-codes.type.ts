export interface ExpenseCode {
  code: string;
  description: string;
  employeeEmails: string;
}

export type ExpenseCodeHeader = "code" | "description" | "employeeEmails";

export const expenseCodeHeader: ExpenseCodeHeader[] = ["code", "description", "employeeEmails"];
