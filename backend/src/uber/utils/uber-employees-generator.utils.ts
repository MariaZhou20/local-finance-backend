import { Injectable } from "@nestjs/common";
import { SftpCsvUtils } from "./sftp-csv.utils.js";
import { Employee, employeeHeader } from "../types/employee.type.js";

@Injectable()
export class UberEmployeesGeneratorUtils extends SftpCsvUtils {
  async generateEmployeesFile(employees: Employee[], outputPath: string): Promise<void> {
    const employeeMap = new Map<string, Employee>();

    employees.forEach((record) => {
      if (!employeeMap.has(record.email)) {
        employeeMap.set(record.email, {
          ...record,
          reviewer: record.reviewer || "",
          mobileCountryCode: record.mobileCountryCode || "",
          mobileNumber: record.mobileNumber || "",
        });
      }
    });

    const employeeRows = Array.from(employeeMap.values()).map((employee) => ({
      ...employee,
      employeeId: employee.employeeId || "",
      group: employee.group || "",
    }));

    return this.generateCsv<Employee>(employeeRows, outputPath, employeeHeader);
  }
}
