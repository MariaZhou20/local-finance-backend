import { Job, JobStatus } from "@prisma/client";
import { IsFinanceRelatedFieldsChanged } from "../../../job/interface.js";
import { ActionCapturerController } from "../../action-capturer.controller.js";

export function getStatusOnJobUpdateWithStatusUnchange(
  this: ActionCapturerController,
  oldData: Job,
  data: Job,
) {
  let newStatus: JobStatus;
  switch (oldData.status) {
    case JobStatus.CPV_Rejected_By_First_Approver:
      newStatus = JobStatus.CPV_Applied_Wait_First_Approve;
      break;
    case JobStatus.CPV_Rejected_By_Second_Approver:
      newStatus = JobStatus.CPV_Applied_Wait_Second_Approve;
      break;
    case JobStatus.CPV_Rejected_By_Third_Approver:
      newStatus = JobStatus.CPV_Applied_Wait_Third_Approve;
      break;
    case JobStatus.Staff_Amend:
      newStatus = JobStatus.Pending;
      break;
    case JobStatus.Finance_Checked: {
      const params: IsFinanceRelatedFieldsChanged = {
        // JobFees listen to JobFees table, Contact listen to Contact table
        engagementPartyCode: data.engagementPartyCode !== oldData.engagementPartyCode,
        isVatInclusive: data.isVatInclusive !== oldData.isVatInclusive,
        vatValue: data.vatValue !== oldData.vatValue,
        currency: data.currency !== oldData.currency,
        defaultBillingLanguage: data.defaultBillingLanguage !== oldData.defaultBillingLanguage,
      };
      if (this.jobUtils.isFinanceRelatedFieldsChanged(params)) {
        newStatus = JobStatus.Pending;
        break;
      }

      break;
    }
    case JobStatus.CPV_Applied_Wait_First_Approve:
    case JobStatus.CPV_Applied_Wait_Second_Approve:
    case JobStatus.CPV_Applied_Wait_Third_Approve:
    case JobStatus.Pending:
    case JobStatus.To_Be_Closed_MIC:
    case JobStatus.To_Be_Closed_Admin:
      // update from resolver, since cannot know whether it is approve or reject just by comparing data, they only update status
      break;
    case JobStatus.Pending_To_Close:
      // should listen to insert JobClosing table
      break;
    case JobStatus.Rejected_Closing:
      // update from resolver, since Job and JobClosing are different tables, this status is for JobClosing
      break;
    case JobStatus.Closed:
    case JobStatus.Terminated:
      // final status, should not be updated
      break;
    default:
      break;
  }

  return newStatus;
}
