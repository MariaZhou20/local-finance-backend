import { getCreateDisbursementApprovalsAndStatusInputFromPurpose } from "../../utils/create-disbursement.utils.js";
import { CreateTripRecordLinkedDisbursementArgs } from "../../utils/uber-disbursement.type.js";
import { DisbursementService } from "./index.js";

export async function createTripRecordLinkedDisbursement(
  this: DisbursementService,
  input: CreateTripRecordLinkedDisbursementArgs,
) {
  const {
    tripRecordRaw,
    disbursementExpenseId,
    total,
    exchangeRate,
    purpose,
    remark,
    jobId,
    internalJobCode,
    localCurrency,
  } = input;

  const { status, DisbursementApprovals } =
    getCreateDisbursementApprovalsAndStatusInputFromPurpose(purpose);

  return this.prismaService.disbursement.create({
    data: {
      jobId,
      internalJobCode,
      status,
      claimByAdmin: false,
      purpose,
      localCurrency,
      total,
      basicRemark: remark,
      createdByUserEmail: tripRecordRaw.email,
      applicantEmail: tripRecordRaw.email,
      ClaimItems: {
        create: {
          date: tripRecordRaw.requestTime,
          description: tripRecordRaw.expenseMemo,
          foreignCurrency: tripRecordRaw.localCurrencyCode,
          foreignAmount: tripRecordRaw.transactionAmountInLocalCurrency,
          exchangeRate,
          disbursementExpenseId,
        },
      },
      DisbursementApprovals,
    },
    include: {
      ClaimItems: true,
    },
  });
}
