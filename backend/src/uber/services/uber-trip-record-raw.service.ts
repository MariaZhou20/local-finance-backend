import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service.js";

@Injectable()
export class UberTripRecordRawService {
  // eslint-disable-next-line no-useless-constructor, no-empty-function
  constructor(private readonly prismaService: PrismaService) {}

  async getUberRecordRawByTripRecordId(tripRecordId: string) {
    return this.prismaService.uberTripRecordRaw.findFirstOrThrow({
      where: { UberTripRecord: { id: tripRecordId } },
    });
  }

  async getUberRecordRawByTripId(tripId: string) {
    return this.prismaService.uberTripRecordRaw.findFirstOrThrow({
      where: { tripId },
    });
  }
}
