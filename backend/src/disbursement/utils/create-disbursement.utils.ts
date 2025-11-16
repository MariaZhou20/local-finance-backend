import {
  ApprovalStep,
  ApprovalType,
  DisbursementPurpose,
  DisbursementStatus,
} from "../../graphql-definition.js";

export const getCreateDisbursementApprovalsAndStatusInputFromPurpose = (purpose) => {
  const isMicFlow =
    purpose === DisbursementPurpose.Client_Project ||
    purpose === DisbursementPurpose.EngagementLetter;
  return {
    status: isMicFlow ? DisbursementStatus.Pending_Mic : DisbursementStatus.Pending_Fin,
    DisbursementApprovals: {
      create: [
        {
          step: ApprovalStep.First,
          type: isMicFlow ? ApprovalType.MIC : ApprovalType.FIN,
        },
        {
          step: ApprovalStep.Second,
          type: isMicFlow ? ApprovalType.FIN : ApprovalType.MD,
        },
      ],
    },
  };
};
