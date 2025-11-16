import { Injectable } from "@nestjs/common";
import fs from "fs";
import { promisify } from "util";

@Injectable()
export class UberFilesUtils {
  // eslint-disable-next-line no-useless-constructor, no-empty-function
  constructor() {}

  async readFileToCommand(filename: string) {
    const readFile = promisify(fs.readFile);

    try {
      const data = await readFile(filename);
      return data.toString();
    } catch (err) {
      throw new Error(`File read error: ${err}`);
    }
  }

  async removeFileFromPath(filePath: string, errCallback?: (e) => void) {
    if (fs.existsSync(filePath)) {
      fs.unlink(filePath, (e) => {
        if (e) {
          errCallback(`Error deleting file: ${filePath} ${e.message}`);
        }
      });
    }
  }

  async removeOldUberFiles(filePath: string, daysThreshold: number = 14) {
    try {
      if (!fs.existsSync(filePath)) {
        throw new Error(`Directory does not exist: ${filePath}`);
      }

      const files = fs.readdirSync(filePath);
      const now = new Date();

      const removeFilePromises = files.map(async (file) => {
        const fullPath = `${filePath}/${file}`;
        const stats = fs.statSync(fullPath);
        const fileAge = (now.getTime() - stats.mtime.getTime()) / (1000 * 60 * 60 * 24);

        if (fileAge > daysThreshold) {
          await this.removeFileFromPath(fullPath, (error) => {
            throw new Error(`Failed to remove old Uber file: ${fullPath} ${error.message}`);
          });
        }
      });
      return Promise.all(removeFilePromises);
    } catch (error) {
      throw new Error(`Error while removing old Uber files: ${error}`);
    }
  }
}
