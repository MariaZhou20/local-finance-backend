import { BadRequestException } from "@nestjs/common";
import Excel, { Workbook } from "exceljs";
import moment from "moment";
import { Stream } from "stream";
import { bevFormRanges } from "./excel-range/addresses/bev.addresses.js";
import { fileVersionNumberCellAddress } from "./excel-range/addresses/common.addresses.js";
import { eclFormRanges } from "./excel-range/addresses/ecl.addresses.js";
import { impairmentFormRanges } from "./excel-range/addresses/impairment.addresses.js";
import { listCoFormRanges } from "./excel-range/addresses/listco-fi.addresses.js";
import { ppaFormRanges } from "./excel-range/addresses/ppa.addresses.js";
import { unListCoFormRanges } from "./excel-range/addresses/unlisted-fi.addresses.js";
import {
  getComparableCompaniesMultipleList,
  getComparableCompaniesWACCList,
} from "./excel-range/bev.range.convertor.js";
import { getRangeValues } from "./excel-range/common.range.convertor.js";
import { getIndustrialFactors } from "./excel-range/ecl.range.convertor.js";
import {
  getValuationMethod,
  getComparableCompaniesList as listCoFiGetComparableCompaniesList,
} from "./excel-range/listco-fi.convertor.js";
import {
  getComparablePPAResearchTransactions,
  getRoyaltyRateResearch,
  getValuationResultsintangibleAsset,
  getComparableCompaniesList as ppaGetComparableCompaniesList,
} from "./excel-range/ppa.range.convertor.js";
import {
  getComparableCompaniesWaccList,
  getValuationResultMarketApproachCocoAdoptedMultiples,
  getValuationResultMarketApproachCocoSelectedBenchmarks,
  getValuationResultMarketApproachTransactionAdoptedMultiples,
  getValuationResultMarketApproachTransactionSelectedBenchmarks,
} from "./excel-range/unlistco-fi.convertor.js";
import { MMDDYYYYFormat, getDateFromCell, getDateFromText } from "./excel-range/utils.js";
import { PartialBEVJobClosingFormData } from "./types/bev.types.js";
import {
  FormAddresses,
  NestedPartial,
  ProjectBackgroundCommon,
  YesNoNA,
} from "./types/common.types.js";
import { PartialECLFormData } from "./types/ecl.types.js";
import { PartialImpairmentFormData } from "./types/impairment.types.js";
import { PartialListedCompanyFinancialInstrumentFormData } from "./types/listed-company-financial-instrument.types.js";
import { PartialPPAJobClosingFormData } from "./types/ppa.types.js";
import { PartialUnlistedCompanyFinancialInstrumentFormData } from "./types/unlisted-company-financial-instrument.types.js";

type NestedObject = { [key: string]: NestedObject | string };

export class JobClosingConverter {
  private static defaultValues = [
    "[Staff]",
    "[Date]",
    "[MIC / SIC]",
    "[Date]",
    "Please specify for Others",
    "Please specify the benchmark items",
    "[Date - MM/DD/YYYY]",
  ];

  private static getFirstWs(workbook: Workbook) {
    const firstWs = workbook.worksheets.find((ws) => ws.state === "visible");
    return firstWs;
  }

  private static loopForCellAddress<T>(ws: Excel.Worksheet, excelRangeObj: NestedObject) {
    const returnObj = {};
    Object.entries(excelRangeObj).forEach(([key, value]) => {
      if (typeof value === "object") {
        const valAny = value as any;
        const isRangeAddress = valAny.startCellAddress;
        const isWithNA = valAny.isNA;
        if (!isRangeAddress && !isWithNA) {
          returnObj[key] = this.loopForCellAddress(ws, value);
        } else if (isWithNA) {
          const getCell = ws.getCell(valAny.isNA);
          const cellValue = getCell.value;
          const isNA = cellValue === YesNoNA.NA;
          returnObj[key] = {
            isNA,
          };
          if (!isNA) {
            returnObj[key].value = cellValue;
          }
        }
      } else if (value && typeof value === "string") {
        const getCell = ws.getCell(value);
        let returnValue = getCell.value;

        switch (key) {
          case "valuationDate": {
            // valuation date can be:
            // - a single date
            // - a range of dates (separated by comma)
            const dateArray = getCell.text
              .split(",")
              .map((d) => getDateFromText(d.trim(), MMDDYYYYFormat));

            const isValidDate = dateArray.every((d) => d !== null);
            returnValue = isValidDate
              ? dateArray.map((d) => moment(d).format(MMDDYYYYFormat)).join(",")
              : null;

            break;
          }
          case "completedByDate":
          case "checkedByDate": {
            // the input can only be a single date
            returnValue = getDateFromCell(getCell, MMDDYYYYFormat);
            break;
          }
          default: {
            // handling the raw text are in different font type
            if (returnValue && typeof returnValue === "object" && "richText" in returnValue) {
              returnValue = returnValue.richText.map((richText) => richText.text).join("");
            }

            break;
          }
        }

        returnObj[key] = returnValue;
      }
    });
    return returnObj as T;
  }

  private static setProjectBackgroundRangeAddressValues({
    projectBackgroundObject,
    firstWs,
    projectBackgroundFormRanges,
  }: {
    projectBackgroundObject: NestedPartial<ProjectBackgroundCommon>;
    firstWs: Excel.Worksheet;
    projectBackgroundFormRanges: FormAddresses<
      Pick<ProjectBackgroundCommon, "keywords" | "principalBusinessLocation">
    >;
  }) {
    const newProjectBackgroundObject = { ...projectBackgroundObject };

    newProjectBackgroundObject.principalBusinessLocation = getRangeValues({
      rangeAddress: projectBackgroundFormRanges.principalBusinessLocation,
      ws: firstWs,
      mode: "col",
    });

    newProjectBackgroundObject.keywords = getRangeValues({
      rangeAddress: projectBackgroundFormRanges.keywords,
      ws: firstWs,
      mode: "col",
    });

    return newProjectBackgroundObject;
  }

  /**
   *  validate if workbook:
   * - only has 1 visible worksheet
   * - match the required file version number
   */
  static async validateWorkbook(fileName: string, stream: Stream, fileVersionNumber: string) {
    const workbook = new Excel.Workbook();
    await workbook.xlsx.read(stream);

    const visibleWs = workbook.worksheets.filter((ws) => ws.state === "visible");
    if (visibleWs.length !== 1) {
      throw new BadRequestException(
        `Invalid file "${fileName}": Only 1 visible worksheet is allowed`,
      );
    }

    const firstWs = visibleWs[0];
    const fileVersionNumberCell = firstWs.getCell(fileVersionNumberCellAddress).text;

    if (fileVersionNumberCell !== fileVersionNumber) {
      throw new BadRequestException(
        `Invalid file "${fileName}": File version number is not matched. Expected: ${fileVersionNumber}`,
      );
    }

    return workbook;
  }

  static async asyncConvertBEV(workbook: Workbook): Promise<PartialBEVJobClosingFormData> {
    const firstWs = this.getFirstWs(workbook);
    const partialBEVJobClosingFormData = this.loopForCellAddress<PartialBEVJobClosingFormData>(
      firstWs,
      bevFormRanges,
    );

    // handle range address
    partialBEVJobClosingFormData.projectBackground =
      JobClosingConverter.setProjectBackgroundRangeAddressValues({
        projectBackgroundObject: partialBEVJobClosingFormData.projectBackground,
        firstWs,
        projectBackgroundFormRanges: bevFormRanges.projectBackground,
      });

    if (partialBEVJobClosingFormData.comparableCompaniesWACC.hasRecord === YesNoNA.YES) {
      partialBEVJobClosingFormData.comparableCompaniesWACC.list =
        getComparableCompaniesWACCList(firstWs);
    }

    if (partialBEVJobClosingFormData.valuationResultsMarketApproachCoCo.hasRecord === YesNoNA.YES) {
      partialBEVJobClosingFormData.valuationResultsMarketApproachCoCo.adoptedMultiples =
        getValuationResultMarketApproachCocoAdoptedMultiples(firstWs);
      partialBEVJobClosingFormData.valuationResultsMarketApproachCoCo.selectedBenchmarks =
        getValuationResultMarketApproachCocoSelectedBenchmarks(firstWs);
    }

    if (partialBEVJobClosingFormData.comparableCompaniesMultiple.hasRecord === YesNoNA.YES) {
      partialBEVJobClosingFormData.comparableCompaniesMultiple.list =
        getComparableCompaniesMultipleList(firstWs);
    }

    if (
      partialBEVJobClosingFormData.valuationResultsMarketApproachTransaction.hasRecord ===
      YesNoNA.YES
    ) {
      partialBEVJobClosingFormData.valuationResultsMarketApproachTransaction.adoptedMultiples =
        getValuationResultMarketApproachTransactionAdoptedMultiples(firstWs);
      partialBEVJobClosingFormData.valuationResultsMarketApproachTransaction.selectedBenchmarks =
        getValuationResultMarketApproachTransactionSelectedBenchmarks(firstWs);
    }

    JobClosingConverter.removeDefaultValue(partialBEVJobClosingFormData);
    return partialBEVJobClosingFormData;
  }

  static async asyncConvertPPA(workbook: Workbook): Promise<PartialPPAJobClosingFormData> {
    const firstWs = JobClosingConverter.getFirstWs(workbook);

    const partialPPAJobClosingFormData = this.loopForCellAddress<PartialPPAJobClosingFormData>(
      firstWs,
      ppaFormRanges,
    );

    // handle range address
    partialPPAJobClosingFormData.projectBackground =
      JobClosingConverter.setProjectBackgroundRangeAddressValues({
        projectBackgroundObject: partialPPAJobClosingFormData.projectBackground,
        firstWs,
        projectBackgroundFormRanges: ppaFormRanges.projectBackground,
      });

    partialPPAJobClosingFormData.comparableCompanies.list = ppaGetComparableCompaniesList(firstWs);
    partialPPAJobClosingFormData.valuationResults.intangibleAsset =
      getValuationResultsintangibleAsset(firstWs);
    if (partialPPAJobClosingFormData.comparablePPAResearch.hasRecord === YesNoNA.YES) {
      partialPPAJobClosingFormData.comparablePPAResearch.transactions =
        getComparablePPAResearchTransactions(firstWs);
    }
    if (partialPPAJobClosingFormData.royaltyRateResearch.hasRecord === YesNoNA.YES) {
      partialPPAJobClosingFormData.royaltyRateResearch.transactions =
        getRoyaltyRateResearch(firstWs);
    }

    JobClosingConverter.removeDefaultValue(partialPPAJobClosingFormData);
    return partialPPAJobClosingFormData;
  }

  static async asyncConvertListCoFi(
    workbook: Workbook,
  ): Promise<PartialListedCompanyFinancialInstrumentFormData> {
    const firstWs = JobClosingConverter.getFirstWs(workbook);
    const partialListedCompanyFinancialInstrumentFormData =
      this.loopForCellAddress<PartialListedCompanyFinancialInstrumentFormData>(
        firstWs,
        listCoFormRanges,
      );

    partialListedCompanyFinancialInstrumentFormData.projectBackground =
      JobClosingConverter.setProjectBackgroundRangeAddressValues({
        projectBackgroundObject: partialListedCompanyFinancialInstrumentFormData.projectBackground,
        firstWs,
        projectBackgroundFormRanges: listCoFormRanges.projectBackground,
      });

    partialListedCompanyFinancialInstrumentFormData.valuationMethodology =
      getValuationMethod(firstWs);
    partialListedCompanyFinancialInstrumentFormData.comparableCompanies.list =
      listCoFiGetComparableCompaniesList(firstWs);
    JobClosingConverter.removeDefaultValue(partialListedCompanyFinancialInstrumentFormData);
    return partialListedCompanyFinancialInstrumentFormData;
  }

  static async asyncConvertUnListCoFi(
    workbook: Workbook,
  ): Promise<PartialUnlistedCompanyFinancialInstrumentFormData> {
    const firstWs = JobClosingConverter.getFirstWs(workbook);
    const partialUnlistedCompanyFinancialInstrumentFormData =
      this.loopForCellAddress<PartialUnlistedCompanyFinancialInstrumentFormData>(
        firstWs,
        unListCoFormRanges,
      );

    partialUnlistedCompanyFinancialInstrumentFormData.projectBackground =
      JobClosingConverter.setProjectBackgroundRangeAddressValues({
        projectBackgroundObject:
          partialUnlistedCompanyFinancialInstrumentFormData.projectBackground,
        firstWs,
        projectBackgroundFormRanges: unListCoFormRanges.projectBackground,
      });

    if (
      partialUnlistedCompanyFinancialInstrumentFormData.comparableCompaniesMultiple.hasRecord ===
      YesNoNA.YES
    ) {
      partialUnlistedCompanyFinancialInstrumentFormData.comparableCompaniesMultiple.list =
        getComparableCompaniesMultipleList(firstWs);
    }

    if (
      partialUnlistedCompanyFinancialInstrumentFormData.comparableCompaniesWACC.hasRecord ===
      YesNoNA.YES
    ) {
      partialUnlistedCompanyFinancialInstrumentFormData.comparableCompaniesWACC.list =
        getComparableCompaniesWaccList(firstWs);
    }

    if (
      partialUnlistedCompanyFinancialInstrumentFormData.valuationResultsMarketApproachCoCo
        .hasRecord === YesNoNA.YES
    ) {
      partialUnlistedCompanyFinancialInstrumentFormData.valuationResultsMarketApproachCoCo.adoptedMultiples =
        getValuationResultMarketApproachCocoAdoptedMultiples(firstWs);
      partialUnlistedCompanyFinancialInstrumentFormData.valuationResultsMarketApproachCoCo.selectedBenchmarks =
        getValuationResultMarketApproachCocoSelectedBenchmarks(firstWs);
    }

    if (
      partialUnlistedCompanyFinancialInstrumentFormData.valuationResultsMarketApproachTransaction
        .hasRecord === YesNoNA.YES
    ) {
      partialUnlistedCompanyFinancialInstrumentFormData.valuationResultsMarketApproachTransaction.adoptedMultiples =
        getValuationResultMarketApproachTransactionAdoptedMultiples(firstWs);
      partialUnlistedCompanyFinancialInstrumentFormData.valuationResultsMarketApproachTransaction.selectedBenchmarks =
        getValuationResultMarketApproachTransactionSelectedBenchmarks(firstWs);
    }

    JobClosingConverter.removeDefaultValue(partialUnlistedCompanyFinancialInstrumentFormData);
    return partialUnlistedCompanyFinancialInstrumentFormData;
  }

  static async asyncConvertImpairment(workbook: Workbook): Promise<PartialImpairmentFormData> {
    const firstWs = JobClosingConverter.getFirstWs(workbook);
    const partialImpairmentFormData = this.loopForCellAddress<PartialImpairmentFormData>(
      firstWs,
      impairmentFormRanges,
    );

    partialImpairmentFormData.projectBackground =
      JobClosingConverter.setProjectBackgroundRangeAddressValues({
        projectBackgroundObject: partialImpairmentFormData.projectBackground,
        firstWs,
        projectBackgroundFormRanges: impairmentFormRanges.projectBackground,
      });

    if (partialImpairmentFormData.comparableCompaniesMultiple.hasRecord === YesNoNA.YES) {
      partialImpairmentFormData.comparableCompaniesMultiple.list =
        getComparableCompaniesMultipleList(firstWs);
    }

    if (partialImpairmentFormData.comparableCompaniesWACC.hasRecord === YesNoNA.YES) {
      partialImpairmentFormData.comparableCompaniesWACC.list =
        getComparableCompaniesWaccList(firstWs);
    }

    if (partialImpairmentFormData.valuationResultsMarketApproach.hasRecord === YesNoNA.YES) {
      partialImpairmentFormData.valuationResultsMarketApproach.adoptedMultiples =
        getValuationResultMarketApproachCocoAdoptedMultiples(firstWs);
    }

    partialImpairmentFormData.valuationResultsMarketApproach.selectedBenchmarks =
      getValuationResultMarketApproachCocoSelectedBenchmarks(firstWs);

    JobClosingConverter.removeDefaultValue(partialImpairmentFormData);
    return partialImpairmentFormData;
  }

  static async asyncConvertECL(workbook: Workbook): Promise<PartialECLFormData> {
    const firstWs = JobClosingConverter.getFirstWs(workbook);
    const partialECLFormData = this.loopForCellAddress<PartialECLFormData>(firstWs, eclFormRanges);

    partialECLFormData.projectBackground =
      JobClosingConverter.setProjectBackgroundRangeAddressValues({
        projectBackgroundObject: partialECLFormData.projectBackground,
        firstWs,
        projectBackgroundFormRanges: eclFormRanges.projectBackground,
      });

    partialECLFormData.adoptedMethodologyForForwardLookingFactor.industrialFactors =
      getIndustrialFactors(firstWs);

    JobClosingConverter.removeDefaultValue(partialECLFormData);
    return partialECLFormData;
  }

  static removeDefaultValue(formData) {
    Object.entries(formData).forEach(([key, value]) => {
      if (typeof value === "object" && value !== null) {
        this.removeDefaultValue(value);
      } else if (typeof value === "string" && JobClosingConverter.defaultValues.includes(value)) {
        formData[key] = null;
      }
    });
  }
}
