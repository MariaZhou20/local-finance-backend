import { WINSTON_MODULE_PROVIDER, WinstonLogger } from "@avista/nestjs-logger";
import { Inject, Injectable, InternalServerErrorException } from "@nestjs/common";
import { PqueueService } from "../pqueue/pqueue.service.js";
import { JobFolderUtils } from "./job-folder-utils.js";
import {
  ErrorMessage,
  FolderNameBaseInfo,
  JobFolderTaskInfo,
  OperationPayload,
  OperationType,
} from "./job-folder.interface.js";
import { JobFolderOperation } from "./job-folder.operation.service.js";
import { JobFolderPermission } from "./job-folder.permission.service.js";

@Injectable()
export class JobFolderPQueue extends PqueueService {
  // eslint-disable-next-line no-useless-constructor
  constructor(
    private readonly jobFolderUtils: JobFolderUtils,
    private readonly jobFolderOperationService: JobFolderOperation,
    private readonly jobFolderPermissionService: JobFolderPermission,
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: WinstonLogger,
  ) {
    super({ concurrency: 1, timeout: 2000 });
  }

  folderInfoToTask(
    folderInfo: FolderNameBaseInfo,
    operation: OperationType,
    payload: OperationPayload[OperationType],
  ): JobFolderTaskInfo {
    const ssh2Infos = this.jobFolderUtils.geneBaseInfos(folderInfo);

    let pqueueTasks: JobFolderTaskInfo["pqueueTasks"];
    let priority: number;

    if (!ssh2Infos?.length || ssh2Infos?.length > 2)
      throw new InternalServerErrorException(ErrorMessage.JobCodeWrong);

    switch (operation) {
      case OperationType.CreateJobFolder: {
        pqueueTasks = ssh2Infos.map((ssh2Info) => async () => {
          try {
            await this.jobFolderOperationService.createJobFolder(ssh2Info);
          } catch (err) {
            const combinedMessage = await this.jobFolderUtils.combineErrorMessageWithLatency(
              folderInfo,
              operation,
              err,
              ssh2Info.sshServer,
            );
            this.logger.silly(combinedMessage);
          }
        });
        priority = 2;
        break;
      }
      case OperationType.AddPermission: {
        const { staffName } = payload as OperationPayload[typeof operation];
        if (!staffName?.length) throw new InternalServerErrorException(ErrorMessage.VoidStaffName);
        pqueueTasks = ssh2Infos.map((ssh2Info) => async () => {
          try {
            await this.jobFolderPermissionService.addPermissionJobFolder(staffName, ssh2Info);
          } catch (err) {
            const combinedMessage = await this.jobFolderUtils.combineErrorMessageWithLatency(
              folderInfo,
              operation,
              err,
              ssh2Info.sshServer,
              staffName,
            );
            this.logger.silly(combinedMessage);
          }
        });
        priority = 0;
        break;
      }
      case OperationType.RemovePermission: {
        const { staffName } = payload as OperationPayload[typeof operation];
        if (!staffName?.length) throw new InternalServerErrorException(ErrorMessage.VoidStaffName);
        pqueueTasks = ssh2Infos.map((ssh2Info) => async () => {
          try {
            this.jobFolderPermissionService.removePermissionJobFolder(staffName, ssh2Info);
          } catch (err) {
            const combinedMessage = await this.jobFolderUtils.combineErrorMessageWithLatency(
              folderInfo,
              operation,
              err,
              ssh2Info.sshServer,
              staffName,
            );
            this.logger.silly(combinedMessage);
          }
        });
        priority = 0;
        break;
      }
      case OperationType.MoveCompletedJobFolder: {
        pqueueTasks = ssh2Infos
          .filter((ssh2Info) => ssh2Info.completedJobFolderPath)
          .map((ssh2Info) => async () => {
            try {
              await this.jobFolderOperationService.moveJobFolderClosing(ssh2Info);
              await this.callAddJobFolderOperationTask(
                folderInfo,
                OperationType.CheckCompletedFolder,
              );
            } catch (err) {
              const combinedMessage = await this.jobFolderUtils.combineErrorMessageWithLatency(
                folderInfo,
                operation,
                err,
                ssh2Info.sshServer,
              );
              this.logger.silly(combinedMessage);
            }
          });
        priority = 1;
        break;
      }
      case OperationType.RenameJobFolder: {
        const { newFolderName } = payload as OperationPayload[typeof operation];
        if (!newFolderName?.length)
          throw new InternalServerErrorException(ErrorMessage.VoidNewFolderName);
        pqueueTasks = ssh2Infos.map((ssh2Info) => async () => {
          try {
            const newFolderNameWithJobCode = this.jobFolderUtils.getFolderNameWithJobCode(
              folderInfo.jobCode,
              newFolderName,
            );
            await this.jobFolderOperationService.renameJobFolder(
              ssh2Info,
              newFolderNameWithJobCode,
            );
          } catch (err) {
            const combinedMessage = await this.jobFolderUtils.combineErrorMessageWithLatency(
              folderInfo,
              operation,
              err,
              ssh2Info.sshServer,
              newFolderName,
            );
            this.logger.silly(combinedMessage);
          }
        });
        priority = 2;
        break;
      }
      case OperationType.CheckCompletedFolder: {
        pqueueTasks = ssh2Infos.map((ssh2Info) => async () => {
          try {
            await this.jobFolderOperationService.checkCompletedFolder(ssh2Info);
          } catch (err) {
            const combinedMessage = await this.jobFolderUtils.combineErrorMessageWithLatency(
              folderInfo,
              operation,
              err,
              ssh2Info.sshServer,
            );
            this.logger.silly(combinedMessage);
          }
        });
        priority = 3;
        break;
      }
      default:
        throw new InternalServerErrorException(ErrorMessage.InvalidOperation);
    }
    return { pqueueTasks, priority };
  }

  addPQueueTask({ pqueueTasks, priority }: JobFolderTaskInfo) {
    return this.pqueue.addAll(pqueueTasks, { priority });
  }

  callAddJobFolderOperationTask<OT extends OperationType>(
    folderInfo: FolderNameBaseInfo,
    operation: OT,
    payload?: OperationPayload[OT],
  ) {
    const tasks = this.folderInfoToTask(folderInfo, operation, payload);
    return this.addPQueueTask(tasks);
  }
}
