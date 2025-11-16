import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { inspect } from "util";
import { JobClosingConverter } from "./converter.js";
import { bevSchema } from "./validation-schema/bev.schema.js";
import { listedSchema } from "./validation-schema/listed.schema.js";
import { ppaSchema } from "./validation-schema/ppa.schema.js";
import { unlistedSchema } from "./validation-schema/unlisted.schema.js";

// TODO: complete test cases

describe("JobClosingConverter", () => {
  let fileVersionNumber: string;

  const getTestFile = (file: string) => path.resolve("test-files", file);

  beforeAll(() => {
    dotenv.config();
    fileVersionNumber = process.env.JOB_CLOSING_FORM_FILE_VERSION;
    if (!fileVersionNumber) {
      throw new Error("No JOB_CLOSING_FORM_FILE_VERSION in .env");
    }
  });

  describe("validateWorkbook", () => {
    it("should pass validation", async () => {
      const fileName = "job-closing-form.xlsx";
      const testFile = getTestFile(fileName);
      const stream = fs.createReadStream(testFile);

      await JobClosingConverter.validateWorkbook(fileName, stream, fileVersionNumber);
    });
  });

  describe("asyncConvertListCoFi", () => {
    it("should pass convert", async () => {
      const fileName = "list-cofi.xlsx";
      const testFile = getTestFile(fileName);
      const stream = fs.createReadStream(testFile);

      const workbook = await JobClosingConverter.validateWorkbook(
        fileName,
        stream,
        fileVersionNumber,
      );
      const result = await JobClosingConverter.asyncConvertListCoFi(workbook);
      expect(result).not.toBeNull();
      expect(result).not.toBeUndefined();

      // console.log(inspect(result, null, 10, true));

      try {
        listedSchema.validateSync(result, { abortEarly: false });
      } catch (e) {
        // console.error(e);
        throw e;
      }
    });
  });

  describe("asyncConvertBEV", () => {
    it("should pass convert", async () => {
      const fileName = "bev.xlsx";
      const testFile = getTestFile(fileName);
      const stream = fs.createReadStream(testFile);

      const workbook = await JobClosingConverter.validateWorkbook(
        fileName,
        stream,
        fileVersionNumber,
      );
      const result = await JobClosingConverter.asyncConvertBEV(workbook);
      expect(result).not.toBeNull();
      expect(result).not.toBeUndefined();

      // console.log(inspect(result, null, 10, true));

      try {
        bevSchema.validateSync(result, { abortEarly: false });
      } catch (e) {
        // console.error(e);
        throw e;
      }
    });
  });

  describe("asyncConvertPPA", () => {
    it("should pass convert", async () => {
      const fileName = "ppa.xlsx";
      const testFile = getTestFile(fileName);
      const stream = fs.createReadStream(testFile);

      dotenv.config();
      const fileVersionNumber = process.env.JOB_CLOSING_FORM_FILE_VERSION;
      if (!fileVersionNumber) {
        throw new Error("No JOB_CLOSING_FORM_FILE_VERSION in .env");
      }

      const workbook = await JobClosingConverter.validateWorkbook(
        fileName,
        stream,
        fileVersionNumber,
      );
      const result = await JobClosingConverter.asyncConvertPPA(workbook);
      expect(result).not.toBeNull();
      expect(result).not.toBeUndefined();

      await ppaSchema
        .validate(result, {
          abortEarly: false,
        })
        .catch((e) => {
          console.error(inspect(e, false, 10, true));
        });
    });
  });

  describe("asyncConvertUnListCoFi", () => {
    it("should pass convert", async () => {
      const fileName = "unlisted.xlsx";
      const testFile = getTestFile(fileName);
      const stream = fs.createReadStream(testFile);

      dotenv.config();
      const fileVersionNumber = process.env.JOB_CLOSING_FORM_FILE_VERSION;
      if (!fileVersionNumber) {
        throw new Error("No JOB_CLOSING_FORM_FILE_VERSION in .env");
      }

      const workbook = await JobClosingConverter.validateWorkbook(
        fileName,
        stream,
        fileVersionNumber,
      );
      const result = await JobClosingConverter.asyncConvertUnListCoFi(workbook);
      expect(result).not.toBeNull();
      expect(result).not.toBeUndefined();

      await unlistedSchema
        .validate(result, {
          abortEarly: false,
        })
        .catch((e) => {
          console.error(inspect(e, false, 10, true));
        });
    });
  });
});
