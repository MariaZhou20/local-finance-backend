import { ActionCapturerController } from "../../action-capturer.controller.js";

enum FileType {
  SignedEngagementLetter = "Signed Engagement Letter",
  RoyaltyRatingSupport = "Royalty Rating Support",
  FinalPptReport = "Final PPT Report",
  FinalExcelModel = "Final Excel Model",
  FinalSignedReport = "Final Signed Report",
}

export async function autoCreateCommentOnJobFileChanged(
  this: ActionCapturerController,
  fileId: string,
) {
  const file = await this.prismaService.file.findUniqueOrThrow({
    where: {
      id: fileId,
    },
    select: {
      JobEngagementLetter: {
        select: {
          id: true,
          updatedByUserEmail: true,
        },
      },
      JobRoyaltyRatingSupport: {
        select: {
          id: true,
          updatedByUserEmail: true,
        },
      },
      JobFinalPptReport: {
        select: {
          id: true,
          updatedByUserEmail: true,
        },
      },
      JobFinalExcelModel: {
        select: {
          id: true,
          updatedByUserEmail: true,
        },
      },
      JobFinalSignedReport: {
        select: {
          id: true,
          updatedByUserEmail: true,
        },
      },
    },
  });
  const job =
    file.JobEngagementLetter ||
    file.JobRoyaltyRatingSupport ||
    file.JobFinalPptReport ||
    file.JobFinalExcelModel ||
    file.JobFinalSignedReport;

  if (!job) {
    return; // the file do not need to be auto-created comment
  }

  let fileType = "";
  if (file.JobEngagementLetter) {
    fileType = FileType.SignedEngagementLetter;
  } else if (file.JobRoyaltyRatingSupport) {
    fileType = FileType.RoyaltyRatingSupport;
  } else if (file.JobFinalPptReport) {
    fileType = FileType.FinalPptReport;
  } else if (file.JobFinalExcelModel) {
    fileType = FileType.FinalExcelModel;
  } else if (file.JobFinalSignedReport) {
    fileType = FileType.FinalSignedReport;
  }
  const comment = `New ${fileType} has been uploaded.`;
  const updatedUser = await this.prismaService.user.findUnique({
    where: { id: job.updatedByUserEmail },
  });

  await this.jobService.transactionAddComment(updatedUser.email, { id: job.id }, { comment });
}
