import { Injectable } from "@nestjs/common";
import { Prisma, PrismaClient } from "@prisma/client";
import { ConfigService } from "@nestjs/config";
import * as knex from "knex";
import { EnvironmentVariables } from "../config/configuration.js";

const options: Omit<Prisma.PrismaClientOptions, "rejectOnNotFound"> & {
  rejectOnNotFound: Record<keyof Prisma.RejectPerOperation, true>;
} = {
  rejectOnNotFound: {
    findFirst: true,
    findUnique: true,
  },
};

@Injectable()
export class PrismaService extends PrismaClient<typeof options> {
  public knex: knex.Knex;

  constructor(private readonly configService: ConfigService<EnvironmentVariables>) {
    super();
    this.knex = knex.default.knex({
      client: "pg",
      connection: this.configService.get("URL.dataBaseUrl", { infer: true }),
    });
  }
}
