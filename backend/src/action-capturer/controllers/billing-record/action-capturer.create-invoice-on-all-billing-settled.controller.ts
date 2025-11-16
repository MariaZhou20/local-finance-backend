import { BillingRecordStatus, JobType } from "@prisma/client";
import { TeamRole } from "../../../api/generated/resource-sdk.js";
import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function createInvoiceOnAllBillingSettled(
  this: ActionCapturerController,
  billingRequestId: string,
) {
  const billingRequest = await this.prismaService.billingRequest.findUnique({
    where: { id: billingRequestId },
    include: { Job: true, JobFees: true },
  });

  const job = billingRequest.Job;
  const jobFees = billingRequest.JobFees;

  if (job.type === JobType.HK_BV || job.type === JobType.HK_FA) {
    const allBillingRequestsExist = jobFees.every((jobFee) => jobFee.billingRequestId !== null);
    if (allBillingRequestsExist) {
      const allBillingRequests = await this.prismaService.billingRequest.findMany({
        where: { jobId: job.id },
      });
      const containIsFinal = allBillingRequests.some(
        (allBillingRequest) => allBillingRequest.isFinal === true,
      );
      if (containIsFinal) {
        const arrOfRecord = allBillingRequests.map((allBillingRequest) =>
          this.prismaService.billingRecord.findFirst({
            where: { billingRequestId: allBillingRequest.id },
          }),
        );

        const billingRecords = await Promise.all(arrOfRecord);

        const allSettled = billingRecords.every(
          (billingRecord) => billingRecord.status === BillingRecordStatus.Settled,
        );

        const { getUsersByTeamRoles: bvAdmin } = await this.apiService.getUsersByTeamRoles([
          TeamRole.BvAdmin,
        ]);
        const bvAdminEmails = bvAdmin.map((x) => ({ emailAddress: { address: x.email } }));

        if (allSettled) {
          await this.apiService.sendEmail({
            sendEmailData: {
              sender: "avista-billing@avaval.com",
              saveToSentItems: true,
              subject: `All Billings of ${job.code} ${job.folderName} Are Settled`,
              toRecipients: bvAdminEmails,
              body: {
                content: `Please note that all billings of ${job.code} ${job.folderName} are settled.`,
              },
            },
          });
        }
      }
    }
  }
}
