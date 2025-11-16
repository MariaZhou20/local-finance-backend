import { NotificationType } from "../../api/generated/resource-sdk.js";

export const getCreateResourceNoDraftNotificationArgs = (
  jobId: string,
  jobCode: string,
  emails: string[],
  FrontendURL: string,
) => ({
  title: `${jobCode} - Job need draft`,
  content: `<a href="${FrontendURL}/job/${jobId}" target="_blank">${jobCode}</a> still have no draft, please upload`,
  emails,
  type: NotificationType.PopUp,
});
