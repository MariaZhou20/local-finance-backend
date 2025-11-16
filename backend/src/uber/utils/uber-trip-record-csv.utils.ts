import { Injectable } from "@nestjs/common";
import { SftpCsvUtils } from "./sftp-csv.utils.js";
import { UberDailyTripRecord } from "../types/daily-trip.type.js";

@Injectable()
export class UberTripRecordCsvUtils extends SftpCsvUtils {
  async parseUberDailyTripsFile(filePath: string): Promise<UberDailyTripRecord[]> {
    const result = await this.parseCsv(filePath, this.parseDailyTripRow, 7);
    return result;
  }

  private parseDailyTripRow(row: string[]): UberDailyTripRecord {
    const parseNumber = (value: string) => {
      const num = parseFloat(value);
      return Number.isNaN(num) ? 0 : num;
    };
    const cleanedRow = row.map((r) => (r === "--" ? "" : r));
    return {
      tripId: cleanedRow[0],
      transactionTimestamp: new Date(cleanedRow[1]),
      requestDateUtc: new Date(cleanedRow[2]),
      requestTimeUtc: cleanedRow[3],
      requestDateLocal: new Date(cleanedRow[4]),
      requestTimeLocal: cleanedRow[5],
      dropOffDateUtc: new Date(cleanedRow[6]),
      dropOffTimeUtc: cleanedRow[7],
      dropOffDateLocal: new Date(cleanedRow[8]),
      dropOffTimeLocal: cleanedRow[9],
      timezoneOffset: cleanedRow[10],
      firstName: cleanedRow[11],
      lastName: cleanedRow[12],
      email: cleanedRow[13],
      employeeId: cleanedRow[14],
      service: cleanedRow[15],
      city: cleanedRow[16],
      distance: parseNumber(cleanedRow[17]),
      duration: parseNumber(cleanedRow[18]),
      pickupAddress: cleanedRow[19],
      dropOffAddress: cleanedRow[20],
      expenseCode: cleanedRow[21],
      expenseMemo: cleanedRow[22],
      invoices: cleanedRow[23],
      program: cleanedRow[24],
      group: cleanedRow[25],
      paymentMethod: cleanedRow[26],
      transactionType: cleanedRow[27],
      fareInLocalCurrency: parseNumber(cleanedRow[28]),
      taxesInLocalCurrency: parseNumber(cleanedRow[29]),
      tipInLocalCurrency: parseNumber(cleanedRow[30]),
      transactionAmountInLocalCurrency: parseNumber(cleanedRow[31]),
      localCurrencyCode: cleanedRow[32],
      fareInHKD: parseNumber(cleanedRow[33]),
      taxesInHKD: parseNumber(cleanedRow[34]),
      tipInHKD: parseNumber(cleanedRow[35]),
      transactionAmountInHKD: parseNumber(cleanedRow[36]),
      estimatedServiceAndTechnologyFeeInHKD: parseNumber(cleanedRow[37]),
      invoiceNumber: cleanedRow[38],
      deductionsInLocalCurrency: parseNumber(cleanedRow[39]),
      isGroupOrder: cleanedRow[40] === "1",
      fulfilmentType: cleanedRow[41],
      country: cleanedRow[42],
      cancellationType: cleanedRow[43],
      membershipSavingsLocalCurrency: parseNumber(cleanedRow[44]),
    };
  }
}
