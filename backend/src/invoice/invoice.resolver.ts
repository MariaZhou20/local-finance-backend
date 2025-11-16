import { WINSTON_MODULE_PROVIDER, WinstonLogger } from "@avista/nestjs-logger";
import { Inject } from "@nestjs/common";
import { Args, Mutation, Resolver } from "@nestjs/graphql";
import { BillingRequestWhereUniqueInput } from "../graphql-definition.js";
import { JobService } from "../job/job.service/index.js";
import { InvoiceService } from "./invoice.service.js";

@Resolver("Invoice")
export class InvoiceResolver {
  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(
    private readonly invoiceService: InvoiceService,
    private readonly jobService: JobService,
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: WinstonLogger,
  ) {}
  /* eslint-enable */

  @Mutation()
  async genInvoice(
    @Args("billingRequestWhere") billingRequestWhere: BillingRequestWhereUniqueInput,
  ) {
    const invoicePath = await this.invoiceService.genInvoice(billingRequestWhere);
    if (invoicePath instanceof Error) {
      throw invoicePath;
    }
    try {
      this.invoiceService.uploadFileToAccountFolder({
        localFilePath: invoicePath,
      });
    } catch (error) {
      this.logger.error(error);
    }

    return invoicePath;
  }
}
