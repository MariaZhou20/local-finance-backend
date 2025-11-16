import { ActionCapturerController } from "src/action-capturer/action-capturer.controller.js";

export async function saveExpenseCodesFromJobCode(this: ActionCapturerController, jobCode: string) {
  await this.uberTripRecordService.companyDataHandlers.saveExpenseCodesFromJobCode(jobCode);
}

export async function removeExpenseCodesFromJobCode(
  this: ActionCapturerController,
  jobCode: string,
) {
  await this.uberTripRecordService.companyDataHandlers.removeExpenseCodesFromJobCode(jobCode);
}
