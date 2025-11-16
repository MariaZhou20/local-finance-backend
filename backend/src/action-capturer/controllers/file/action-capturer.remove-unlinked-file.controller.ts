import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function removeUnlinkedFileOnFilePathChange(
  this: ActionCapturerController,
  oldPath: string,
) {
  this.jobUtils.removeFileFromPath(oldPath, (e) => this.logger.error(e));
}
