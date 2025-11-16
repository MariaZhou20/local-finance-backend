import { JobStatus } from "@prisma/client";
import { FolderNameBaseInfo, OperationType } from "../../../job-folder/job-folder.interface.js";
import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function changeFolderName(
  this: ActionCapturerController,
  oldFolderInfo: FolderNameBaseInfo,
  newFolderName: string,
) {
  this.jobFolderPQueueService.callAddJobFolderOperationTask(
    oldFolderInfo,
    OperationType.RenameJobFolder,
    { newFolderName },
  );
}

export async function moveTerminatedFolder(
  this: ActionCapturerController,
  oldFolderInfo: FolderNameBaseInfo,
) {
  this.logger.log({
    message: "Move terminated folder",
    level: "info",
    context: "onJobEventFolderAction",
  });

  const newFolderName = `[T]_${oldFolderInfo.folderName}`;
  this.jobFolderPQueueService.callAddJobFolderOperationTask(
    oldFolderInfo,
    OperationType.RenameJobFolder,
    { newFolderName },
  );

  this.jobFolderPQueueService.callAddJobFolderOperationTask(
    { ...oldFolderInfo, folderName: newFolderName },
    OperationType.MoveCompletedJobFolder,
  );
}

export async function moveCompletedFolder(
  this: ActionCapturerController,
  oldFolderInfo: FolderNameBaseInfo,
) {
  this.logger.log({
    message: "Move completed folder",
    level: "info",
    context: "onJobEventFolderAction",
  });

  this.jobFolderPQueueService.callAddJobFolderOperationTask(
    oldFolderInfo,
    OperationType.MoveCompletedJobFolder,
  );
}

export async function moveJobFolderOnJobEnd(
  this: ActionCapturerController,
  status: JobStatus,
  oldFolderInfo: FolderNameBaseInfo,
) {
  switch (status) {
    case JobStatus.Terminated:
      await this.jobHandlers.moveTerminatedFolder(oldFolderInfo);
      break;
    case JobStatus.Closed:
      await this.jobHandlers.moveCompletedFolder(oldFolderInfo);
      break;
    default:
      break;
  }
}
