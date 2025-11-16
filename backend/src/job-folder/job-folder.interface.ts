import { CompanyName } from "@prisma/client";
import { TaskInfo } from "../pqueue/pqueue.interface.js";

export enum ErrorMessage {
  JobCodeWrong = "JobCode Wrong",
  NoTypeMatched = "No Command Type Matched",
  SSH2InfoError = "Ssh2 Info Wrong",
  InvalidOperation = "Invalid Operation",
  VoidStaffName = "Void Staff Name",
  VoidNewFolderName = "Void New Folder Name",
}

export enum SshServer {
  Shanghai = "Shanghai",
  HongKong = "HongKong",
  HongKongSynchronization = "HongKongSynchronization",
}

export enum OperationType {
  CreateJobFolder = "CreateJobFolder",
  AddPermission = "AddPermission",
  RemovePermission = "RemovePermission",
  MoveCompletedJobFolder = "MoveCompletedJobFolder",
  RenameJobFolder = "RenameJobFolder",
  CheckCompletedFolder = "CheckCompletedFolder",
}

export interface OperationPermissionPayLoad {
  staffName: string;
}

export interface OperationRenamePayLoad {
  newFolderName: string;
}

export interface OperationPayload {
  [OperationType.AddPermission]: OperationPermissionPayLoad;
  [OperationType.RemovePermission]: OperationPermissionPayLoad;
  [OperationType.RenameJobFolder]: OperationRenamePayLoad;
  [OperationType.CreateJobFolder]: undefined;
  [OperationType.MoveCompletedJobFolder]: undefined;
  [OperationType.CheckCompletedFolder]: undefined;
}
export interface Ssh2BaseInfo {
  sshServer: SshServer;
  jobFolderPath: string;
  completedJobFolderPath?: string;
}

export interface FolderNameBaseInfo {
  jobCode: string;
  companyName: CompanyName;
  isMbp: boolean;
  folderName: string;
}
export interface JobFolderTaskInfo extends TaskInfo {
  pqueueTasks: (() => Promise<string | void>)[];
}

export interface LatencyResult {
  success: boolean;
  result?: string;
  error?: string;
}
