import { JobFee, JobType, Prisma } from "@prisma/client";
import { CustomJobInput, CustomJobUpdateInput } from "../graphql-definition.js";
import { PrismaService } from "../prisma/prisma.service.js";

export interface CreateOneJobServiceData {
  jobId: string;
  jobCode: string;
  jobCreateData: CustomJobInput;
}

export interface NoDraftJob {
  code?: string;
  id?: string;
  createdAt?: string;
  type?: JobType;
  folderName?: string;
  draftReportId?: string;
  jobMemEmails?: string[];
}

export interface IsFinanceRelatedFieldsChanged {
  jobFeeCreated?: boolean;
  jobFeeUpdated?: boolean;
  jobFeeDeleted?: boolean;
  engagementPartyCode?: boolean;
  isVatInclusive?: boolean;
  vatValue?: boolean;
  currency?: boolean;
  defaultBillingLanguage?: boolean;
  engagementLetterSignDate?: boolean;
}

type FinanceRelatedFields = Partial<
  Pick<
    CustomJobUpdateInput,
    | "JobFees"
    | "engagementPartyCode"
    | "isVatInclusive"
    | "vatValue"
    | "currency"
    | "defaultBillingLanguage"
    | "engagementLetterSignDate"
  >
>;
export interface AutoGenerateCommentParams {
  conditions: IsFinanceRelatedFieldsChanged;
  originalData: Prisma.PromiseReturnType<typeof PrismaService.prototype.job.findUnique> & {
    JobFees?: JobFee[];
  };
  newData: FinanceRelatedFields;
}
