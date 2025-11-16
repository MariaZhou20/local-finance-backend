import { Injectable } from "@nestjs/common";
import { UberAccount } from "@prisma/client";
import { Config, NodeSSH } from "node-ssh";
import path from "node:path";
import { UberPaths, UberRemotePathType } from "../types/uber-path.type.js";
import { uberRemotePath } from "./uber-path.utils.js";

export interface UberSftpConfigs {
  [UberAccount.AVISTA_Valuation_Advisory_Limited]: Config;
  [UberAccount.AVISTA_Risk_Advisory_Limited]: Config;
}

@Injectable()
export class UberSftpUtils {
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
    const result = await connection
      .connect(config)
      .then(() => Promise.resolve(true))
      .catch(() => this.reconnectSsh2(connection, config, maxRetry, retryCount + 1, error));
    return result;
  }

  private async createSftpConnection(
    account: UberAccount,
    serverConfigs: UberSftpConfigs,
  ): Promise<NodeSSH> {
    const connection = new NodeSSH();
    const maxRetry = 8;
    try {
      await connection.connect(serverConfigs[account]).then(() => true);
    } catch (error) {
      await this.reconnectSsh2(connection, serverConfigs[account], maxRetry, 0, error);
    }
    return connection;
  }

  async uploadFile(
    account: UberAccount,
    serverConfigs: UberSftpConfigs,
    uberPaths: UberPaths,
    localFilePath: string,
    uberRemotePathType: UberRemotePathType,
  ): Promise<boolean> {
    const remoteFilePath = uberRemotePath(uberPaths, uberRemotePathType);
    const fileName = path.basename(localFilePath);
    const remoteFilePathWithFileName = path.join(remoteFilePath, fileName);

    const connection = await this.createSftpConnection(account, serverConfigs);
    try {
      await connection.putFile(localFilePath, remoteFilePathWithFileName);
      return true;
    } finally {
      connection.dispose();
    }
  }

  async downloadFile(
    account: UberAccount,
    serverConfigs: UberSftpConfigs,
    localFilePath: string,
    remoteFilePath: string,
  ): Promise<boolean> {
    const connection = await this.createSftpConnection(account, serverConfigs);
    try {
      await connection.getFile(localFilePath, remoteFilePath);
      return true;
    } finally {
      connection.dispose();
    }
  }
}
