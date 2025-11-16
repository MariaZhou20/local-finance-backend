export interface FetchRecordOperation {
  needDownload: boolean;
  date: string;
  remoteFilePath: string;
  localFilePath: string;
}

export type FetchUberTripRecordResult = {
  operation: FetchRecordOperation;
  localFileExists: boolean;
  success: boolean;
};
