import { MessagePayload } from "@avista/nestjs-action-capturer";
import {
  Disbursement,
  DisbursementPurpose,
  DisbursementStatus,
  UberTripRecordStatus,
} from "@prisma/client";
import {
  CompanyLocation,
  LeaderRole,
  NotificationType,
  TeamRole,
} from "../../../api/generated/resource-sdk.js";
import { NotificationContentType } from "../../../utils/types.js";
import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function getDisbursementWithEngagementLetterMicAndJobMics(
  this: ActionCapturerController,
  disbursement: Disbursement,
) {
  return this.prismaService.disbursement.findUnique({
    where: { id: disbursement.id },
    include: {
      EngagementLetterMic: true,
      Job: { include: { JobMics: true } },
    },
  });
}

export async function changeUberTripRecordsStatus(
  this: ActionCapturerController,
  tripRecordIds: string[],
  status: UberTripRecordStatus,
  remark: string | null = null,
) {
  const updatedTripRecordPromises = tripRecordIds.map((tripRecordId) =>
    this.uberTripRecordService.changeTripRecordStatus({
      tripRecordId,
      status,
      remark,
    }),
  );
  return Promise.all(updatedTripRecordPromises);
}

export async function changeUberTripRecordsStatusResubmit(
  this: ActionCapturerController,
  oldData: Disbursement | null,
  tripRecordIds: string[],
) {
  if (oldData?.status === DisbursementStatus.Staff_Amend) {
    await this.changeUberTripRecordsStatus(tripRecordIds, UberTripRecordStatus.Pending);
  }
}

export async function createNotificationOnDisbursementStatusChange(
  this: ActionCapturerController,
  payload: MessagePayload<Disbursement>,
) {
  const { action, data, oldData } = payload;

  if (action === "DELETE" || oldData?.status === data.status) {
    return;
  }

  const disbursement =
    await this.disbursementHandlers.getDisbursementWithEngagementLetterMicAndJobMics(data);

  let recipientEmails: string[] = [];

  const tripRecords = await this.uberTripRecordService.getUberTripRecordByDisbursementId(
    disbursement.id,
  );
  const tripRecordIds = tripRecords.map((x) => x.id);

  switch (data.status) {
    case DisbursementStatus.Approved: {
      await this.changeUberTripRecordsStatus(
        tripRecordIds,
        UberTripRecordStatus.Approved,
        "Disbursement is approved",
      );
      return;
    }
    case DisbursementStatus.Staff_Amend: {
      await this.changeUberTripRecordsStatus(
        tripRecordIds,
        UberTripRecordStatus.Rejected,
        "Disbursement is rejected",
      );
      return;
    }
    case DisbursementStatus.Pending_Fin:
      {
        const companyLocation =
          await this.disbursementService.getDisbursementCompanyLocation(disbursement);

        const accountingRoles =
          companyLocation === CompanyLocation.HongKong
            ? [TeamRole.HongKongAccounting]
            : [
                TeamRole.BeijingAccounting,
                TeamRole.ShanghaiAccounting,
                TeamRole.ShenzhenAccounting,
              ];

        const { getUsersByTeamRoles: accounting } =
          await this.apiService.getUsersByTeamRoles(accountingRoles);

        const { getUsersByLeaderRole: accountLeaders } = await this.apiService.getUsersByLeaderRole(
          LeaderRole.AccountingLeader,
        );
        const accountLeadersEmails = accountLeaders.map((x) => x.email);

        recipientEmails = accounting
          .map((x) => x.email)
          .filter((x) => !accountLeadersEmails.includes(x));
      }
      await this.changeUberTripRecordsStatusResubmit(oldData, tripRecordIds);
      break;
    case DisbursementStatus.Pending_Mic:
      recipientEmails =
        data.purpose === DisbursementPurpose.EngagementLetter
          ? [disbursement.EngagementLetterMic.email]
          : disbursement.Job.JobMics.map((mic) => mic.email);
      await this.changeUberTripRecordsStatusResubmit(oldData, tripRecordIds);
      break;
    case DisbursementStatus.Pending_MD:
      {
        const { getUsersByLeaderRole: accountLeaders } = await this.apiService.getUsersByLeaderRole(
          LeaderRole.AccountingLeader,
        );
        recipientEmails = accountLeaders.map((x) => x.email);
      }
      await this.changeUberTripRecordsStatusResubmit(oldData, tripRecordIds);
      break;
    case DisbursementStatus.Settled:
    default:
      break;
  }

  const content =
    oldData?.status === DisbursementStatus.Staff_Amend
      ? this.utilsService.createNotificationContent(
          NotificationContentType.JobClosingOldDataStatusRejected,
          {
            id: disbursement.id,
            refNoOrCode: disbursement.refNo,
          },
        )
      : this.utilsService.createNotificationContent(
          NotificationContentType.JobClosingOldDataStatusNotRejected,
          {
            id: disbursement.id,
            refNoOrCode: disbursement.refNo,
          },
        );

  await this.apiService.createNotification({
    createNotificationArgs: {
      title: `Disbursement`,
      content,
      emails: recipientEmails,
      type: NotificationType.AlertMessage,
    },
  });
}
