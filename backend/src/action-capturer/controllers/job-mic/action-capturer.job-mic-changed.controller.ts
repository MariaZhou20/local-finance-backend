import { FolderNameBaseInfo, OperationType } from "../../../job-folder/job-folder.interface.js";
import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function onRemoveJobMic(
  this: ActionCapturerController,
  email: string,
  jobId: string,
  jobCode: string,
  folderInfo: FolderNameBaseInfo,
) {
  this.rabbitMQService.jobMemberUpdated({
    removedMemberEmail: email,
    newMemberEmail: "",
    jobCode,
    jobId,
    proposedHours: 0,
  });

  const staffName = email.replace(this.domainAvaval, "");
  await this.jobFolderPQueueService.callAddJobFolderOperationTask(
    folderInfo,
    OperationType.RemovePermission,
    { staffName },
  );
}

export async function onAddJobMic(
  this: ActionCapturerController,
  email: string,
  jobId: string,
  jobCode: string,
  proposedHours: number,
  folderInfo: FolderNameBaseInfo,
) {
  this.rabbitMQService.jobMemberUpdated({
    removedMemberEmail: "",
    newMemberEmail: email,
    jobCode,
    jobId,
    proposedHours,
  });

  await this.jobFolderPQueueService.callAddJobFolderOperationTask(
    folderInfo,
    OperationType.CreateJobFolder,
  );
  const isStaffActive = await this.userService.asyncIsUniqueUserActive(email);

  if (!isStaffActive) return;
  const staffName = email.replace(this.domainAvaval, "");
  this.groupedPermissionService.modifyPermission(folderInfo, OperationType.AddPermission, {
    staffName,
  });
}

export async function onUpdateJobMic(
  this: ActionCapturerController,
  oldEmail: string,
  newEmail: string,
  jobId: string,
  jobCode: string,
  proposedHours: number,
  folderInfo: FolderNameBaseInfo,
) {
  this.rabbitMQService.jobMemberUpdated({
    removedMemberEmail: oldEmail,
    newMemberEmail: newEmail,
    jobCode,
    jobId,
    proposedHours,
  });

  if (oldEmail !== newEmail) {
    const removedStaffName = oldEmail.replace(this.domainAvaval, "");

    await this.jobFolderPQueueService.callAddJobFolderOperationTask(
      folderInfo,
      OperationType.RemovePermission,
      { staffName: removedStaffName },
    );
  }

  const isStaffActive = await this.userService.asyncIsUniqueUserActive(newEmail);
  if (!isStaffActive) return;
  const addedStaffName = newEmail.replace(this.domainAvaval, "");
  this.groupedPermissionService.modifyPermission(folderInfo, OperationType.AddPermission, {
    staffName: addedStaffName,
  });
}
