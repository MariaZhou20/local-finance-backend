import { Injectable } from "@nestjs/common";
import { SftpCsvUtils } from "./sftp-csv.utils.js";
import { ExpenseCode, expenseCodeHeader } from "../types/expense-codes.type.js";

@Injectable()
export class UberExpenseCodesGeneratorUtils extends SftpCsvUtils {
  async generateExpenseCodesFile(expenseCodes: ExpenseCode[], outputPath: string): Promise<void> {
    const expenseCodeMap = new Map<string, ExpenseCode>();

    expenseCodes.forEach((code) => {
      if (!code.code) return;

      const existingCode = expenseCodeMap.get(code.code);
      if (!existingCode) {
        expenseCodeMap.set(code.code, {
          code: code.code,
          description: code.description || "",
          employeeEmails: code.employeeEmails || "",
        });
      } else if (!existingCode.employeeEmails?.includes(code.employeeEmails)) {
        existingCode.employeeEmails = existingCode.employeeEmails
          ? `${existingCode.employeeEmails},${code.employeeEmails}`
          : code.employeeEmails;
      }
    });

    const expenseCodeRows = Array.from(expenseCodeMap.values()).map((code) => ({
      code: code.code,
      description: code.description || "",
      employeeEmails: code.employeeEmails || "",
    }));

    return this.generateCsv<ExpenseCode>(expenseCodeRows, outputPath, expenseCodeHeader);
  }
}
