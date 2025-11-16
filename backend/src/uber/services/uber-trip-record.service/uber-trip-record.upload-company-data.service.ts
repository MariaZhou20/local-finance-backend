import debounce from "lodash/debounce.js";
import path from "node:path";
import { JobStatus as InternalJobStatus } from "../../../api/generated/internal-job-code-sdk.js";
import {
  Department,
  EmploymentStatus,
  TeamRole,
  WorkingLocation,
} from "../../../api/generated/resource-sdk.js";
import { UberAccount } from "../../../graphql-definition.js";
import { hkJobTypes, Region } from "../../../job/utils/job-region.js";
import { UberPaths, UberRemotePathType } from "../../types/uber-path.type.js";
import { employeesRemoveFileName, expenseCodesFileName } from "../../utils/uber-sftp.const.js";
import { UberSftpConfigs } from "../../utils/uber-sftp.utils.js";
import { UberTripRecordService } from "./index.js";

export async function uploadEmployeesImpl(this: UberTripRecordService): Promise<boolean> {
  try {
    // Generate files
    const tempDir = this.getTempDir();
    const raEmployeesFileName = "ra_employees.csv";
    const nonRaEmployeesFileName = "non_ra_employees.csv";
    const localRaEmployeesFilePath = path.join(tempDir, raEmployeesFileName);
    const localNonRaEmployeesFilePath = path.join(tempDir, nonRaEmployeesFileName);

    const getUsersResponse = await this.apiService.getUsers({
      where: {
        employmentStatus: {
          notIn: [EmploymentStatus.Terminated],
        },
        workingLocation: {
          in: [WorkingLocation.HongKong],
        },
      },
    });
    const users = getUsersResponse.findManyUser;
    const micUsers = await this.jobService.getJobMicsFromEmails(
      users.map((user) => user.email),
      {
        type: {
          in: hkJobTypes,
        },
      },
    );

    const micEmails = micUsers.map((mic) => mic.email);
    const usersWithIsRaAndIsMic = users.map((user) => ({
      ...user,
      isRa:
        user.departments.includes(Department.RiskAdvisory) ||
        user.departments.includes(Department.RiskAdvisoryEnvironmental),
      isMic: micEmails.includes(user.email),
    }));

    const raEmployees = usersWithIsRaAndIsMic
      .filter((user) => user.isRa)
      .sort((a, b) => a.email.localeCompare(b.email))
      .map((user) => ({
        firstName: user.name.split(" ")[0],
        lastName: user.name.split(" ").slice(1).join(" "),
        email: user.email,
        employeeId: user.code,
        group: user.isMic ? "MIC" : "",
      }));

    const nonRaEmployees = usersWithIsRaAndIsMic
      .filter((user) => !user.isRa)
      .sort((a, b) => a.email.localeCompare(b.email))
      .map((user) => ({
        firstName: user.name.split(" ")[0],
        lastName: user.name.split(" ").slice(1).join(" "),
        email: user.email,
        employeeId: user.code,
        group: user.isMic ? "MIC" : "",
      }));

    const generateRaEmployeeFilePromise = this.employeesGenerator.generateEmployeesFile(
      raEmployees,
      localRaEmployeesFilePath,
    );
    const generateNonRaEmployeeFilePromise = this.employeesGenerator.generateEmployeesFile(
      nonRaEmployees,
      localNonRaEmployeesFilePath,
    );
    await Promise.all([generateRaEmployeeFilePromise, generateNonRaEmployeeFilePromise]);

    // Upload files
    const uploadRaEmployeeFilePromise = this.uploadFile(
      UberAccount.AVISTA_Risk_Advisory_Limited,
      this.getServerConfigs(),
      this.getUberPaths(),
      localRaEmployeesFilePath,
      UberRemotePathType.EmployeesAdd,
    );
    const uploadNonRaEmployeeFilePromise = this.uploadFile(
      UberAccount.AVISTA_Valuation_Advisory_Limited,
      this.getServerConfigs(),
      this.getUberPaths(),
      localNonRaEmployeesFilePath,
      UberRemotePathType.EmployeesAdd,
    );
    await Promise.all([uploadRaEmployeeFilePromise, uploadNonRaEmployeeFilePromise]);

    this.logger.info("Uber employees uploaded");
    return true;
  } catch (error) {
    this.logger.error("Failed to upload employees: ", error);
    return false;
  }
}

export async function uploadEmployeesRemove(
  this: UberTripRecordService,
  email: string,
): Promise<boolean> {
  try {
    const tempDir = this.getTempDir();
    const localEmployeesFilePath = path.join(tempDir, employeesRemoveFileName);
    const employees = [
      {
        firstName: "",
        lastName: "",
        email,
      },
    ];
    await this.employeesGenerator.generateEmployeesFile(employees, localEmployeesFilePath);

    const accounts = [
      UberAccount.AVISTA_Risk_Advisory_Limited,
      UberAccount.AVISTA_Valuation_Advisory_Limited,
    ];
    await Promise.all(
      accounts.map((account) =>
        this.uploadFile(
          account,
          this.getServerConfigs(),
          this.getUberPaths(),
          localEmployeesFilePath,
          UberRemotePathType.EmployeesRemove,
        ),
      ),
    );

    this.logger.info(`Uber employees removed - ${email}`);
    return true;
  } catch (error) {
    this.logger.error("Failed to upload employees: ", error);
    return false;
  }
}

export async function saveExpenseCodesFromJobCode(
  this: UberTripRecordService,
  jobCode: string,
): Promise<boolean> {
  await this.groupedUberExpenseCodeService.processUberExpenseCodeFromJobCode(jobCode);
  return true;
}

export async function removeExpenseCodesFromJobCode(
  this: UberTripRecordService,
  jobCode: string,
): Promise<boolean> {
  await this.uberJobExpenseCodeService.removeExpenseCodesByJobCode(jobCode);
  return true;
}

export async function saveExpenseCodesFromInternalJobCodes(
  this: UberTripRecordService,
  uberInternalJobCodes: string[],
): Promise<boolean> {
  const { getInternalJobCodes: internalJobCodes } = await this.apiService.getInternalJobCodes({
    where: {
      jobCode: {
        in: uberInternalJobCodes,
      },
      status: {
        notIn: [
          InternalJobStatus.Cancelled,
          InternalJobStatus.Expired,
          InternalJobStatus.Rejected,
          InternalJobStatus.Terminated,
        ],
      },
    },
  });
  if (!internalJobCodes) {
    throw new Error("Failed to get internal job codes");
  }

  const sortedInternalJobCodes = internalJobCodes.sort((a, b) =>
    a.jobCode.localeCompare(b.jobCode),
  );

  const distinctTeamRoles = Array.from(
    new Set(sortedInternalJobCodes.flatMap((job) => job.teamRoles)),
  );

  const teamRoleEmailsMap: Record<string, string[]> = {};
  await Promise.all(
    distinctTeamRoles.map(async (role) => {
      const users = await this.apiService.getUsersByTeamRoles([role as TeamRole]);
      teamRoleEmailsMap[role] = users.getUsersByTeamRoles?.map((user) => user.email);
    }),
  );

  const internalJobExpenseCodes = internalJobCodes.map((job) => {
    const employeeEmails = job.teamRoles.map((role) => teamRoleEmailsMap[role]).flat();
    const distinctEmployeeEmails = [...new Set(employeeEmails)].join(",");
    return {
      code: job.jobCode,
      description: job.jobDescription,
      employeeEmails: distinctEmployeeEmails,
    };
  });

  await Promise.all(
    internalJobExpenseCodes.map((expenseCode) =>
      this.uberJobExpenseCodeService.upsertJobExpenseCode(expenseCode, null),
    ),
  );
  return true;
}

export async function saveAllHkJobExpenseCodes(this: UberTripRecordService): Promise<boolean> {
  const jobs = await this.jobService.findManyActiveJobWithMicsAndMembersByRegion(Region.HK);
  if (!jobs) {
    return false;
  }

  await jobs.reduce(async (promise, job) => {
    await promise;
    await this.companyDataHandlers.saveExpenseCodesFromJobCode(job.code);
  }, Promise.resolve());
  this.logger.info("Uber expense codes saved");
  return true;
}

export async function prepareExpenseCodeFiles(
  this: UberTripRecordService,
  tempDir: string,
): Promise<string> {
  const localExpenseCodesFilePath = path.join(tempDir, expenseCodesFileName);

  const expenseCodes = await this.uberJobExpenseCodeService.getAllExpenseCodesWithMembers();

  await this.expenseCodesGenerator.generateExpenseCodesFile(
    expenseCodes.map((expenseCode) => ({
      code: expenseCode.code,
      description: expenseCode.name,
      employeeEmails: expenseCode.members.map((member) => member.email).join(","),
    })),
    localExpenseCodesFilePath,
  );

  return localExpenseCodesFilePath;
}

export async function uploadExpenseCodesImpl(
  this: UberTripRecordService,
  serverConfigs: UberSftpConfigs,
  uberPaths: UberPaths,
  tempDir: string,
): Promise<boolean> {
  try {
    // Generate files
    const localExpenseCodesFilePath =
      await this.companyDataHandlers.prepareExpenseCodeFiles(tempDir);
    if (!localExpenseCodesFilePath) {
      return false;
    }

    // Upload files
    const uploadRaExpenseCodesFilePromise = this.uploadFile(
      UberAccount.AVISTA_Risk_Advisory_Limited,
      serverConfigs,
      uberPaths,
      localExpenseCodesFilePath,
      UberRemotePathType.ExpenseCodes,
    );
    const uploadNonRaExpenseCodesFilePromise = this.uploadFile(
      UberAccount.AVISTA_Valuation_Advisory_Limited,
      serverConfigs,
      uberPaths,
      localExpenseCodesFilePath,
      UberRemotePathType.ExpenseCodes,
    );
    await Promise.all([uploadRaExpenseCodesFilePromise, uploadNonRaExpenseCodesFilePromise]);

    this.logger.info("Uber expense codes uploaded");
    return true;
  } catch (error) {
    this.logger.error("Failed to upload expense codes: ", error);
    return false;
  }
}

export function debouncedUploadEmployees(this: UberTripRecordService) {
  return debounce(() => this.uploadHandlers.uploadEmployeesImpl(), 60000);
}

export function debouncedUploadExpenseCodes(
  this: UberTripRecordService,
  serverConfigs: UberSftpConfigs,
  uberPaths: UberPaths,
  tempDir: string,
) {
  return debounce(
    () => this.uploadHandlers.uploadExpenseCodesImpl(serverConfigs, uberPaths, tempDir),
    60000,
  );
}

export function uploadEmployees(this: UberTripRecordService) {
  return this.uploadHandlers.debouncedUploadEmployees()();
}

export function uploadExpenseCodes(
  this: UberTripRecordService,
  serverConfigs: UberSftpConfigs,
  uberPaths: UberPaths,
  tempDir: string,
) {
  return this.uploadHandlers.debouncedUploadExpenseCodes(serverConfigs, uberPaths, tempDir)();
}
