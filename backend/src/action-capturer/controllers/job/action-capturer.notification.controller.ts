import { Job, JobStatus } from "@prisma/client";
import { NotificationType } from "../../../api/generated/resource-sdk.js";
import { NotificationContentType } from "../../../utils/types.js";
import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function createCpvJobWaitingFirstApproverNotification(
  this: ActionCapturerController,
  data: Job,
) {
  const { getUsersByTeamRoles: cpvJobFirstApprover } =
    await this.apiService.getCpvJobFirstApprover();

  this.apiService.createNotification({
    createNotificationArgs: {
      title: `${data.code} - Job Waiting for Approval`,
      content: this.utilsService.createNotificationContent(
        NotificationContentType.CpvJobWaitingApprove,
        {
          id: data.id,
          refNoOrCode: data.code,
        },
      ),
      emails: cpvJobFirstApprover.map((u) => u.email),
      type: NotificationType.AlertMessage,
    },
  });
}

export async function createCpvJobWaitingSecondApproverNotification(
  this: ActionCapturerController,
  data: Job,
) {
  const { getUsersByTeamRoles: cpvJobSecondApprover } =
    await this.apiService.getCpvJobSecondApprover();

  const job = await this.prismaService.job.findUnique({
    where: { id: data.id },
    select: { JobMembers: true },
  });

  this.apiService.createNotification({
    createNotificationArgs: {
      title: `${data.code} - Job Waiting for Approval`,
      content: this.utilsService.createNotificationContent(
        NotificationContentType.CpvJobWaitingApprove,
        {
          id: data.id,
          refNoOrCode: data.code,
        },
      ),
      emails: cpvJobSecondApprover.map((u) => u.email),
      type: NotificationType.AlertMessage,
    },
  });

  this.apiService.createNotification({
    createNotificationArgs: {
      title: `${data.code} - Job Approved by First Approver`,
      content: this.utilsService.createNotificationContent(
        NotificationContentType.CpvJobFirstApproved,
        {
          id: data.id,
          refNoOrCode: data.code,
        },
      ),
      emails: job.JobMembers.map((m) => m.email),
      type: NotificationType.AlertMessage,
    },
  });
}

export async function createCpvJobWaitingThirdApproverNotification(
  this: ActionCapturerController,
  data: Job,
) {
  const jobPartner = await this.prismaService.jobPartner.findUnique({
    where: { jobId: data.id },
    select: { email: true },
  });

  const job = await this.prismaService.job.findUnique({
    where: { id: data.id },
    select: { JobMembers: true },
  });

  this.apiService.createNotification({
    createNotificationArgs: {
      title: `${data.code} - Job Waiting for Approval`,
      content: this.utilsService.createNotificationContent(
        NotificationContentType.CpvJobWaitingApprove,
        {
          id: data.id,
          refNoOrCode: data.code,
        },
      ),
      emails: jobPartner.email ? [jobPartner.email] : [],
      type: NotificationType.AlertMessage,
    },
  });

  this.apiService.createNotification({
    createNotificationArgs: {
      title: `${data.code} - Job Approved by Second Approver`,
      content: this.utilsService.createNotificationContent(
        NotificationContentType.CpvJobSecondApproved,
        {
          id: data.id,
          refNoOrCode: data.code,
        },
      ),
      emails: job.JobMembers.map((m) => m.email),
      type: NotificationType.AlertMessage,
    },
  });
}

export async function createFinanceCheckedNotification(
  this: ActionCapturerController,
  data: Job,
  isChangeFromCPVAppliedWaitThirdApprove: boolean,
) {
  const job = await this.prismaService.job.findUnique({
    where: { id: data.id },
    select: {
      id: true,
      code: true,
      CreatedBy: true,
      defaultBillingLanguage: true,
      noNeedAutoGenerateFirstBilling: true,
      Contacts: true,
      JobPartner: true,
      JobMembers: true,
      JobMics: true,
      JobFees: true,
      BillingRequests: true,
    },
  });

  if (isChangeFromCPVAppliedWaitThirdApprove && job?.JobPartner) {
    this.apiService.createNotification({
      createNotificationArgs: {
        title: `${data.code} - Job Approved by Job Partner`,
        content: this.utilsService.createNotificationContent(
          NotificationContentType.CpvJobThirdApproved,
          {
            id: data.id,
            refNoOrCode: data.code,
          },
        ),
        emails: job.JobMembers.map((m) => m.email),
        type: NotificationType.AlertMessage,
      },
    });
  }
}

export async function createCpvRejectedByFirstApproverNotification(
  this: ActionCapturerController,
  data: Job,
) {
  // createdByUserEmail stores user ID
  const jobCreator = await this.prismaService.user.findUnique({
    where: { id: data.createdByUserEmail },
    select: { email: true },
  });

  this.apiService.createNotification({
    createNotificationArgs: {
      title: `${data.code} - Job Rejected by First Approver`,
      content: this.utilsService.createNotificationContent(
        NotificationContentType.CpvJobRejectedByFirstApprover,
        {
          id: data.id,
          refNoOrCode: data.code,
        },
      ),
      emails: [jobCreator.email],
      type: NotificationType.AlertMessage,
    },
  });
}

export async function createCpvRejectedBySecondApproverNotification(
  this: ActionCapturerController,
  data: Job,
) {
  // createdByUserEmail stores user ID
  const jobCreator = await this.prismaService.user.findUnique({
    where: { id: data.createdByUserEmail },
    select: { email: true },
  });

  this.apiService.createNotification({
    createNotificationArgs: {
      title: `${data.code} - Job Rejected by Second Approver`,
      content: this.utilsService.createNotificationContent(
        NotificationContentType.CpvJobRejectedBySecondApprover,
        {
          id: data.id,
          refNoOrCode: data.code,
        },
      ),
      emails: [jobCreator.email],
      type: NotificationType.AlertMessage,
    },
  });
}

export async function createCpvRejectedByThirdApproverNotification(
  this: ActionCapturerController,
  data: Job,
) {
  // createdByUserEmail stores user ID
  const jobCreator = await this.prismaService.user.findUnique({
    where: { id: data.createdByUserEmail },
    select: { email: true },
  });

  this.apiService.createNotification({
    createNotificationArgs: {
      title: `${data.code} - Job Rejected by Third Approver`,
      content: this.utilsService.createNotificationContent(
        NotificationContentType.CpvJobRejectedByThirdApprover,
        {
          id: data.id,
          refNoOrCode: data.code,
        },
      ),
      emails: [jobCreator.email],
      type: NotificationType.AlertMessage,
    },
  });
}

export async function createToBeClosedAdminNotification(this: ActionCapturerController, data: Job) {
  const { findManyUser: users } = await this.apiService.getJobClosingAdminStageApprover();
  this.apiService.createNotification({
    createNotificationArgs: {
      title: `${data.code} - Job Closing Approval`,
      content: this.utilsService.createNotificationContent(
        NotificationContentType.JobClosingApprovedByAdmin,
        {
          id: data.id,
          refNoOrCode: data.code,
        },
      ),
      emails: users.map((u) => u.email),
      type: NotificationType.AlertMessage,
    },
  });
}

export async function createToBeClosedMicNotification(this: ActionCapturerController, data: Job) {
  const jobMics = await this.prismaService.jobMic.findMany({
    where: { jobId: data.id },
    select: { email: true },
  });

  this.apiService.createNotification({
    createNotificationArgs: {
      title: `${data.code} - Job Closing Approval`,
      content: this.utilsService.createNotificationContent(
        NotificationContentType.JobClosingApprovedByMic,
        {
          id: data.id,
          refNoOrCode: data.code,
        },
      ),
      emails: jobMics.map((mic) => mic.email),
      type: NotificationType.AlertMessage,
    },
  });
}

export async function createRejectedClosingNotification(this: ActionCapturerController, data: Job) {
  const jobMembers = await this.prismaService.jobMember.findMany({
    where: { jobId: data.id },
    select: { email: true },
  });

  this.apiService.createNotification({
    createNotificationArgs: {
      title: `${data.code} - Job Closing Rejected`,
      content: this.utilsService.createNotificationContent(
        NotificationContentType.JobClosingRejected,
        {
          id: data.id,
          refNoOrCode: data.code,
        },
      ),
      emails: jobMembers.map((v) => v.email),
      type: NotificationType.AlertMessage,
    },
  });
}

export async function createClosedOrTerminatedNotification(
  this: ActionCapturerController,
  data: Job,
) {
  const { findManyUser: users } = await this.apiService.getJobClosingAdminStageApprover();
  this.apiService.createNotification({
    createNotificationArgs: {
      title: `${data.code} was ${data.status}`,
      content: this.utilsService.createNotificationContent(NotificationContentType.Terminated, {
        refNoOrCode: data.code,
        statusOrFolderName: data.folderName,
      }),
      emails: users.map((u) => u.email),
      type: NotificationType.AlertMessage,
    },
  });
}

export async function onJobEventStatusNotification(
  this: ActionCapturerController,
  data: Job,
  oldData: Job,
) {
  switch (data.status) {
    case JobStatus.CPV_Applied_Wait_First_Approve:
      await this.jobHandlers.notificationHandlers.createCpvJobWaitingFirstApproverNotification(
        data,
      );
      break;
    case JobStatus.CPV_Applied_Wait_Second_Approve:
      await this.jobHandlers.notificationHandlers.createCpvJobWaitingSecondApproverNotification(
        data,
      );
      break;
    case JobStatus.CPV_Applied_Wait_Third_Approve:
      await this.jobHandlers.notificationHandlers.createCpvJobWaitingThirdApproverNotification(
        data,
      );
      break;
    case JobStatus.Finance_Checked:
      await this.jobHandlers.notificationHandlers.createFinanceCheckedNotification(
        data,
        oldData.status === JobStatus.CPV_Applied_Wait_Third_Approve,
      );
      break;
    case JobStatus.CPV_Rejected_By_First_Approver:
      await this.jobHandlers.notificationHandlers.createCpvRejectedByFirstApproverNotification(
        data,
      );
      break;
    case JobStatus.CPV_Rejected_By_Second_Approver:
      await this.jobHandlers.notificationHandlers.createCpvRejectedBySecondApproverNotification(
        data,
      );
      break;
    case JobStatus.CPV_Rejected_By_Third_Approver:
      await this.jobHandlers.notificationHandlers.createCpvRejectedByThirdApproverNotification(
        data,
      );
      break;

    case JobStatus.To_Be_Closed_Admin:
      await this.jobHandlers.notificationHandlers.createToBeClosedAdminNotification(data);
      break;
    case JobStatus.To_Be_Closed_MIC:
      await this.jobHandlers.notificationHandlers.createToBeClosedMicNotification(data);
      break;
    case JobStatus.Rejected_Closing:
      await this.jobHandlers.notificationHandlers.createRejectedClosingNotification(data);
      break;
    case JobStatus.Closed:
    case JobStatus.Terminated:
      await this.jobHandlers.notificationHandlers.createClosedOrTerminatedNotification(data);
      break;
    default:
      break;
  }
}
