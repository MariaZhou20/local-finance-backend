import { array, boolean, date, mixed, number, object, string } from "yup";
import { JobClosingFormFileType } from "../../../graphql-definition.js";
import { ppaFormRanges } from "../excel-range/addresses/ppa.addresses.js";
import {
  BasisList,
  BasisOption,
  CurrencyList,
  CurrencyOption,
  IndustryList,
  IndustryOption,
  PrincipalBusinessLocationList,
  PrincipalBusinessLocationOption,
  ProjectBackgroundCommon,
  TypeWithOthers,
  WithIndefinite,
  WithNA,
  YesNoNA,
  YesNoNAList,
  YesNoNAOption,
} from "../types/common.types.js";
import {
  PPAAcquisitionTypeList,
  PPAAcquisitionTypeOption,
  PPADealBackgroundData,
  PPAIaDetailData,
  PPAIaDetailRulYearsData,
  PPAIaList,
  PPAIaListOption,
  PPAJobClosingFormData,
  PPAJobClosingFormDataProjectBackground,
  PPARoyaltyTranscationData,
  PPAValuationMethodList,
  PPAValuationMethodOption,
} from "../types/ppa.types.js";
import {
  YupShape,
  generalComparableCompanyCommonSchema,
  projectBackgroundCommonSchema,
  underlyingFinancialDataCommonSchema,
} from "./common.schema.js";

export const ppaSchema = object<PPAJobClosingFormData, YupShape<PPAJobClosingFormData>>({
  projectBackground: projectBackgroundCommonSchema(JobClosingFormFileType.PPA).concat(
    object<
      PPAJobClosingFormDataProjectBackground,
      YupShape<PPAJobClosingFormDataProjectBackground>
    >({
      acquirerEn: string().nullable(),
      acquirerZh: string()
        .nullable()
        .when("acquirerEn", {
          is: (acquirerEn: string) => !acquirerEn,
          then: (acquirerZh) =>
            acquirerZh.required(
              ppaFormRanges.projectBackground.acquirerEn.concat(
                "/",
                ppaFormRanges.projectBackground.acquirerZh,
              ),
            ),
        }),
      acquisitionType: mixed<PPAAcquisitionTypeOption>()
        .oneOf(PPAAcquisitionTypeList, ppaFormRanges.projectBackground.acquisitionType)
        .required(ppaFormRanges.projectBackground.acquisitionType),
    }),
  ),
  comparableCompanies: generalComparableCompanyCommonSchema(JobClosingFormFileType.PPA)
    .omit(["hasRecord"])
    .required(),
  valuationResults: object<
    PPAJobClosingFormData["valuationResults"],
    YupShape<PPAJobClosingFormData["valuationResults"]>
  >({
    currency: object<TypeWithOthers<CurrencyOption>, YupShape<TypeWithOthers<CurrencyOption>>>({
      type: mixed<TypeWithOthers<CurrencyOption>["type"]>()
        .oneOf([...CurrencyList, "Others"], ppaFormRanges.valuationResults.currency.type)
        .required(ppaFormRanges.valuationResults.currency.type),
      typeOthers: string()
        .nullable()
        .when("type", {
          is: "Others",
          then: (schema) => schema.required(ppaFormRanges.valuationResults.currency.typeOthers),
        }),
    }),
    consideration: number().required(ppaFormRanges.valuationResults.consideration),
    percentageOfEquityInterestAcquired: number().required(
      ppaFormRanges.valuationResults.percentageOfEquityInterestAcquired,
    ),
    goodwill100PercentBasis: number().required(
      ppaFormRanges.valuationResults.goodwill100PercentBasis,
    ),
    intangibleAsset: array().of(
      object<
        PPAJobClosingFormData["valuationResults"]["intangibleAsset"][number],
        YupShape<PPAJobClosingFormData["valuationResults"]["intangibleAsset"][number]>
      >({
        ia: object<TypeWithOthers<PPAIaListOption>, YupShape<TypeWithOthers<PPAIaListOption>>>({
          type: mixed<TypeWithOthers<PPAIaListOption>["type"]>()
            .oneOf([...PPAIaList, "Others"], "B46-H46")
            .nullable(),
          typeOthers: string()
            .nullable()
            .when("type", {
              is: "Others",
              then: (typeOthers) => typeOthers.required("B47-H47"),
            }),
        }),
        rulYears: object<WithIndefinite<number>, YupShape<WithIndefinite<number>>>({
          isIndefinite: boolean().nullable().optional(),
          value: number().nullable().optional(),
        }).when("ia.type", {
          is: (iaType: TypeWithOthers<PPAIaListOption>["type"]) => !iaType,
          then: (rulYears) =>
            rulYears.shape<YupShape<WithIndefinite<number>>>({
              isIndefinite: boolean().required("B48-F48"),
              value: number().when("isIndefinite", {
                is: false,
                then: (value) => value.required("B48-H48"),
              }),
            }),
        }),
        valuationMethod: object<
          TypeWithOthers<PPAValuationMethodOption>,
          YupShape<TypeWithOthers<PPAValuationMethodOption>>
        >({
          type: mixed<TypeWithOthers<PPAValuationMethodOption>["type"]>()
            .oneOf([...PPAValuationMethodList, "Others"], "B49-F49")
            .nullable(),
          typeOthers: string()
            .nullable()
            .when("type", {
              is: "Others",
              then: (typeOthers) => typeOthers.required("B50-F50"),
            }),
        }),
        amount: number().nullable(),
        netRoyaltyRateAdopted: object<WithNA<number>, YupShape<WithNA<number>>>({
          isNA: boolean().required(),
          value: number()
            .nullable()
            .optional()
            .when("isNA", {
              is: false,
              then: (value) => value.required("B52-F52"),
            }),
        }),
      }),
    ),
    wacc: number().required(ppaFormRanges.valuationResults.wacc),
    csrp: number().required(ppaFormRanges.valuationResults.csrp),
    costOfDebtPretax: number().required(ppaFormRanges.valuationResults.costOfDebtPretax),
    terminalGrowthRate: object<WithNA<number>, YupShape<WithNA<number>>>({
      isNA: boolean().required(),
      value: number()
        .nullable()
        .optional()
        .when("isNA", {
          is: false,
          then: (value) => value.required(ppaFormRanges.valuationResults.terminalGrowthRate.isNA),
        }),
    }),
    oneHundredEnterpriseValueByDCF: number().required(
      ppaFormRanges.valuationResults.oneHundredEnterpriseValueByDCF,
    ),
    oneHundredEquityValuebyDCF: number().required(
      ppaFormRanges.valuationResults.oneHundredEquityValuebyDCF,
    ),
    basisOfEquityValue: mixed<BasisOption>()
      .oneOf(BasisList, ppaFormRanges.valuationResults.basisOfEquityValue)
      .required(ppaFormRanges.valuationResults.basisOfEquityValue),
    withContingentConsideration: mixed<YesNoNAOption>()
      .oneOf(YesNoNAList, ppaFormRanges.valuationResults.withContingentConsideration)
      .required(ppaFormRanges.valuationResults.withContingentConsideration),
  }),
  underlyingFinancialData: underlyingFinancialDataCommonSchema(JobClosingFormFileType.PPA),
  comparablePPAResearch: object<
    PPAJobClosingFormData["comparablePPAResearch"],
    YupShape<PPAJobClosingFormData["comparablePPAResearch"]>
  >({
    hasRecord: mixed<YesNoNAOption>()
      .oneOf(YesNoNAList, ppaFormRanges.comparablePPAResearch.hasRecord)
      .required(ppaFormRanges.comparablePPAResearch.hasRecord),
    transactions: array()
      .of(
        object<
          PPAJobClosingFormData["comparablePPAResearch"]["transactions"][number],
          YupShape<PPAJobClosingFormData["comparablePPAResearch"]["transactions"][number]>
        >({
          dealBackground: object<PPADealBackgroundData, YupShape<PPADealBackgroundData>>({
            acquirerEn: string().nullable(),
            acquirerZh: string()
              .nullable()
              .when("acquirerEn", {
                is: (acquirerEn: string) => !acquirerEn,
                then: (acquirerZh) => acquirerZh.required("B77-H77/B78-H78"),
              }),
            acquiredStockCode: string().required("B79-H79"),
            targetCompanyNameEn: string().nullable(),
            targetCompanyNameZh: string()
              .nullable()
              .when("targetCompanyNameEn", {
                is: (targetCompanyNameEn) => !targetCompanyNameEn,
                then: (targetCompanyNameZh) => targetCompanyNameZh.required("B80-H80/B81-H81"),
              }),
            acquisitionDate: date().required("B82-H82"),
            industry: mixed<IndustryOption>().oneOf(IndustryList, "B83-H83").required("B83-H83"),
            principalBusinessLocation: object<
              TypeWithOthers<ProjectBackgroundCommon["principalBusinessLocation"][number]>,
              YupShape<TypeWithOthers<ProjectBackgroundCommon["principalBusinessLocation"][number]>>
            >({
              type: mixed<TypeWithOthers<PrincipalBusinessLocationOption>["type"]>()
                .oneOf([...PrincipalBusinessLocationList, "Others"], "B84-H84")
                .required("B84-H84"),
              typeOthers: string()
                .nullable()
                .when("type", {
                  is: "Others",
                  then: (typeOthers) => typeOthers.required("B85-H85"),
                }),
            }),
            businessDescription: string().required("B86-H86"),
            currency: object<
              TypeWithOthers<CurrencyOption>,
              YupShape<TypeWithOthers<CurrencyOption>>
            >({
              type: mixed<TypeWithOthers<CurrencyOption>["type"]>()
                .oneOf([...CurrencyList, "Others"], "B87-H87")
                .required("B87-H87"),
              typeOthers: string()
                .nullable()
                .when("type", {
                  is: "Others",
                  then: (typeOthers) => typeOthers.required("B88-H88"),
                }),
            }),
            consideration: number().required("B89-H89"),
            percentageOfEquityInterestAcquired: number().required("B90-H90"),
            nav: object<WithNA<number>, YupShape<WithNA<number>>>({
              isNA: boolean().required(),
              value: number()
                .nullable()
                .optional()
                .when("isNA", {
                  is: false,
                  then: (value) => value.required("B91-H91"),
                }),
            }),
            goodwill100PercentBasis: number().required("B92-H92"),
          }),
          iaDetails: array().of(
            object<PPAIaDetailData, YupShape<PPAIaDetailData>>({
              ia: object<
                TypeWithOthers<PPAIaListOption>,
                YupShape<TypeWithOthers<PPAIaListOption>>
              >({
                type: mixed<TypeWithOthers<PPAIaListOption>["type"]>()
                  .oneOf([...PPAIaList, "Others"], "B94-H94")
                  .nullable(),
                typeOthers: string()
                  .nullable()
                  .when("type", {
                    is: "Others",
                    then: (typeOthers) => typeOthers.required("B95-H95"),
                  }),
              }),
              rulYears: object<WithIndefinite<number>, YupShape<WithIndefinite<number>>>({
                isIndefinite: boolean().nullable(),
                value: number().nullable(),
              }).when("ia.type", {
                is: (iaType: TypeWithOthers<PPAIaListOption>["type"]) => !iaType,
                then: (rulYears) =>
                  rulYears.shape<YupShape<PPAIaDetailRulYearsData>>({
                    isIndefinite: boolean().required("B96-H96"),
                    isNA: boolean().required("B96-H96"),
                    min: number().when(["isIndefinite", "isNA"], {
                      is: (isIndefinite: boolean, isNA: boolean) => !isIndefinite && !isNA,
                      then: (value) => value.required("B96-H96"),
                    }),
                    max: number().when(["isIndefinite", "isNA"], {
                      is: (isIndefinite: boolean, isNA: boolean) => !isIndefinite && !isNA,
                      then: (value) => value.required("B96-H96"),
                    }),
                  }),
              }),
              amount: number().nullable(),
            }),
          ),
        }),
      )
      .when("hasRecord", {
        is: YesNoNA.YES,
        then: (transactions) =>
          transactions.min(
            1,
            ppaFormRanges.comparablePPAResearch.transactions.startCellAddress.concat(
              "-",
              ppaFormRanges.comparablePPAResearch.transactions.endCellAddress,
            ),
          ),
      }),
  }),
  royaltyRateResearch: object<
    PPAJobClosingFormData["royaltyRateResearch"],
    YupShape<PPAJobClosingFormData["royaltyRateResearch"]>
  >({
    hasRecord: mixed<YesNoNAOption>()
      .oneOf(YesNoNAList, ppaFormRanges.royaltyRateResearch.hasRecord)
      .required(ppaFormRanges.royaltyRateResearch.hasRecord),
    transactions: array()
      .of(
        object<PPARoyaltyTranscationData, YupShape<PPARoyaltyTranscationData>>({
          ia: object<TypeWithOthers<PPAIaListOption>, YupShape<TypeWithOthers<PPAIaListOption>>>({
            type: mixed<TypeWithOthers<PPAIaListOption>["type"]>()
              .oneOf([...PPAIaList, "Others"], "B117-H117")
              .nullable(),
            typeOthers: string()
              .nullable()
              .when("type", {
                is: "Others",
                then: (typeOthers) => typeOthers.required("B118-H118"),
              }),
          }),
          dataSource: string().required("B119-H119"),
          licensee: string().required("B120-H120"),
          licensor: string().required("B121-H121"),
          royaltyRateLowRangePercentage: number().required("B122-H122"),
          royaltyRateHighRangePercentage: number().required("B123-H123"),
          licensedPropertyOrDescription: string().required("B124-H124"),
          compensationDetails: number().required("B125-H125"),
          source: string().required("B126-H126"),
          year: number().required("B127-H127"),
          licenedPropertyIndustry: mixed<IndustryOption>()
            .oneOf(IndustryList, "B128-H128")
            .required("B128-H128"),
        }),
      )
      .when("hasRecord", {
        is: YesNoNA.YES,
        then: (transactions) =>
          transactions.min(
            1,
            ppaFormRanges.royaltyRateResearch.transactions.startCellAddress.concat(
              "-",
              ppaFormRanges.royaltyRateResearch.transactions.endCellAddress,
            ),
          ),
      }),
  }),
});
