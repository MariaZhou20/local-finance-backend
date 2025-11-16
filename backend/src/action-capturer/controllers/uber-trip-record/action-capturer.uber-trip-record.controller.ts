import {
  Currency,
  DisbursementPurpose,
  UberTripRecordRaw,
  UberTripRecordStatus,
} from "@prisma/client";
import { Currency as ApiCurrency, TeamRole } from "../../../api/generated/resource-sdk.js";
import {
  checkJobDisbursementCapacity,
  checkUserJobPermission,
  getTotalClaimAmount,
} from "../../../disbursement/utils/create-disbursement-validation.utils.js";
import { ExpenseCodeType } from "../../../disbursement/utils/uber-disbursement.type.js";
import { JobService } from "../../../job/job.service/index.js";
import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function validateExpenseCode(
  this: ActionCapturerController,
  uberTripRecordRaw: UberTripRecordRaw,
) {
  let expenseCodeType: ExpenseCodeType;
  let job: Awaited<ReturnType<typeof JobService.prototype.getJobWithInclude>>;
  let internalJobCode: string;

  const isInternalJobCodeValid = await this.disbursementService.isInternalJobCodeValid(
    uberTripRecordRaw.expenseCode,
  );

  if (isInternalJobCodeValid) {
    internalJobCode = uberTripRecordRaw.expenseCode;
    expenseCodeType = ExpenseCodeType.INTERNAL_JOB;
  } else {
    try {
      job = await this.jobService.getJobWithInclude(
        { code: uberTripRecordRaw.expenseCode },
        {
          JobMembers: true,
          JobMics: true,
          BillingRequests: true,
          Disbursements: true,
        },
      );
      expenseCodeType = ExpenseCodeType.JOB;
    } catch (err) {
      throw new Error("Invalid expense code - not a valid job or internal job code");
    }
  }

  return { expenseCodeType, job, internalJobCode };
}

export async function validateJob(
  this: ActionCapturerController,
  exchangeRate: number,
  uberTripRecordRaw: UberTripRecordRaw,
  job: Awaited<ReturnType<typeof JobService.prototype.getJobWithInclude>>,
  expenseCodesToInclude: string[],
  userEmail: string,
) {
  const { getUsersByTeamRoles: users } = await this.apiService.getUsersByTeamRoles([
    TeamRole.Accounting,
    TeamRole.Administration,
    TeamRole.BvAdmin,
    TeamRole.ManagingDirector,
  ]);
  const isApplicantAllowed = checkUserJobPermission(job, users, userEmail);
  if (!isApplicantAllowed) {
    throw new Error("Applicant is not allow to connect this job");
  }

  // check disbursement capacity
  const totalDisbursementAmount =
    job?.Disbursements?.reduce((total, disbursement) => {
      const filteredClaimItems = disbursement.ClaimItems.filter((claimItem) =>
        expenseCodesToInclude.includes(claimItem.DisbursementExpense.code),
      );

      const disbursementTotal = filteredClaimItems.reduce((claimTotal, claimItem) => {
        const claimAmount = claimItem.foreignAmount * claimItem.exchangeRate;
        return claimTotal + claimAmount;
      }, 0);

      return total + disbursementTotal;
    }, 0) ?? 0;

  const totalClaimAmount = getTotalClaimAmount(
    exchangeRate,
    uberTripRecordRaw.transactionAmountInHKD,
  );

  const isCapacityExceeded = checkJobDisbursementCapacity({
    totalClaimAmount,
    totalDisbursementAmount,
    jobDisbursementCapacity: job.disbursementCapacity,
  });

  if (isCapacityExceeded) {
    throw new Error("Disbursement capacity exceeded");
  }

  return true;
}

export async function validateInternalJob(
  this: ActionCapturerController,
  userEmail: string,
  internalJobCode: string,
) {
  const { getInternalJobCodeDropDownOptions } =
    await this.apiService.getInternalJobCodeDropDownOptions({
      email: userEmail,
      where: {
        jobCode: { equals: internalJobCode },
      },
    });
  if (!getInternalJobCodeDropDownOptions.length) {
    throw new Error("Applicant is not allowed to connect this internal job");
  }

  return true;
}

export async function onInsertUberTripRecord(this: ActionCapturerController, tripRecordId: string) {
  try {
    const uberTripRecordRaw =
      await this.uberTripRecordRawService.getUberRecordRawByTripRecordId(tripRecordId);

    const userEmail = uberTripRecordRaw.email;

    const { expenseCodeType, job, internalJobCode } =
      await this.uberTripRecordHandlers.validateExpenseCode(uberTripRecordRaw);

    const foreignCurrency = uberTripRecordRaw.localCurrencyCode as ApiCurrency;
    const localCurrency =
      expenseCodeType === ExpenseCodeType.JOB
        ? (job.currency as ApiCurrency)
        : (Currency.HKD as ApiCurrency);
    const exchangeRate =
      foreignCurrency === localCurrency
        ? 1
        : await this.apiService
            .exchangeRateMonthly({
              date: uberTripRecordRaw.requestTime.toISOString(),
              foreignCurrency,
              localCurrency,
            })
            .then((response) => response.exchangeRateMonthly.rate);

    const totalClaimAmount = getTotalClaimAmount(
      exchangeRate,
      uberTripRecordRaw.transactionAmountInHKD,
    );

    const expenseCodesToInclude = this.otDisbursementExpenseCodes;
    switch (expenseCodeType) {
      case ExpenseCodeType.JOB: {
        await this.uberTripRecordHandlers.validateJob(
          exchangeRate,
          uberTripRecordRaw,
          job,
          expenseCodesToInclude,
          userEmail,
        );
        break;
      }
      case ExpenseCodeType.INTERNAL_JOB: {
        await this.uberTripRecordHandlers.validateInternalJob(userEmail, internalJobCode);
        break;
      }
      default:
        throw new Error("Expense code is not found in job or internal job code");
    }

    // handle if job code exists, always create project disbursement
    const program =
      expenseCodeType === ExpenseCodeType.JOB ? this.jobProgram : uberTripRecordRaw.program;

    const programConfig = await this.uberTripRecordProgramConfigService.getConfig(program);
    if (!programConfig) {
      throw new Error(`Uber program '${program}' is not found`);
    }

    const { disbursementExpenseId, disbursementPurpose, disbursementDescription } = programConfig;

    // create disbursement
    await this.disbursementService
      .createTripRecordLinkedDisbursement({
        expenseCodeType,
        tripRecordRaw: uberTripRecordRaw,
        disbursementExpenseId,
        purpose:
          expenseCodeType === ExpenseCodeType.INTERNAL_JOB
            ? DisbursementPurpose.Internal_Project
            : disbursementPurpose,
        remark: disbursementDescription,
        total: totalClaimAmount,
        exchangeRate,
        jobId: expenseCodeType === ExpenseCodeType.JOB ? job?.id : undefined,
        internalJobCode:
          expenseCodeType === ExpenseCodeType.INTERNAL_JOB ? internalJobCode : undefined,
        localCurrency,
      })
      .then(async (createdDisbursement) => {
        await this.uberTripRecordService.changeTripRecordStatus({
          tripRecordId,
          status: UberTripRecordStatus.Success,
          disbursementClaimItemId: createdDisbursement.ClaimItems[0].id,
          remark: null,
        });
      });
  } catch (error) {
    await this.uberTripRecordService.changeTripRecordStatus({
      tripRecordId,
      status: UberTripRecordStatus.Failed,
      remark: error instanceof Error ? error.message : "Unknown error occurred",
    });
  }
}

export async function onUpdateUberTripRecord(
  this: ActionCapturerController,
  tripRecordId: string,
  oldDisbursementClaimItemId: string,
  newDisbursementClaimItemId: string,
  status: UberTripRecordStatus,
) {
  if (
    newDisbursementClaimItemId === oldDisbursementClaimItemId ||
    status === UberTripRecordStatus.Success ||
    status === UberTripRecordStatus.Approved
  )
    return;

  if (!oldDisbursementClaimItemId && newDisbursementClaimItemId) {
    await this.uberTripRecordService.changeTripRecordStatus({
      tripRecordId,
      status: UberTripRecordStatus.Pending,
      remark: null,
    });
  } else if (oldDisbursementClaimItemId && !newDisbursementClaimItemId) {
    await this.uberTripRecordService.changeTripRecordStatus({
      tripRecordId,
      status: UberTripRecordStatus.Failed,
      remark: "Claim Item ID is removed",
    });
  }
}
