import { JwtPayload } from "@avista/jwt-common";
import { Injectable } from "@nestjs/common";
import { Disbursement, JobFee, JobMember, JobMic, JobStatus } from "@prisma/client";
import { CustomBillingRequestUpdateInput } from "../graphql-definition.js";
import { PrismaService } from "../prisma/prisma.service.js";
import { UtilsService } from "../utils/utils.service.js";

import {
  asyncGenBillingRecordNo,
  asyncGenBillingRequestNo,
  asyncGenInvoiceNo,
} from "./utils/generator.js";
import { knexToBillingRequestTable, knexToBillingRequestTableExport } from "./utils/knex.js";
import {
  approveBillingRequestPermission,
  billingRequestPermission,
  billingRequestsPermission,
  createOneBillingRequestPermission,
  updateOneBillingRequestPermission,
} from "./utils/permission.js";
import { verifyAndGetDisbursementsInput, verifyAndGetJobFeesInput } from "./utils/validation.js";

@Injectable()
export class BillingRequestUtils {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private readonly prismaService: PrismaService,
    private readonly utilsService: UtilsService,
  ) {}
  /* eslint-enable */

  knex = {
    knexToBillingRequestTable,
    knexToBillingRequestTableExport,
  };

  generator = {
    asyncGenInvoiceNo: async (code: string) => asyncGenInvoiceNo(code, this.prismaService),
    asyncGenBillingRequestNo: async () => asyncGenBillingRequestNo(this.prismaService),
    asyncGenBillingRecordNo: async () => asyncGenBillingRecordNo(this.prismaService),
  };

  permission = {
    billingRequestPermission: (
      user: JwtPayload,
      jobMics: JobMic[],
      jobMembers: JobMember[],
      jobStatus: JobStatus,
    ) => billingRequestPermission(user, jobMics, jobMembers, jobStatus, this.utilsService),
    billingRequestsPermission: (user: JwtPayload) =>
      billingRequestsPermission(user, this.utilsService),
    createOneBillingRequestPermission: (
      user: JwtPayload,
      jobMics: JobMic[],
      jobMembers: JobMember[],
    ) => createOneBillingRequestPermission(user, jobMics, jobMembers, this.utilsService),
    updateOneBillingRequestPermission: (
      user: JwtPayload,
      jobMics: JobMic[],
      jobMembers: JobMember[],
      inputArgs: CustomBillingRequestUpdateInput,
    ) => updateOneBillingRequestPermission(user, jobMics, jobMembers, inputArgs, this.utilsService),
    approveBillingRequestPermission: (user: JwtPayload, jobMics: JobMic[]) =>
      approveBillingRequestPermission(user, jobMics, this.utilsService),
  };

  validation = {
    verifyAndGetJobFeesInput: (
      billingJobFees: string[],
      jobFees: JobFee[],
      billingRequestId?: string,
    ) => verifyAndGetJobFeesInput(billingJobFees, jobFees, billingRequestId),
    verifyAndGetDisbursementsInput: (
      Disbursements: string[],
      jobDisbursement: Disbursement[],
      billingRequestId?: string,
    ) => verifyAndGetDisbursementsInput(Disbursements, jobDisbursement, billingRequestId),
  };
}
