import { array, mixed, object, string } from "yup";
import {
  ListedCompanyFinancialInstrumentFormData,
  ListedValuationMethodologyList,
  ListedValuationMethodologyOption,
} from "../types/listed-company-financial-instrument.types.js";
import {
  YupShape,
  // comparableCompaniesCommonSchema,
  generalComparableCompanyCommonSchema,
  projectBackgroundCommonSchema,
} from "./common.schema.js";
import { TypeWithOthers } from "../types/common.types.js";
import { listCoFormRanges } from "../excel-range/addresses/listco-fi.addresses.js";
import { JobClosingFormFileType } from "../../../graphql-definition.js";

export const listedSchema = object<
  ListedCompanyFinancialInstrumentFormData,
  YupShape<ListedCompanyFinancialInstrumentFormData>
>({
  projectBackground: projectBackgroundCommonSchema(JobClosingFormFileType.Listed),
  valuationMethodology: array()
    .of(
      object<
        TypeWithOthers<ListedValuationMethodologyOption>,
        YupShape<TypeWithOthers<ListedValuationMethodologyOption>>
      >({
        type: mixed<TypeWithOthers<ListedValuationMethodologyOption>["type"]>()
          .oneOf([...ListedValuationMethodologyList, "Others"], "B15-B17")
          .required("B15-B17"),
        typeOthers: string()
          .nullable()
          .when("type", {
            is: "Others",
            then: (schema) => schema.required("C15-C17"),
          }),
      }),
    )
    .min(
      1,
      listCoFormRanges.valuationMethodology.startCellAddress.concat(
        "-",
        listCoFormRanges.valuationMethodology.endCellAddress,
      ),
    ),
  comparableCompanies: generalComparableCompanyCommonSchema(JobClosingFormFileType.Listed),
});
