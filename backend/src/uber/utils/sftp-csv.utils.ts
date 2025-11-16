import { Injectable } from "@nestjs/common";
import { createReadStream, createWriteStream } from "fs";
import { parse } from "csv-parse";
import { stringify } from "csv-stringify";

@Injectable()
export class SftpCsvUtils {
  protected async parseCsv<T>(
    filePath: string,
    parseRow: (row: string[]) => T,
    headerHeight: number = 0,
  ): Promise<T[]> {
    const objects: T[] = [];

    return new Promise((resolve, reject) => {
      createReadStream(filePath)
        .pipe(
          parse({
            from_line: headerHeight,
          }),
        )
        .on("data", (row) => {
          const object: T = parseRow(row);
          objects.push(object);
        })
        .on("end", () => {
          resolve(objects);
        })
        .on("error", (error) => {
          reject(error);
        });
    });
  }

  protected async generateCsv<T>(
    data: T[],
    filePath: string,
    header: string[] = [],
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      const writeStream = createWriteStream(filePath);
      const stringifier = stringify({ header: false, columns: header });

      writeStream.on("finish", () => {
        resolve();
      });

      writeStream.on("error", (error) => {
        reject(error);
      });

      stringifier.pipe(writeStream);
      data.forEach((item) => {
        stringifier.write(item);
      });

      stringifier.end();
    });
  }
}
