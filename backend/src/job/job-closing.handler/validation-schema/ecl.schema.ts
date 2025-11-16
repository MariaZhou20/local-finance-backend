import { boolean, mixed, object, string } from "yup";
import { JobClosingFormFileType } from "../../../graphql-definition.js";
import { PartialECLFormData } from "../types/ecl.types.js";
import { YupShape, projectBackgroundCommonSchema } from "./common.schema.js";
import { FactorList, FactorOption, TypeWithOthers, WithNA } from "../types/common.types.js";
import { eclFormRanges } from "../excel-range/addresses/ecl.addresses.js";

export const eclSchema = object<
  PartialECLFormData & { jobClosingFormFileTpye?: JobClosingFormFileType },
  YupShape<PartialECLFormData & { jobClosingFormFileTpye?: JobClosingFormFileType }>
>({
  projectBackground: projectBackgroundCommonSchema(JobClosingFormFileType.ECL),
  adoptedMethodologyForForwardLookingFactor: object<
    PartialECLFormData["adoptedMethodologyForForwardLookingFactor"],
    YupShape<PartialECLFormData["adoptedMethodologyForForwardLookingFactor"]>
  >({
    macroeconomicFactors: object<
      TypeWithOthers<FactorOption>,
      YupShape<TypeWithOthers<FactorOption>>
    >({
      type: mixed<TypeWithOthers<FactorOption>["type"]>()
        .oneOf(
          [...FactorList, "Others"],
          eclFormRanges.adoptedMethodologyForForwardLookingFactor.macroeconomicFactors.type,
        )
        .nullable(),
      typeOthers: string()
        .nullable()
        .when("type", {
          is: "Others",
          then: (typeOthers) =>
            typeOthers.required(
              eclFormRanges.adoptedMethodologyForForwardLookingFactor.macroeconomicFactors
                .typeOthers,
            ),
        }),
    }),
    industrialFactors: object<
      WithNA<TypeWithOthers<FactorOption>>,
      YupShape<WithNA<TypeWithOthers<FactorOption>>>
    >({
      isNA: boolean().required(),
      value: object<TypeWithOthers<FactorOption>, YupShape<TypeWithOthers<FactorOption>>>({
        type: mixed<TypeWithOthers<FactorOption>["type"]>()
          .oneOf(
            [...FactorList, "Others"],
            eclFormRanges.adoptedMethodologyForForwardLookingFactor.industrialFactors.isNA,
          )
          .nullable(),
        typeOthers: string()
          .nullable()
          .when("type", {
            is: "Others",
            then: (typeOthers) =>
              typeOthers.required(
                eclFormRanges.adoptedMethodologyForForwardLookingFactor.industrialFactors.value
                  .typeOthers,
              ),
          }),
      }),
    }).when("macroeconomicFactors", {
      is: (macroeconomicFactors: TypeWithOthers<FactorOption>) => !macroeconomicFactors.type,
      then: (industrialFactors) =>
        industrialFactors.shape({
          value: object<TypeWithOthers<FactorOption>, YupShape<TypeWithOthers<FactorOption>>>({
            type: mixed<TypeWithOthers<FactorOption>["type"]>()
              .oneOf(
                [...FactorList, "Others"],
                eclFormRanges.adoptedMethodologyForForwardLookingFactor.macroeconomicFactors.type.concat(
                  "/",
                  eclFormRanges.adoptedMethodologyForForwardLookingFactor.industrialFactors.isNA,
                ),
              )
              .required(
                eclFormRanges.adoptedMethodologyForForwardLookingFactor.macroeconomicFactors.type.concat(
                  "/",
                  eclFormRanges.adoptedMethodologyForForwardLookingFactor.industrialFactors.isNA,
                ),
              ),
            typeOthers: string()
              .nullable()
              .when("type", {
                is: "Others",
                then: (typeOthers) =>
                  typeOthers.required(
                    eclFormRanges.adoptedMethodologyForForwardLookingFactor.industrialFactors.value
                      .typeOthers,
                  ),
              }),
          }),
        }),
    }),
  }),
});
