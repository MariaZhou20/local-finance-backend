import { BadRequestException } from "@nestjs/common";
import {
  ArraySchema,
  MixedSchema,
  Schema,
  array,
  boolean,
  date,
  mixed,
  number,
  object,
  string,
} from "yup";
import { JobClosingFormFileType } from "../../../graphql-definition.js";
import { bevFormRanges } from "../excel-range/addresses/bev.addresses.js";
import { eclFormRanges } from "../excel-range/addresses/ecl.addresses.js";
import { impairmentFormRanges } from "../excel-range/addresses/impairment.addresses.js";
import { listCoFormRanges } from "../excel-range/addresses/listco-fi.addresses.js";
import { ppaFormRanges } from "../excel-range/addresses/ppa.addresses.js";
import { BEVJobClosingFormData } from "../types/bev.types.js";
import {
  AuditorList,
  AuditorOption,
  BasisList,
  BasisOption,
  CompanyNameWithStockCode,
  CurrencyList,
  CurrencyOption,
  ForecastFinancialYearData,
  GeneralComparableCompany,
  IndustryList,
  IndustryOption,
  LatestFinancialYearData,
  MultipleList,
  MultipleOption,
  PrincipalBusinessLocationList,
  PrincipalBusinessLocationOption,
  ProjectBackgroundCommon,
  SelectedBenchmarkList,
  SelectedBenchmarkOption,
  TypeWithOthers,
  UnderlyingFinancialData,
  ValuationResultMarketApproach,
  ValuationScopeOrSubjectList,
  ValuationScopeOrSubjectOption,
  WithNA,
  YesNoNA,
  YesNoNAList,
  YesNoNAOption,
} from "../types/common.types.js";

export type YupShape<T> = {
  [P in keyof T]?: T[P] extends Array<any>
    ? ArraySchema<any[], any, any, any>
    : Schema<T[P] extends string | Date | Number ? T[P] : any> | MixedSchema<T[P]>;
};

export const projectBackgroundCommonSchema = (jobClosingFormFileType: JobClosingFormFileType) =>
  object<ProjectBackgroundCommon, YupShape<ProjectBackgroundCommon>>({
    valuationScopeOrSubject: object<
      TypeWithOthers<ValuationScopeOrSubjectOption>,
      YupShape<TypeWithOthers<ValuationScopeOrSubjectOption>>
    >({
      type: mixed<TypeWithOthers<ValuationScopeOrSubjectOption>["type"]>()
        .oneOf(
          [...ValuationScopeOrSubjectList, "Others"],
          eclFormRanges.projectBackground.valuationScopeOrSubject.type,
        )
        .required(eclFormRanges.projectBackground.valuationScopeOrSubject.type),
      typeOthers: string()
        .nullable()
        .when("type", {
          is: "Others",
          then: (typeOthers) =>
            typeOthers.required(eclFormRanges.projectBackground.valuationScopeOrSubject.typeOthers),
        }),
    }),
    targetCompanyEn: string().nullable(),

    targetCompanyZh: string()
      .nullable()
      .when("targetCompanyEn", {
        is: (targetCompanyEn) => !targetCompanyEn,
        then: (targetCompanyZh) =>
          targetCompanyZh.required(
            eclFormRanges.projectBackground.targetCompanyEn.concat(
              "/",
              eclFormRanges.projectBackground.targetCompanyZh,
            ),
          ),
      }),
    valuationDate: string().required(() => {
      switch (jobClosingFormFileType) {
        case JobClosingFormFileType.ECL:
        case JobClosingFormFileType.Impairment:
        case JobClosingFormFileType.Listed:
        case JobClosingFormFileType.UnListed:
        case JobClosingFormFileType.BEV:
          return eclFormRanges.projectBackground.valuationDate;
        case JobClosingFormFileType.PPA:
          return ppaFormRanges.projectBackground.valuationDate;
        default:
          throw new BadRequestException("Unknown Closing Form Type");
      }
    }),
    industry: mixed<IndustryOption>().when([], (_, industry) => {
      switch (jobClosingFormFileType) {
        case JobClosingFormFileType.ECL:
        case JobClosingFormFileType.Impairment:
        case JobClosingFormFileType.Listed:
        case JobClosingFormFileType.UnListed:
        case JobClosingFormFileType.BEV:
          return industry
            .oneOf(IndustryList, eclFormRanges.projectBackground.industry)
            .required(eclFormRanges.projectBackground.industry);
        case JobClosingFormFileType.PPA:
          return industry
            .oneOf(IndustryList, ppaFormRanges.projectBackground.industry)
            .required(ppaFormRanges.projectBackground.industry);
        default:
          throw new BadRequestException("Unknown Closing Form Type");
      }
    }),
    principalBusinessLocation: array()
      .of(
        mixed<PrincipalBusinessLocationOption | "---">().when(
          [],
          (_, principalBusinessLocation) => {
            switch (jobClosingFormFileType) {
              case JobClosingFormFileType.ECL:
              case JobClosingFormFileType.Impairment:
              case JobClosingFormFileType.Listed:
              case JobClosingFormFileType.UnListed:
              case JobClosingFormFileType.BEV:
                return principalBusinessLocation
                  .oneOf(
                    [...PrincipalBusinessLocationList, "---"],
                    eclFormRanges.projectBackground.principalBusinessLocation.startCellAddress.concat(
                      "-",
                      eclFormRanges.projectBackground.principalBusinessLocation.endCellAddress,
                    ),
                  )
                  .required(
                    eclFormRanges.projectBackground.principalBusinessLocation.startCellAddress.concat(
                      "-",
                      eclFormRanges.projectBackground.principalBusinessLocation.endCellAddress,
                    ),
                  );
              case JobClosingFormFileType.PPA:
                return principalBusinessLocation
                  .oneOf(
                    [...PrincipalBusinessLocationList, "---"],
                    ppaFormRanges.projectBackground.principalBusinessLocation.startCellAddress.concat(
                      "-",
                      ppaFormRanges.projectBackground.principalBusinessLocation.endCellAddress,
                    ),
                  )
                  .required(
                    ppaFormRanges.projectBackground.principalBusinessLocation.startCellAddress.concat(
                      "-",
                      ppaFormRanges.projectBackground.principalBusinessLocation.endCellAddress,
                    ),
                  );
              default:
                throw new BadRequestException("Unknown Closing Form Type");
            }
          },
        ),
      )
      .min(1, () => {
        switch (jobClosingFormFileType) {
          case JobClosingFormFileType.ECL:
          case JobClosingFormFileType.Impairment:
          case JobClosingFormFileType.Listed:
          case JobClosingFormFileType.UnListed:
          case JobClosingFormFileType.BEV:
            return eclFormRanges.projectBackground.principalBusinessLocation.startCellAddress.concat(
              "-",
              eclFormRanges.projectBackground.principalBusinessLocation.endCellAddress,
            );
          case JobClosingFormFileType.PPA:
            return ppaFormRanges.projectBackground.principalBusinessLocation.startCellAddress.concat(
              "-",
              ppaFormRanges.projectBackground.principalBusinessLocation.endCellAddress,
            );
          default:
            throw new BadRequestException("Unknown Closing Form Type");
        }
      }),
    principalBusinessLocationOthers: string().nullable(),
    businessDescription: string().required(() => {
      switch (jobClosingFormFileType) {
        case JobClosingFormFileType.ECL:
        case JobClosingFormFileType.Impairment:
        case JobClosingFormFileType.Listed:
        case JobClosingFormFileType.UnListed:
        case JobClosingFormFileType.BEV:
          return eclFormRanges.projectBackground.businessDescription;
        case JobClosingFormFileType.PPA:
          return ppaFormRanges.projectBackground.businessDescription;
        default:
          throw new BadRequestException("Unknown Closing Form Type");
      }
    }),
    keywords: array()
      .of(string())
      .min(1, () => {
        switch (jobClosingFormFileType) {
          case JobClosingFormFileType.ECL:
          case JobClosingFormFileType.Impairment:
          case JobClosingFormFileType.Listed:
          case JobClosingFormFileType.UnListed:
          case JobClosingFormFileType.BEV:
            return eclFormRanges.projectBackground.keywords.startCellAddress.concat(
              "-",
              eclFormRanges.projectBackground.keywords.endCellAddress,
            );
          case JobClosingFormFileType.PPA:
            return ppaFormRanges.projectBackground.keywords.startCellAddress.concat(
              "-",
              ppaFormRanges.projectBackground.keywords.endCellAddress,
            );
          default:
            throw new BadRequestException("Unknown Closing Form Type");
        }
      }),
    auditor: object<TypeWithOthers<AuditorOption>, YupShape<TypeWithOthers<AuditorOption>>>({
      type: mixed<TypeWithOthers<AuditorOption>["type"]>().when([], (_, auditorType) => {
        switch (jobClosingFormFileType) {
          case JobClosingFormFileType.BEV:
          case JobClosingFormFileType.UnListed:
          case JobClosingFormFileType.Impairment:
            return auditorType
              .oneOf([...AuditorList, "Others"], bevFormRanges.projectBackground.auditor.type)
              .required(bevFormRanges.projectBackground.auditor.type);
          case JobClosingFormFileType.ECL:
          case JobClosingFormFileType.Listed:
            return auditorType
              .oneOf([...AuditorList, "Others"], eclFormRanges.projectBackground.auditor.type)
              .required(eclFormRanges.projectBackground.auditor.type);
          case JobClosingFormFileType.PPA:
            return auditorType
              .oneOf([...AuditorList, "Others"], ppaFormRanges.projectBackground.auditor.type)
              .required(ppaFormRanges.projectBackground.auditor.type);
          default:
            throw new BadRequestException("Unknown Closing Form Type");
        }
      }),
      typeOthers: string()
        .nullable()
        .when("type", {
          is: "Others",
          then: (typeOthers) =>
            typeOthers.required(() => {
              switch (jobClosingFormFileType) {
                case JobClosingFormFileType.BEV:
                case JobClosingFormFileType.UnListed:
                case JobClosingFormFileType.Impairment:
                  return bevFormRanges.projectBackground.auditor.typeOthers;
                case JobClosingFormFileType.ECL:
                case JobClosingFormFileType.Listed:
                  return eclFormRanges.projectBackground.auditor.typeOthers;
                case JobClosingFormFileType.PPA:
                  return ppaFormRanges.projectBackground.auditor.typeOthers;
                default:
                  throw new BadRequestException("Unknown Closing Form Type");
              }
            }),
        }),
    }),
    completedBy: string().required(() => {
      switch (jobClosingFormFileType) {
        case JobClosingFormFileType.BEV:
        case JobClosingFormFileType.UnListed:
        case JobClosingFormFileType.Impairment:
          return bevFormRanges.projectBackground.completedBy;
        case JobClosingFormFileType.ECL:
        case JobClosingFormFileType.Listed:
          return eclFormRanges.projectBackground.completedBy;
        case JobClosingFormFileType.PPA:
          return ppaFormRanges.projectBackground.completedBy;
        default:
          throw new BadRequestException("Unknown Closing Form Type");
      }
    }),
    completedByDate: date().required(() => {
      switch (jobClosingFormFileType) {
        case JobClosingFormFileType.BEV:
        case JobClosingFormFileType.UnListed:
        case JobClosingFormFileType.Impairment:
          return bevFormRanges.projectBackground.completedByDate;
        case JobClosingFormFileType.ECL:
        case JobClosingFormFileType.Listed:
          return eclFormRanges.projectBackground.completedByDate;
        case JobClosingFormFileType.PPA:
          return ppaFormRanges.projectBackground.completedByDate;
        default:
          throw new BadRequestException("Unknown Closing Form Type");
      }
    }),
    checkedBy: string().required(() => {
      switch (jobClosingFormFileType) {
        case JobClosingFormFileType.BEV:
        case JobClosingFormFileType.UnListed:
        case JobClosingFormFileType.Impairment:
          return bevFormRanges.projectBackground.checkedBy;
        case JobClosingFormFileType.ECL:
        case JobClosingFormFileType.Listed:
          return eclFormRanges.projectBackground.checkedBy;
        case JobClosingFormFileType.PPA:
          return ppaFormRanges.projectBackground.checkedBy;
        default:
          throw new BadRequestException("Unknown Closing Form Type");
      }
    }),
    checkedByDate: date().required(() => {
      switch (jobClosingFormFileType) {
        case JobClosingFormFileType.BEV:
        case JobClosingFormFileType.UnListed:
        case JobClosingFormFileType.Impairment:
          return bevFormRanges.projectBackground.checkedByDate;
        case JobClosingFormFileType.ECL:
        case JobClosingFormFileType.Listed:
          return eclFormRanges.projectBackground.checkedByDate;
        case JobClosingFormFileType.PPA:
          return ppaFormRanges.projectBackground.checkedByDate;
        default:
          throw new BadRequestException("Unknown Closing Form Type");
      }
    }),
  });

export const valuationResultsDCFCommonSchema = () =>
  object<
    BEVJobClosingFormData["valuationResultsDCF"],
    YupShape<BEVJobClosingFormData["valuationResultsDCF"]>
  >({
    hasRecord: mixed<YesNoNAOption>()
      .oneOf(YesNoNAList, bevFormRanges.valuationResultsDCF.hasRecord)
      .required(bevFormRanges.valuationResultsDCF.hasRecord),
    currency: object<TypeWithOthers<CurrencyOption>, YupShape<TypeWithOthers<CurrencyOption>>>({
      type: mixed<TypeWithOthers<CurrencyOption>["type"]>().nullable(),
      typeOthers: string()
        .nullable()
        .when("type", {
          is: "Others",
          then: (typeOthers) =>
            typeOthers.required(bevFormRanges.valuationResultsDCF.currency.typeOthers),
        }),
    }).when("hasRecord", {
      is: YesNoNA.YES,
      then: (currency) =>
        currency.shape({
          type: mixed<TypeWithOthers<CurrencyOption>["type"]>()
            .oneOf([...CurrencyList, "Others"], bevFormRanges.valuationResultsDCF.currency.type)
            .required(bevFormRanges.valuationResultsDCF.currency.type),
        }),
    }),
    wacc: number()
      .nullable()
      .when("hasRecord", {
        is: YesNoNA.YES,
        then: (wacc) => wacc.required(bevFormRanges.valuationResultsDCF.wacc),
      }),
    csrp: number()
      .nullable()
      .when("hasRecord", {
        is: YesNoNA.YES,
        then: (wacc) => wacc.required(bevFormRanges.valuationResultsDCF.csrp),
      }),
    costOfDebtPretax: number()
      .nullable()
      .when("hasRecord", {
        is: YesNoNA.YES,
        then: (wacc) => wacc.required(bevFormRanges.valuationResultsDCF.costOfDebtPretax),
      }),
    terminalGrowthRate: object<WithNA<number>, YupShape<WithNA<number>>>({
      isNA: boolean().required(),
      value: number().nullable().optional(),
    }).when("hasRecord", {
      is: YesNoNA.YES,
      then: (terminalGrowthRate) =>
        terminalGrowthRate.shape({
          value: number()
            .nullable()
            .optional()
            .when("isNA", {
              is: false,
              then: (value) =>
                value.required(bevFormRanges.valuationResultsDCF.terminalGrowthRate.isNA),
            }),
        }),
    }),
    oneHundredPercentEnterpriseValuebyDCF: number()
      .nullable()
      .when("hasRecord", {
        is: YesNoNA.YES,
        then: (oneHundredPercentEnterpriseValuebyDCF) =>
          oneHundredPercentEnterpriseValuebyDCF.required(
            bevFormRanges.valuationResultsDCF.oneHundredPercentEnterpriseValuebyDCF,
          ),
      }),
    oneHundredPercentFullEquityValuebyDCF: number()
      .nullable()
      .when("hasRecord", {
        is: YesNoNA.YES,
        then: (oneHundredPercentFullEquityValuebyDCF) =>
          oneHundredPercentFullEquityValuebyDCF.required(
            bevFormRanges.valuationResultsDCF.oneHundredPercentFullEquityValuebyDCF,
          ),
      }),
    basisOfEquityValue: mixed<BasisOption>()
      .nullable()
      .when("hasRecord", {
        is: YesNoNA.YES,
        then: (basisOfEquityValue) =>
          basisOfEquityValue
            .oneOf(BasisList, bevFormRanges.valuationResultsDCF.basisOfEquityValue)
            .required(bevFormRanges.valuationResultsDCF.basisOfEquityValue),
      }),
    lomd: object<WithNA<number>, YupShape<WithNA<number>>>({
      isNA: boolean().required(),
      value: number().nullable().optional(),
    }).when("hasRecord", {
      is: YesNoNA.YES,
      then: (terminalGrowthRate) =>
        terminalGrowthRate.shape({
          value: number()
            .nullable()
            .optional()
            .when("isNA", {
              is: false,
              then: (value) => value.required(bevFormRanges.valuationResultsDCF.lomd.isNA),
            }),
        }),
    }),
    locd: object<WithNA<number>, YupShape<WithNA<number>>>({
      isNA: boolean().required(),
      value: number().nullable().optional(),
    }).when("hasRecord", {
      is: YesNoNA.YES,
      then: (terminalGrowthRate) =>
        terminalGrowthRate.shape({
          value: number()
            .nullable()
            .optional()
            .when("isNA", {
              is: false,
              then: (value) => value.required(bevFormRanges.valuationResultsDCF.locd.isNA),
            }),
        }),
    }),
  });

export const valuationResultMarketApproachCommonSchema = (
  cocoOrTransaction: "Coco" | "Transaction" = "Coco",
) =>
  object<ValuationResultMarketApproach, YupShape<ValuationResultMarketApproach>>({
    hasRecord: mixed<YesNoNAOption>()
      .oneOf(
        YesNoNAList,
        cocoOrTransaction === "Coco"
          ? bevFormRanges.valuationResultsMarketApproachCoCo.hasRecord
          : bevFormRanges.valuationResultsMarketApproachTransaction.hasRecord,
      )
      .required(
        cocoOrTransaction === "Coco"
          ? bevFormRanges.valuationResultsMarketApproachCoCo.hasRecord
          : bevFormRanges.valuationResultsMarketApproachTransaction.hasRecord,
      ),

    currency: object<TypeWithOthers<CurrencyOption>, YupShape<TypeWithOthers<CurrencyOption>>>({
      type: mixed<TypeWithOthers<CurrencyOption>["type"]>().nullable(),
      typeOthers: string()
        .nullable()
        .when("type", {
          is: "Others",
          then: (typeOthers) =>
            typeOthers.required(
              cocoOrTransaction === "Coco"
                ? bevFormRanges.valuationResultsMarketApproachCoCo.currency.typeOthers
                : bevFormRanges.valuationResultsMarketApproachTransaction.currency.typeOthers,
            ),
        }),
    }).when("hasRecord", {
      is: YesNoNA.YES,
      then: (currency) =>
        currency.shape({
          type: mixed<TypeWithOthers<CurrencyOption>["type"]>()
            .oneOf(
              [...CurrencyList, "Others"],
              cocoOrTransaction === "Coco"
                ? bevFormRanges.valuationResultsMarketApproachCoCo.currency.type
                : bevFormRanges.valuationResultsMarketApproachTransaction.currency.type,
            )
            .required(
              cocoOrTransaction === "Coco"
                ? bevFormRanges.valuationResultsMarketApproachCoCo.currency.type
                : bevFormRanges.valuationResultsMarketApproachTransaction.currency.type,
            ),
        }),
    }),
    adoptedMultiples: array()
      .of(
        object<
          TypeWithOthers<MultipleOption> & {
            result: number;
          },
          YupShape<
            TypeWithOthers<MultipleOption> & {
              result: number;
            }
          >
        >({
          type: mixed<TypeWithOthers<MultipleOption>["type"]>().nullable().optional(),
          typeOthers: string().nullable().optional(),
          result: number().nullable().optional(),
        }),
      )
      .when("hasRecord", {
        is: YesNoNA.YES,
        then: (adoptedMultiples) =>
          adoptedMultiples
            .of(
              object<
                TypeWithOthers<MultipleOption> & {
                  result: number;
                },
                YupShape<
                  TypeWithOthers<MultipleOption> & {
                    result: number;
                  }
                >
              >({
                type: mixed<TypeWithOthers<MultipleOption>["type"]>()
                  .oneOf(
                    [...MultipleList, "Others"],
                    cocoOrTransaction === "Coco" ? "B53/E53/H53" : "B88/E88/H88",
                  )
                  .required(cocoOrTransaction === "Coco" ? "B53/E53/H53" : "B88/E88/H88"),
                typeOthers: string()
                  .nullable()
                  .when("type", {
                    is: "Others",
                    then: (typeOthers) =>
                      typeOthers.required(
                        cocoOrTransaction === "Coco" ? "C53/F53/I53" : "C88/F88/I88",
                      ),
                  }),
                result: number()
                  .nullable()
                  .when("type", {
                    is: (type) => !!type,
                    then: (result) =>
                      result.required(cocoOrTransaction === "Coco" ? "B54/E54/H54" : "B89/E89/H89"),
                  }),
              }),
            )
            .min(
              1,
              cocoOrTransaction === "Coco"
                ? bevFormRanges.valuationResultsMarketApproachCoCo.adoptedMultiples.startCellAddress.concat(
                    "-",
                    bevFormRanges.valuationResultsMarketApproachCoCo.adoptedMultiples
                      .endCellAddress,
                  )
                : bevFormRanges.valuationResultsMarketApproachTransaction.adoptedMultiples.startCellAddress.concat(
                    "-",
                    bevFormRanges.valuationResultsMarketApproachTransaction.adoptedMultiples
                      .endCellAddress,
                  ),
            ),
      }),
    basisOfMultiple: mixed<BasisOption>()
      .nullable()
      .when("hasRecord", {
        is: YesNoNA.YES,
        then: (basisOfMultiple) =>
          basisOfMultiple
            .oneOf(
              BasisList,
              cocoOrTransaction === "Coco"
                ? bevFormRanges.valuationResultsMarketApproachCoCo.basisOfMultiple
                : bevFormRanges.valuationResultsMarketApproachTransaction.basisOfMultiple,
            )
            .required(
              cocoOrTransaction === "Coco"
                ? bevFormRanges.valuationResultsMarketApproachCoCo.basisOfMultiple
                : bevFormRanges.valuationResultsMarketApproachTransaction.basisOfMultiple,
            ),
      }),
    lomd: object<WithNA<number>, YupShape<WithNA<number>>>({
      isNA: boolean().required(),
      value: number().nullable().optional(),
    }).when("hasRecord", {
      is: YesNoNA.YES,
      then: (lomd) =>
        lomd.shape({
          value: number()
            .nullable()
            .optional()
            .when("isNA", {
              is: false,
              then: (value) =>
                value.required(
                  cocoOrTransaction === "Coco"
                    ? bevFormRanges.valuationResultsMarketApproachCoCo.lomd.isNA
                    : bevFormRanges.valuationResultsMarketApproachTransaction.lomd.isNA,
                ),
            }),
        }),
    }),
    cp: object<WithNA<number>, YupShape<WithNA<number>>>({
      isNA: boolean().required(),
      value: number().nullable().optional(),
    }).when("hasRecord", {
      is: YesNoNA.YES,
      then: (cp) =>
        cp.shape({
          value: number()
            .nullable()
            .optional()
            .when("isNA", {
              is: false,
              then: (value) =>
                value.required(
                  cocoOrTransaction === "Coco"
                    ? bevFormRanges.valuationResultsMarketApproachCoCo.cp.isNA
                    : bevFormRanges.valuationResultsMarketApproachTransaction.cp.isNA,
                ),
            }),
        }),
    }),
    selectedBenchmarks: array()
      .of(
        object<
          TypeWithOthers<SelectedBenchmarkOption>,
          YupShape<TypeWithOthers<SelectedBenchmarkOption>>
        >({
          type: mixed<TypeWithOthers<SelectedBenchmarkOption>["type"]>().nullable().optional(),
          typeOthers: string().nullable().optional(),
        }),
      )
      .when("hasRecord", {
        is: YesNoNA.YES,
        then: (selectedBenchmarks) =>
          selectedBenchmarks
            .of(
              object<
                TypeWithOthers<SelectedBenchmarkOption>,
                YupShape<TypeWithOthers<SelectedBenchmarkOption>>
              >({
                type: mixed<TypeWithOthers<SelectedBenchmarkOption>["type"]>()
                  .oneOf(
                    [...SelectedBenchmarkList, "Others"],
                    cocoOrTransaction === "Coco" ? "B58/E58/H58" : "B93/E93/H93",
                  )
                  .required(cocoOrTransaction === "Coco" ? "B58/E58/H58" : "B93/E93/H93"),
                typeOthers: string()
                  .nullable()
                  .when("type", {
                    is: "Others",
                    then: (typeOthers) =>
                      typeOthers.required(
                        cocoOrTransaction === "Coco" ? "C58/F58/I58" : "C93/F93/I93",
                      ),
                  }),
              }),
            )
            .min(
              1,
              cocoOrTransaction === "Coco"
                ? bevFormRanges.valuationResultsMarketApproachCoCo.selectedBenchmarks.startCellAddress.concat(
                    "-",
                    bevFormRanges.valuationResultsMarketApproachCoCo.selectedBenchmarks
                      .endCellAddress,
                  )
                : bevFormRanges.valuationResultsMarketApproachTransaction.selectedBenchmarks.startCellAddress.concat(
                    "-",
                    bevFormRanges.valuationResultsMarketApproachTransaction.selectedBenchmarks
                      .endCellAddress,
                  ),
            ),
      }),
    calibrationIncluded: mixed<YesNoNAOption>()
      .nullable()
      .when("hasRecord", {
        is: YesNoNA.YES,
        then: (calibrationIncluded) =>
          calibrationIncluded
            .oneOf(
              YesNoNAList,
              cocoOrTransaction === "Coco"
                ? bevFormRanges.valuationResultsMarketApproachCoCo.calibrationIncluded
                : bevFormRanges.valuationResultsMarketApproachTransaction.calibrationIncluded,
            )
            .required(
              cocoOrTransaction === "Coco"
                ? bevFormRanges.valuationResultsMarketApproachCoCo.calibrationIncluded
                : bevFormRanges.valuationResultsMarketApproachTransaction.calibrationIncluded,
            ),
      }),
    ifCalibrationIncludedDoWeConsiderAmortization: mixed<YesNoNAOption>()
      .nullable()
      .when("hasRecord", {
        is: YesNoNA.YES,
        then: (ifCalibrationIncludedDoWeConsiderAmortization) =>
          ifCalibrationIncludedDoWeConsiderAmortization
            .oneOf(
              YesNoNAList,
              cocoOrTransaction === "Coco"
                ? bevFormRanges.valuationResultsMarketApproachCoCo
                    .ifCalibrationIncludedDoWeConsiderAmortization
                : bevFormRanges.valuationResultsMarketApproachTransaction
                    .ifCalibrationIncludedDoWeConsiderAmortization,
            )
            .required(
              cocoOrTransaction === "Coco"
                ? bevFormRanges.valuationResultsMarketApproachCoCo
                    .ifCalibrationIncludedDoWeConsiderAmortization
                : bevFormRanges.valuationResultsMarketApproachTransaction
                    .ifCalibrationIncludedDoWeConsiderAmortization,
            ),
      }),
  });

export const generalComparableCompanyCommonSchema = (
  jobClosingFormFileType: JobClosingFormFileType,
) =>
  object<GeneralComparableCompany, YupShape<GeneralComparableCompany>>({
    hasRecord: mixed<YesNoNAOption>().when([], (_, hasRecord) => {
      switch (jobClosingFormFileType) {
        case JobClosingFormFileType.BEV:
        case JobClosingFormFileType.Impairment:
        case JobClosingFormFileType.UnListed:
          return hasRecord
            .oneOf(YesNoNAList, bevFormRanges.comparableCompaniesWACC.hasRecord)
            .required(bevFormRanges.comparableCompaniesWACC.hasRecord);
        case JobClosingFormFileType.Listed:
          return hasRecord
            .oneOf(YesNoNAList, listCoFormRanges.comparableCompanies.hasRecord)
            .required(listCoFormRanges.comparableCompanies.hasRecord);
        default:
          throw new BadRequestException("Unknown Closing Form Type");
      }
    }),
    list: array()
      .of(
        object<CompanyNameWithStockCode, YupShape<CompanyNameWithStockCode>>({
          companyName: string().nullable().optional(),
          stockCode: string().nullable().optional(),
        }),
      )
      .when("hasRecord", {
        is: (hasRecord) => hasRecord === undefined || hasRecord === YesNoNA.YES,
        then: (list) =>
          list
            .of(
              object<CompanyNameWithStockCode, YupShape<CompanyNameWithStockCode>>({
                companyName: string().required(() => {
                  switch (jobClosingFormFileType) {
                    case JobClosingFormFileType.BEV:
                    case JobClosingFormFileType.Impairment:
                    case JobClosingFormFileType.UnListed:
                      return "B30-B49";
                    case JobClosingFormFileType.Listed:
                      return "B21-B40";
                    case JobClosingFormFileType.PPA:
                      return "B19-B38";
                    default:
                      throw new BadRequestException("Unknown Closing Form Type");
                  }
                }),
                stockCode: string().required(() => {
                  switch (jobClosingFormFileType) {
                    case JobClosingFormFileType.BEV:
                    case JobClosingFormFileType.Impairment:
                    case JobClosingFormFileType.UnListed:
                      return "C30-C49";
                    case JobClosingFormFileType.Listed:
                      return "C21-C40";
                    case JobClosingFormFileType.PPA:
                      return "C19-C38";
                    default:
                      throw new BadRequestException("Unknown Closing Form Type");
                  }
                }),
              }),
            )
            .min(1, () => {
              switch (jobClosingFormFileType) {
                case JobClosingFormFileType.BEV:
                case JobClosingFormFileType.Impairment:
                case JobClosingFormFileType.UnListed:
                  return impairmentFormRanges.comparableCompaniesWACC.list.startCellAddress.concat(
                    "-",
                    impairmentFormRanges.comparableCompaniesWACC.list.endCellAddress,
                  );
                case JobClosingFormFileType.Listed:
                  return listCoFormRanges.comparableCompanies.list.startCellAddress.concat(
                    "-",
                    listCoFormRanges.comparableCompanies.list.endCellAddress,
                  );
                case JobClosingFormFileType.PPA:
                  return ppaFormRanges.comparableCompanies.list.startCellAddress.concat(
                    "-",
                    ppaFormRanges.comparableCompanies.list.endCellAddress,
                  );
                default:
                  throw new BadRequestException("Unknown Closing Form Type");
              }
            }),
      }),
  });

export const underlyingFinancialDataCommonSchema = (
  jobClosingFormFileType: JobClosingFormFileType,
) =>
  object<UnderlyingFinancialData, YupShape<UnderlyingFinancialData>>({
    currency: object<TypeWithOthers<CurrencyOption>, YupShape<TypeWithOthers<CurrencyOption>>>({
      type: mixed<TypeWithOthers<CurrencyOption>["type"]>()
        .oneOf([...CurrencyList, "Others"], () => {
          switch (jobClosingFormFileType) {
            case JobClosingFormFileType.BEV:
            case JobClosingFormFileType.UnListed:
              return bevFormRanges.underlyingFinancialData.currency.type;
            case JobClosingFormFileType.Impairment:
              return impairmentFormRanges.underlyingFinancialData.currency.type;
            case JobClosingFormFileType.PPA:
              return ppaFormRanges.underlyingFinancialData.currency.type;
            default:
              throw new BadRequestException("Unknown Closing Form Type");
          }
        })
        .required(() => {
          switch (jobClosingFormFileType) {
            case JobClosingFormFileType.BEV:
            case JobClosingFormFileType.UnListed:
              return bevFormRanges.underlyingFinancialData.currency.type;
            case JobClosingFormFileType.Impairment:
              return impairmentFormRanges.underlyingFinancialData.currency.type;
            case JobClosingFormFileType.PPA:
              return ppaFormRanges.underlyingFinancialData.currency.type;
            default:
              throw new BadRequestException("Unknown Closing Form Type");
          }
        }),
      typeOthers: string()
        .nullable()
        .when("type", {
          is: "Others",
          then: (typeOthers) =>
            typeOthers.required(() => {
              switch (jobClosingFormFileType) {
                case JobClosingFormFileType.BEV:
                case JobClosingFormFileType.UnListed:
                  return bevFormRanges.underlyingFinancialData.currency.typeOthers;
                case JobClosingFormFileType.Impairment:
                  return impairmentFormRanges.underlyingFinancialData.currency.typeOthers;
                case JobClosingFormFileType.PPA:
                  return ppaFormRanges.underlyingFinancialData.currency.typeOthers;
                default:
                  throw new BadRequestException("Unknown Closing Form Type");
              }
            }),
        }),
    }),
    latestFinancialYear: object().shape<YupShape<LatestFinancialYearData>>(
      {
        year: object<WithNA<number>, YupShape<WithNA<number>>>({
          isNA: boolean().required(),
          value: number()
            .nullable()
            .optional()
            .when("isNA", {
              is: false,
              then: (value) =>
                value.required(() => {
                  switch (jobClosingFormFileType) {
                    case JobClosingFormFileType.BEV:
                    case JobClosingFormFileType.UnListed:
                      return bevFormRanges.underlyingFinancialData.latestFinancialYear.year.isNA;
                    case JobClosingFormFileType.Impairment:
                      return impairmentFormRanges.underlyingFinancialData.latestFinancialYear.year
                        .isNA;
                    case JobClosingFormFileType.PPA:
                      return ppaFormRanges.underlyingFinancialData.latestFinancialYear.year.isNA;
                    default:
                      throw new BadRequestException("Unknown Closing Form Type");
                  }
                }),
            }),
        }),
        sales: number()
          .nullable()
          .when(["year", "ebitda", "netProfit", "nav", "others"], {
            is: (year, ebitda, netProfit, nav, others) =>
              !Number.isNaN(parseInt(year.value, 10)) &&
              !ebitda &&
              !netProfit &&
              !nav &&
              !others.value,
            then: (sales) =>
              sales.required(() => {
                switch (jobClosingFormFileType) {
                  case JobClosingFormFileType.BEV:
                  case JobClosingFormFileType.UnListed:
                    return bevFormRanges.underlyingFinancialData.latestFinancialYear.sales;
                  case JobClosingFormFileType.Impairment:
                    return impairmentFormRanges.underlyingFinancialData.latestFinancialYear.sales;
                  case JobClosingFormFileType.PPA:
                    return ppaFormRanges.underlyingFinancialData.latestFinancialYear.sales;
                  default:
                    throw new BadRequestException("Unknown Closing Form Type");
                }
              }),
          }),
        ebitda: number()
          .nullable()
          .when(["year", "sales", "netProfit", "nav", "others"], {
            is: (year, sales, netProfit, nav, others) =>
              !Number.isNaN(parseInt(year.value, 10)) &&
              !sales &&
              !netProfit &&
              !nav &&
              !others.value,
            then: (ebitda) =>
              ebitda.required(() => {
                switch (jobClosingFormFileType) {
                  case JobClosingFormFileType.BEV:
                  case JobClosingFormFileType.UnListed:
                    return bevFormRanges.underlyingFinancialData.latestFinancialYear.ebitda;
                  case JobClosingFormFileType.Impairment:
                    return impairmentFormRanges.underlyingFinancialData.latestFinancialYear.ebitda;
                  case JobClosingFormFileType.PPA:
                    return ppaFormRanges.underlyingFinancialData.latestFinancialYear.ebitda;
                  default:
                    throw new BadRequestException("Unknown Closing Form Type");
                }
              }),
          }),
        netProfit: number()
          .nullable()
          .when(["year", "sales", "ebitda", "nav", "others"], {
            is: (year, sales, ebitda, nav, others) =>
              !Number.isNaN(parseInt(year.value, 10)) && !sales && !ebitda && !nav && !others.value,
            then: (netProfit) =>
              netProfit.required(() => {
                switch (jobClosingFormFileType) {
                  case JobClosingFormFileType.BEV:
                  case JobClosingFormFileType.UnListed:
                    return bevFormRanges.underlyingFinancialData.latestFinancialYear.netProfit;
                  case JobClosingFormFileType.Impairment:
                    return impairmentFormRanges.underlyingFinancialData.latestFinancialYear
                      .netProfit;
                  case JobClosingFormFileType.PPA:
                    return ppaFormRanges.underlyingFinancialData.latestFinancialYear.netProfit;
                  default:
                    throw new BadRequestException("Unknown Closing Form Type");
                }
              }),
          }),
        nav: number()
          .nullable()
          .when(["year", "sales", "ebitda", "netProfit", "others"], {
            is: (year, sales, ebitda, netProfit, others) =>
              !Number.isNaN(parseInt(year.value, 10)) &&
              !sales &&
              !ebitda &&
              !netProfit &&
              !others.value,
            then: (nav) =>
              nav.required(() => {
                switch (jobClosingFormFileType) {
                  case JobClosingFormFileType.BEV:
                  case JobClosingFormFileType.UnListed:
                    return bevFormRanges.underlyingFinancialData.latestFinancialYear.nav;
                  case JobClosingFormFileType.Impairment:
                    return impairmentFormRanges.underlyingFinancialData.latestFinancialYear.nav;
                  case JobClosingFormFileType.PPA:
                    return ppaFormRanges.underlyingFinancialData.latestFinancialYear.nav;
                  default:
                    throw new BadRequestException("Unknown Closing Form Type");
                }
              }),
          }),
        others: object<WithNA<number>, YupShape<WithNA<number>>>({
          isNA: boolean().required(),
          value: number()
            .nullable()
            .optional()
            .when("isNA", {
              is: false,
              then: (value) =>
                value.required(() => {
                  switch (jobClosingFormFileType) {
                    case JobClosingFormFileType.BEV:
                    case JobClosingFormFileType.UnListed:
                      return bevFormRanges.underlyingFinancialData.latestFinancialYear.others.isNA;
                    case JobClosingFormFileType.Impairment:
                      return impairmentFormRanges.underlyingFinancialData.latestFinancialYear.others
                        .isNA;
                    case JobClosingFormFileType.PPA:
                      return ppaFormRanges.underlyingFinancialData.latestFinancialYear.others.isNA;
                    default:
                      throw new BadRequestException("Unknown Closing Form Type");
                  }
                }),
            }),
        }),
        othersBenchmarkItem: string()
          .nullable()
          .when("others", {
            is: (others) => others.isNA === false && others.value !== null,
            then: (othersBenchmarkItem) =>
              othersBenchmarkItem.required(() => {
                switch (jobClosingFormFileType) {
                  case JobClosingFormFileType.BEV:
                  case JobClosingFormFileType.UnListed:
                    return bevFormRanges.underlyingFinancialData.latestFinancialYear
                      .othersBenchmarkItem;
                  case JobClosingFormFileType.Impairment:
                    return impairmentFormRanges.underlyingFinancialData.latestFinancialYear
                      .othersBenchmarkItem;
                  case JobClosingFormFileType.PPA:
                    return ppaFormRanges.underlyingFinancialData.latestFinancialYear
                      .othersBenchmarkItem;
                  default:
                    throw new BadRequestException("Unknown Closing Form Type");
                }
              }),
          }),
      },
      [
        ["sales", "ebitda"],
        ["sales", "netProfit"],
        ["sales", "nav"],
        ["ebitda", "netProfit"],
        ["ebitda", "nav"],
        ["netProfit", "nav"],
      ],
    ),
    forecastFinancialYear: object().shape<YupShape<ForecastFinancialYearData>>(
      {
        year: object<WithNA<number>, YupShape<WithNA<number>>>({
          isNA: boolean().required(),
          value: number()
            .nullable()
            .optional()
            .when("isNA", {
              is: false,
              then: (value) =>
                value.required(() => {
                  switch (jobClosingFormFileType) {
                    case JobClosingFormFileType.BEV:
                    case JobClosingFormFileType.UnListed:
                      return bevFormRanges.underlyingFinancialData.forecastFinancialYear.year.isNA;
                    case JobClosingFormFileType.Impairment:
                      return impairmentFormRanges.underlyingFinancialData.forecastFinancialYear.year
                        .isNA;
                    case JobClosingFormFileType.PPA:
                      return ppaFormRanges.underlyingFinancialData.forecastFinancialYear.year.isNA;
                    default:
                      throw new BadRequestException("Unknown Closing Form Type");
                  }
                }),
            }),
        }),
        sales: number()
          .nullable()
          .when(["year", "ebitda", "netProfit"], {
            is: (year, ebitda, netProfit) =>
              !Number.isNaN(parseInt(year.value, 10)) && !ebitda && !netProfit,
            then: (sales) =>
              sales.required(() => {
                switch (jobClosingFormFileType) {
                  case JobClosingFormFileType.BEV:
                  case JobClosingFormFileType.UnListed:
                    return bevFormRanges.underlyingFinancialData.forecastFinancialYear.sales;
                  case JobClosingFormFileType.Impairment:
                    return impairmentFormRanges.underlyingFinancialData.forecastFinancialYear.sales;
                  case JobClosingFormFileType.PPA:
                    return ppaFormRanges.underlyingFinancialData.forecastFinancialYear.sales;
                  default:
                    throw new BadRequestException("Unknown Closing Form Type");
                }
              }),
          }),
        ebitda: number()
          .nullable()
          .when(["year", "sales", "netProfit"], {
            is: (year, sales, netProfit) =>
              !Number.isNaN(parseInt(year.value, 10)) && !sales && !netProfit,
            then: (ebitda) =>
              ebitda.required(() => {
                switch (jobClosingFormFileType) {
                  case JobClosingFormFileType.BEV:
                  case JobClosingFormFileType.UnListed:
                    return bevFormRanges.underlyingFinancialData.forecastFinancialYear.ebitda;
                  case JobClosingFormFileType.Impairment:
                    return impairmentFormRanges.underlyingFinancialData.forecastFinancialYear
                      .ebitda;
                  case JobClosingFormFileType.PPA:
                    return ppaFormRanges.underlyingFinancialData.forecastFinancialYear.ebitda;
                  default:
                    throw new BadRequestException("Unknown Closing Form Type");
                }
              }),
          }),
        netProfit: number()
          .nullable()
          .when(["year", "sales", "ebitda"], {
            is: (year, sales, ebitda) =>
              !Number.isNaN(parseInt(year.value, 10)) && !sales && !ebitda,
            then: (netProfit) =>
              netProfit.required(() => {
                switch (jobClosingFormFileType) {
                  case JobClosingFormFileType.BEV:
                  case JobClosingFormFileType.UnListed:
                    return bevFormRanges.underlyingFinancialData.forecastFinancialYear.netProfit;
                  case JobClosingFormFileType.Impairment:
                    return impairmentFormRanges.underlyingFinancialData.forecastFinancialYear
                      .netProfit;
                  case JobClosingFormFileType.PPA:
                    return ppaFormRanges.underlyingFinancialData.forecastFinancialYear.netProfit;
                  default:
                    throw new BadRequestException("Unknown Closing Form Type");
                }
              }),
          }),
      },
      [
        ["sales", "ebitda"],
        ["sales", "netProfit"],
        ["ebitda", "netProfit"],
      ],
    ),
  });
