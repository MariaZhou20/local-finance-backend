import { array, mixed, object, string } from "yup";
import { JobClosingFormFileType } from "../../../graphql-definition.js";
import { unListCoFormRanges } from "../excel-range/addresses/unlisted-fi.addresses.js";
import { BEVComparableCompaniesMultiple } from "../types/bev.types.js";
import {
  ComparableCompaniesMultiple,
  ComparableCompaniesMultipleWithResult,
  MultipleList,
  MultipleOption,
  TypeWithOthers,
  ValuationMethodologyBEVList,
  ValuationMethodologyBEVOption,
  ValuationMethodologyFIList,
  ValuationMethodologyFIOption,
  YesNoNA,
  YesNoNAList,
  YesNoNAOption,
} from "../types/common.types.js";
import {
  PartialUnlistedCompanyFinancialInstrumentFormData,
  UnlistedCompanyFinancialInstrumentValuationMethodology,
} from "../types/unlisted-company-financial-instrument.types.js";
import {
  YupShape,
  generalComparableCompanyCommonSchema,
  projectBackgroundCommonSchema,
  underlyingFinancialDataCommonSchema,
  valuationResultMarketApproachCommonSchema,
  valuationResultsDCFCommonSchema,
} from "./common.schema.js";

export const unlistedSchema = object<
  PartialUnlistedCompanyFinancialInstrumentFormData & {
    jobClosingFormFileTpye?: JobClosingFormFileType;
  },
  YupShape<
    PartialUnlistedCompanyFinancialInstrumentFormData & {
      jobClosingFormFileTpye?: JobClosingFormFileType;
    }
  >
>({
  projectBackground: projectBackgroundCommonSchema(JobClosingFormFileType.UnListed).concat(
    object<
      UnlistedCompanyFinancialInstrumentValuationMethodology,
      YupShape<UnlistedCompanyFinancialInstrumentValuationMethodology>
    >({
      valuationMethodologyBEV: object<
        TypeWithOthers<ValuationMethodologyBEVOption>,
        YupShape<TypeWithOthers<ValuationMethodologyBEVOption>>
      >({
        type: mixed<TypeWithOthers<ValuationMethodologyBEVOption>["type"]>()
          .oneOf(
            [...ValuationMethodologyBEVList, "Others"],
            unListCoFormRanges.projectBackground.valuationMethodologyBEV.type,
          )
          .required(unListCoFormRanges.projectBackground.valuationMethodologyBEV.type),
        typeOthers: string()
          .nullable()
          .when("type", {
            is: "Others",
            then: (typeOthers) =>
              typeOthers.required(
                unListCoFormRanges.projectBackground.valuationMethodologyBEV.typeOthers,
              ),
          }),
      }),
      valuationMethodologyFI: object<
        TypeWithOthers<ValuationMethodologyFIOption>,
        YupShape<TypeWithOthers<ValuationMethodologyFIOption>>
      >({
        type: mixed<TypeWithOthers<ValuationMethodologyFIOption>["type"]>()
          .oneOf(
            [...ValuationMethodologyFIList, "Others"],
            unListCoFormRanges.projectBackground.valuationMethodologyFI.type,
          )
          .required(unListCoFormRanges.projectBackground.valuationMethodologyFI.type),
        typeOthers: string()
          .nullable()
          .when("type", {
            is: "Others",
            then: (typeOthers) =>
              typeOthers.required(
                unListCoFormRanges.projectBackground.valuationMethodologyFI.typeOthers,
              ),
          }),
      }),
    }),
  ),
  valuationResultsDCF: valuationResultsDCFCommonSchema(),
  comparableCompaniesWACC: generalComparableCompanyCommonSchema(JobClosingFormFileType.UnListed),
  valuationResultsMarketApproachCoCo: valuationResultMarketApproachCommonSchema("Coco"),
  comparableCompaniesMultiple: object<
    BEVComparableCompaniesMultiple,
    YupShape<BEVComparableCompaniesMultiple>
  >({
    hasRecord: mixed<YesNoNAOption>()
      .oneOf(YesNoNAList, unListCoFormRanges.comparableCompaniesMultiple.hasRecord)
      .required(unListCoFormRanges.comparableCompaniesMultiple.hasRecord),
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
                          is: (type: TypeWithOthers<MultipleOption>["type"]) => !!type,
                          then: (result) => result.required("D65-F84"),
                        }),
                    }),
                  )
                  .min(1, "D63-F64"),
              }),
            )
            .min(
              1,
              unListCoFormRanges.comparableCompaniesMultiple.list.startCellAddress.concat(
                "-",
                unListCoFormRanges.comparableCompaniesMultiple.list.endCellAddress,
              ),
            ),
      }),
  }),
  valuationResultsMarketApproachTransaction:
    valuationResultMarketApproachCommonSchema("Transaction"),
  underlyingFinancialData: underlyingFinancialDataCommonSchema(JobClosingFormFileType.UnListed),
});
