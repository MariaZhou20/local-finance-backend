import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { CompanyName } from "@prisma/client";
import { spawn } from "child_process";
import fs from "fs";
import { Config, NodeSSH } from "node-ssh";
import { promisify } from "util";
import { EnvironmentVariables } from "../config/configuration.js";
import { JobCodeUtils } from "../job/job-code.utils.js";
import {
  FolderNameBaseInfo,
  LatencyResult,
  OperationType,
  Ssh2BaseInfo,
  SshServer,
} from "./job-folder.interface.js";

@Injectable()
export class JobFolderUtils {
  private jobFolderPermissionConfig: EnvironmentVariables["JobFolderPermissionConfig"];

  private sshClientConfigs: Record<SshServer, Config>;

  constructor(
    private readonly jobCodeUtils: JobCodeUtils,
    private readonly configService: ConfigService<EnvironmentVariables>,
  ) {
    this.jobFolderPermissionConfig = this.configService.get("JobFolderPermissionConfig", {
      infer: true,
    });

    this.sshClientConfigs = {
      [SshServer.HongKong]: {
        host: this.jobFolderPermissionConfig.HOST_HK_IP,
        port: this.jobFolderPermissionConfig.SSH2_PORT,
        username: this.jobFolderPermissionConfig.AD_ADMIN,
        password: this.jobFolderPermissionConfig.AD_ADMIN_PWD,
        timeout: this.jobFolderPermissionConfig.SSH2_TIMEOUT,
        readyTimeout: this.jobFolderPermissionConfig.SSH2_READYTIMEOUT,
      },
      [SshServer.Shanghai]: {
        host: this.jobFolderPermissionConfig.HOST_SH_IP,
        port: this.jobFolderPermissionConfig.SSH2_PORT,
        username: this.jobFolderPermissionConfig.AD_ADMIN,
        password: this.jobFolderPermissionConfig.AD_ADMIN_PWD,
        timeout: this.jobFolderPermissionConfig.SSH2_TIMEOUT,
        readyTimeout: this.jobFolderPermissionConfig.SSH2_READYTIMEOUT,
      },
      [SshServer.HongKongSynchronization]: {
        host: this.jobFolderPermissionConfig.HOST_HK_SYNC_IP,
        port: this.jobFolderPermissionConfig.SYNC_SSH2_PORT,
        username: this.jobFolderPermissionConfig.AD_ADMIN,
        password: this.jobFolderPermissionConfig.AD_ADMIN_PWD,
        timeout: this.jobFolderPermissionConfig.SSH2_TIMEOUT,
        readyTimeout: this.jobFolderPermissionConfig.SSH2_READYTIMEOUT,
      },
    };
  }

  getFolderNameWithJobCode(jobCode: string, folder: string): string {
    const extName = `${jobCode} ${folder}`;
    return extName;
  }

  geneErrorMessage(
    { jobCode, folderName, companyName }: FolderNameBaseInfo,
    operation: OperationType,
    err: string,
    args?: string,
  ) {
    const result = `${jobCode} ${folderName}(${companyName}) error in ${operation}: ${err}; args: ${
      args ?? "void"
    }`;
    return result;
  }

  geneBaseInfos({ jobCode, companyName, folderName, isMbp }: FolderNameBaseInfo): Ssh2BaseInfo[] {
    const { year: jobYear } = this.jobCodeUtils.validateJobCode(jobCode);

    const ssh2BaseInfos: Ssh2BaseInfo[] = [];

    const folderNameWithJobCode = this.getFolderNameWithJobCode(jobCode, folderName);
    const folderNameWithPrefix = `\\${folderNameWithJobCode}`;

    if (isMbp) {
      ssh2BaseInfos.push({
        sshServer: SshServer.Shanghai,
        jobFolderPath: `${this.jobFolderPermissionConfig.MBP_PROJECT_PATH}${jobYear}${folderNameWithPrefix}`,
        completedJobFolderPath: `${this.jobFolderPermissionConfig.COMPLETED_MBP_PROJECT_PATH}${jobYear}`,
      });
    } else {
      switch (companyName) {
        case CompanyName.HKVAL: {
          ssh2BaseInfos.push({
            sshServer: SshServer.HongKong,
            jobFolderPath: `${this.jobFolderPermissionConfig.HK_BV_PROJECT_PATH}${jobYear}${folderNameWithPrefix}`,
            completedJobFolderPath: `${this.jobFolderPermissionConfig.COMPLETED_HK_BV_PROJECT_PATH}${jobYear}`,
          });
          break;
        }

        case CompanyName.BJVAL:
        case CompanyName.SHVAL:
        case CompanyName.SZVAL: {
          ssh2BaseInfos.push(
            {
              sshServer: SshServer.Shanghai,
              jobFolderPath: `${this.jobFolderPermissionConfig.PRC_BV_PROJECT_PATH}${jobYear}${folderNameWithPrefix}`,
              completedJobFolderPath: `${this.jobFolderPermissionConfig.COMPLETED_PRC_BV_PROJECT_PATH}${jobYear}`,
            },
            {
              sshServer: SshServer.HongKongSynchronization,
              jobFolderPath: `${this.jobFolderPermissionConfig.PRC_BV_SYNC_PROJECT_PATH}${jobYear}${folderNameWithPrefix}`,
            },
          );
          break;
        }
        case CompanyName.CORP: {
          ssh2BaseInfos.push({
            sshServer: SshServer.HongKong,
            jobFolderPath: `${this.jobFolderPermissionConfig.HK_CP_PROJECT_PATH}${jobYear}${folderNameWithPrefix}`,
            completedJobFolderPath: `${this.jobFolderPermissionConfig.COMPLETED_HK_CP_PROJECT_PATH}${jobYear}`,
          });
          break;
        }

        case CompanyName.RAL_ESG:
        case CompanyName.RAL_IC: {
          ssh2BaseInfos.push({
            sshServer: SshServer.HongKong,
            jobFolderPath: `${this.jobFolderPermissionConfig.HK_RA_PROJECT_PATH}${jobYear}${folderNameWithPrefix}`,
            completedJobFolderPath: `${this.jobFolderPermissionConfig.COMPLETED_HK_RA_PROJECT_PATH}${jobYear}`,
          });
          break;
        }

        case CompanyName.CPV_SV:
        case CompanyName.BJGF:
        case CompanyName.CPV_VA:
        case CompanyName.CPV_STV: {
          ssh2BaseInfos.push(
            {
              sshServer: SshServer.Shanghai,
              jobFolderPath: `${this.jobFolderPermissionConfig.PRC_CPV_PROJECT_PATH}${jobYear}${folderNameWithPrefix}`,
              completedJobFolderPath: `${this.jobFolderPermissionConfig.COMPLETED_PRC_CPV_PROJECT_PATH}${jobYear}`,
            },
            {
              sshServer: SshServer.HongKongSynchronization,
              jobFolderPath: `${this.jobFolderPermissionConfig.PRC_CPV_SYNC_PROJECT_PATH}${jobYear}${folderNameWithPrefix}`,
            },
          );

          break;
        }
        default:
          break;
      }
    }

    return ssh2BaseInfos;
  }

  async readFiletoCommand(filename: string) {
    const readFile = promisify(fs.readFile);

    try {
      const data = await readFile(filename);

      return data.toString();
    } catch (err) {
      return `File read wrong：${err}`;
    }
  }

  async checkSshServerPort(server: SshServer): Promise<LatencyResult> {
    const { host, port } = this.sshClientConfigs[server];
    const nc = spawn("time", ["nc", "-zv", host, port.toString()]);
    let output = "";
    let error: string | undefined;

    const timeoutPromise = new Promise<LatencyResult>((resolve) => {
      setTimeout(() => {
        nc.kill();
        resolve({
          success: false,
          error: `nc -zv ${host} ${port} timeout`,
        });
      }, this.sshClientConfigs[server].readyTimeout);
    });

    const processPromise = new Promise<LatencyResult>((resolve) => {
      nc.stdout.on("data", (data) => {
        const str = data.toString();
        output += str;
      });

      nc.stderr.on("data", (data) => {
        output += data.toString();
      });

      nc.on("close", (code) => {
        if (code === 0) {
          resolve({ success: true, result: output.trim() });
        } else {
          resolve({ success: false, result: output.trim(), error });
        }
      });

      nc.on("error", (err) => {
        resolve({
          success: false,
          error: (err as Error).message,
        });
      });
    });

    try {
      return await Promise.race([processPromise, timeoutPromise]);
    } catch (err) {
      return {
        success: false,
        error: `[${server}] SSH server port check failed: ${(err as Error).message}`,
      };
    } finally {
      nc.kill();
    }
  }

  async asyncSsh2ExecCommand(command: string, server: SshServer) {
    const connection = new NodeSSH();
    const config = this.sshClientConfigs[server];
    const maxRetry = 3;

    try {
      await connection.connect(config).then(() => true);
    } catch (err) {
      await this.reconnectSsh2(connection, config, maxRetry, 0, err);
    }
    const { stdout, stderr } = await connection.execCommand(command);
    if (stderr) {
      throw new Error(`err:${stderr}; server: ${server}`);
    }
    return stdout;
  }

  private async reconnectSsh2(
    connection: NodeSSH,
    config: Config,
    maxRetry: number,
    retryCount: number,
    error?: Error,
  ) {
    if (retryCount >= maxRetry) {
      throw new Error(`ssh2 reconnect fail after ${maxRetry} times, error:${error}`);
    }
    await new Promise((resolve) => {
      setTimeout(resolve, 5000);
    });
    const result = await connection
      .connect(config)
      .then(() => Promise.resolve(true))
      .catch(() => this.reconnectSsh2(connection, config, maxRetry, retryCount + 1, error));
    return result;
  }

  async combineErrorMessageWithLatency(
    folderInfo: FolderNameBaseInfo,
    operation: OperationType,
    err: unknown,
    sshServer: SshServer,
    args?: string,
  ): Promise<string> {
    const latencyResult = await this.checkSshServerPort(sshServer);

    const errorMessage = this.geneErrorMessage(
      folderInfo,
      operation,
      err instanceof Error ? err.message : String(err),
      args,
    );
    const latencyInfo = latencyResult.success
      ? `Connection status: success, ${latencyResult.result}`
      : `Connection status: failed, error: ${latencyResult.error}`;

    return `${errorMessage} (${latencyInfo})`;
  }
}
