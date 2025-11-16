import { Test, TestingModule } from "@nestjs/testing";
import { CompanyName, JobRefCode } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service.js";
import { JobCodeUtils } from "./job-code.utils.js";

describe("Job Code Utils", () => {
  let jobCodeUtils: JobCodeUtils;
  let prismaService: PrismaService;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        JobCodeUtils,
        {
          provide: PrismaService,
          useValue: {
            jobRefCode: {
              findUnique: jest.fn(),
            },
          },
        },
      ],
    }).compile();

    jobCodeUtils = module.get<JobCodeUtils>(JobCodeUtils);
    prismaService = module.get<PrismaService>(PrismaService);
  });

  it("should be defined", () => {
    expect(jobCodeUtils).toBeDefined();
  });

  describe("generateJobCode", () => {
    it("should generate 01 job code for HKVAL", async () => {
      const year = 2024;
      const companyName = CompanyName.HKVAL;
      const isMbp = false;

      const jobCode = await jobCodeUtils.generateJobCode(year, companyName, isMbp);
      expect(jobCode).toEqual("J24-00001");
    });

    it("should generate 02 job code for SHVAL", async () => {
      const year = 2024;
      const companyName = CompanyName.SHVAL;
      const isMbp = false;

      const jobCode = await jobCodeUtils.generateJobCode(year, companyName, isMbp);
      expect(jobCode).toEqual("J24-02001");
    });

    it("should generate 03 job code for BJVAL", async () => {
      const year = 2024;
      const companyName = CompanyName.BJVAL;
      const isMbp = false;

      const jobCode = await jobCodeUtils.generateJobCode(year, companyName, isMbp);
      expect(jobCode).toEqual("J24-03001");
    });

    it("should generate 04 job code for SZVAL", async () => {
      const year = 2024;
      const companyName = CompanyName.SZVAL;
      const isMbp = false;

      const jobCode = await jobCodeUtils.generateJobCode(year, companyName, isMbp);
      expect(jobCode).toEqual("J24-04001");
    });

    it("should generate 06 job code for CORP", async () => {
      const year = 2024;
      const companyName = CompanyName.CORP;
      const isMbp = false;

      const jobCode = await jobCodeUtils.generateJobCode(year, companyName, isMbp);
      expect(jobCode).toEqual("J24-06001");
    });

    it("should generate 08 job code for RAL_IC", async () => {
      const year = 2024;
      const companyName = CompanyName.RAL_IC;
      const isMbp = false;

      const jobCode = await jobCodeUtils.generateJobCode(year, companyName, isMbp);
      expect(jobCode).toEqual("J24-08001");
    });

    it("should generate 09 job code for RAL_ESG", async () => {
      const year = 2024;
      const companyName = CompanyName.RAL_ESG;
      const isMbp = false;

      const jobCode = await jobCodeUtils.generateJobCode(year, companyName, isMbp);
      expect(jobCode).toEqual("J24-09001");
    });

    it("should generate 10 job code for CPV_SV", async () => {
      const year = 2024;
      const companyName = CompanyName.CPV_SV;
      const isMbp = false;

      const jobCode = await jobCodeUtils.generateJobCode(year, companyName, isMbp);
      expect(jobCode).toEqual("J24-10001");
    });

    it("should generate 11 job code for CPV_VA", async () => {
      const year = 2024;
      const companyName = CompanyName.CPV_VA;
      const isMbp = false;

      const jobCode = await jobCodeUtils.generateJobCode(year, companyName, isMbp);
      expect(jobCode).toEqual("J24-11001");
    });

    it("should generate 12 job code for CPV_STV", async () => {
      const year = 2024;
      const companyName = CompanyName.CPV_STV;
      const isMbp = false;

      const jobCode = await jobCodeUtils.generateJobCode(year, companyName, isMbp);
      expect(jobCode).toEqual("J24-12001");
    });

    // TODO: Add test for BJGF

    it("should generate 90 job code for HKVAL with MBP", async () => {
      const year = 2024;
      const companyName = CompanyName.HKVAL;
      const isMbp = true;

      const jobCode = await jobCodeUtils.generateJobCode(year, companyName, isMbp);
      expect(jobCode).toEqual("J24-90001");
    });

    it("should generate 92 job code for SHVAL with MBP", async () => {
      const year = 2024;
      const companyName = CompanyName.SHVAL;
      const isMbp = true;

      const jobCode = await jobCodeUtils.generateJobCode(year, companyName, isMbp);
      expect(jobCode).toEqual("J24-92001");
    });

    it("should generate 93 job code for BJVAL with MBP", async () => {
      const year = 2024;
      const companyName = CompanyName.BJVAL;
      const isMbp = true;

      const jobCode = await jobCodeUtils.generateJobCode(year, companyName, isMbp);
      expect(jobCode).toEqual("J24-93001");
    });

    it("should throw an error for unsupported company with MBP", async () => {
      const year = 2024;
      const companyName = CompanyName.SZVAL;
      const isMbp = true;

      await expect(jobCodeUtils.generateJobCode(year, companyName, isMbp)).rejects.toThrow(
        `Company "${companyName}" is not supported for MBP`,
      );
    });

    it("should generate a correct job code by incrementing from JobRefCode, filtered by year, company name & isMbp", async () => {
      const year = 2024;
      const companyName = CompanyName.HKVAL;
      const isMbp = false;

      jest.spyOn(prismaService.jobRefCode, "findUnique").mockResolvedValue({
        id: "1",
        year: 2024,
        companyName: CompanyName.HKVAL,
        code: 100,
        isMbp: false,
      } as JobRefCode);

      const jobCode = await jobCodeUtils.generateJobCode(year, companyName, isMbp);
      expect(jobCode).toEqual("J24-00101");
    });
  });
});
