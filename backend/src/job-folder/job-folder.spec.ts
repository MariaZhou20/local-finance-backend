import { Test, TestingModule } from "@nestjs/testing";
import { JobFolderOperation } from "./job-folder.operation.service.js";
import { JobFolderPermission } from "./job-folder.permission.service.js";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { JobFolderUtils } from "./job-folder-utils.js";
import { JobCodeUtils } from "../job/job-code.utils.js";
import { PrismaService } from "../prisma/prisma.service.js";
import { WINSTON_MODULE_PROVIDER } from "@avista/nestjs-logger";
import { envConfig, EnvironmentVariables } from "../config/configuration.js";
import { CompanyName } from "../graphql-definition.js";

describe("Job Folder", () => {
  let configService: ConfigService<EnvironmentVariables>;
  let jobCodeUtils: JobCodeUtils;
  let jobFolderUtils: JobFolderUtils;
  let jobFolderOperation: JobFolderOperation;
  let jobFolderPermission: JobFolderPermission;
  const testFolder = "J24-02001 Test Create Folder & Escape";
  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [ConfigModule.forRoot({ load: [envConfig], isGlobal: true })],
      providers: [
        ConfigService,
        JobCodeUtils,
        JobFolderUtils,
        JobFolderOperation,
        JobFolderPermission,
        {
          provide: PrismaService,
          useValue: {
            jobRefCode: {
              findUnique: jest.fn(),
            },
          },
        },
        {
          provide: WINSTON_MODULE_PROVIDER,
          useValue: {
            info: jest.fn(),
            silly: jest.fn(),
          },
        },
      ],
    }).compile();
    configService = module.get<ConfigService<EnvironmentVariables>>(ConfigService);
    jobCodeUtils = module.get<JobCodeUtils>(JobCodeUtils);
    jobFolderUtils = module.get<JobFolderUtils>(JobFolderUtils);
    jobFolderOperation = module.get<JobFolderOperation>(JobFolderOperation);
    jobFolderPermission = module.get<JobFolderPermission>(JobFolderPermission);
  });

  it("should be defined", () => {
    expect(configService).toBeDefined();
    expect(jobCodeUtils).toBeDefined();
    expect(jobFolderUtils).toBeDefined();
    expect(jobFolderOperation).toBeDefined();
    expect(jobFolderPermission).toBeDefined();
  });

  describe("Job Folder Utils", () => {
    it("should add two permissions", async () => {
      const ssh2BaseInfo = jobFolderUtils.geneBaseInfos({
        jobCode: "J21-00434",
        companyName: CompanyName.HKVAL,
        folderName: "上美 - 股权激励价值评估",
        isMbp: false,
      })[0];
      await jobFolderPermission
        .addPermissionJobFolder("woody.kwong,kenton.lam", ssh2BaseInfo)
        .then((staffname) => {
          console.log(staffname);
        });
      return jobFolderPermission.getJobFolderPermission(ssh2BaseInfo).then((staffname) => {
        console.log(staffname);
        expect(staffname.toString().search("woody.kwong")).toBeGreaterThan(-1);
      });
    });
  });

  //   describe("Job Folder Operation", () => {
  //     it("should create job folder", async () => {
  //       const ssh2BaseInfo = jobFolderUtils.geneBaseInfos({
  //         jobCode: "J24-02001",
  //         companyName: CompanyName.HKVAL,
  //         folderName: testFolder,
  //         isMbp: false,
  //       })[0];
  //       await jobFolderOperation.createJobFolder(ssh2BaseInfo);
  //     });

  //     it("should add permission to job folder", async () => {
  //       const ssh2BaseInfo = jobFolderUtils.geneBaseInfos({
  //         jobCode: "J24-02001",
  //         companyName: CompanyName.HKVAL,
  //         folderName: testFolder,
  //         isMbp: false,
  //       })[0];
  //       await jobFolderPermission.addPermissionJobFolder(
  //         "woody.kwong@avaval.com,kenton@avaval.com",
  //         ssh2BaseInfo,
  //       );
  //     });
  //   });
});
