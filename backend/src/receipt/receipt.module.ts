import { Module } from "@nestjs/common";
import { ReceiptResolver } from "./receipt.resolver.js";
import { ReceiptService } from "./receipt.service.js";

@Module({
  providers: [ReceiptResolver, ReceiptService],
})
export class ReceiptModule {}
