import { LoggerDecorator } from "@avista/nestjs-flow-logger";
import { WINSTON_MODULE_PROVIDER, WinstonLogger } from "@avista/nestjs-logger";
import { Inject, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { DecorateAll } from "decorate-all";
import { EnvironmentVariables } from "../config/configuration.js";
import { JobFolderUtils } from "./job-folder-utils.js";
import { ErrorMessage, Ssh2BaseInfo } from "./job-folder.interface.js";

enum CommandType {
  Remove = "remove",
  Add = "add",
}

@DecorateAll(LoggerDecorator())
@Injectable()
export class JobFolderPermission {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private readonly jobFolderUtils: JobFolderUtils,
    private readonly configService: ConfigService<EnvironmentVariables>,
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: WinstonLogger,
  ) {}
  /* eslint-enable */

  async getJobFolderPermission({ sshServer, jobFolderPath }: Ssh2BaseInfo) {
    const command = await this.jobFolderUtils.readFiletoCommand(
      this.configService.get("JobFolderPermissionConfig.VERIFY_PERMISSION_FILENAME", {
        infer: true,
      }),
    );
    const getPermissionCommand = `pwsh.exe -Command {${command}GetJobFolderPermission("${jobFolderPath}");}`;
    return this.jobFolderUtils.asyncSsh2ExecCommand(getPermissionCommand, sshServer);
  }

  async modifyJobFolderPermission(
    staffName: string,
    commandType: CommandType,
    ssh2Info: Ssh2BaseInfo,
  ) {
    const { jobFolderPath, sshServer } = ssh2Info;
    let fileName;
    switch (commandType) {
      case CommandType.Remove:
        fileName = this.configService.get("JobFolderPermissionConfig.REMOVE_PERMISSION_FILENAME", {
          infer: true,
        });
        break;
      case CommandType.Add:
        fileName = this.configService.get("JobFolderPermissionConfig.ADD_PERMISSION_FILENAME", {
          infer: true,
        });
        break;
      default:
        return Promise.reject(ErrorMessage.NoTypeMatched);
    }
    const command = await this.jobFolderUtils.readFiletoCommand(fileName);

    // eslint-disable-next-line no-useless-escape
    const modifyPermissionCommand = `pwsh.exe -Command {${command}ModifyJobFolderPermission("${staffName}")("${jobFolderPath}");}`;

    return this.jobFolderUtils.asyncSsh2ExecCommand(modifyPermissionCommand, sshServer);
  }

  async removePermissionJobFolder(staffName: string, ssh2Info: Ssh2BaseInfo) {
    return this.modifyJobFolderPermission(staffName, CommandType.Remove, ssh2Info);
  }

  async addPermissionJobFolder(staffName: string, ssh2Info: Ssh2BaseInfo) {
    return this.modifyJobFolderPermission(staffName, CommandType.Add, ssh2Info);
  }
}
