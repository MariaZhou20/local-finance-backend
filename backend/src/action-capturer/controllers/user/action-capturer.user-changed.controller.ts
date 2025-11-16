import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function uploadEmployeeOnInsertUser(this: ActionCapturerController) {
  await this.uberTripRecordService.uploadHandlers.uploadEmployees();
}

export async function removeEmployeeOnUpdateUser(this: ActionCapturerController, email: string) {
  await this.uberTripRecordService.uploadHandlers.uploadEmployeesRemove(email);
}
