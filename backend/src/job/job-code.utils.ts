import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { CompanyName } from "@prisma/client";
import { ErrorMessage } from "../job-folder/job-folder.interface.js";
import { PrismaService } from "../prisma/prisma.service.js";

export type JobCodeInfo = {
  year: number;
  companyCode: string;
  companyName: CompanyName;
  code: string;
};

/**
 * Job Code Utils
 *
 * The structure of job code: `JYY-CCXXX`
 *   - J: Job code prefix (fixed)
 *   - YY: Year (00-99), e.g. 21 for 2021
 *   - CC: Company code (00-99)
 *   - XXX: Job code number (001-999)
 */
@Injectable()
export class JobCodeUtils {
  private regex = /^J(\d{2})-(\d{2})(\d{3})$/i;

  /* eslint-disable no-useless-constructor, no-empty-function */
  constructor(private readonly prisma: PrismaService) {}
  /* eslint-enable */

  async generateJobCode(year: number, companyName: CompanyName, isMbp: boolean) {
    const yearCode = year.toString().substring(2);

    let companyPrefixCode = "";
    if (isMbp) {
      switch (companyName) {
        case CompanyName.HKVAL:
          companyPrefixCode = "90";
          break;
        case CompanyName.SHVAL:
          companyPrefixCode = "92";
          break;
        case CompanyName.BJVAL:
          companyPrefixCode = "93";
          break;
        case CompanyName.SZVAL:
          companyPrefixCode = "94";
          break;
        default:
          throw new Error(`Company "${companyName}" is not supported for MBP`);
      }
    } else {
      switch (companyName) {
        case CompanyName.HKVAL:
          companyPrefixCode = "00";
          break;
        case CompanyName.SHVAL:
          companyPrefixCode = "02";
          break;
        case CompanyName.BJVAL:
          companyPrefixCode = "03";
          break;
        case CompanyName.SZVAL:
          companyPrefixCode = "04";
          break;
        case CompanyName.CORP:
          companyPrefixCode = "06";
          break;
        case CompanyName.RAL_IC:
          companyPrefixCode = "08";
          break;
        case CompanyName.RAL_ESG:
          companyPrefixCode = "09";
          break;
        case CompanyName.CPV_SV:
          companyPrefixCode = "10";
          break;
        case CompanyName.CPV_VA:
          companyPrefixCode = "11";
          break;
        case CompanyName.CPV_STV:
          companyPrefixCode = "12";
          break;
        case CompanyName.BJGF:
          companyPrefixCode = "13";
          break;
        default:
          throw new Error(`Company "${companyName}" is not supported`);
      }
    }

    const jobRefCode = await this.prisma.jobRefCode.findUnique({
      where: { year_companyName_isMbp: { year, companyName, isMbp } },
    });

    const jobCodeNum = (jobRefCode?.code ?? 0) + 1;
    const jobCode = jobCodeNum.toString().padStart(3, "0");

    return `J${yearCode}-${companyPrefixCode}${jobCode}`;
  }

  validateJobCode(jobCode: string): JobCodeInfo {
    const match = jobCode.match(this.regex);
    if (!match) {
      throw new InternalServerErrorException(ErrorMessage.JobCodeWrong);
    }

    // Extract job code info
    const [, year, companyCode, code] = match;

    let companyName: CompanyName;
    switch (companyCode) {
      case "00":
      case "90":
        companyName = CompanyName.HKVAL;
        break;
      case "02":
      case "92":
        companyName = CompanyName.SHVAL;
        break;
      case "03":
      case "93":
        companyName = CompanyName.BJVAL;
        break;
      case "04":
      case "94":
        companyName = CompanyName.SZVAL;
        break;
      case "06":
        companyName = CompanyName.CORP;
        break;
      case "08":
        companyName = CompanyName.RAL_IC;
        break;
      case "09":
        companyName = CompanyName.RAL_ESG;
        break;
      case "10":
        companyName = CompanyName.CPV_SV;
        break;
      case "11":
        companyName = CompanyName.CPV_VA;
        break;
      case "12":
        companyName = CompanyName.CPV_STV;
        break;
      case "13":
        companyName = CompanyName.BJGF;
        break;
      default:
        throw new InternalServerErrorException(ErrorMessage.JobCodeWrong);
    }

    return {
      year: 2000 + parseInt(year, 10),
      companyCode,
      companyName,
      code,
    };
  }
}
