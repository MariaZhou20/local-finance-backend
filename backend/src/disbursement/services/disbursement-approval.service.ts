import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service.js";

@Injectable()
export class DisbursementApprovalService {
  // eslint-disable-next-line no-useless-constructor, no-empty-function
  constructor(private readonly prismaService: PrismaService) {}

  async getDisbursementApprovalById(id: string) {
    const res = this.prismaService.disbursementApproval.findUnique({
      where: { id },
      include: {
        Disbursement: {
          include: { EngagementLetterMic: true },
        },
        Approver: true,
      },
    });
    return res;
  }

  async checkPendingFirstApprovalExist(disbursementId: string) {
    const pendingFirstApproval = await this.prismaService.disbursementApproval.findMany({
      where: { AND: { disbursementId, step: "First", status: "Pending" } },
    });
    return pendingFirstApproval.length > 0;
  }
}
