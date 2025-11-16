import { differenceInWeeks } from "date-fns";
import { User } from "@prisma/client";
import {
  GeneratePMRRecord,
  PMRJobRecord,
  PMRMemberData,
} from "./report.resolver.generator.interface.js";
import { getWeekOnRange, withinTheDayRange } from "./report.utils.js";
import { ReportResolver } from "./report.resolver.js";

export async function asyncPreparePMRData(
  this: ReportResolver,
  micUser: Pick<User, "email" | "name">,
  startDate: Date,
  endDate: Date,
) {
  const jobs = await this.jobService.getJobs({
    where: {
      status: {
        notIn: [
          "Closed",
          "Terminated",
          "Pending_To_Close",
          "Rejected_Closing",
          "To_Be_Closed_Admin",
          "To_Be_Closed_MIC",
        ],
      },
      JobMics: {
        some: {
          email: micUser.email,
        },
      },
    },
    orderBy: {
      code: "desc",
    },
  });

  const jobRecords: PMRJobRecord[] = [];
  const promiseJobReocrdProcess: Promise<void>[] = [];
  jobs.forEach((job) => {
    const { code, JobMembers, JobMics, description } = job;

    const primaryMic = JobMics.find((jobMic) => jobMic.isPrimary);
    const isPrimaryMic = primaryMic.email === micUser.email;

    const process = this.apiService
      .getTimesheetRecordByJobCode({
        jobCode: code,
      })
      .then(({ getTimesheetRecordByJobCode: timesheets }) => {
        // Map user email to their timesheet record.
        const mapUser = new Map<string, PMRMemberData>();

        // Get weeks between start date and end date.
        const weeks = getWeekOnRange(startDate, endDate);
        // For each job member, add to mapUser.
        JobMembers.forEach((jobMember) => {
          // Check member's responsible mic is the same as the current mic. If not, skip.
          // Handle old data, old data do not have responsibleMicEmail. So we need to check if the primary mic is the same as the current mic. If not, skip.
          if (
            (jobMember?.responsibleMicEmail && jobMember.responsibleMicEmail !== micUser.email) ||
            (!jobMember?.responsibleMicEmail && !isPrimaryMic)
          )
            return;

          let memberData = mapUser.get(jobMember.email);
          if (!memberData) {
            memberData = {
              accumulatedHours: 0,
              isMIC: false,
              memberName: jobMember.User.name,
              proposedHours: jobMember.proposedHours,
              withinActualHours: new Array(weeks).fill(0),
            };
            mapUser.set(jobMember.User.email, memberData);
          }
        });

        timesheets.forEach((timesheet) => {
          const { email } = timesheet.Users[0];
          let memberData = mapUser.get(email);

          if (!memberData) {
            // e.g. An user had filled in timesheet for the job, but the job removed him/her.
            // So the user will not be in the jobMembers. But we still need to count the user's hours to primary MIC.
            if (isPrimaryMic) {
              memberData = {
                accumulatedHours: 0,
                isMIC: false,
                memberName: timesheet.Users[0].email,
                proposedHours: 0,
                withinActualHours: new Array(weeks).fill(0),
              };
              mapUser.set(email, memberData);
            } else return;
          }

          const markedTimesheetDate = new Date(timesheet.date);
          if (withinTheDayRange(markedTimesheetDate, startDate, endDate)) {
            const weekIndex = differenceInWeeks(markedTimesheetDate, endDate) - 1 + weeks;
            memberData.withinActualHours[weekIndex] += timesheet.hour;
          } else {
            memberData.accumulatedHours += timesheet.hour;
          }
        });

        // Add job code and members to jobRecords.
        jobRecords.push({ code: job.code, description, members: Array.from(mapUser.values()) });
      });

    promiseJobReocrdProcess.push(process);
  });

  await Promise.all(promiseJobReocrdProcess);

  return {
    micName: micUser.name,
    jobRecords,
  } as GeneratePMRRecord;
}
