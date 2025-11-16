import { WINSTON_MODULE_PROVIDER, WinstonLogger } from "@avista/nestjs-logger";
import { Inject, Injectable } from "@nestjs/common";
import debounce from "lodash/debounce.js";
import { JobFolderPQueue } from "../job-folder-pqueue.service.js";
import { FolderNameBaseInfo, OperationPayload, OperationType } from "../job-folder.interface.js";

@Injectable()
export class GroupedPermissionService {
  grouped: {
    [key: string]: {
      folderInfo: FolderNameBaseInfo;
      operation: OperationType.AddPermission | OperationType.RemovePermission;
      staffName: string[];
    };
  };

  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private readonly jobFolderPQueue: JobFolderPQueue,
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: WinstonLogger,
  ) {
    this.grouped = {};
  }

  addStaffToGroupedAction(
    folderInfo: FolderNameBaseInfo,
    operation: OperationType.AddPermission | OperationType.RemovePermission,
    staffName: string,
  ) {
    const key = `${folderInfo.folderName}-${operation}`;
    if (!this.grouped[key]) {
      this.grouped[key] = { folderInfo, operation, staffName: [] };
    }
    this.grouped[key].staffName.push(staffName);
  }

  modifyPermission(
    folderInfo: FolderNameBaseInfo,
    operation: OperationType.AddPermission | OperationType.RemovePermission,
    payload: OperationPayload[OperationType.AddPermission | OperationType.RemovePermission],
  ) {
    this.addStaffToGroupedAction(folderInfo, operation, payload.staffName);
    this.debouncedModifyPermissionPermission();
  }

  debouncedModifyPermissionPermission = debounce(() => {
    const grouped = Object.values(this.grouped);
    Object.values(this.grouped).forEach(({ folderInfo, operation, staffName }) => {
      if (operation === OperationType.RemovePermission) {
        const addOperation = grouped.find(
          (g) =>
            g.folderInfo.folderName === folderInfo.folderName &&
            g.operation === OperationType.AddPermission,
        );
        if (addOperation) {
          staffName = staffName.filter((name) => !addOperation.staffName.includes(name));
        }
        if (staffName.length === 0) {
          return;
        }
      }
      this.jobFolderPQueue.callAddJobFolderOperationTask(folderInfo, operation, {
        staffName: staffName.join(","),
      });
    });
    this.grouped = {};
  }, 5000);
}
