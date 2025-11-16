import { UberAccount, UberTripRecordStatus } from "@prisma/client";
import fs from "fs";
import moment from "moment";
import path from "node:path";
import { UberDailyTripRecord } from "../../types/daily-trip.type.js";
import {
  FetchRecordOperation,
  FetchUberTripRecordResult,
} from "../../types/fetch-record-operation.js";
import {
  FetchUberTripRecordOptions,
  SaveUberTripRecordInputs,
} from "../../types/uber-download.type.js";
import { UberPaths } from "../../types/uber-path.type.js";
import { generateTripRecordCode } from "../../utils/tripe-record-code-generator.utils.js";
import { UberSftpConfigs } from "../../utils/uber-sftp.utils.js";
import { convertUberTripRecordToUberTripRecordRaw } from "../../utils/uber-trip-record-convertor.utils.js";
import { UberTripRecordService } from "./index.js";

function getUberTripRecordFilePaths(tempDir: string, uberPaths: UberPaths, date: Date) {
  const csvFileName = `daily_trips-${moment(date).format("YYYY_MM_DD")}.csv`;
  const remoteFilePath = path.join(uberPaths.tripRecords, csvFileName);
  const localFilePath = path.join(tempDir, csvFileName);
  return { remoteFilePath, localFilePath };
}

export async function downloadUberTripRecord(
  this: UberTripRecordService,
  account: UberAccount,
  serverConfigs: UberSftpConfigs,
  uberPaths: UberPaths,
  date: Date,
  options: FetchUberTripRecordOptions,
): Promise<FetchUberTripRecordResult[]> {
  const operations: FetchRecordOperation[] = [];
  const results: FetchUberTripRecordResult[] = [];

  const tempDir = this.getTempDir(account);

  for (let i = 0; i < options.numOfDays; i += 1) {
    const daysToSubtract = i + options.skipDays;
    const dateToFetch = moment(date).subtract(daysToSubtract, "days").toDate();
    const { remoteFilePath, localFilePath } = getUberTripRecordFilePaths(
      tempDir,
      uberPaths,
      dateToFetch,
    );

    const operation: FetchRecordOperation = {
      needDownload: false,
      date: moment(dateToFetch).format("YYYY_MM_DD"),
      remoteFilePath,
      localFilePath,
    };

    const localFileExists = fs.existsSync(localFilePath);
    operation.needDownload = !localFileExists;
    operations.push(operation);
    results.push({
      operation,
      localFileExists,
      success: localFileExists,
    });
  }

  this.logger.info(
    `Fetching Uber trip records for ${account} in range starting from ${moment(date)
      .subtract(options.numOfDays - 1 + options.skipDays, "days")
      .format("YYYY_MM_DD")} to ${moment(date)
      .subtract(options.skipDays, "days")
      .format("YYYY_MM_DD")}`,
  );
  if (operations.every((o) => !o.needDownload)) {
    this.logger.info(`No new Uber trip records to fetch`);
  } else {
    const needDownloadDates = operations.filter((o) => o.needDownload).map((o) => o.date);
    this.logger.info(
      `Fetching Uber trip records for ${needDownloadDates.length} days: ${needDownloadDates.join(", ")}`,
    );
  }

  const fetchResults: FetchUberTripRecordResult[] = await Promise.all(
    operations
      .filter((o) => o.needDownload)
      .map(async (operation) => {
        try {
          const success = await this.uberSftpUtils.downloadFile(
            account,
            serverConfigs,
            operation.localFilePath,
            operation.remoteFilePath,
          );
          return { operation, success, localFileExists: true };
        } catch (error) {
          this.logger.error(
            `Failed to download Uber trip record: ${operation.remoteFilePath}`,
            error,
          );
          return { operation, success: false, localFileExists: false };
        }
      }),
  );
  return [...results, ...fetchResults];
}

export async function parseUberTripRecordsFromDownloadedFiles(
  this: UberTripRecordService,
  downloadedFiles: FetchUberTripRecordResult[],
): Promise<UberDailyTripRecord[]> {
  const tripRecordPromises = downloadedFiles
    .filter((result) => result.localFileExists)
    .map(async (result) => {
      const tripRecord = await this.uberTripRecordCsvUtils.parseUberDailyTripsFile(
        result.operation.localFilePath,
      );
      return tripRecord;
    });

  const tripRecords = await Promise.all(tripRecordPromises);
  return tripRecords.flat();
}

export async function saveUberTripRecord(
  this: UberTripRecordService,
  inputs: SaveUberTripRecordInputs,
) {
  const { account, tripRecord, remark } = inputs;

  const tripIdExists = await this.prismaService.uberTripRecord.findFirst({
    where: {
      UberTripRecordRaw: {
        tripId: tripRecord.tripId,
      },
    },
    include: {
      UberTripRecordRaw: true,
    },
  });

  if (tripIdExists) {
    return;
  }

  try {
    await this.prismaService.uberTripRecord.create({
      data: {
        tripRecordCode: generateTripRecordCode(tripRecord.requestDateLocal, tripRecord.tripId),
        applicantEmail: tripRecord.email,
        account,
        status: UberTripRecordStatus.Pending,
        remark,
        UberTripRecordRaw: {
          create: convertUberTripRecordToUberTripRecordRaw(tripRecord),
        },
      },
    });
  } catch (error) {
    this.logger.error(`Error saving Uber trip record: ${tripRecord.tripId},\n error: ${error}`);
  }
}

export async function findManyUberTripRecordsOnDate(this: UberTripRecordService, date: Date) {
  const tripRecords = await this.prismaService.uberTripRecord.findMany({
    where: {
      status: UberTripRecordStatus.Pending,
      UberTripRecordRaw: {
        requestTime: {
          gte: date,
          lte: moment(date).endOf("day").toDate(),
        },
      },
    },
    include: {
      UberTripRecordRaw: true,
    },
  });
  return tripRecords;
}
