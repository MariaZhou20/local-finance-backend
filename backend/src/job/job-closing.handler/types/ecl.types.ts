import {
  FactorOption,
  NestedPartial,
  ProjectBackgroundCommon,
  TypeWithOthers,
  WithNA,
} from "./common.types.js";

export interface ECLFormData {
  projectBackground: ProjectBackgroundCommon;
  adoptedMethodologyForForwardLookingFactor: {
    macroeconomicFactors: TypeWithOthers<FactorOption>;
    industrialFactors: WithNA<TypeWithOthers<FactorOption>>;
  };
}

export type PartialECLFormData = NestedPartial<ECLFormData>;
