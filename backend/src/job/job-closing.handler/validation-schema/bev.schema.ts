import { array, mixed, object, string } from "yup";
import { JobClosingFormFileType } from "../../../graphql-definition.js";
import { bevFormRanges } from "../excel-range/addresses/bev.addresses.js";
import {
  BEVComparableCompaniesMultiple,
  BEVJobClosingFormData,
  BEVProjectBackground,
} from "../types/bev.types.js";
import {
  ComparableCompaniesMultiple,
  ComparableCompaniesMultipleWithResult,
  MultipleList,
  MultipleOption,
  TypeWithOthers,
  ValuationMethodologyBEVList,
  ValuationMethodologyBEVOption,
  YesNoNA,
  YesNoNAList,
  YesNoNAOption,
} from "../types/common.types.js";
import {
  YupShape,
  generalComparableCompanyCommonSchema,
  projectBackgroundCommonSchema,
  underlyingFinancialDataCommonSchema,
  valuationResultMarketApproachCommonSchema,
  valuationResultsDCFCommonSchema,
} from "./common.schema.js";

export const bevSchema = object<BEVJobClosingFormData, YupShape<BEVJobClosingFormData>>({
  projectBackground: object<BEVProjectBackground, YupShape<BEVProjectBackground>>({
    valuationMethodology: object<
      TypeWithOthers<ValuationMethodologyBEVOption>,
      YupShape<TypeWithOthers<ValuationMethodologyBEVOption>>
    >({
      type: mixed<TypeWithOthers<ValuationMethodologyBEVOption>["type"]>()
        .oneOf(
          [...ValuationMethodologyBEVList, "Others"],
          bevFormRanges.projectBackground.valuationMethodology.type,
        )
        .required(bevFormRanges.projectBackground.valuationMethodology.type),
      typeOthers: string()
        .nullable()
        .when("type", {
          is: "Others",
          then: (schema) =>
            schema.required(bevFormRanges.projectBackground.valuationMethodology.typeOthers),
        }),
    }),
    circularOrAnnouncementLinkage: string().nullable(),
  }).concat(projectBackgroundCommonSchema(JobClosingFormFileType.BEV)),
  valuationResultsDCF: valuationResultsDCFCommonSchema(),
  comparableCompaniesWACC: generalComparableCompanyCommonSchema(JobClosingFormFileType.BEV),
  valuationResultsMarketApproachCoCo: valuationResultMarketApproachCommonSchema("Coco"),
  comparableCompaniesMultiple: object<
    BEVComparableCompaniesMultiple,
    YupShape<BEVComparableCompaniesMultiple>
  >({
    hasRecord: mixed<YesNoNAOption>()
      .oneOf(YesNoNAList, bevFormRanges.comparableCompaniesMultiple.hasRecord)
      .required(bevFormRanges.comparableCompaniesMultiple.hasRecord),
    list: array()
      .of(
        object<ComparableCompaniesMultiple, YupShape<ComparableCompaniesMultiple>>({
          companyName: string().nullable().optional(),
          stockCode: string().nullable().optional(),
          multiples: array().nullable().optional(),
        }),
      )
      .when("hasRecord", {
        is: YesNoNA.YES,
        then: (list) =>
          list
            .of(
              object<ComparableCompaniesMultiple, YupShape<ComparableCompaniesMultiple>>({
                companyName: string().required("B65-B84"),
                stockCode: string().required("C65-C84"),
                multiples: array()
                  .of(
                    object<
                      ComparableCompaniesMultipleWithResult,
                      YupShape<ComparableCompaniesMultipleWithResult>
                    >({
                      type: mixed<TypeWithOthers<MultipleOption>["type"]>()
                        .oneOf([...MultipleList, "Others"], "D63-F63")
                        .required("D63-F63"),
                      typeOthers: string()
                        .nullable()
                        .when("type", {
                          is: "Others",
                          then: (typeOthers) => typeOthers.required("D64-F64"),
                        }),
                      result: mixed<ComparableCompaniesMultipleWithResult["result"]>()
                        .nullable()
                        .optional()
                        .when("type", {
                          is: (type: string) => !!type,
                          then: (result) => result.required("D65-F84"),
                        }),
                    }),
                  )
                  .min(1, "D63-F64"),
              }),
            )
            .min(
              1,
              bevFormRanges.comparableCompaniesMultiple.list.startCellAddress.concat(
                "-",
                bevFormRanges.comparableCompaniesMultiple.list.endCellAddress,
              ),
            ),
      }),
  }),
  valuationResultsMarketApproachTransaction:
    valuationResultMarketApproachCommonSchema("Transaction"),
  underlyingFinancialData: underlyingFinancialDataCommonSchema(JobClosingFormFileType.BEV),
});
