import { UberAccount } from "@prisma/client";
import { UberDailyTripRecord } from "./daily-trip.type.js";

export interface FetchUberTripRecordOptions {
  numOfDays: number;
  skipDays: number;
}

export interface SaveUberTripRecordInputs {
  account: UberAccount;
  tripRecord: UberDailyTripRecord;
  success: boolean;
  remark?: string;
}
