import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import path from "path";
import { EnvironmentVariables } from "../config/configuration.js";
import { joinPathAsWindowsStyle } from "../utils/utils.js";
import { JobFolderUtils } from "./job-folder-utils.js";
import { Ssh2BaseInfo, SshServer } from "./job-folder.interface.js";

@Injectable()
export class JobFolderOperation {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private readonly jobFolderUtils: JobFolderUtils,
    private readonly configService: ConfigService<EnvironmentVariables>,
  ) {}
  /* eslint-enable */

  async moveJobFolderClosing({ sshServer, jobFolderPath, completedJobFolderPath }: Ssh2BaseInfo) {
    const command = await this.jobFolderUtils.readFiletoCommand(
      this.configService.get("JobFolderPermissionConfig.MOVE_FOLDER_FILENAME", {
        infer: true,
      }),
    );
    const moveCommand = `pwsh.exe -Command {${command}MoveJobFolderWithRetry("${jobFolderPath}")("${completedJobFolderPath}");}`;

    return this.jobFolderUtils.asyncSsh2ExecCommand(moveCommand, sshServer);
  }

  async createJobFolder({ sshServer, jobFolderPath }: Ssh2BaseInfo) {
    const command = await this.jobFolderUtils.readFiletoCommand(
      this.configService.get("JobFolderPermissionConfig.CREATE_FOLDER_FILENAME", {
        infer: true,
      }),
    );
    const createJobFolderCommand = `pwsh.exe -Command {${command}CreateJobFolder("${jobFolderPath}");}`;

    return this.jobFolderUtils.asyncSsh2ExecCommand(createJobFolderCommand, sshServer);
  }

  async renameJobFolder({ sshServer, jobFolderPath }: Ssh2BaseInfo, newFolderName: string) {
    const renameCommand = `pwsh.exe -Command {OPENFILES /Disconnect /a * /op "${jobFolderPath}"; Get-Item -LiteralPath "${jobFolderPath}" | Rename-Item -NewName "${newFolderName}"}`;
    return this.jobFolderUtils.asyncSsh2ExecCommand(renameCommand, sshServer);
  }

  async checkCompletedFolder(sshInfo: Ssh2BaseInfo): Promise<void> {
    const { completedJobFolderPath, jobFolderPath, sshServer } = sshInfo;
    if (sshServer === SshServer.HongKongSynchronization) {
      return; // typically, only hksync server do not have completedJobFolderPath, and therefore no need to check
    }

    const leafFolder = path.win32.basename(jobFolderPath);
    // TODO: will be changed to utilsService.joinPathAsWindowsStyle after merging AIMP changes
    const actualCompletedFolderPath = joinPathAsWindowsStyle(completedJobFolderPath, leafFolder);
    const command = await this.jobFolderUtils.readFiletoCommand(
      this.configService.get("JobFolderPermissionConfig.CHECK_COMPLETED_FOLDER", {
        infer: true,
      }),
    );
    const checkCommand = `pwsh.exe -Command {${command}CheckCompletedFolder("${actualCompletedFolderPath}")}`;
    await this.jobFolderUtils.asyncSsh2ExecCommand(checkCommand, sshServer);
  }
}
