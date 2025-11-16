import { WINSTON_MODULE_PROVIDER, type WinstonLogger } from "@avista/nestjs-logger";
import { Inject, Injectable } from "@nestjs/common";
import debounce from "lodash/debounce.js";
import { JobService } from "../../../job/job.service/index.js";
import { UberJobExpenseCodeService } from "../uber-job-expense-code.service.js";

@Injectable()
export class GroupedUberExpenseCodeService {
  jobCodes: string[] = [];

  constructor(
    private readonly jobService: JobService,
    private readonly uberJobExpenseCodeService: UberJobExpenseCodeService,
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: WinstonLogger,
  ) {
    this.jobCodes = [];
  }

  addJobCodeToGroupedAction(jobCode: string) {
    if (!this.jobCodes.includes(jobCode)) {
      this.jobCodes.push(jobCode);
    }
  }

  async processUberExpenseCodeFromJobCode(jobCode: string) {
    this.addJobCodeToGroupedAction(jobCode);
    this.debouncedProcessExpenseCodes();
  }

  debouncedProcessExpenseCodes = debounce(async () => {
    if (this.jobCodes.length === 0) {
      return;
    }

    this.jobCodes.map(async (jobCode) => {
      try {
        const job = await this.jobService.jobWithParticipantsByCode(jobCode);

        const employeeEmails = [
          ...new Set([
            ...job.JobMembers.map((member) => member.email),
            ...job.JobMics.map((mic) => mic.email),
          ]),
        ];

        this.logger.log({
          message: `Upserting job expense code for job ${jobCode}: ${employeeEmails.join(", ")}`,
          context: "grouped-uber-expense-code",
          level: "info",
        });
        await this.uberJobExpenseCodeService.upsertJobExpenseCode(
          {
            code: job.code,
            description: job.folderName,
            employeeEmails: employeeEmails.join(","),
          },
          job,
        );
      } catch (error) {
        this.logger.error(`Failed to process uber expense codes for job ${jobCode}:`, error);
      }
    });

    this.jobCodes = [];
  }, 5000);
}
