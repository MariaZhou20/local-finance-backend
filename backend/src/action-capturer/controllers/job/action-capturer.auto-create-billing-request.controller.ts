import { Contact, JobStatus, Language } from "@prisma/client";
import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function autoCreateFirstBillingRequestOnJobStatusChange(
  this: ActionCapturerController,
  jobId: string,
) {
  const job = await this.jobService.getJob({ id: jobId });
  const isFirstBillingRequestCreated = !!job.BillingRequests.length;
  if (!isFirstBillingRequestCreated) {
    await this.billingRequestService.createOneBillingRequest(job.UpdatedBy.email, {
      jobCode: job.code,
      verifiedJobFees: [{ id: job.JobFees.find((jobFee) => jobFee.billingStage === 1).id }],
      financialYear: await this.utilsService.asyncGetFinancialYear(),
      isDraft: false,
      isFinal: false,
      language: job.defaultBillingLanguage,
      contactNo: job.Contacts.find((contact) => contact.isBillingContact).phone,
      billingAddress: job.Contacts.find((contact) => contact.isBillingContact).address,
      contactPerson: job.Contacts.find((contact) => contact.isBillingContact).name,
    });
  }
}

export async function autoCreateRemainingBillingRequestOnJobStatusChange(
  this: ActionCapturerController,
  updatedByUserId: string,
  code: string,
  Contacts: Contact[],
  defaultBillingLanguage: Language,
  remainingJobFees: { id: string }[],
) {
  const { email: lastUpdatedUserEmail } = await this.prismaService.user.findUnique({
    where: { id: updatedByUserId },
    select: { email: true },
  });

  const draftBillingRequests = await this.prismaService.billingRequest.findMany({
    where: { Job: { code }, isDraft: true },
  });

  await this.billingRequestService.createOneBillingRequest(lastUpdatedUserEmail, {
    jobCode: code,
    verifiedJobFees: remainingJobFees.map((v) => ({ id: v.id })),
    financialYear: await this.utilsService.asyncGetFinancialYear(),
    isDraft: draftBillingRequests.length === 0,
    isFinal: true,
    language: defaultBillingLanguage,
    contactNo: Contacts.find((contact) => contact.isBillingContact).phone,
    billingAddress: Contacts.find((contact) => contact.isBillingContact).address,
    contactPerson: Contacts.find((contact) => contact.isBillingContact).name,
  });
}

export async function appendJobStatusLog(
  this: ActionCapturerController,
  jobId: string,
  status: JobStatus,
) {
  await this.jobStatusLogService.createJobStatusLog(jobId, status);
}
