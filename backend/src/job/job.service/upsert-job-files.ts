import { GraphQLFileUpload } from "@avista/common-types";
import { asyncSaveReadStream } from "@avista/server-system";
import { UnsupportedMediaTypeException } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { UtilsService } from "../../utils/utils.service.js";

export interface UpsertJobFilesInput {
  signedEngagementLetterUploaded: GraphQLFileUpload;
  royaltyRatingSupportUploaded: GraphQLFileUpload;
  draftReportUploaded: GraphQLFileUpload;
  draftModelUploaded: GraphQLFileUpload;
  finalSignedReportUploaded: GraphQLFileUpload;
  finalExcelModelUploaded: GraphQLFileUpload;
  finalPptReportUploaded: GraphQLFileUpload;
  annexUploaded: GraphQLFileUpload;
  targetFolderName: string;
  uploadDirPath: string;
  utilsService: UtilsService;
}

export class UpsertJobFiles {
  // eslint-disable-next-line no-useless-constructor, no-empty-function
  constructor(private readonly upsertJobFilesInput: UpsertJobFilesInput) {}

  async getUpsertObject(graphqlFileUpload: GraphQLFileUpload) {
    const { utilsService, uploadDirPath, targetFolderName } = this.upsertJobFilesInput;
    const graphqlFileUploadPath = utilsService.gesertUploadFilePath(
      uploadDirPath,
      targetFolderName,
      graphqlFileUpload.filename,
    );

    const upsertObject = {
      filename: graphqlFileUpload.filename,
      mimeType: graphqlFileUpload.mimetype,
      path: graphqlFileUploadPath,
    };

    await asyncSaveReadStream({
      stream: graphqlFileUpload.createReadStream(upsertObject.filename),
      filePath: upsertObject.path,
    });

    return upsertObject;
  }

  async getUpsertJobFilesInput(): Promise<Prisma.JobUpdateInput> {
    const {
      finalPptReportUploaded,
      finalExcelModelUploaded,
      finalSignedReportUploaded,
      draftReportUploaded,
      draftModelUploaded,
      royaltyRatingSupportUploaded,
      signedEngagementLetterUploaded,
      annexUploaded,
    } = this.upsertJobFilesInput;

    const jobUpdateInput: Prisma.JobUpdateInput = {};

    if (signedEngagementLetterUploaded) {
      const mimes = [
        "application/pdf",
        "application/zip",
        // A non-standard MIME type for ZIP files used by Windows.
        // Ref: https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types
        "application/x-zip-compressed",
      ];

      if (!mimes.includes(signedEngagementLetterUploaded.mimetype)) {
        throw new UnsupportedMediaTypeException("Only acception pdf/zip file");
      }
      const upsertObject = await this.getUpsertObject(signedEngagementLetterUploaded);

      jobUpdateInput.EngagementLetterFile = {
        upsert: {
          create: upsertObject,
          update: upsertObject,
        },
      };
    }

    if (royaltyRatingSupportUploaded) {
      const upsertObject = await this.getUpsertObject(royaltyRatingSupportUploaded);

      jobUpdateInput.RoyaltyRatingSupport = {
        upsert: {
          create: upsertObject,
          update: upsertObject,
        },
      };
    }

    if (draftReportUploaded) {
      const upsertObject = await this.getUpsertObject(draftReportUploaded);

      jobUpdateInput.DraftReport = {
        upsert: {
          create: upsertObject,
          update: upsertObject,
        },
      };
    }

    if (draftModelUploaded) {
      const upsertObject = await this.getUpsertObject(draftModelUploaded);

      jobUpdateInput.DraftModel = {
        upsert: {
          create: upsertObject,
          update: upsertObject,
        },
      };
    }

    if (finalExcelModelUploaded) {
      const upsertObject = await this.getUpsertObject(finalExcelModelUploaded);

      jobUpdateInput.FinalExcelModel = {
        upsert: {
          create: upsertObject,
          update: upsertObject,
        },
      };
    }

    if (finalPptReportUploaded) {
      const upsertObject = await this.getUpsertObject(finalPptReportUploaded);

      jobUpdateInput.FinalPptReport = {
        upsert: {
          create: upsertObject,
          update: upsertObject,
        },
      };
    }

    if (finalSignedReportUploaded) {
      const upsertObject = await this.getUpsertObject(finalSignedReportUploaded);

      jobUpdateInput.FinalSignedReport = {
        upsert: {
          create: upsertObject,
          update: upsertObject,
        },
      };
    }

    if (annexUploaded) {
      const upsertObject = await this.getUpsertObject(annexUploaded);

      jobUpdateInput.Annex = {
        upsert: {
          create: upsertObject,
          update: upsertObject,
        },
      };
    }

    return jobUpdateInput;
  }
}
