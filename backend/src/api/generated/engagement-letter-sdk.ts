import { GraphQLClient, RequestOptions } from "graphql-request";
import { gql } from "graphql-tag";
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = {
  [_ in K]?: never;
};
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends " $fragmentName" | "__typename" ? T[P] : never };
type GraphQLClientRequestHeaders = RequestOptions["requestHeaders"];
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string };
  String: { input: string; output: string };
  Boolean: { input: boolean; output: boolean };
  Int: { input: number; output: number };
  Float: { input: number; output: number };
  DateTime: { input: string; output: string };
  Upload: { input: any; output: any };
};

export type AggregateAutoGenerateCode = {
  _count?: Maybe<AutoGenerateCodeCountAggregateOutputType>;
  _max?: Maybe<AutoGenerateCodeMaxAggregateOutputType>;
  _min?: Maybe<AutoGenerateCodeMinAggregateOutputType>;
};

export type AggregateCircular = {
  _count?: Maybe<CircularCountAggregateOutputType>;
  _max?: Maybe<CircularMaxAggregateOutputType>;
  _min?: Maybe<CircularMinAggregateOutputType>;
};

export type AggregateClient = {
  _count?: Maybe<ClientCountAggregateOutputType>;
  _max?: Maybe<ClientMaxAggregateOutputType>;
  _min?: Maybe<ClientMinAggregateOutputType>;
};

export type AggregateClientContact = {
  _count?: Maybe<ClientContactCountAggregateOutputType>;
  _max?: Maybe<ClientContactMaxAggregateOutputType>;
  _min?: Maybe<ClientContactMinAggregateOutputType>;
};

export type AggregateCpvHtCode = {
  _count?: Maybe<CpvHtCodeCountAggregateOutputType>;
  _max?: Maybe<CpvHtCodeMaxAggregateOutputType>;
  _min?: Maybe<CpvHtCodeMinAggregateOutputType>;
};

export type AggregateCpvProperties = {
  _count?: Maybe<CpvPropertiesCountAggregateOutputType>;
  _max?: Maybe<CpvPropertiesMaxAggregateOutputType>;
  _min?: Maybe<CpvPropertiesMinAggregateOutputType>;
};

export type AggregateEngagementLetter = {
  _avg?: Maybe<EngagementLetterAvgAggregateOutputType>;
  _count?: Maybe<EngagementLetterCountAggregateOutputType>;
  _max?: Maybe<EngagementLetterMaxAggregateOutputType>;
  _min?: Maybe<EngagementLetterMinAggregateOutputType>;
  _sum?: Maybe<EngagementLetterSumAggregateOutputType>;
};

export type AggregateEngagementLetterComment = {
  _count?: Maybe<EngagementLetterCommentCountAggregateOutputType>;
  _max?: Maybe<EngagementLetterCommentMaxAggregateOutputType>;
  _min?: Maybe<EngagementLetterCommentMinAggregateOutputType>;
};

export type AggregateEngagementLetterRefCode = {
  _avg?: Maybe<EngagementLetterRefCodeAvgAggregateOutputType>;
  _count?: Maybe<EngagementLetterRefCodeCountAggregateOutputType>;
  _max?: Maybe<EngagementLetterRefCodeMaxAggregateOutputType>;
  _min?: Maybe<EngagementLetterRefCodeMinAggregateOutputType>;
  _sum?: Maybe<EngagementLetterRefCodeSumAggregateOutputType>;
};

export type AggregateEvent = {
  _count?: Maybe<EventCountAggregateOutputType>;
  _max?: Maybe<EventMaxAggregateOutputType>;
  _min?: Maybe<EventMinAggregateOutputType>;
};

export type AggregateEventSubscription = {
  _count?: Maybe<EventSubscriptionCountAggregateOutputType>;
  _max?: Maybe<EventSubscriptionMaxAggregateOutputType>;
  _min?: Maybe<EventSubscriptionMinAggregateOutputType>;
};

export type AggregateFee = {
  _avg?: Maybe<FeeAvgAggregateOutputType>;
  _count?: Maybe<FeeCountAggregateOutputType>;
  _max?: Maybe<FeeMaxAggregateOutputType>;
  _min?: Maybe<FeeMinAggregateOutputType>;
  _sum?: Maybe<FeeSumAggregateOutputType>;
};

export type AggregateFile = {
  _count?: Maybe<FileCountAggregateOutputType>;
  _max?: Maybe<FileMaxAggregateOutputType>;
  _min?: Maybe<FileMinAggregateOutputType>;
};

export type AggregateFinancialReport = {
  _count?: Maybe<FinancialReportCountAggregateOutputType>;
  _max?: Maybe<FinancialReportMaxAggregateOutputType>;
  _min?: Maybe<FinancialReportMinAggregateOutputType>;
};

export type AggregateInternalReference = {
  _count?: Maybe<InternalReferenceCountAggregateOutputType>;
  _max?: Maybe<InternalReferenceMaxAggregateOutputType>;
  _min?: Maybe<InternalReferenceMinAggregateOutputType>;
};

export type AggregateMember = {
  _count?: Maybe<MemberCountAggregateOutputType>;
  _max?: Maybe<MemberMaxAggregateOutputType>;
  _min?: Maybe<MemberMinAggregateOutputType>;
};

export type AggregatePurposesMapping = {
  _avg?: Maybe<PurposesMappingAvgAggregateOutputType>;
  _count?: Maybe<PurposesMappingCountAggregateOutputType>;
  _max?: Maybe<PurposesMappingMaxAggregateOutputType>;
  _min?: Maybe<PurposesMappingMinAggregateOutputType>;
  _sum?: Maybe<PurposesMappingSumAggregateOutputType>;
};

export type AggregateTarget = {
  _count?: Maybe<TargetCountAggregateOutputType>;
  _max?: Maybe<TargetMaxAggregateOutputType>;
  _min?: Maybe<TargetMinAggregateOutputType>;
};

export type AggregateTerm = {
  _avg?: Maybe<TermAvgAggregateOutputType>;
  _count?: Maybe<TermCountAggregateOutputType>;
  _max?: Maybe<TermMaxAggregateOutputType>;
  _min?: Maybe<TermMinAggregateOutputType>;
  _sum?: Maybe<TermSumAggregateOutputType>;
};

export type AutoGenerateCode = {
  PurposesMapping?: Maybe<PurposesMapping>;
  id: Scalars["String"]["output"];
  purpose: Scalars["String"]["output"];
  purposeRemark: Scalars["String"]["output"];
  reportingGAAP: Scalars["String"]["output"];
  reportingGAAPRemark: Scalars["String"]["output"];
  scopeRemark: Scalars["String"]["output"];
  scopes: Array<Scalars["String"]["output"]>;
};

export type AutoGenerateCodePurposesMappingArgs = {
  where?: InputMaybe<PurposesMappingWhereInput>;
};

export type AutoGenerateCodeCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  purpose: Scalars["Int"]["output"];
  purposeRemark: Scalars["Int"]["output"];
  reportingGAAP: Scalars["Int"]["output"];
  reportingGAAPRemark: Scalars["Int"]["output"];
  scopeRemark: Scalars["Int"]["output"];
  scopes: Scalars["Int"]["output"];
};

export type AutoGenerateCodeCountOrderByAggregateInput = {
  id?: InputMaybe<SortOrder>;
  purpose?: InputMaybe<SortOrder>;
  purposeRemark?: InputMaybe<SortOrder>;
  reportingGAAP?: InputMaybe<SortOrder>;
  reportingGAAPRemark?: InputMaybe<SortOrder>;
  scopeRemark?: InputMaybe<SortOrder>;
  scopes?: InputMaybe<SortOrder>;
};

export type AutoGenerateCodeCreateInput = {
  PurposesMapping?: InputMaybe<PurposesMappingCreateNestedOneWithoutAutoGenerateCodeInput>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  purpose: Scalars["String"]["input"];
  purposeRemark: Scalars["String"]["input"];
  reportingGAAP: Scalars["String"]["input"];
  reportingGAAPRemark: Scalars["String"]["input"];
  scopeRemark: Scalars["String"]["input"];
  scopes?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type AutoGenerateCodeCreateManyInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  purpose: Scalars["String"]["input"];
  purposeRemark: Scalars["String"]["input"];
  reportingGAAP: Scalars["String"]["input"];
  reportingGAAPRemark: Scalars["String"]["input"];
  scopeRemark: Scalars["String"]["input"];
  scopes?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type AutoGenerateCodeCreateNestedOneWithoutPurposesMappingInput = {
  connect?: InputMaybe<AutoGenerateCodeWhereUniqueInput>;
  connectOrCreate?: InputMaybe<AutoGenerateCodeCreateOrConnectWithoutPurposesMappingInput>;
  create?: InputMaybe<AutoGenerateCodeCreateWithoutPurposesMappingInput>;
};

export type AutoGenerateCodeCreateOrConnectWithoutPurposesMappingInput = {
  create: AutoGenerateCodeCreateWithoutPurposesMappingInput;
  where: AutoGenerateCodeWhereUniqueInput;
};

export type AutoGenerateCodeCreateWithoutPurposesMappingInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  purpose: Scalars["String"]["input"];
  purposeRemark: Scalars["String"]["input"];
  reportingGAAP: Scalars["String"]["input"];
  reportingGAAPRemark: Scalars["String"]["input"];
  scopeRemark: Scalars["String"]["input"];
  scopes?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type AutoGenerateCodeCreatescopesInput = {
  set: Array<Scalars["String"]["input"]>;
};

export type AutoGenerateCodeMaxAggregateOutputType = {
  id?: Maybe<Scalars["String"]["output"]>;
  purpose?: Maybe<Scalars["String"]["output"]>;
  purposeRemark?: Maybe<Scalars["String"]["output"]>;
  reportingGAAP?: Maybe<Scalars["String"]["output"]>;
  reportingGAAPRemark?: Maybe<Scalars["String"]["output"]>;
  scopeRemark?: Maybe<Scalars["String"]["output"]>;
};

export type AutoGenerateCodeMaxOrderByAggregateInput = {
  id?: InputMaybe<SortOrder>;
  purpose?: InputMaybe<SortOrder>;
  purposeRemark?: InputMaybe<SortOrder>;
  reportingGAAP?: InputMaybe<SortOrder>;
  reportingGAAPRemark?: InputMaybe<SortOrder>;
  scopeRemark?: InputMaybe<SortOrder>;
};

export type AutoGenerateCodeMinAggregateOutputType = {
  id?: Maybe<Scalars["String"]["output"]>;
  purpose?: Maybe<Scalars["String"]["output"]>;
  purposeRemark?: Maybe<Scalars["String"]["output"]>;
  reportingGAAP?: Maybe<Scalars["String"]["output"]>;
  reportingGAAPRemark?: Maybe<Scalars["String"]["output"]>;
  scopeRemark?: Maybe<Scalars["String"]["output"]>;
};

export type AutoGenerateCodeMinOrderByAggregateInput = {
  id?: InputMaybe<SortOrder>;
  purpose?: InputMaybe<SortOrder>;
  purposeRemark?: InputMaybe<SortOrder>;
  reportingGAAP?: InputMaybe<SortOrder>;
  reportingGAAPRemark?: InputMaybe<SortOrder>;
  scopeRemark?: InputMaybe<SortOrder>;
};

export type AutoGenerateCodeNullableRelationFilter = {
  is?: InputMaybe<AutoGenerateCodeWhereInput>;
  isNot?: InputMaybe<AutoGenerateCodeWhereInput>;
};

export type AutoGenerateCodeOrderByWithAggregationInput = {
  _count?: InputMaybe<AutoGenerateCodeCountOrderByAggregateInput>;
  _max?: InputMaybe<AutoGenerateCodeMaxOrderByAggregateInput>;
  _min?: InputMaybe<AutoGenerateCodeMinOrderByAggregateInput>;
  id?: InputMaybe<SortOrder>;
  purpose?: InputMaybe<SortOrder>;
  purposeRemark?: InputMaybe<SortOrder>;
  reportingGAAP?: InputMaybe<SortOrder>;
  reportingGAAPRemark?: InputMaybe<SortOrder>;
  scopeRemark?: InputMaybe<SortOrder>;
  scopes?: InputMaybe<SortOrder>;
};

export type AutoGenerateCodeOrderByWithRelationInput = {
  PurposesMapping?: InputMaybe<PurposesMappingOrderByWithRelationInput>;
  id?: InputMaybe<SortOrder>;
  purpose?: InputMaybe<SortOrder>;
  purposeRemark?: InputMaybe<SortOrder>;
  reportingGAAP?: InputMaybe<SortOrder>;
  reportingGAAPRemark?: InputMaybe<SortOrder>;
  scopeRemark?: InputMaybe<SortOrder>;
  scopes?: InputMaybe<SortOrder>;
};

export enum AutoGenerateCodeScalarFieldEnum {
  Id = "id",
  Purpose = "purpose",
  PurposeRemark = "purposeRemark",
  ReportingGaap = "reportingGAAP",
  ReportingGaapRemark = "reportingGAAPRemark",
  ScopeRemark = "scopeRemark",
  Scopes = "scopes",
}

export type AutoGenerateCodeScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<AutoGenerateCodeScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<AutoGenerateCodeScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<AutoGenerateCodeScalarWhereWithAggregatesInput>>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  purpose?: InputMaybe<StringWithAggregatesFilter>;
  purposeRemark?: InputMaybe<StringWithAggregatesFilter>;
  reportingGAAP?: InputMaybe<StringWithAggregatesFilter>;
  reportingGAAPRemark?: InputMaybe<StringWithAggregatesFilter>;
  scopeRemark?: InputMaybe<StringWithAggregatesFilter>;
  scopes?: InputMaybe<StringNullableListFilter>;
};

export type AutoGenerateCodeUncheckedCreateInput = {
  PurposesMapping?: InputMaybe<PurposesMappingUncheckedCreateNestedOneWithoutAutoGenerateCodeInput>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  purpose: Scalars["String"]["input"];
  purposeRemark: Scalars["String"]["input"];
  reportingGAAP: Scalars["String"]["input"];
  reportingGAAPRemark: Scalars["String"]["input"];
  scopeRemark: Scalars["String"]["input"];
  scopes?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type AutoGenerateCodeUncheckedCreateWithoutPurposesMappingInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  purpose: Scalars["String"]["input"];
  purposeRemark: Scalars["String"]["input"];
  reportingGAAP: Scalars["String"]["input"];
  reportingGAAPRemark: Scalars["String"]["input"];
  scopeRemark: Scalars["String"]["input"];
  scopes?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type AutoGenerateCodeUncheckedUpdateInput = {
  PurposesMapping?: InputMaybe<PurposesMappingUncheckedUpdateOneWithoutAutoGenerateCodeNestedInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  purpose?: InputMaybe<StringFieldUpdateOperationsInput>;
  purposeRemark?: InputMaybe<StringFieldUpdateOperationsInput>;
  reportingGAAP?: InputMaybe<StringFieldUpdateOperationsInput>;
  reportingGAAPRemark?: InputMaybe<StringFieldUpdateOperationsInput>;
  scopeRemark?: InputMaybe<StringFieldUpdateOperationsInput>;
  scopes?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type AutoGenerateCodeUncheckedUpdateManyInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  purpose?: InputMaybe<StringFieldUpdateOperationsInput>;
  purposeRemark?: InputMaybe<StringFieldUpdateOperationsInput>;
  reportingGAAP?: InputMaybe<StringFieldUpdateOperationsInput>;
  reportingGAAPRemark?: InputMaybe<StringFieldUpdateOperationsInput>;
  scopeRemark?: InputMaybe<StringFieldUpdateOperationsInput>;
  scopes?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type AutoGenerateCodeUncheckedUpdateWithoutPurposesMappingInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  purpose?: InputMaybe<StringFieldUpdateOperationsInput>;
  purposeRemark?: InputMaybe<StringFieldUpdateOperationsInput>;
  reportingGAAP?: InputMaybe<StringFieldUpdateOperationsInput>;
  reportingGAAPRemark?: InputMaybe<StringFieldUpdateOperationsInput>;
  scopeRemark?: InputMaybe<StringFieldUpdateOperationsInput>;
  scopes?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type AutoGenerateCodeUpdateInput = {
  PurposesMapping?: InputMaybe<PurposesMappingUpdateOneWithoutAutoGenerateCodeNestedInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  purpose?: InputMaybe<StringFieldUpdateOperationsInput>;
  purposeRemark?: InputMaybe<StringFieldUpdateOperationsInput>;
  reportingGAAP?: InputMaybe<StringFieldUpdateOperationsInput>;
  reportingGAAPRemark?: InputMaybe<StringFieldUpdateOperationsInput>;
  scopeRemark?: InputMaybe<StringFieldUpdateOperationsInput>;
  scopes?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type AutoGenerateCodeUpdateManyMutationInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  purpose?: InputMaybe<StringFieldUpdateOperationsInput>;
  purposeRemark?: InputMaybe<StringFieldUpdateOperationsInput>;
  reportingGAAP?: InputMaybe<StringFieldUpdateOperationsInput>;
  reportingGAAPRemark?: InputMaybe<StringFieldUpdateOperationsInput>;
  scopeRemark?: InputMaybe<StringFieldUpdateOperationsInput>;
  scopes?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type AutoGenerateCodeUpdateOneWithoutPurposesMappingNestedInput = {
  connect?: InputMaybe<AutoGenerateCodeWhereUniqueInput>;
  connectOrCreate?: InputMaybe<AutoGenerateCodeCreateOrConnectWithoutPurposesMappingInput>;
  create?: InputMaybe<AutoGenerateCodeCreateWithoutPurposesMappingInput>;
  delete?: InputMaybe<AutoGenerateCodeWhereInput>;
  disconnect?: InputMaybe<AutoGenerateCodeWhereInput>;
  update?: InputMaybe<AutoGenerateCodeUpdateToOneWithWhereWithoutPurposesMappingInput>;
  upsert?: InputMaybe<AutoGenerateCodeUpsertWithoutPurposesMappingInput>;
};

export type AutoGenerateCodeUpdateToOneWithWhereWithoutPurposesMappingInput = {
  data: AutoGenerateCodeUpdateWithoutPurposesMappingInput;
  where?: InputMaybe<AutoGenerateCodeWhereInput>;
};

export type AutoGenerateCodeUpdateWithoutPurposesMappingInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  purpose?: InputMaybe<StringFieldUpdateOperationsInput>;
  purposeRemark?: InputMaybe<StringFieldUpdateOperationsInput>;
  reportingGAAP?: InputMaybe<StringFieldUpdateOperationsInput>;
  reportingGAAPRemark?: InputMaybe<StringFieldUpdateOperationsInput>;
  scopeRemark?: InputMaybe<StringFieldUpdateOperationsInput>;
  scopes?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type AutoGenerateCodeUpdatescopesInput = {
  push?: InputMaybe<Array<Scalars["String"]["input"]>>;
  set?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type AutoGenerateCodeUpsertWithoutPurposesMappingInput = {
  create: AutoGenerateCodeCreateWithoutPurposesMappingInput;
  update: AutoGenerateCodeUpdateWithoutPurposesMappingInput;
  where?: InputMaybe<AutoGenerateCodeWhereInput>;
};

export type AutoGenerateCodeWhereInput = {
  AND?: InputMaybe<Array<AutoGenerateCodeWhereInput>>;
  NOT?: InputMaybe<Array<AutoGenerateCodeWhereInput>>;
  OR?: InputMaybe<Array<AutoGenerateCodeWhereInput>>;
  PurposesMapping?: InputMaybe<PurposesMappingNullableRelationFilter>;
  id?: InputMaybe<StringFilter>;
  purpose?: InputMaybe<StringFilter>;
  purposeRemark?: InputMaybe<StringFilter>;
  reportingGAAP?: InputMaybe<StringFilter>;
  reportingGAAPRemark?: InputMaybe<StringFilter>;
  scopeRemark?: InputMaybe<StringFilter>;
  scopes?: InputMaybe<StringNullableListFilter>;
};

export type AutoGenerateCodeWhereUniqueInput = {
  AND?: InputMaybe<Array<AutoGenerateCodeWhereInput>>;
  NOT?: InputMaybe<Array<AutoGenerateCodeWhereInput>>;
  OR?: InputMaybe<Array<AutoGenerateCodeWhereInput>>;
  PurposesMapping?: InputMaybe<PurposesMappingNullableRelationFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  purpose?: InputMaybe<StringFilter>;
  purposeRemark?: InputMaybe<StringFilter>;
  reportingGAAP?: InputMaybe<StringFilter>;
  reportingGAAPRemark?: InputMaybe<StringFilter>;
  scopeRemark?: InputMaybe<StringFilter>;
  scopes?: InputMaybe<StringNullableListFilter>;
};

export type BatchPayload = {
  count: Scalars["Int"]["output"];
};

export type BoolFieldUpdateOperationsInput = {
  set?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type BoolFilter = {
  equals?: InputMaybe<Scalars["Boolean"]["input"]>;
  not?: InputMaybe<NestedBoolFilter>;
};

export type BoolNullableFilter = {
  equals?: InputMaybe<Scalars["Boolean"]["input"]>;
  not?: InputMaybe<NestedBoolNullableFilter>;
};

export type BoolNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedBoolNullableFilter>;
  _min?: InputMaybe<NestedBoolNullableFilter>;
  equals?: InputMaybe<Scalars["Boolean"]["input"]>;
  not?: InputMaybe<NestedBoolNullableWithAggregatesFilter>;
};

export type BoolWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedBoolFilter>;
  _min?: InputMaybe<NestedBoolFilter>;
  equals?: InputMaybe<Scalars["Boolean"]["input"]>;
  not?: InputMaybe<NestedBoolWithAggregatesFilter>;
};

export type Circular = {
  PurposesMapping?: Maybe<PurposesMapping>;
  Scope: CircularScopes;
  id: Scalars["String"]["output"];
  potential: Scalars["Boolean"]["output"];
  typeOfTransaction: TypeOfTransaction;
};

export type CircularPurposesMappingArgs = {
  where?: InputMaybe<PurposesMappingWhereInput>;
};

export type CircularCountAggregateOutputType = {
  Scope: Scalars["Int"]["output"];
  _all: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  potential: Scalars["Int"]["output"];
  typeOfTransaction: Scalars["Int"]["output"];
};

export type CircularCountOrderByAggregateInput = {
  Scope?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  potential?: InputMaybe<SortOrder>;
  typeOfTransaction?: InputMaybe<SortOrder>;
};

export type CircularCreateInput = {
  PurposesMapping?: InputMaybe<PurposesMappingCreateNestedOneWithoutCircularInput>;
  Scope: CircularScopes;
  id?: InputMaybe<Scalars["String"]["input"]>;
  potential?: InputMaybe<Scalars["Boolean"]["input"]>;
  typeOfTransaction: TypeOfTransaction;
};

export type CircularCreateManyInput = {
  Scope: CircularScopes;
  id?: InputMaybe<Scalars["String"]["input"]>;
  potential?: InputMaybe<Scalars["Boolean"]["input"]>;
  typeOfTransaction: TypeOfTransaction;
};

export type CircularCreateNestedOneWithoutPurposesMappingInput = {
  connect?: InputMaybe<CircularWhereUniqueInput>;
  connectOrCreate?: InputMaybe<CircularCreateOrConnectWithoutPurposesMappingInput>;
  create?: InputMaybe<CircularCreateWithoutPurposesMappingInput>;
};

export type CircularCreateOrConnectWithoutPurposesMappingInput = {
  create: CircularCreateWithoutPurposesMappingInput;
  where: CircularWhereUniqueInput;
};

export type CircularCreateWithoutPurposesMappingInput = {
  Scope: CircularScopes;
  id?: InputMaybe<Scalars["String"]["input"]>;
  potential?: InputMaybe<Scalars["Boolean"]["input"]>;
  typeOfTransaction: TypeOfTransaction;
};

export type CircularMaxAggregateOutputType = {
  Scope?: Maybe<CircularScopes>;
  id?: Maybe<Scalars["String"]["output"]>;
  potential?: Maybe<Scalars["Boolean"]["output"]>;
  typeOfTransaction?: Maybe<TypeOfTransaction>;
};

export type CircularMaxOrderByAggregateInput = {
  Scope?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  potential?: InputMaybe<SortOrder>;
  typeOfTransaction?: InputMaybe<SortOrder>;
};

export type CircularMinAggregateOutputType = {
  Scope?: Maybe<CircularScopes>;
  id?: Maybe<Scalars["String"]["output"]>;
  potential?: Maybe<Scalars["Boolean"]["output"]>;
  typeOfTransaction?: Maybe<TypeOfTransaction>;
};

export type CircularMinOrderByAggregateInput = {
  Scope?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  potential?: InputMaybe<SortOrder>;
  typeOfTransaction?: InputMaybe<SortOrder>;
};

export type CircularNullableRelationFilter = {
  is?: InputMaybe<CircularWhereInput>;
  isNot?: InputMaybe<CircularWhereInput>;
};

export type CircularOrderByWithAggregationInput = {
  Scope?: InputMaybe<SortOrder>;
  _count?: InputMaybe<CircularCountOrderByAggregateInput>;
  _max?: InputMaybe<CircularMaxOrderByAggregateInput>;
  _min?: InputMaybe<CircularMinOrderByAggregateInput>;
  id?: InputMaybe<SortOrder>;
  potential?: InputMaybe<SortOrder>;
  typeOfTransaction?: InputMaybe<SortOrder>;
};

export type CircularOrderByWithRelationInput = {
  PurposesMapping?: InputMaybe<PurposesMappingOrderByWithRelationInput>;
  Scope?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  potential?: InputMaybe<SortOrder>;
  typeOfTransaction?: InputMaybe<SortOrder>;
};

export enum CircularScalarFieldEnum {
  Scope = "Scope",
  Id = "id",
  Potential = "potential",
  TypeOfTransaction = "typeOfTransaction",
}

export type CircularScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<CircularScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<CircularScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<CircularScalarWhereWithAggregatesInput>>;
  Scope?: InputMaybe<EnumCircularScopesWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  potential?: InputMaybe<BoolWithAggregatesFilter>;
  typeOfTransaction?: InputMaybe<EnumTypeOfTransactionWithAggregatesFilter>;
};

export enum CircularScopes {
  Bev = "BEV",
}

export type CircularUncheckedCreateInput = {
  PurposesMapping?: InputMaybe<PurposesMappingUncheckedCreateNestedOneWithoutCircularInput>;
  Scope: CircularScopes;
  id?: InputMaybe<Scalars["String"]["input"]>;
  potential?: InputMaybe<Scalars["Boolean"]["input"]>;
  typeOfTransaction: TypeOfTransaction;
};

export type CircularUncheckedCreateWithoutPurposesMappingInput = {
  Scope: CircularScopes;
  id?: InputMaybe<Scalars["String"]["input"]>;
  potential?: InputMaybe<Scalars["Boolean"]["input"]>;
  typeOfTransaction: TypeOfTransaction;
};

export type CircularUncheckedUpdateInput = {
  PurposesMapping?: InputMaybe<PurposesMappingUncheckedUpdateOneWithoutCircularNestedInput>;
  Scope?: InputMaybe<EnumCircularScopesFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  potential?: InputMaybe<BoolFieldUpdateOperationsInput>;
  typeOfTransaction?: InputMaybe<EnumTypeOfTransactionFieldUpdateOperationsInput>;
};

export type CircularUncheckedUpdateManyInput = {
  Scope?: InputMaybe<EnumCircularScopesFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  potential?: InputMaybe<BoolFieldUpdateOperationsInput>;
  typeOfTransaction?: InputMaybe<EnumTypeOfTransactionFieldUpdateOperationsInput>;
};

export type CircularUncheckedUpdateWithoutPurposesMappingInput = {
  Scope?: InputMaybe<EnumCircularScopesFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  potential?: InputMaybe<BoolFieldUpdateOperationsInput>;
  typeOfTransaction?: InputMaybe<EnumTypeOfTransactionFieldUpdateOperationsInput>;
};

export type CircularUpdateInput = {
  PurposesMapping?: InputMaybe<PurposesMappingUpdateOneWithoutCircularNestedInput>;
  Scope?: InputMaybe<EnumCircularScopesFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  potential?: InputMaybe<BoolFieldUpdateOperationsInput>;
  typeOfTransaction?: InputMaybe<EnumTypeOfTransactionFieldUpdateOperationsInput>;
};

export type CircularUpdateManyMutationInput = {
  Scope?: InputMaybe<EnumCircularScopesFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  potential?: InputMaybe<BoolFieldUpdateOperationsInput>;
  typeOfTransaction?: InputMaybe<EnumTypeOfTransactionFieldUpdateOperationsInput>;
};

export type CircularUpdateOneWithoutPurposesMappingNestedInput = {
  connect?: InputMaybe<CircularWhereUniqueInput>;
  connectOrCreate?: InputMaybe<CircularCreateOrConnectWithoutPurposesMappingInput>;
  create?: InputMaybe<CircularCreateWithoutPurposesMappingInput>;
  delete?: InputMaybe<CircularWhereInput>;
  disconnect?: InputMaybe<CircularWhereInput>;
  update?: InputMaybe<CircularUpdateToOneWithWhereWithoutPurposesMappingInput>;
  upsert?: InputMaybe<CircularUpsertWithoutPurposesMappingInput>;
};

export type CircularUpdateToOneWithWhereWithoutPurposesMappingInput = {
  data: CircularUpdateWithoutPurposesMappingInput;
  where?: InputMaybe<CircularWhereInput>;
};

export type CircularUpdateWithoutPurposesMappingInput = {
  Scope?: InputMaybe<EnumCircularScopesFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  potential?: InputMaybe<BoolFieldUpdateOperationsInput>;
  typeOfTransaction?: InputMaybe<EnumTypeOfTransactionFieldUpdateOperationsInput>;
};

export type CircularUpsertWithoutPurposesMappingInput = {
  create: CircularCreateWithoutPurposesMappingInput;
  update: CircularUpdateWithoutPurposesMappingInput;
  where?: InputMaybe<CircularWhereInput>;
};

export type CircularWhereInput = {
  AND?: InputMaybe<Array<CircularWhereInput>>;
  NOT?: InputMaybe<Array<CircularWhereInput>>;
  OR?: InputMaybe<Array<CircularWhereInput>>;
  PurposesMapping?: InputMaybe<PurposesMappingNullableRelationFilter>;
  Scope?: InputMaybe<EnumCircularScopesFilter>;
  id?: InputMaybe<StringFilter>;
  potential?: InputMaybe<BoolFilter>;
  typeOfTransaction?: InputMaybe<EnumTypeOfTransactionFilter>;
};

export type CircularWhereUniqueInput = {
  AND?: InputMaybe<Array<CircularWhereInput>>;
  NOT?: InputMaybe<Array<CircularWhereInput>>;
  OR?: InputMaybe<Array<CircularWhereInput>>;
  PurposesMapping?: InputMaybe<PurposesMappingNullableRelationFilter>;
  Scope?: InputMaybe<EnumCircularScopesFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  potential?: InputMaybe<BoolFilter>;
  typeOfTransaction?: InputMaybe<EnumTypeOfTransactionFilter>;
};

export enum City {
  Bj = "BJ",
  Hk = "HK",
  Sh = "SH",
  Sz = "SZ",
}

export type Client = {
  Contact?: Maybe<ClientContact>;
  EngagementLetter?: Maybe<EngagementLetter>;
  address: Scalars["String"]["output"];
  background: Scalars["String"]["output"];
  clientId: Scalars["String"]["output"];
  engagementLetterId?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  shortForm: Scalars["String"]["output"];
  transaction: Scalars["String"]["output"];
};

export type ClientContactArgs = {
  where?: InputMaybe<ClientContactWhereInput>;
};

export type ClientEngagementLetterArgs = {
  where?: InputMaybe<EngagementLetterWhereInput>;
};

export type ClientContact = {
  Client?: Maybe<Client>;
  address: Scalars["String"]["output"];
  clientId?: Maybe<Scalars["String"]["output"]>;
  contactId: Scalars["String"]["output"];
  email: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  phone: Scalars["String"]["output"];
};

export type ClientContactClientArgs = {
  where?: InputMaybe<ClientWhereInput>;
};

export type ClientContactCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  address: Scalars["Int"]["output"];
  clientId: Scalars["Int"]["output"];
  contactId: Scalars["Int"]["output"];
  email: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  name: Scalars["Int"]["output"];
  phone: Scalars["Int"]["output"];
};

export type ClientContactCountOrderByAggregateInput = {
  address?: InputMaybe<SortOrder>;
  clientId?: InputMaybe<SortOrder>;
  contactId?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  phone?: InputMaybe<SortOrder>;
};

export type ClientContactCreateInput = {
  Client?: InputMaybe<ClientCreateNestedOneWithoutContactInput>;
  address: Scalars["String"]["input"];
  contactId: Scalars["String"]["input"];
  email: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  phone: Scalars["String"]["input"];
};

export type ClientContactCreateManyInput = {
  address: Scalars["String"]["input"];
  clientId?: InputMaybe<Scalars["String"]["input"]>;
  contactId: Scalars["String"]["input"];
  email: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  phone: Scalars["String"]["input"];
};

export type ClientContactCreateNestedOneWithoutClientInput = {
  connect?: InputMaybe<ClientContactWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ClientContactCreateOrConnectWithoutClientInput>;
  create?: InputMaybe<ClientContactCreateWithoutClientInput>;
};

export type ClientContactCreateOrConnectWithoutClientInput = {
  create: ClientContactCreateWithoutClientInput;
  where: ClientContactWhereUniqueInput;
};

export type ClientContactCreateWithoutClientInput = {
  address: Scalars["String"]["input"];
  contactId: Scalars["String"]["input"];
  email: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  phone: Scalars["String"]["input"];
};

export type ClientContactMaxAggregateOutputType = {
  address?: Maybe<Scalars["String"]["output"]>;
  clientId?: Maybe<Scalars["String"]["output"]>;
  contactId?: Maybe<Scalars["String"]["output"]>;
  email?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  phone?: Maybe<Scalars["String"]["output"]>;
};

export type ClientContactMaxOrderByAggregateInput = {
  address?: InputMaybe<SortOrder>;
  clientId?: InputMaybe<SortOrder>;
  contactId?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  phone?: InputMaybe<SortOrder>;
};

export type ClientContactMinAggregateOutputType = {
  address?: Maybe<Scalars["String"]["output"]>;
  clientId?: Maybe<Scalars["String"]["output"]>;
  contactId?: Maybe<Scalars["String"]["output"]>;
  email?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  phone?: Maybe<Scalars["String"]["output"]>;
};

export type ClientContactMinOrderByAggregateInput = {
  address?: InputMaybe<SortOrder>;
  clientId?: InputMaybe<SortOrder>;
  contactId?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  phone?: InputMaybe<SortOrder>;
};

export type ClientContactNullableRelationFilter = {
  is?: InputMaybe<ClientContactWhereInput>;
  isNot?: InputMaybe<ClientContactWhereInput>;
};

export type ClientContactOrderByWithAggregationInput = {
  _count?: InputMaybe<ClientContactCountOrderByAggregateInput>;
  _max?: InputMaybe<ClientContactMaxOrderByAggregateInput>;
  _min?: InputMaybe<ClientContactMinOrderByAggregateInput>;
  address?: InputMaybe<SortOrder>;
  clientId?: InputMaybe<SortOrderInput>;
  contactId?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  phone?: InputMaybe<SortOrder>;
};

export type ClientContactOrderByWithRelationInput = {
  Client?: InputMaybe<ClientOrderByWithRelationInput>;
  address?: InputMaybe<SortOrder>;
  clientId?: InputMaybe<SortOrderInput>;
  contactId?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  phone?: InputMaybe<SortOrder>;
};

export enum ClientContactScalarFieldEnum {
  Address = "address",
  ClientId = "clientId",
  ContactId = "contactId",
  Email = "email",
  Id = "id",
  Name = "name",
  Phone = "phone",
}

export type ClientContactScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<ClientContactScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<ClientContactScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<ClientContactScalarWhereWithAggregatesInput>>;
  address?: InputMaybe<StringWithAggregatesFilter>;
  clientId?: InputMaybe<StringNullableWithAggregatesFilter>;
  contactId?: InputMaybe<StringWithAggregatesFilter>;
  email?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  name?: InputMaybe<StringWithAggregatesFilter>;
  phone?: InputMaybe<StringWithAggregatesFilter>;
};

export type ClientContactUncheckedCreateInput = {
  address: Scalars["String"]["input"];
  clientId?: InputMaybe<Scalars["String"]["input"]>;
  contactId: Scalars["String"]["input"];
  email: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  phone: Scalars["String"]["input"];
};

export type ClientContactUncheckedCreateNestedOneWithoutClientInput = {
  connect?: InputMaybe<ClientContactWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ClientContactCreateOrConnectWithoutClientInput>;
  create?: InputMaybe<ClientContactCreateWithoutClientInput>;
};

export type ClientContactUncheckedCreateWithoutClientInput = {
  address: Scalars["String"]["input"];
  contactId: Scalars["String"]["input"];
  email: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  phone: Scalars["String"]["input"];
};

export type ClientContactUncheckedUpdateInput = {
  address?: InputMaybe<StringFieldUpdateOperationsInput>;
  clientId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  contactId?: InputMaybe<StringFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  phone?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientContactUncheckedUpdateManyInput = {
  address?: InputMaybe<StringFieldUpdateOperationsInput>;
  clientId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  contactId?: InputMaybe<StringFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  phone?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientContactUncheckedUpdateOneWithoutClientNestedInput = {
  connect?: InputMaybe<ClientContactWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ClientContactCreateOrConnectWithoutClientInput>;
  create?: InputMaybe<ClientContactCreateWithoutClientInput>;
  delete?: InputMaybe<ClientContactWhereInput>;
  disconnect?: InputMaybe<ClientContactWhereInput>;
  update?: InputMaybe<ClientContactUpdateToOneWithWhereWithoutClientInput>;
  upsert?: InputMaybe<ClientContactUpsertWithoutClientInput>;
};

export type ClientContactUncheckedUpdateWithoutClientInput = {
  address?: InputMaybe<StringFieldUpdateOperationsInput>;
  contactId?: InputMaybe<StringFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  phone?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientContactUpdateInput = {
  Client?: InputMaybe<ClientUpdateOneWithoutContactNestedInput>;
  address?: InputMaybe<StringFieldUpdateOperationsInput>;
  contactId?: InputMaybe<StringFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  phone?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientContactUpdateManyMutationInput = {
  address?: InputMaybe<StringFieldUpdateOperationsInput>;
  contactId?: InputMaybe<StringFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  phone?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientContactUpdateOneWithoutClientNestedInput = {
  connect?: InputMaybe<ClientContactWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ClientContactCreateOrConnectWithoutClientInput>;
  create?: InputMaybe<ClientContactCreateWithoutClientInput>;
  delete?: InputMaybe<ClientContactWhereInput>;
  disconnect?: InputMaybe<ClientContactWhereInput>;
  update?: InputMaybe<ClientContactUpdateToOneWithWhereWithoutClientInput>;
  upsert?: InputMaybe<ClientContactUpsertWithoutClientInput>;
};

export type ClientContactUpdateToOneWithWhereWithoutClientInput = {
  data: ClientContactUpdateWithoutClientInput;
  where?: InputMaybe<ClientContactWhereInput>;
};

export type ClientContactUpdateWithoutClientInput = {
  address?: InputMaybe<StringFieldUpdateOperationsInput>;
  contactId?: InputMaybe<StringFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  phone?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientContactUpsertWithoutClientInput = {
  create: ClientContactCreateWithoutClientInput;
  update: ClientContactUpdateWithoutClientInput;
  where?: InputMaybe<ClientContactWhereInput>;
};

export type ClientContactWhereInput = {
  AND?: InputMaybe<Array<ClientContactWhereInput>>;
  Client?: InputMaybe<ClientNullableRelationFilter>;
  NOT?: InputMaybe<Array<ClientContactWhereInput>>;
  OR?: InputMaybe<Array<ClientContactWhereInput>>;
  address?: InputMaybe<StringFilter>;
  clientId?: InputMaybe<StringNullableFilter>;
  contactId?: InputMaybe<StringFilter>;
  email?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  name?: InputMaybe<StringFilter>;
  phone?: InputMaybe<StringFilter>;
};

export type ClientContactWhereUniqueInput = {
  AND?: InputMaybe<Array<ClientContactWhereInput>>;
  Client?: InputMaybe<ClientNullableRelationFilter>;
  NOT?: InputMaybe<Array<ClientContactWhereInput>>;
  OR?: InputMaybe<Array<ClientContactWhereInput>>;
  address?: InputMaybe<StringFilter>;
  clientId?: InputMaybe<Scalars["String"]["input"]>;
  contactId?: InputMaybe<StringFilter>;
  email?: InputMaybe<StringFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<StringFilter>;
  phone?: InputMaybe<StringFilter>;
};

export type ClientCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  address: Scalars["Int"]["output"];
  background: Scalars["Int"]["output"];
  clientId: Scalars["Int"]["output"];
  engagementLetterId: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  name: Scalars["Int"]["output"];
  shortForm: Scalars["Int"]["output"];
  transaction: Scalars["Int"]["output"];
};

export type ClientCountOrderByAggregateInput = {
  address?: InputMaybe<SortOrder>;
  background?: InputMaybe<SortOrder>;
  clientId?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  shortForm?: InputMaybe<SortOrder>;
  transaction?: InputMaybe<SortOrder>;
};

export type ClientCreateInput = {
  Contact?: InputMaybe<ClientContactCreateNestedOneWithoutClientInput>;
  EngagementLetter?: InputMaybe<EngagementLetterCreateNestedOneWithoutClientInput>;
  address: Scalars["String"]["input"];
  background: Scalars["String"]["input"];
  clientId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  shortForm: Scalars["String"]["input"];
  transaction: Scalars["String"]["input"];
};

export type ClientCreateManyInput = {
  address: Scalars["String"]["input"];
  background: Scalars["String"]["input"];
  clientId: Scalars["String"]["input"];
  engagementLetterId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  shortForm: Scalars["String"]["input"];
  transaction: Scalars["String"]["input"];
};

export type ClientCreateNestedOneWithoutContactInput = {
  connect?: InputMaybe<ClientWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ClientCreateOrConnectWithoutContactInput>;
  create?: InputMaybe<ClientCreateWithoutContactInput>;
};

export type ClientCreateNestedOneWithoutEngagementLetterInput = {
  connect?: InputMaybe<ClientWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ClientCreateOrConnectWithoutEngagementLetterInput>;
  create?: InputMaybe<ClientCreateWithoutEngagementLetterInput>;
};

export type ClientCreateOrConnectWithoutContactInput = {
  create: ClientCreateWithoutContactInput;
  where: ClientWhereUniqueInput;
};

export type ClientCreateOrConnectWithoutEngagementLetterInput = {
  create: ClientCreateWithoutEngagementLetterInput;
  where: ClientWhereUniqueInput;
};

export type ClientCreateWithoutContactInput = {
  EngagementLetter?: InputMaybe<EngagementLetterCreateNestedOneWithoutClientInput>;
  address: Scalars["String"]["input"];
  background: Scalars["String"]["input"];
  clientId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  shortForm: Scalars["String"]["input"];
  transaction: Scalars["String"]["input"];
};

export type ClientCreateWithoutEngagementLetterInput = {
  Contact?: InputMaybe<ClientContactCreateNestedOneWithoutClientInput>;
  address: Scalars["String"]["input"];
  background: Scalars["String"]["input"];
  clientId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  shortForm: Scalars["String"]["input"];
  transaction: Scalars["String"]["input"];
};

export type ClientMaxAggregateOutputType = {
  address?: Maybe<Scalars["String"]["output"]>;
  background?: Maybe<Scalars["String"]["output"]>;
  clientId?: Maybe<Scalars["String"]["output"]>;
  engagementLetterId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  shortForm?: Maybe<Scalars["String"]["output"]>;
  transaction?: Maybe<Scalars["String"]["output"]>;
};

export type ClientMaxOrderByAggregateInput = {
  address?: InputMaybe<SortOrder>;
  background?: InputMaybe<SortOrder>;
  clientId?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  shortForm?: InputMaybe<SortOrder>;
  transaction?: InputMaybe<SortOrder>;
};

export type ClientMinAggregateOutputType = {
  address?: Maybe<Scalars["String"]["output"]>;
  background?: Maybe<Scalars["String"]["output"]>;
  clientId?: Maybe<Scalars["String"]["output"]>;
  engagementLetterId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  shortForm?: Maybe<Scalars["String"]["output"]>;
  transaction?: Maybe<Scalars["String"]["output"]>;
};

export type ClientMinOrderByAggregateInput = {
  address?: InputMaybe<SortOrder>;
  background?: InputMaybe<SortOrder>;
  clientId?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  shortForm?: InputMaybe<SortOrder>;
  transaction?: InputMaybe<SortOrder>;
};

export type ClientNullableRelationFilter = {
  is?: InputMaybe<ClientWhereInput>;
  isNot?: InputMaybe<ClientWhereInput>;
};

export type ClientOrderByWithAggregationInput = {
  _count?: InputMaybe<ClientCountOrderByAggregateInput>;
  _max?: InputMaybe<ClientMaxOrderByAggregateInput>;
  _min?: InputMaybe<ClientMinOrderByAggregateInput>;
  address?: InputMaybe<SortOrder>;
  background?: InputMaybe<SortOrder>;
  clientId?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  shortForm?: InputMaybe<SortOrder>;
  transaction?: InputMaybe<SortOrder>;
};

export type ClientOrderByWithRelationInput = {
  Contact?: InputMaybe<ClientContactOrderByWithRelationInput>;
  EngagementLetter?: InputMaybe<EngagementLetterOrderByWithRelationInput>;
  address?: InputMaybe<SortOrder>;
  background?: InputMaybe<SortOrder>;
  clientId?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  shortForm?: InputMaybe<SortOrder>;
  transaction?: InputMaybe<SortOrder>;
};

export enum ClientScalarFieldEnum {
  Address = "address",
  Background = "background",
  ClientId = "clientId",
  EngagementLetterId = "engagementLetterId",
  Id = "id",
  Name = "name",
  ShortForm = "shortForm",
  Transaction = "transaction",
}

export type ClientScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<ClientScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<ClientScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<ClientScalarWhereWithAggregatesInput>>;
  address?: InputMaybe<StringWithAggregatesFilter>;
  background?: InputMaybe<StringWithAggregatesFilter>;
  clientId?: InputMaybe<StringWithAggregatesFilter>;
  engagementLetterId?: InputMaybe<StringNullableWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  name?: InputMaybe<StringWithAggregatesFilter>;
  shortForm?: InputMaybe<StringWithAggregatesFilter>;
  transaction?: InputMaybe<StringWithAggregatesFilter>;
};

export type ClientUncheckedCreateInput = {
  Contact?: InputMaybe<ClientContactUncheckedCreateNestedOneWithoutClientInput>;
  address: Scalars["String"]["input"];
  background: Scalars["String"]["input"];
  clientId: Scalars["String"]["input"];
  engagementLetterId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  shortForm: Scalars["String"]["input"];
  transaction: Scalars["String"]["input"];
};

export type ClientUncheckedCreateNestedOneWithoutEngagementLetterInput = {
  connect?: InputMaybe<ClientWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ClientCreateOrConnectWithoutEngagementLetterInput>;
  create?: InputMaybe<ClientCreateWithoutEngagementLetterInput>;
};

export type ClientUncheckedCreateWithoutContactInput = {
  address: Scalars["String"]["input"];
  background: Scalars["String"]["input"];
  clientId: Scalars["String"]["input"];
  engagementLetterId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  shortForm: Scalars["String"]["input"];
  transaction: Scalars["String"]["input"];
};

export type ClientUncheckedCreateWithoutEngagementLetterInput = {
  Contact?: InputMaybe<ClientContactUncheckedCreateNestedOneWithoutClientInput>;
  address: Scalars["String"]["input"];
  background: Scalars["String"]["input"];
  clientId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  shortForm: Scalars["String"]["input"];
  transaction: Scalars["String"]["input"];
};

export type ClientUncheckedUpdateInput = {
  Contact?: InputMaybe<ClientContactUncheckedUpdateOneWithoutClientNestedInput>;
  address?: InputMaybe<StringFieldUpdateOperationsInput>;
  background?: InputMaybe<StringFieldUpdateOperationsInput>;
  clientId?: InputMaybe<StringFieldUpdateOperationsInput>;
  engagementLetterId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  shortForm?: InputMaybe<StringFieldUpdateOperationsInput>;
  transaction?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientUncheckedUpdateManyInput = {
  address?: InputMaybe<StringFieldUpdateOperationsInput>;
  background?: InputMaybe<StringFieldUpdateOperationsInput>;
  clientId?: InputMaybe<StringFieldUpdateOperationsInput>;
  engagementLetterId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  shortForm?: InputMaybe<StringFieldUpdateOperationsInput>;
  transaction?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientUncheckedUpdateOneWithoutEngagementLetterNestedInput = {
  connect?: InputMaybe<ClientWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ClientCreateOrConnectWithoutEngagementLetterInput>;
  create?: InputMaybe<ClientCreateWithoutEngagementLetterInput>;
  delete?: InputMaybe<ClientWhereInput>;
  disconnect?: InputMaybe<ClientWhereInput>;
  update?: InputMaybe<ClientUpdateToOneWithWhereWithoutEngagementLetterInput>;
  upsert?: InputMaybe<ClientUpsertWithoutEngagementLetterInput>;
};

export type ClientUncheckedUpdateWithoutContactInput = {
  address?: InputMaybe<StringFieldUpdateOperationsInput>;
  background?: InputMaybe<StringFieldUpdateOperationsInput>;
  clientId?: InputMaybe<StringFieldUpdateOperationsInput>;
  engagementLetterId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  shortForm?: InputMaybe<StringFieldUpdateOperationsInput>;
  transaction?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientUncheckedUpdateWithoutEngagementLetterInput = {
  Contact?: InputMaybe<ClientContactUncheckedUpdateOneWithoutClientNestedInput>;
  address?: InputMaybe<StringFieldUpdateOperationsInput>;
  background?: InputMaybe<StringFieldUpdateOperationsInput>;
  clientId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  shortForm?: InputMaybe<StringFieldUpdateOperationsInput>;
  transaction?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientUpdateInput = {
  Contact?: InputMaybe<ClientContactUpdateOneWithoutClientNestedInput>;
  EngagementLetter?: InputMaybe<EngagementLetterUpdateOneWithoutClientNestedInput>;
  address?: InputMaybe<StringFieldUpdateOperationsInput>;
  background?: InputMaybe<StringFieldUpdateOperationsInput>;
  clientId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  shortForm?: InputMaybe<StringFieldUpdateOperationsInput>;
  transaction?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientUpdateManyMutationInput = {
  address?: InputMaybe<StringFieldUpdateOperationsInput>;
  background?: InputMaybe<StringFieldUpdateOperationsInput>;
  clientId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  shortForm?: InputMaybe<StringFieldUpdateOperationsInput>;
  transaction?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientUpdateOneWithoutContactNestedInput = {
  connect?: InputMaybe<ClientWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ClientCreateOrConnectWithoutContactInput>;
  create?: InputMaybe<ClientCreateWithoutContactInput>;
  delete?: InputMaybe<ClientWhereInput>;
  disconnect?: InputMaybe<ClientWhereInput>;
  update?: InputMaybe<ClientUpdateToOneWithWhereWithoutContactInput>;
  upsert?: InputMaybe<ClientUpsertWithoutContactInput>;
};

export type ClientUpdateOneWithoutEngagementLetterNestedInput = {
  connect?: InputMaybe<ClientWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ClientCreateOrConnectWithoutEngagementLetterInput>;
  create?: InputMaybe<ClientCreateWithoutEngagementLetterInput>;
  delete?: InputMaybe<ClientWhereInput>;
  disconnect?: InputMaybe<ClientWhereInput>;
  update?: InputMaybe<ClientUpdateToOneWithWhereWithoutEngagementLetterInput>;
  upsert?: InputMaybe<ClientUpsertWithoutEngagementLetterInput>;
};

export type ClientUpdateToOneWithWhereWithoutContactInput = {
  data: ClientUpdateWithoutContactInput;
  where?: InputMaybe<ClientWhereInput>;
};

export type ClientUpdateToOneWithWhereWithoutEngagementLetterInput = {
  data: ClientUpdateWithoutEngagementLetterInput;
  where?: InputMaybe<ClientWhereInput>;
};

export type ClientUpdateWithoutContactInput = {
  EngagementLetter?: InputMaybe<EngagementLetterUpdateOneWithoutClientNestedInput>;
  address?: InputMaybe<StringFieldUpdateOperationsInput>;
  background?: InputMaybe<StringFieldUpdateOperationsInput>;
  clientId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  shortForm?: InputMaybe<StringFieldUpdateOperationsInput>;
  transaction?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientUpdateWithoutEngagementLetterInput = {
  Contact?: InputMaybe<ClientContactUpdateOneWithoutClientNestedInput>;
  address?: InputMaybe<StringFieldUpdateOperationsInput>;
  background?: InputMaybe<StringFieldUpdateOperationsInput>;
  clientId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  shortForm?: InputMaybe<StringFieldUpdateOperationsInput>;
  transaction?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientUpsertWithoutContactInput = {
  create: ClientCreateWithoutContactInput;
  update: ClientUpdateWithoutContactInput;
  where?: InputMaybe<ClientWhereInput>;
};

export type ClientUpsertWithoutEngagementLetterInput = {
  create: ClientCreateWithoutEngagementLetterInput;
  update: ClientUpdateWithoutEngagementLetterInput;
  where?: InputMaybe<ClientWhereInput>;
};

export type ClientWhereInput = {
  AND?: InputMaybe<Array<ClientWhereInput>>;
  Contact?: InputMaybe<ClientContactNullableRelationFilter>;
  EngagementLetter?: InputMaybe<EngagementLetterNullableRelationFilter>;
  NOT?: InputMaybe<Array<ClientWhereInput>>;
  OR?: InputMaybe<Array<ClientWhereInput>>;
  address?: InputMaybe<StringFilter>;
  background?: InputMaybe<StringFilter>;
  clientId?: InputMaybe<StringFilter>;
  engagementLetterId?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<StringFilter>;
  name?: InputMaybe<StringFilter>;
  shortForm?: InputMaybe<StringFilter>;
  transaction?: InputMaybe<StringFilter>;
};

export type ClientWhereUniqueInput = {
  AND?: InputMaybe<Array<ClientWhereInput>>;
  Contact?: InputMaybe<ClientContactNullableRelationFilter>;
  EngagementLetter?: InputMaybe<EngagementLetterNullableRelationFilter>;
  NOT?: InputMaybe<Array<ClientWhereInput>>;
  OR?: InputMaybe<Array<ClientWhereInput>>;
  address?: InputMaybe<StringFilter>;
  background?: InputMaybe<StringFilter>;
  clientId?: InputMaybe<StringFilter>;
  engagementLetterId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<StringFilter>;
  shortForm?: InputMaybe<StringFilter>;
  transaction?: InputMaybe<StringFilter>;
};

export type CpvHtCode = {
  JobType: JobType;
  code: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  year: Scalars["String"]["output"];
};

export type CpvHtCodeCountAggregateOutputType = {
  JobType: Scalars["Int"]["output"];
  _all: Scalars["Int"]["output"];
  code: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  year: Scalars["Int"]["output"];
};

export type CpvHtCodeCountOrderByAggregateInput = {
  JobType?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  year?: InputMaybe<SortOrder>;
};

export type CpvHtCodeCreateInput = {
  JobType: JobType;
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  year: Scalars["String"]["input"];
};

export type CpvHtCodeCreateManyInput = {
  JobType: JobType;
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  year: Scalars["String"]["input"];
};

export type CpvHtCodeMaxAggregateOutputType = {
  JobType?: Maybe<JobType>;
  code?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  year?: Maybe<Scalars["String"]["output"]>;
};

export type CpvHtCodeMaxOrderByAggregateInput = {
  JobType?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  year?: InputMaybe<SortOrder>;
};

export type CpvHtCodeMinAggregateOutputType = {
  JobType?: Maybe<JobType>;
  code?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  year?: Maybe<Scalars["String"]["output"]>;
};

export type CpvHtCodeMinOrderByAggregateInput = {
  JobType?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  year?: InputMaybe<SortOrder>;
};

export type CpvHtCodeOrderByWithAggregationInput = {
  JobType?: InputMaybe<SortOrder>;
  _count?: InputMaybe<CpvHtCodeCountOrderByAggregateInput>;
  _max?: InputMaybe<CpvHtCodeMaxOrderByAggregateInput>;
  _min?: InputMaybe<CpvHtCodeMinOrderByAggregateInput>;
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  year?: InputMaybe<SortOrder>;
};

export type CpvHtCodeOrderByWithRelationInput = {
  JobType?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  year?: InputMaybe<SortOrder>;
};

export enum CpvHtCodeScalarFieldEnum {
  JobType = "JobType",
  Code = "code",
  Id = "id",
  Year = "year",
}

export type CpvHtCodeScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<CpvHtCodeScalarWhereWithAggregatesInput>>;
  JobType?: InputMaybe<EnumJobTypeWithAggregatesFilter>;
  NOT?: InputMaybe<Array<CpvHtCodeScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<CpvHtCodeScalarWhereWithAggregatesInput>>;
  code?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  year?: InputMaybe<StringWithAggregatesFilter>;
};

export type CpvHtCodeUncheckedCreateInput = {
  JobType: JobType;
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  year: Scalars["String"]["input"];
};

export type CpvHtCodeUncheckedUpdateInput = {
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  year?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type CpvHtCodeUncheckedUpdateManyInput = {
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  year?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type CpvHtCodeUpdateInput = {
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  year?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type CpvHtCodeUpdateManyMutationInput = {
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  year?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type CpvHtCodeWhereInput = {
  AND?: InputMaybe<Array<CpvHtCodeWhereInput>>;
  JobType?: InputMaybe<EnumJobTypeFilter>;
  NOT?: InputMaybe<Array<CpvHtCodeWhereInput>>;
  OR?: InputMaybe<Array<CpvHtCodeWhereInput>>;
  code?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  year?: InputMaybe<StringFilter>;
};

export type CpvHtCodeWhereUniqueInput = {
  AND?: InputMaybe<Array<CpvHtCodeWhereInput>>;
  JobType?: InputMaybe<EnumJobTypeFilter>;
  NOT?: InputMaybe<Array<CpvHtCodeWhereInput>>;
  OR?: InputMaybe<Array<CpvHtCodeWhereInput>>;
  code?: InputMaybe<StringFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  year?: InputMaybe<StringFilter>;
};

export type CpvProperties = {
  EngagementLetter?: Maybe<EngagementLetter>;
  engagementLetterId?: Maybe<Scalars["String"]["output"]>;
  htCode?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  reviewer: Scalars["String"]["output"];
};

export type CpvPropertiesEngagementLetterArgs = {
  where?: InputMaybe<EngagementLetterWhereInput>;
};

export type CpvPropertiesCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  engagementLetterId: Scalars["Int"]["output"];
  htCode: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  reviewer: Scalars["Int"]["output"];
};

export type CpvPropertiesCountOrderByAggregateInput = {
  engagementLetterId?: InputMaybe<SortOrder>;
  htCode?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  reviewer?: InputMaybe<SortOrder>;
};

export type CpvPropertiesCreateInput = {
  EngagementLetter?: InputMaybe<EngagementLetterCreateNestedOneWithoutCpvPropertiesInput>;
  htCode?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  reviewer: Scalars["String"]["input"];
};

export type CpvPropertiesCreateManyInput = {
  engagementLetterId?: InputMaybe<Scalars["String"]["input"]>;
  htCode?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  reviewer: Scalars["String"]["input"];
};

export type CpvPropertiesCreateNestedOneWithoutEngagementLetterInput = {
  connect?: InputMaybe<CpvPropertiesWhereUniqueInput>;
  connectOrCreate?: InputMaybe<CpvPropertiesCreateOrConnectWithoutEngagementLetterInput>;
  create?: InputMaybe<CpvPropertiesCreateWithoutEngagementLetterInput>;
};

export type CpvPropertiesCreateOrConnectWithoutEngagementLetterInput = {
  create: CpvPropertiesCreateWithoutEngagementLetterInput;
  where: CpvPropertiesWhereUniqueInput;
};

export type CpvPropertiesCreateWithoutEngagementLetterInput = {
  htCode?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  reviewer: Scalars["String"]["input"];
};

export type CpvPropertiesMaxAggregateOutputType = {
  engagementLetterId?: Maybe<Scalars["String"]["output"]>;
  htCode?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  reviewer?: Maybe<Scalars["String"]["output"]>;
};

export type CpvPropertiesMaxOrderByAggregateInput = {
  engagementLetterId?: InputMaybe<SortOrder>;
  htCode?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  reviewer?: InputMaybe<SortOrder>;
};

export type CpvPropertiesMinAggregateOutputType = {
  engagementLetterId?: Maybe<Scalars["String"]["output"]>;
  htCode?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  reviewer?: Maybe<Scalars["String"]["output"]>;
};

export type CpvPropertiesMinOrderByAggregateInput = {
  engagementLetterId?: InputMaybe<SortOrder>;
  htCode?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  reviewer?: InputMaybe<SortOrder>;
};

export type CpvPropertiesNullableRelationFilter = {
  is?: InputMaybe<CpvPropertiesWhereInput>;
  isNot?: InputMaybe<CpvPropertiesWhereInput>;
};

export type CpvPropertiesOrderByWithAggregationInput = {
  _count?: InputMaybe<CpvPropertiesCountOrderByAggregateInput>;
  _max?: InputMaybe<CpvPropertiesMaxOrderByAggregateInput>;
  _min?: InputMaybe<CpvPropertiesMinOrderByAggregateInput>;
  engagementLetterId?: InputMaybe<SortOrderInput>;
  htCode?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  reviewer?: InputMaybe<SortOrder>;
};

export type CpvPropertiesOrderByWithRelationInput = {
  EngagementLetter?: InputMaybe<EngagementLetterOrderByWithRelationInput>;
  engagementLetterId?: InputMaybe<SortOrderInput>;
  htCode?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  reviewer?: InputMaybe<SortOrder>;
};

export enum CpvPropertiesScalarFieldEnum {
  EngagementLetterId = "engagementLetterId",
  HtCode = "htCode",
  Id = "id",
  Reviewer = "reviewer",
}

export type CpvPropertiesScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<CpvPropertiesScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<CpvPropertiesScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<CpvPropertiesScalarWhereWithAggregatesInput>>;
  engagementLetterId?: InputMaybe<StringNullableWithAggregatesFilter>;
  htCode?: InputMaybe<StringNullableWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  reviewer?: InputMaybe<StringWithAggregatesFilter>;
};

export type CpvPropertiesUncheckedCreateInput = {
  engagementLetterId?: InputMaybe<Scalars["String"]["input"]>;
  htCode?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  reviewer: Scalars["String"]["input"];
};

export type CpvPropertiesUncheckedCreateNestedOneWithoutEngagementLetterInput = {
  connect?: InputMaybe<CpvPropertiesWhereUniqueInput>;
  connectOrCreate?: InputMaybe<CpvPropertiesCreateOrConnectWithoutEngagementLetterInput>;
  create?: InputMaybe<CpvPropertiesCreateWithoutEngagementLetterInput>;
};

export type CpvPropertiesUncheckedCreateWithoutEngagementLetterInput = {
  htCode?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  reviewer: Scalars["String"]["input"];
};

export type CpvPropertiesUncheckedUpdateInput = {
  engagementLetterId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  htCode?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  reviewer?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type CpvPropertiesUncheckedUpdateManyInput = {
  engagementLetterId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  htCode?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  reviewer?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type CpvPropertiesUncheckedUpdateOneWithoutEngagementLetterNestedInput = {
  connect?: InputMaybe<CpvPropertiesWhereUniqueInput>;
  connectOrCreate?: InputMaybe<CpvPropertiesCreateOrConnectWithoutEngagementLetterInput>;
  create?: InputMaybe<CpvPropertiesCreateWithoutEngagementLetterInput>;
  delete?: InputMaybe<CpvPropertiesWhereInput>;
  disconnect?: InputMaybe<CpvPropertiesWhereInput>;
  update?: InputMaybe<CpvPropertiesUpdateToOneWithWhereWithoutEngagementLetterInput>;
  upsert?: InputMaybe<CpvPropertiesUpsertWithoutEngagementLetterInput>;
};

export type CpvPropertiesUncheckedUpdateWithoutEngagementLetterInput = {
  htCode?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  reviewer?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type CpvPropertiesUpdateInput = {
  EngagementLetter?: InputMaybe<EngagementLetterUpdateOneWithoutCpvPropertiesNestedInput>;
  htCode?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  reviewer?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type CpvPropertiesUpdateManyMutationInput = {
  htCode?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  reviewer?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type CpvPropertiesUpdateOneWithoutEngagementLetterNestedInput = {
  connect?: InputMaybe<CpvPropertiesWhereUniqueInput>;
  connectOrCreate?: InputMaybe<CpvPropertiesCreateOrConnectWithoutEngagementLetterInput>;
  create?: InputMaybe<CpvPropertiesCreateWithoutEngagementLetterInput>;
  delete?: InputMaybe<CpvPropertiesWhereInput>;
  disconnect?: InputMaybe<CpvPropertiesWhereInput>;
  update?: InputMaybe<CpvPropertiesUpdateToOneWithWhereWithoutEngagementLetterInput>;
  upsert?: InputMaybe<CpvPropertiesUpsertWithoutEngagementLetterInput>;
};

export type CpvPropertiesUpdateToOneWithWhereWithoutEngagementLetterInput = {
  data: CpvPropertiesUpdateWithoutEngagementLetterInput;
  where?: InputMaybe<CpvPropertiesWhereInput>;
};

export type CpvPropertiesUpdateWithoutEngagementLetterInput = {
  htCode?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  reviewer?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type CpvPropertiesUpsertWithoutEngagementLetterInput = {
  create: CpvPropertiesCreateWithoutEngagementLetterInput;
  update: CpvPropertiesUpdateWithoutEngagementLetterInput;
  where?: InputMaybe<CpvPropertiesWhereInput>;
};

export type CpvPropertiesWhereInput = {
  AND?: InputMaybe<Array<CpvPropertiesWhereInput>>;
  EngagementLetter?: InputMaybe<EngagementLetterNullableRelationFilter>;
  NOT?: InputMaybe<Array<CpvPropertiesWhereInput>>;
  OR?: InputMaybe<Array<CpvPropertiesWhereInput>>;
  engagementLetterId?: InputMaybe<StringNullableFilter>;
  htCode?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<StringFilter>;
  reviewer?: InputMaybe<StringFilter>;
};

export type CpvPropertiesWhereUniqueInput = {
  AND?: InputMaybe<Array<CpvPropertiesWhereInput>>;
  EngagementLetter?: InputMaybe<EngagementLetterNullableRelationFilter>;
  NOT?: InputMaybe<Array<CpvPropertiesWhereInput>>;
  OR?: InputMaybe<Array<CpvPropertiesWhereInput>>;
  engagementLetterId?: InputMaybe<Scalars["String"]["input"]>;
  htCode?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  reviewer?: InputMaybe<StringFilter>;
};

export enum Currency {
  Cny = "CNY",
  Eur = "EUR",
  Hkd = "HKD",
  Rmb = "RMB",
  Usd = "USD",
}

export type DateTimeFieldUpdateOperationsInput = {
  set?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type DateTimeFilter = {
  equals?: InputMaybe<Scalars["DateTime"]["input"]>;
  gt?: InputMaybe<Scalars["DateTime"]["input"]>;
  gte?: InputMaybe<Scalars["DateTime"]["input"]>;
  in?: InputMaybe<Array<Scalars["DateTime"]["input"]>>;
  lt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lte?: InputMaybe<Scalars["DateTime"]["input"]>;
  not?: InputMaybe<NestedDateTimeFilter>;
  notIn?: InputMaybe<Array<Scalars["DateTime"]["input"]>>;
};

export type DateTimeNullableFilter = {
  equals?: InputMaybe<Scalars["DateTime"]["input"]>;
  gt?: InputMaybe<Scalars["DateTime"]["input"]>;
  gte?: InputMaybe<Scalars["DateTime"]["input"]>;
  in?: InputMaybe<Array<Scalars["DateTime"]["input"]>>;
  lt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lte?: InputMaybe<Scalars["DateTime"]["input"]>;
  not?: InputMaybe<NestedDateTimeNullableFilter>;
  notIn?: InputMaybe<Array<Scalars["DateTime"]["input"]>>;
};

export type DateTimeNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedDateTimeNullableFilter>;
  _min?: InputMaybe<NestedDateTimeNullableFilter>;
  equals?: InputMaybe<Scalars["DateTime"]["input"]>;
  gt?: InputMaybe<Scalars["DateTime"]["input"]>;
  gte?: InputMaybe<Scalars["DateTime"]["input"]>;
  in?: InputMaybe<Array<Scalars["DateTime"]["input"]>>;
  lt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lte?: InputMaybe<Scalars["DateTime"]["input"]>;
  not?: InputMaybe<NestedDateTimeNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Scalars["DateTime"]["input"]>>;
};

export type DateTimeWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedDateTimeFilter>;
  _min?: InputMaybe<NestedDateTimeFilter>;
  equals?: InputMaybe<Scalars["DateTime"]["input"]>;
  gt?: InputMaybe<Scalars["DateTime"]["input"]>;
  gte?: InputMaybe<Scalars["DateTime"]["input"]>;
  in?: InputMaybe<Array<Scalars["DateTime"]["input"]>>;
  lt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lte?: InputMaybe<Scalars["DateTime"]["input"]>;
  not?: InputMaybe<NestedDateTimeWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Scalars["DateTime"]["input"]>>;
};

export type Doc = {
  filename: Scalars["String"]["output"];
  id: Scalars["ID"]["output"];
};

export type EngagementLetter = {
  ApprovedBy?: Maybe<Member>;
  City: City;
  Client?: Maybe<Client>;
  Comments: Array<EngagementLetterComment>;
  CpvProperties?: Maybe<CpvProperties>;
  Event?: Maybe<Event>;
  Fee?: Maybe<Fee>;
  FileList: Array<File>;
  FileStatus: FileStatus;
  JobType: JobType;
  MIC?: Maybe<Member>;
  MailStatus: MailStatus;
  Members: Array<Member>;
  Purposes: Array<PurposesMapping>;
  Status?: Maybe<EngagementLetterStatus>;
  _count: EngagementLetterCountOutputType;
  approvedAt?: Maybe<Scalars["DateTime"]["output"]>;
  approverId?: Maybe<Scalars["String"]["output"]>;
  calendarEvent: Scalars["Boolean"]["output"];
  code: Scalars["String"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  createdBy?: Maybe<Scalars["String"]["output"]>;
  date: Scalars["DateTime"]["output"];
  elRefCodeOnly: Scalars["Boolean"]["output"];
  eventId?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  isMbp: Scalars["Boolean"]["output"];
  micId?: Maybe<Scalars["String"]["output"]>;
  name: Scalars["String"]["output"];
  numberOfWeek?: Maybe<Scalars["Float"]["output"]>;
  remark?: Maybe<Scalars["String"]["output"]>;
  scopesAndPurposesTags: Array<Scalars["String"]["output"]>;
  staff: Array<Scalars["String"]["output"]>;
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy?: Maybe<Scalars["String"]["output"]>;
  valuationDate?: Maybe<Scalars["DateTime"]["output"]>;
};

export type EngagementLetterApprovedByArgs = {
  where?: InputMaybe<MemberWhereInput>;
};

export type EngagementLetterClientArgs = {
  where?: InputMaybe<ClientWhereInput>;
};

export type EngagementLetterCommentsArgs = {
  cursor?: InputMaybe<EngagementLetterCommentWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<EngagementLetterCommentScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<EngagementLetterCommentOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<EngagementLetterCommentWhereInput>;
};

export type EngagementLetterCpvPropertiesArgs = {
  where?: InputMaybe<CpvPropertiesWhereInput>;
};

export type EngagementLetterEventArgs = {
  where?: InputMaybe<EventWhereInput>;
};

export type EngagementLetterFeeArgs = {
  where?: InputMaybe<FeeWhereInput>;
};

export type EngagementLetterFileListArgs = {
  cursor?: InputMaybe<FileWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<FileScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<FileOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<FileWhereInput>;
};

export type EngagementLetterMicArgs = {
  where?: InputMaybe<MemberWhereInput>;
};

export type EngagementLetterMembersArgs = {
  cursor?: InputMaybe<MemberWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<MemberScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<MemberOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<MemberWhereInput>;
};

export type EngagementLetterPurposesArgs = {
  cursor?: InputMaybe<PurposesMappingWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<PurposesMappingScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<PurposesMappingOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<PurposesMappingWhereInput>;
};

export type EngagementLetterAvgAggregateOutputType = {
  numberOfWeek?: Maybe<Scalars["Float"]["output"]>;
};

export type EngagementLetterAvgOrderByAggregateInput = {
  numberOfWeek?: InputMaybe<SortOrder>;
};

export type EngagementLetterComment = {
  Author: Member;
  EngagementLetter: EngagementLetter;
  authorEmail: Scalars["String"]["output"];
  content: Scalars["String"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  engagementLetterId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
};

export type EngagementLetterCommentCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  authorEmail: Scalars["Int"]["output"];
  content: Scalars["Int"]["output"];
  createdAt: Scalars["Int"]["output"];
  engagementLetterId: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
};

export type EngagementLetterCommentCountOrderByAggregateInput = {
  authorEmail?: InputMaybe<SortOrder>;
  content?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export type EngagementLetterCommentCreateInput = {
  Author: MemberCreateNestedOneWithoutCommentsInput;
  EngagementLetter: EngagementLetterCreateNestedOneWithoutCommentsInput;
  content: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type EngagementLetterCommentCreateManyAuthorInput = {
  content: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  engagementLetterId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type EngagementLetterCommentCreateManyAuthorInputEnvelope = {
  data: Array<EngagementLetterCommentCreateManyAuthorInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type EngagementLetterCommentCreateManyEngagementLetterInput = {
  authorEmail: Scalars["String"]["input"];
  content: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type EngagementLetterCommentCreateManyEngagementLetterInputEnvelope = {
  data: Array<EngagementLetterCommentCreateManyEngagementLetterInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type EngagementLetterCommentCreateManyInput = {
  authorEmail: Scalars["String"]["input"];
  content: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  engagementLetterId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type EngagementLetterCommentCreateNestedManyWithoutAuthorInput = {
  connect?: InputMaybe<Array<EngagementLetterCommentWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<EngagementLetterCommentCreateOrConnectWithoutAuthorInput>>;
  create?: InputMaybe<Array<EngagementLetterCommentCreateWithoutAuthorInput>>;
  createMany?: InputMaybe<EngagementLetterCommentCreateManyAuthorInputEnvelope>;
};

export type EngagementLetterCommentCreateNestedManyWithoutEngagementLetterInput = {
  connect?: InputMaybe<Array<EngagementLetterCommentWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<
    Array<EngagementLetterCommentCreateOrConnectWithoutEngagementLetterInput>
  >;
  create?: InputMaybe<Array<EngagementLetterCommentCreateWithoutEngagementLetterInput>>;
  createMany?: InputMaybe<EngagementLetterCommentCreateManyEngagementLetterInputEnvelope>;
};

export type EngagementLetterCommentCreateOrConnectWithoutAuthorInput = {
  create: EngagementLetterCommentCreateWithoutAuthorInput;
  where: EngagementLetterCommentWhereUniqueInput;
};

export type EngagementLetterCommentCreateOrConnectWithoutEngagementLetterInput = {
  create: EngagementLetterCommentCreateWithoutEngagementLetterInput;
  where: EngagementLetterCommentWhereUniqueInput;
};

export type EngagementLetterCommentCreateWithoutAuthorInput = {
  EngagementLetter: EngagementLetterCreateNestedOneWithoutCommentsInput;
  content: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type EngagementLetterCommentCreateWithoutEngagementLetterInput = {
  Author: MemberCreateNestedOneWithoutCommentsInput;
  content: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type EngagementLetterCommentListRelationFilter = {
  every?: InputMaybe<EngagementLetterCommentWhereInput>;
  none?: InputMaybe<EngagementLetterCommentWhereInput>;
  some?: InputMaybe<EngagementLetterCommentWhereInput>;
};

export type EngagementLetterCommentMaxAggregateOutputType = {
  authorEmail?: Maybe<Scalars["String"]["output"]>;
  content?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  engagementLetterId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
};

export type EngagementLetterCommentMaxOrderByAggregateInput = {
  authorEmail?: InputMaybe<SortOrder>;
  content?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export type EngagementLetterCommentMinAggregateOutputType = {
  authorEmail?: Maybe<Scalars["String"]["output"]>;
  content?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  engagementLetterId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
};

export type EngagementLetterCommentMinOrderByAggregateInput = {
  authorEmail?: InputMaybe<SortOrder>;
  content?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export type EngagementLetterCommentOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type EngagementLetterCommentOrderByWithAggregationInput = {
  _count?: InputMaybe<EngagementLetterCommentCountOrderByAggregateInput>;
  _max?: InputMaybe<EngagementLetterCommentMaxOrderByAggregateInput>;
  _min?: InputMaybe<EngagementLetterCommentMinOrderByAggregateInput>;
  authorEmail?: InputMaybe<SortOrder>;
  content?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export type EngagementLetterCommentOrderByWithRelationInput = {
  Author?: InputMaybe<MemberOrderByWithRelationInput>;
  EngagementLetter?: InputMaybe<EngagementLetterOrderByWithRelationInput>;
  authorEmail?: InputMaybe<SortOrder>;
  content?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export enum EngagementLetterCommentScalarFieldEnum {
  AuthorEmail = "authorEmail",
  Content = "content",
  CreatedAt = "createdAt",
  EngagementLetterId = "engagementLetterId",
  Id = "id",
}

export type EngagementLetterCommentScalarWhereInput = {
  AND?: InputMaybe<Array<EngagementLetterCommentScalarWhereInput>>;
  NOT?: InputMaybe<Array<EngagementLetterCommentScalarWhereInput>>;
  OR?: InputMaybe<Array<EngagementLetterCommentScalarWhereInput>>;
  authorEmail?: InputMaybe<StringFilter>;
  content?: InputMaybe<StringFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  engagementLetterId?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
};

export type EngagementLetterCommentScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<EngagementLetterCommentScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<EngagementLetterCommentScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<EngagementLetterCommentScalarWhereWithAggregatesInput>>;
  authorEmail?: InputMaybe<StringWithAggregatesFilter>;
  content?: InputMaybe<StringWithAggregatesFilter>;
  createdAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  engagementLetterId?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
};

export type EngagementLetterCommentUncheckedCreateInput = {
  authorEmail: Scalars["String"]["input"];
  content: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  engagementLetterId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type EngagementLetterCommentUncheckedCreateNestedManyWithoutAuthorInput = {
  connect?: InputMaybe<Array<EngagementLetterCommentWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<EngagementLetterCommentCreateOrConnectWithoutAuthorInput>>;
  create?: InputMaybe<Array<EngagementLetterCommentCreateWithoutAuthorInput>>;
  createMany?: InputMaybe<EngagementLetterCommentCreateManyAuthorInputEnvelope>;
};

export type EngagementLetterCommentUncheckedCreateNestedManyWithoutEngagementLetterInput = {
  connect?: InputMaybe<Array<EngagementLetterCommentWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<
    Array<EngagementLetterCommentCreateOrConnectWithoutEngagementLetterInput>
  >;
  create?: InputMaybe<Array<EngagementLetterCommentCreateWithoutEngagementLetterInput>>;
  createMany?: InputMaybe<EngagementLetterCommentCreateManyEngagementLetterInputEnvelope>;
};

export type EngagementLetterCommentUncheckedCreateWithoutAuthorInput = {
  content: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  engagementLetterId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type EngagementLetterCommentUncheckedCreateWithoutEngagementLetterInput = {
  authorEmail: Scalars["String"]["input"];
  content: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type EngagementLetterCommentUncheckedUpdateInput = {
  authorEmail?: InputMaybe<StringFieldUpdateOperationsInput>;
  content?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  engagementLetterId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type EngagementLetterCommentUncheckedUpdateManyInput = {
  authorEmail?: InputMaybe<StringFieldUpdateOperationsInput>;
  content?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  engagementLetterId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type EngagementLetterCommentUncheckedUpdateManyWithoutAuthorInput = {
  content?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  engagementLetterId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type EngagementLetterCommentUncheckedUpdateManyWithoutAuthorNestedInput = {
  connect?: InputMaybe<Array<EngagementLetterCommentWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<EngagementLetterCommentCreateOrConnectWithoutAuthorInput>>;
  create?: InputMaybe<Array<EngagementLetterCommentCreateWithoutAuthorInput>>;
  createMany?: InputMaybe<EngagementLetterCommentCreateManyAuthorInputEnvelope>;
  delete?: InputMaybe<Array<EngagementLetterCommentWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<EngagementLetterCommentScalarWhereInput>>;
  disconnect?: InputMaybe<Array<EngagementLetterCommentWhereUniqueInput>>;
  set?: InputMaybe<Array<EngagementLetterCommentWhereUniqueInput>>;
  update?: InputMaybe<Array<EngagementLetterCommentUpdateWithWhereUniqueWithoutAuthorInput>>;
  updateMany?: InputMaybe<Array<EngagementLetterCommentUpdateManyWithWhereWithoutAuthorInput>>;
  upsert?: InputMaybe<Array<EngagementLetterCommentUpsertWithWhereUniqueWithoutAuthorInput>>;
};

export type EngagementLetterCommentUncheckedUpdateManyWithoutEngagementLetterInput = {
  authorEmail?: InputMaybe<StringFieldUpdateOperationsInput>;
  content?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type EngagementLetterCommentUncheckedUpdateManyWithoutEngagementLetterNestedInput = {
  connect?: InputMaybe<Array<EngagementLetterCommentWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<
    Array<EngagementLetterCommentCreateOrConnectWithoutEngagementLetterInput>
  >;
  create?: InputMaybe<Array<EngagementLetterCommentCreateWithoutEngagementLetterInput>>;
  createMany?: InputMaybe<EngagementLetterCommentCreateManyEngagementLetterInputEnvelope>;
  delete?: InputMaybe<Array<EngagementLetterCommentWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<EngagementLetterCommentScalarWhereInput>>;
  disconnect?: InputMaybe<Array<EngagementLetterCommentWhereUniqueInput>>;
  set?: InputMaybe<Array<EngagementLetterCommentWhereUniqueInput>>;
  update?: InputMaybe<
    Array<EngagementLetterCommentUpdateWithWhereUniqueWithoutEngagementLetterInput>
  >;
  updateMany?: InputMaybe<
    Array<EngagementLetterCommentUpdateManyWithWhereWithoutEngagementLetterInput>
  >;
  upsert?: InputMaybe<
    Array<EngagementLetterCommentUpsertWithWhereUniqueWithoutEngagementLetterInput>
  >;
};

export type EngagementLetterCommentUncheckedUpdateWithoutAuthorInput = {
  content?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  engagementLetterId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type EngagementLetterCommentUncheckedUpdateWithoutEngagementLetterInput = {
  authorEmail?: InputMaybe<StringFieldUpdateOperationsInput>;
  content?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type EngagementLetterCommentUpdateInput = {
  Author?: InputMaybe<MemberUpdateOneRequiredWithoutCommentsNestedInput>;
  EngagementLetter?: InputMaybe<EngagementLetterUpdateOneRequiredWithoutCommentsNestedInput>;
  content?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type EngagementLetterCommentUpdateManyMutationInput = {
  content?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type EngagementLetterCommentUpdateManyWithWhereWithoutAuthorInput = {
  data: EngagementLetterCommentUpdateManyMutationInput;
  where: EngagementLetterCommentScalarWhereInput;
};

export type EngagementLetterCommentUpdateManyWithWhereWithoutEngagementLetterInput = {
  data: EngagementLetterCommentUpdateManyMutationInput;
  where: EngagementLetterCommentScalarWhereInput;
};

export type EngagementLetterCommentUpdateManyWithoutAuthorNestedInput = {
  connect?: InputMaybe<Array<EngagementLetterCommentWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<EngagementLetterCommentCreateOrConnectWithoutAuthorInput>>;
  create?: InputMaybe<Array<EngagementLetterCommentCreateWithoutAuthorInput>>;
  createMany?: InputMaybe<EngagementLetterCommentCreateManyAuthorInputEnvelope>;
  delete?: InputMaybe<Array<EngagementLetterCommentWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<EngagementLetterCommentScalarWhereInput>>;
  disconnect?: InputMaybe<Array<EngagementLetterCommentWhereUniqueInput>>;
  set?: InputMaybe<Array<EngagementLetterCommentWhereUniqueInput>>;
  update?: InputMaybe<Array<EngagementLetterCommentUpdateWithWhereUniqueWithoutAuthorInput>>;
  updateMany?: InputMaybe<Array<EngagementLetterCommentUpdateManyWithWhereWithoutAuthorInput>>;
  upsert?: InputMaybe<Array<EngagementLetterCommentUpsertWithWhereUniqueWithoutAuthorInput>>;
};

export type EngagementLetterCommentUpdateManyWithoutEngagementLetterNestedInput = {
  connect?: InputMaybe<Array<EngagementLetterCommentWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<
    Array<EngagementLetterCommentCreateOrConnectWithoutEngagementLetterInput>
  >;
  create?: InputMaybe<Array<EngagementLetterCommentCreateWithoutEngagementLetterInput>>;
  createMany?: InputMaybe<EngagementLetterCommentCreateManyEngagementLetterInputEnvelope>;
  delete?: InputMaybe<Array<EngagementLetterCommentWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<EngagementLetterCommentScalarWhereInput>>;
  disconnect?: InputMaybe<Array<EngagementLetterCommentWhereUniqueInput>>;
  set?: InputMaybe<Array<EngagementLetterCommentWhereUniqueInput>>;
  update?: InputMaybe<
    Array<EngagementLetterCommentUpdateWithWhereUniqueWithoutEngagementLetterInput>
  >;
  updateMany?: InputMaybe<
    Array<EngagementLetterCommentUpdateManyWithWhereWithoutEngagementLetterInput>
  >;
  upsert?: InputMaybe<
    Array<EngagementLetterCommentUpsertWithWhereUniqueWithoutEngagementLetterInput>
  >;
};

export type EngagementLetterCommentUpdateWithWhereUniqueWithoutAuthorInput = {
  data: EngagementLetterCommentUpdateWithoutAuthorInput;
  where: EngagementLetterCommentWhereUniqueInput;
};

export type EngagementLetterCommentUpdateWithWhereUniqueWithoutEngagementLetterInput = {
  data: EngagementLetterCommentUpdateWithoutEngagementLetterInput;
  where: EngagementLetterCommentWhereUniqueInput;
};

export type EngagementLetterCommentUpdateWithoutAuthorInput = {
  EngagementLetter?: InputMaybe<EngagementLetterUpdateOneRequiredWithoutCommentsNestedInput>;
  content?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type EngagementLetterCommentUpdateWithoutEngagementLetterInput = {
  Author?: InputMaybe<MemberUpdateOneRequiredWithoutCommentsNestedInput>;
  content?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type EngagementLetterCommentUpsertWithWhereUniqueWithoutAuthorInput = {
  create: EngagementLetterCommentCreateWithoutAuthorInput;
  update: EngagementLetterCommentUpdateWithoutAuthorInput;
  where: EngagementLetterCommentWhereUniqueInput;
};

export type EngagementLetterCommentUpsertWithWhereUniqueWithoutEngagementLetterInput = {
  create: EngagementLetterCommentCreateWithoutEngagementLetterInput;
  update: EngagementLetterCommentUpdateWithoutEngagementLetterInput;
  where: EngagementLetterCommentWhereUniqueInput;
};

export type EngagementLetterCommentWhereInput = {
  AND?: InputMaybe<Array<EngagementLetterCommentWhereInput>>;
  Author?: InputMaybe<MemberRelationFilter>;
  EngagementLetter?: InputMaybe<EngagementLetterRelationFilter>;
  NOT?: InputMaybe<Array<EngagementLetterCommentWhereInput>>;
  OR?: InputMaybe<Array<EngagementLetterCommentWhereInput>>;
  authorEmail?: InputMaybe<StringFilter>;
  content?: InputMaybe<StringFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  engagementLetterId?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
};

export type EngagementLetterCommentWhereUniqueInput = {
  AND?: InputMaybe<Array<EngagementLetterCommentWhereInput>>;
  Author?: InputMaybe<MemberRelationFilter>;
  EngagementLetter?: InputMaybe<EngagementLetterRelationFilter>;
  NOT?: InputMaybe<Array<EngagementLetterCommentWhereInput>>;
  OR?: InputMaybe<Array<EngagementLetterCommentWhereInput>>;
  authorEmail?: InputMaybe<StringFilter>;
  content?: InputMaybe<StringFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  engagementLetterId?: InputMaybe<StringFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type EngagementLetterCountAggregateOutputType = {
  City: Scalars["Int"]["output"];
  FileStatus: Scalars["Int"]["output"];
  JobType: Scalars["Int"]["output"];
  MailStatus: Scalars["Int"]["output"];
  Status: Scalars["Int"]["output"];
  _all: Scalars["Int"]["output"];
  approvedAt: Scalars["Int"]["output"];
  approverId: Scalars["Int"]["output"];
  calendarEvent: Scalars["Int"]["output"];
  code: Scalars["Int"]["output"];
  createdAt: Scalars["Int"]["output"];
  createdBy: Scalars["Int"]["output"];
  date: Scalars["Int"]["output"];
  elRefCodeOnly: Scalars["Int"]["output"];
  eventId: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  isMbp: Scalars["Int"]["output"];
  micId: Scalars["Int"]["output"];
  name: Scalars["Int"]["output"];
  numberOfWeek: Scalars["Int"]["output"];
  remark: Scalars["Int"]["output"];
  scopesAndPurposesTags: Scalars["Int"]["output"];
  staff: Scalars["Int"]["output"];
  updatedAt: Scalars["Int"]["output"];
  updatedBy: Scalars["Int"]["output"];
  valuationDate: Scalars["Int"]["output"];
};

export type EngagementLetterCountOrderByAggregateInput = {
  City?: InputMaybe<SortOrder>;
  FileStatus?: InputMaybe<SortOrder>;
  JobType?: InputMaybe<SortOrder>;
  MailStatus?: InputMaybe<SortOrder>;
  Status?: InputMaybe<SortOrder>;
  approvedAt?: InputMaybe<SortOrder>;
  approverId?: InputMaybe<SortOrder>;
  calendarEvent?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  date?: InputMaybe<SortOrder>;
  elRefCodeOnly?: InputMaybe<SortOrder>;
  eventId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  isMbp?: InputMaybe<SortOrder>;
  micId?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  numberOfWeek?: InputMaybe<SortOrder>;
  remark?: InputMaybe<SortOrder>;
  scopesAndPurposesTags?: InputMaybe<SortOrder>;
  staff?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
  valuationDate?: InputMaybe<SortOrder>;
};

export type EngagementLetterCountOutputType = {
  Comments: Scalars["Int"]["output"];
  FileList: Scalars["Int"]["output"];
  Members: Scalars["Int"]["output"];
  Purposes: Scalars["Int"]["output"];
};

export type EngagementLetterCreateInput = {
  ApprovedBy?: InputMaybe<MemberCreateNestedOneWithoutApprovedEngagementLettersInput>;
  City: City;
  Client?: InputMaybe<ClientCreateNestedOneWithoutEngagementLetterInput>;
  Comments?: InputMaybe<EngagementLetterCommentCreateNestedManyWithoutEngagementLetterInput>;
  CpvProperties?: InputMaybe<CpvPropertiesCreateNestedOneWithoutEngagementLetterInput>;
  Event?: InputMaybe<EventCreateNestedOneWithoutEngagementLetterInput>;
  Fee?: InputMaybe<FeeCreateNestedOneWithoutEngagementLetterInput>;
  FileList?: InputMaybe<FileCreateNestedManyWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MIC?: InputMaybe<MemberCreateNestedOneWithoutEngagementLettersAsMicInput>;
  MailStatus?: InputMaybe<MailStatus>;
  Members?: InputMaybe<MemberCreateNestedManyWithoutEngagementLettersAsMemberInput>;
  Purposes?: InputMaybe<PurposesMappingCreateNestedManyWithoutEngagementLetterInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterCreateManyApprovedByInput = {
  City: City;
  FileStatus: FileStatus;
  JobType: JobType;
  MailStatus?: InputMaybe<MailStatus>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  eventId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  micId?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterCreateManyApprovedByInputEnvelope = {
  data: Array<EngagementLetterCreateManyApprovedByInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type EngagementLetterCreateManyInput = {
  City: City;
  FileStatus: FileStatus;
  JobType: JobType;
  MailStatus?: InputMaybe<MailStatus>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approverId?: InputMaybe<Scalars["String"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  eventId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  micId?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterCreateManyMicInput = {
  City: City;
  FileStatus: FileStatus;
  JobType: JobType;
  MailStatus?: InputMaybe<MailStatus>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approverId?: InputMaybe<Scalars["String"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  eventId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterCreateManyMicInputEnvelope = {
  data: Array<EngagementLetterCreateManyMicInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type EngagementLetterCreateNestedManyWithoutApprovedByInput = {
  connect?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<EngagementLetterCreateOrConnectWithoutApprovedByInput>>;
  create?: InputMaybe<Array<EngagementLetterCreateWithoutApprovedByInput>>;
  createMany?: InputMaybe<EngagementLetterCreateManyApprovedByInputEnvelope>;
};

export type EngagementLetterCreateNestedManyWithoutMicInput = {
  connect?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<EngagementLetterCreateOrConnectWithoutMicInput>>;
  create?: InputMaybe<Array<EngagementLetterCreateWithoutMicInput>>;
  createMany?: InputMaybe<EngagementLetterCreateManyMicInputEnvelope>;
};

export type EngagementLetterCreateNestedManyWithoutMembersInput = {
  connect?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<EngagementLetterCreateOrConnectWithoutMembersInput>>;
  create?: InputMaybe<Array<EngagementLetterCreateWithoutMembersInput>>;
};

export type EngagementLetterCreateNestedOneWithoutClientInput = {
  connect?: InputMaybe<EngagementLetterWhereUniqueInput>;
  connectOrCreate?: InputMaybe<EngagementLetterCreateOrConnectWithoutClientInput>;
  create?: InputMaybe<EngagementLetterCreateWithoutClientInput>;
};

export type EngagementLetterCreateNestedOneWithoutCommentsInput = {
  connect?: InputMaybe<EngagementLetterWhereUniqueInput>;
  connectOrCreate?: InputMaybe<EngagementLetterCreateOrConnectWithoutCommentsInput>;
  create?: InputMaybe<EngagementLetterCreateWithoutCommentsInput>;
};

export type EngagementLetterCreateNestedOneWithoutCpvPropertiesInput = {
  connect?: InputMaybe<EngagementLetterWhereUniqueInput>;
  connectOrCreate?: InputMaybe<EngagementLetterCreateOrConnectWithoutCpvPropertiesInput>;
  create?: InputMaybe<EngagementLetterCreateWithoutCpvPropertiesInput>;
};

export type EngagementLetterCreateNestedOneWithoutEventInput = {
  connect?: InputMaybe<EngagementLetterWhereUniqueInput>;
  connectOrCreate?: InputMaybe<EngagementLetterCreateOrConnectWithoutEventInput>;
  create?: InputMaybe<EngagementLetterCreateWithoutEventInput>;
};

export type EngagementLetterCreateNestedOneWithoutFeeInput = {
  connect?: InputMaybe<EngagementLetterWhereUniqueInput>;
  connectOrCreate?: InputMaybe<EngagementLetterCreateOrConnectWithoutFeeInput>;
  create?: InputMaybe<EngagementLetterCreateWithoutFeeInput>;
};

export type EngagementLetterCreateNestedOneWithoutFileListInput = {
  connect?: InputMaybe<EngagementLetterWhereUniqueInput>;
  connectOrCreate?: InputMaybe<EngagementLetterCreateOrConnectWithoutFileListInput>;
  create?: InputMaybe<EngagementLetterCreateWithoutFileListInput>;
};

export type EngagementLetterCreateNestedOneWithoutPurposesInput = {
  connect?: InputMaybe<EngagementLetterWhereUniqueInput>;
  connectOrCreate?: InputMaybe<EngagementLetterCreateOrConnectWithoutPurposesInput>;
  create?: InputMaybe<EngagementLetterCreateWithoutPurposesInput>;
};

export type EngagementLetterCreateOrConnectWithoutApprovedByInput = {
  create: EngagementLetterCreateWithoutApprovedByInput;
  where: EngagementLetterWhereUniqueInput;
};

export type EngagementLetterCreateOrConnectWithoutClientInput = {
  create: EngagementLetterCreateWithoutClientInput;
  where: EngagementLetterWhereUniqueInput;
};

export type EngagementLetterCreateOrConnectWithoutCommentsInput = {
  create: EngagementLetterCreateWithoutCommentsInput;
  where: EngagementLetterWhereUniqueInput;
};

export type EngagementLetterCreateOrConnectWithoutCpvPropertiesInput = {
  create: EngagementLetterCreateWithoutCpvPropertiesInput;
  where: EngagementLetterWhereUniqueInput;
};

export type EngagementLetterCreateOrConnectWithoutEventInput = {
  create: EngagementLetterCreateWithoutEventInput;
  where: EngagementLetterWhereUniqueInput;
};

export type EngagementLetterCreateOrConnectWithoutFeeInput = {
  create: EngagementLetterCreateWithoutFeeInput;
  where: EngagementLetterWhereUniqueInput;
};

export type EngagementLetterCreateOrConnectWithoutFileListInput = {
  create: EngagementLetterCreateWithoutFileListInput;
  where: EngagementLetterWhereUniqueInput;
};

export type EngagementLetterCreateOrConnectWithoutMicInput = {
  create: EngagementLetterCreateWithoutMicInput;
  where: EngagementLetterWhereUniqueInput;
};

export type EngagementLetterCreateOrConnectWithoutMembersInput = {
  create: EngagementLetterCreateWithoutMembersInput;
  where: EngagementLetterWhereUniqueInput;
};

export type EngagementLetterCreateOrConnectWithoutPurposesInput = {
  create: EngagementLetterCreateWithoutPurposesInput;
  where: EngagementLetterWhereUniqueInput;
};

export type EngagementLetterCreateWithoutApprovedByInput = {
  City: City;
  Client?: InputMaybe<ClientCreateNestedOneWithoutEngagementLetterInput>;
  Comments?: InputMaybe<EngagementLetterCommentCreateNestedManyWithoutEngagementLetterInput>;
  CpvProperties?: InputMaybe<CpvPropertiesCreateNestedOneWithoutEngagementLetterInput>;
  Event?: InputMaybe<EventCreateNestedOneWithoutEngagementLetterInput>;
  Fee?: InputMaybe<FeeCreateNestedOneWithoutEngagementLetterInput>;
  FileList?: InputMaybe<FileCreateNestedManyWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MIC?: InputMaybe<MemberCreateNestedOneWithoutEngagementLettersAsMicInput>;
  MailStatus?: InputMaybe<MailStatus>;
  Members?: InputMaybe<MemberCreateNestedManyWithoutEngagementLettersAsMemberInput>;
  Purposes?: InputMaybe<PurposesMappingCreateNestedManyWithoutEngagementLetterInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterCreateWithoutClientInput = {
  ApprovedBy?: InputMaybe<MemberCreateNestedOneWithoutApprovedEngagementLettersInput>;
  City: City;
  Comments?: InputMaybe<EngagementLetterCommentCreateNestedManyWithoutEngagementLetterInput>;
  CpvProperties?: InputMaybe<CpvPropertiesCreateNestedOneWithoutEngagementLetterInput>;
  Event?: InputMaybe<EventCreateNestedOneWithoutEngagementLetterInput>;
  Fee?: InputMaybe<FeeCreateNestedOneWithoutEngagementLetterInput>;
  FileList?: InputMaybe<FileCreateNestedManyWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MIC?: InputMaybe<MemberCreateNestedOneWithoutEngagementLettersAsMicInput>;
  MailStatus?: InputMaybe<MailStatus>;
  Members?: InputMaybe<MemberCreateNestedManyWithoutEngagementLettersAsMemberInput>;
  Purposes?: InputMaybe<PurposesMappingCreateNestedManyWithoutEngagementLetterInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterCreateWithoutCommentsInput = {
  ApprovedBy?: InputMaybe<MemberCreateNestedOneWithoutApprovedEngagementLettersInput>;
  City: City;
  Client?: InputMaybe<ClientCreateNestedOneWithoutEngagementLetterInput>;
  CpvProperties?: InputMaybe<CpvPropertiesCreateNestedOneWithoutEngagementLetterInput>;
  Event?: InputMaybe<EventCreateNestedOneWithoutEngagementLetterInput>;
  Fee?: InputMaybe<FeeCreateNestedOneWithoutEngagementLetterInput>;
  FileList?: InputMaybe<FileCreateNestedManyWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MIC?: InputMaybe<MemberCreateNestedOneWithoutEngagementLettersAsMicInput>;
  MailStatus?: InputMaybe<MailStatus>;
  Members?: InputMaybe<MemberCreateNestedManyWithoutEngagementLettersAsMemberInput>;
  Purposes?: InputMaybe<PurposesMappingCreateNestedManyWithoutEngagementLetterInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterCreateWithoutCpvPropertiesInput = {
  ApprovedBy?: InputMaybe<MemberCreateNestedOneWithoutApprovedEngagementLettersInput>;
  City: City;
  Client?: InputMaybe<ClientCreateNestedOneWithoutEngagementLetterInput>;
  Comments?: InputMaybe<EngagementLetterCommentCreateNestedManyWithoutEngagementLetterInput>;
  Event?: InputMaybe<EventCreateNestedOneWithoutEngagementLetterInput>;
  Fee?: InputMaybe<FeeCreateNestedOneWithoutEngagementLetterInput>;
  FileList?: InputMaybe<FileCreateNestedManyWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MIC?: InputMaybe<MemberCreateNestedOneWithoutEngagementLettersAsMicInput>;
  MailStatus?: InputMaybe<MailStatus>;
  Members?: InputMaybe<MemberCreateNestedManyWithoutEngagementLettersAsMemberInput>;
  Purposes?: InputMaybe<PurposesMappingCreateNestedManyWithoutEngagementLetterInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterCreateWithoutEventInput = {
  ApprovedBy?: InputMaybe<MemberCreateNestedOneWithoutApprovedEngagementLettersInput>;
  City: City;
  Client?: InputMaybe<ClientCreateNestedOneWithoutEngagementLetterInput>;
  Comments?: InputMaybe<EngagementLetterCommentCreateNestedManyWithoutEngagementLetterInput>;
  CpvProperties?: InputMaybe<CpvPropertiesCreateNestedOneWithoutEngagementLetterInput>;
  Fee?: InputMaybe<FeeCreateNestedOneWithoutEngagementLetterInput>;
  FileList?: InputMaybe<FileCreateNestedManyWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MIC?: InputMaybe<MemberCreateNestedOneWithoutEngagementLettersAsMicInput>;
  MailStatus?: InputMaybe<MailStatus>;
  Members?: InputMaybe<MemberCreateNestedManyWithoutEngagementLettersAsMemberInput>;
  Purposes?: InputMaybe<PurposesMappingCreateNestedManyWithoutEngagementLetterInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterCreateWithoutFeeInput = {
  ApprovedBy?: InputMaybe<MemberCreateNestedOneWithoutApprovedEngagementLettersInput>;
  City: City;
  Client?: InputMaybe<ClientCreateNestedOneWithoutEngagementLetterInput>;
  Comments?: InputMaybe<EngagementLetterCommentCreateNestedManyWithoutEngagementLetterInput>;
  CpvProperties?: InputMaybe<CpvPropertiesCreateNestedOneWithoutEngagementLetterInput>;
  Event?: InputMaybe<EventCreateNestedOneWithoutEngagementLetterInput>;
  FileList?: InputMaybe<FileCreateNestedManyWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MIC?: InputMaybe<MemberCreateNestedOneWithoutEngagementLettersAsMicInput>;
  MailStatus?: InputMaybe<MailStatus>;
  Members?: InputMaybe<MemberCreateNestedManyWithoutEngagementLettersAsMemberInput>;
  Purposes?: InputMaybe<PurposesMappingCreateNestedManyWithoutEngagementLetterInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterCreateWithoutFileListInput = {
  ApprovedBy?: InputMaybe<MemberCreateNestedOneWithoutApprovedEngagementLettersInput>;
  City: City;
  Client?: InputMaybe<ClientCreateNestedOneWithoutEngagementLetterInput>;
  Comments?: InputMaybe<EngagementLetterCommentCreateNestedManyWithoutEngagementLetterInput>;
  CpvProperties?: InputMaybe<CpvPropertiesCreateNestedOneWithoutEngagementLetterInput>;
  Event?: InputMaybe<EventCreateNestedOneWithoutEngagementLetterInput>;
  Fee?: InputMaybe<FeeCreateNestedOneWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MIC?: InputMaybe<MemberCreateNestedOneWithoutEngagementLettersAsMicInput>;
  MailStatus?: InputMaybe<MailStatus>;
  Members?: InputMaybe<MemberCreateNestedManyWithoutEngagementLettersAsMemberInput>;
  Purposes?: InputMaybe<PurposesMappingCreateNestedManyWithoutEngagementLetterInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterCreateWithoutMicInput = {
  ApprovedBy?: InputMaybe<MemberCreateNestedOneWithoutApprovedEngagementLettersInput>;
  City: City;
  Client?: InputMaybe<ClientCreateNestedOneWithoutEngagementLetterInput>;
  Comments?: InputMaybe<EngagementLetterCommentCreateNestedManyWithoutEngagementLetterInput>;
  CpvProperties?: InputMaybe<CpvPropertiesCreateNestedOneWithoutEngagementLetterInput>;
  Event?: InputMaybe<EventCreateNestedOneWithoutEngagementLetterInput>;
  Fee?: InputMaybe<FeeCreateNestedOneWithoutEngagementLetterInput>;
  FileList?: InputMaybe<FileCreateNestedManyWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MailStatus?: InputMaybe<MailStatus>;
  Members?: InputMaybe<MemberCreateNestedManyWithoutEngagementLettersAsMemberInput>;
  Purposes?: InputMaybe<PurposesMappingCreateNestedManyWithoutEngagementLetterInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterCreateWithoutMembersInput = {
  ApprovedBy?: InputMaybe<MemberCreateNestedOneWithoutApprovedEngagementLettersInput>;
  City: City;
  Client?: InputMaybe<ClientCreateNestedOneWithoutEngagementLetterInput>;
  Comments?: InputMaybe<EngagementLetterCommentCreateNestedManyWithoutEngagementLetterInput>;
  CpvProperties?: InputMaybe<CpvPropertiesCreateNestedOneWithoutEngagementLetterInput>;
  Event?: InputMaybe<EventCreateNestedOneWithoutEngagementLetterInput>;
  Fee?: InputMaybe<FeeCreateNestedOneWithoutEngagementLetterInput>;
  FileList?: InputMaybe<FileCreateNestedManyWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MIC?: InputMaybe<MemberCreateNestedOneWithoutEngagementLettersAsMicInput>;
  MailStatus?: InputMaybe<MailStatus>;
  Purposes?: InputMaybe<PurposesMappingCreateNestedManyWithoutEngagementLetterInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterCreateWithoutPurposesInput = {
  ApprovedBy?: InputMaybe<MemberCreateNestedOneWithoutApprovedEngagementLettersInput>;
  City: City;
  Client?: InputMaybe<ClientCreateNestedOneWithoutEngagementLetterInput>;
  Comments?: InputMaybe<EngagementLetterCommentCreateNestedManyWithoutEngagementLetterInput>;
  CpvProperties?: InputMaybe<CpvPropertiesCreateNestedOneWithoutEngagementLetterInput>;
  Event?: InputMaybe<EventCreateNestedOneWithoutEngagementLetterInput>;
  Fee?: InputMaybe<FeeCreateNestedOneWithoutEngagementLetterInput>;
  FileList?: InputMaybe<FileCreateNestedManyWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MIC?: InputMaybe<MemberCreateNestedOneWithoutEngagementLettersAsMicInput>;
  MailStatus?: InputMaybe<MailStatus>;
  Members?: InputMaybe<MemberCreateNestedManyWithoutEngagementLettersAsMemberInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterCreatescopesAndPurposesTagsInput = {
  set: Array<Scalars["String"]["input"]>;
};

export type EngagementLetterCreatestaffInput = {
  set: Array<Scalars["String"]["input"]>;
};

export type EngagementLetterFileUploadDto = {
  deleteIndexes?: InputMaybe<Array<InputMaybe<Scalars["Int"]["input"]>>>;
  uploadWithTag?: InputMaybe<Array<InputMaybe<GraphQlUploadWithFileTagDto>>>;
};

export type EngagementLetterListRelationFilter = {
  every?: InputMaybe<EngagementLetterWhereInput>;
  none?: InputMaybe<EngagementLetterWhereInput>;
  some?: InputMaybe<EngagementLetterWhereInput>;
};

export type EngagementLetterMaxAggregateOutputType = {
  City?: Maybe<City>;
  FileStatus?: Maybe<FileStatus>;
  JobType?: Maybe<JobType>;
  MailStatus?: Maybe<MailStatus>;
  Status?: Maybe<EngagementLetterStatus>;
  approvedAt?: Maybe<Scalars["DateTime"]["output"]>;
  approverId?: Maybe<Scalars["String"]["output"]>;
  calendarEvent?: Maybe<Scalars["Boolean"]["output"]>;
  code?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  createdBy?: Maybe<Scalars["String"]["output"]>;
  date?: Maybe<Scalars["DateTime"]["output"]>;
  elRefCodeOnly?: Maybe<Scalars["Boolean"]["output"]>;
  eventId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  isMbp?: Maybe<Scalars["Boolean"]["output"]>;
  micId?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  numberOfWeek?: Maybe<Scalars["Float"]["output"]>;
  remark?: Maybe<Scalars["String"]["output"]>;
  updatedAt?: Maybe<Scalars["DateTime"]["output"]>;
  updatedBy?: Maybe<Scalars["String"]["output"]>;
  valuationDate?: Maybe<Scalars["DateTime"]["output"]>;
};

export type EngagementLetterMaxOrderByAggregateInput = {
  City?: InputMaybe<SortOrder>;
  FileStatus?: InputMaybe<SortOrder>;
  JobType?: InputMaybe<SortOrder>;
  MailStatus?: InputMaybe<SortOrder>;
  Status?: InputMaybe<SortOrder>;
  approvedAt?: InputMaybe<SortOrder>;
  approverId?: InputMaybe<SortOrder>;
  calendarEvent?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  date?: InputMaybe<SortOrder>;
  elRefCodeOnly?: InputMaybe<SortOrder>;
  eventId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  isMbp?: InputMaybe<SortOrder>;
  micId?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  numberOfWeek?: InputMaybe<SortOrder>;
  remark?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
  valuationDate?: InputMaybe<SortOrder>;
};

export type EngagementLetterMinAggregateOutputType = {
  City?: Maybe<City>;
  FileStatus?: Maybe<FileStatus>;
  JobType?: Maybe<JobType>;
  MailStatus?: Maybe<MailStatus>;
  Status?: Maybe<EngagementLetterStatus>;
  approvedAt?: Maybe<Scalars["DateTime"]["output"]>;
  approverId?: Maybe<Scalars["String"]["output"]>;
  calendarEvent?: Maybe<Scalars["Boolean"]["output"]>;
  code?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  createdBy?: Maybe<Scalars["String"]["output"]>;
  date?: Maybe<Scalars["DateTime"]["output"]>;
  elRefCodeOnly?: Maybe<Scalars["Boolean"]["output"]>;
  eventId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  isMbp?: Maybe<Scalars["Boolean"]["output"]>;
  micId?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  numberOfWeek?: Maybe<Scalars["Float"]["output"]>;
  remark?: Maybe<Scalars["String"]["output"]>;
  updatedAt?: Maybe<Scalars["DateTime"]["output"]>;
  updatedBy?: Maybe<Scalars["String"]["output"]>;
  valuationDate?: Maybe<Scalars["DateTime"]["output"]>;
};

export type EngagementLetterMinOrderByAggregateInput = {
  City?: InputMaybe<SortOrder>;
  FileStatus?: InputMaybe<SortOrder>;
  JobType?: InputMaybe<SortOrder>;
  MailStatus?: InputMaybe<SortOrder>;
  Status?: InputMaybe<SortOrder>;
  approvedAt?: InputMaybe<SortOrder>;
  approverId?: InputMaybe<SortOrder>;
  calendarEvent?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  date?: InputMaybe<SortOrder>;
  elRefCodeOnly?: InputMaybe<SortOrder>;
  eventId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  isMbp?: InputMaybe<SortOrder>;
  micId?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  numberOfWeek?: InputMaybe<SortOrder>;
  remark?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
  valuationDate?: InputMaybe<SortOrder>;
};

export type EngagementLetterNullableRelationFilter = {
  is?: InputMaybe<EngagementLetterWhereInput>;
  isNot?: InputMaybe<EngagementLetterWhereInput>;
};

export type EngagementLetterOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type EngagementLetterOrderByWithAggregationInput = {
  City?: InputMaybe<SortOrder>;
  FileStatus?: InputMaybe<SortOrder>;
  JobType?: InputMaybe<SortOrder>;
  MailStatus?: InputMaybe<SortOrder>;
  Status?: InputMaybe<SortOrderInput>;
  _avg?: InputMaybe<EngagementLetterAvgOrderByAggregateInput>;
  _count?: InputMaybe<EngagementLetterCountOrderByAggregateInput>;
  _max?: InputMaybe<EngagementLetterMaxOrderByAggregateInput>;
  _min?: InputMaybe<EngagementLetterMinOrderByAggregateInput>;
  _sum?: InputMaybe<EngagementLetterSumOrderByAggregateInput>;
  approvedAt?: InputMaybe<SortOrderInput>;
  approverId?: InputMaybe<SortOrderInput>;
  calendarEvent?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrderInput>;
  date?: InputMaybe<SortOrder>;
  elRefCodeOnly?: InputMaybe<SortOrder>;
  eventId?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  isMbp?: InputMaybe<SortOrder>;
  micId?: InputMaybe<SortOrderInput>;
  name?: InputMaybe<SortOrder>;
  numberOfWeek?: InputMaybe<SortOrderInput>;
  remark?: InputMaybe<SortOrderInput>;
  scopesAndPurposesTags?: InputMaybe<SortOrder>;
  staff?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrderInput>;
  valuationDate?: InputMaybe<SortOrderInput>;
};

export type EngagementLetterOrderByWithRelationInput = {
  ApprovedBy?: InputMaybe<MemberOrderByWithRelationInput>;
  City?: InputMaybe<SortOrder>;
  Client?: InputMaybe<ClientOrderByWithRelationInput>;
  Comments?: InputMaybe<EngagementLetterCommentOrderByRelationAggregateInput>;
  CpvProperties?: InputMaybe<CpvPropertiesOrderByWithRelationInput>;
  Event?: InputMaybe<EventOrderByWithRelationInput>;
  Fee?: InputMaybe<FeeOrderByWithRelationInput>;
  FileList?: InputMaybe<FileOrderByRelationAggregateInput>;
  FileStatus?: InputMaybe<SortOrder>;
  JobType?: InputMaybe<SortOrder>;
  MIC?: InputMaybe<MemberOrderByWithRelationInput>;
  MailStatus?: InputMaybe<SortOrder>;
  Members?: InputMaybe<MemberOrderByRelationAggregateInput>;
  Purposes?: InputMaybe<PurposesMappingOrderByRelationAggregateInput>;
  Status?: InputMaybe<SortOrderInput>;
  approvedAt?: InputMaybe<SortOrderInput>;
  approverId?: InputMaybe<SortOrderInput>;
  calendarEvent?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrderInput>;
  date?: InputMaybe<SortOrder>;
  elRefCodeOnly?: InputMaybe<SortOrder>;
  eventId?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  isMbp?: InputMaybe<SortOrder>;
  micId?: InputMaybe<SortOrderInput>;
  name?: InputMaybe<SortOrder>;
  numberOfWeek?: InputMaybe<SortOrderInput>;
  remark?: InputMaybe<SortOrderInput>;
  scopesAndPurposesTags?: InputMaybe<SortOrder>;
  staff?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrderInput>;
  valuationDate?: InputMaybe<SortOrderInput>;
};

export type EngagementLetterRefCode = {
  JobType: JobType;
  code: Scalars["Int"]["output"];
  id: Scalars["String"]["output"];
  isMbp: Scalars["Boolean"]["output"];
  year: Scalars["Int"]["output"];
};

export type EngagementLetterRefCodeAvgAggregateOutputType = {
  code?: Maybe<Scalars["Float"]["output"]>;
  year?: Maybe<Scalars["Float"]["output"]>;
};

export type EngagementLetterRefCodeAvgOrderByAggregateInput = {
  code?: InputMaybe<SortOrder>;
  year?: InputMaybe<SortOrder>;
};

export type EngagementLetterRefCodeCountAggregateOutputType = {
  JobType: Scalars["Int"]["output"];
  _all: Scalars["Int"]["output"];
  code: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  isMbp: Scalars["Int"]["output"];
  year: Scalars["Int"]["output"];
};

export type EngagementLetterRefCodeCountOrderByAggregateInput = {
  JobType?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  isMbp?: InputMaybe<SortOrder>;
  year?: InputMaybe<SortOrder>;
};

export type EngagementLetterRefCodeCreateInput = {
  JobType: JobType;
  code: Scalars["Int"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  year: Scalars["Int"]["input"];
};

export type EngagementLetterRefCodeCreateManyInput = {
  JobType: JobType;
  code: Scalars["Int"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  year: Scalars["Int"]["input"];
};

export type EngagementLetterRefCodeMaxAggregateOutputType = {
  JobType?: Maybe<JobType>;
  code?: Maybe<Scalars["Int"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  isMbp?: Maybe<Scalars["Boolean"]["output"]>;
  year?: Maybe<Scalars["Int"]["output"]>;
};

export type EngagementLetterRefCodeMaxOrderByAggregateInput = {
  JobType?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  isMbp?: InputMaybe<SortOrder>;
  year?: InputMaybe<SortOrder>;
};

export type EngagementLetterRefCodeMinAggregateOutputType = {
  JobType?: Maybe<JobType>;
  code?: Maybe<Scalars["Int"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  isMbp?: Maybe<Scalars["Boolean"]["output"]>;
  year?: Maybe<Scalars["Int"]["output"]>;
};

export type EngagementLetterRefCodeMinOrderByAggregateInput = {
  JobType?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  isMbp?: InputMaybe<SortOrder>;
  year?: InputMaybe<SortOrder>;
};

export type EngagementLetterRefCodeOrderByWithAggregationInput = {
  JobType?: InputMaybe<SortOrder>;
  _avg?: InputMaybe<EngagementLetterRefCodeAvgOrderByAggregateInput>;
  _count?: InputMaybe<EngagementLetterRefCodeCountOrderByAggregateInput>;
  _max?: InputMaybe<EngagementLetterRefCodeMaxOrderByAggregateInput>;
  _min?: InputMaybe<EngagementLetterRefCodeMinOrderByAggregateInput>;
  _sum?: InputMaybe<EngagementLetterRefCodeSumOrderByAggregateInput>;
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  isMbp?: InputMaybe<SortOrder>;
  year?: InputMaybe<SortOrder>;
};

export type EngagementLetterRefCodeOrderByWithRelationInput = {
  JobType?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  isMbp?: InputMaybe<SortOrder>;
  year?: InputMaybe<SortOrder>;
};

export enum EngagementLetterRefCodeScalarFieldEnum {
  JobType = "JobType",
  Code = "code",
  Id = "id",
  IsMbp = "isMbp",
  Year = "year",
}

export type EngagementLetterRefCodeScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<EngagementLetterRefCodeScalarWhereWithAggregatesInput>>;
  JobType?: InputMaybe<EnumJobTypeWithAggregatesFilter>;
  NOT?: InputMaybe<Array<EngagementLetterRefCodeScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<EngagementLetterRefCodeScalarWhereWithAggregatesInput>>;
  code?: InputMaybe<IntWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  isMbp?: InputMaybe<BoolWithAggregatesFilter>;
  year?: InputMaybe<IntWithAggregatesFilter>;
};

export type EngagementLetterRefCodeSumAggregateOutputType = {
  code?: Maybe<Scalars["Int"]["output"]>;
  year?: Maybe<Scalars["Int"]["output"]>;
};

export type EngagementLetterRefCodeSumOrderByAggregateInput = {
  code?: InputMaybe<SortOrder>;
  year?: InputMaybe<SortOrder>;
};

export type EngagementLetterRefCodeUncheckedCreateInput = {
  JobType: JobType;
  code: Scalars["Int"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  year: Scalars["Int"]["input"];
};

export type EngagementLetterRefCodeUncheckedUpdateInput = {
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  code?: InputMaybe<IntFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  year?: InputMaybe<IntFieldUpdateOperationsInput>;
};

export type EngagementLetterRefCodeUncheckedUpdateManyInput = {
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  code?: InputMaybe<IntFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  year?: InputMaybe<IntFieldUpdateOperationsInput>;
};

export type EngagementLetterRefCodeUpdateInput = {
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  code?: InputMaybe<IntFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  year?: InputMaybe<IntFieldUpdateOperationsInput>;
};

export type EngagementLetterRefCodeUpdateManyMutationInput = {
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  code?: InputMaybe<IntFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  year?: InputMaybe<IntFieldUpdateOperationsInput>;
};

export type EngagementLetterRefCodeWhereInput = {
  AND?: InputMaybe<Array<EngagementLetterRefCodeWhereInput>>;
  JobType?: InputMaybe<EnumJobTypeFilter>;
  NOT?: InputMaybe<Array<EngagementLetterRefCodeWhereInput>>;
  OR?: InputMaybe<Array<EngagementLetterRefCodeWhereInput>>;
  code?: InputMaybe<IntFilter>;
  id?: InputMaybe<StringFilter>;
  isMbp?: InputMaybe<BoolFilter>;
  year?: InputMaybe<IntFilter>;
};

export type EngagementLetterRefCodeWhereUniqueInput = {
  AND?: InputMaybe<Array<EngagementLetterRefCodeWhereInput>>;
  JobType?: InputMaybe<EnumJobTypeFilter>;
  NOT?: InputMaybe<Array<EngagementLetterRefCodeWhereInput>>;
  OR?: InputMaybe<Array<EngagementLetterRefCodeWhereInput>>;
  code?: InputMaybe<IntFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp?: InputMaybe<BoolFilter>;
  year?: InputMaybe<IntFilter>;
  year_JobType_isMbp?: InputMaybe<EngagementLetterRefCodeYearJobTypeIsMbpCompoundUniqueInput>;
};

export type EngagementLetterRefCodeYearJobTypeIsMbpCompoundUniqueInput = {
  JobType: JobType;
  isMbp: Scalars["Boolean"]["input"];
  year: Scalars["Int"]["input"];
};

export type EngagementLetterRelationFilter = {
  is?: InputMaybe<EngagementLetterWhereInput>;
  isNot?: InputMaybe<EngagementLetterWhereInput>;
};

export enum EngagementLetterScalarFieldEnum {
  City = "City",
  FileStatus = "FileStatus",
  JobType = "JobType",
  MailStatus = "MailStatus",
  Status = "Status",
  ApprovedAt = "approvedAt",
  ApproverId = "approverId",
  CalendarEvent = "calendarEvent",
  Code = "code",
  CreatedAt = "createdAt",
  CreatedBy = "createdBy",
  Date = "date",
  ElRefCodeOnly = "elRefCodeOnly",
  EventId = "eventId",
  Id = "id",
  IsMbp = "isMbp",
  MicId = "micId",
  Name = "name",
  NumberOfWeek = "numberOfWeek",
  Remark = "remark",
  ScopesAndPurposesTags = "scopesAndPurposesTags",
  Staff = "staff",
  UpdatedAt = "updatedAt",
  UpdatedBy = "updatedBy",
  ValuationDate = "valuationDate",
}

export type EngagementLetterScalarWhereInput = {
  AND?: InputMaybe<Array<EngagementLetterScalarWhereInput>>;
  City?: InputMaybe<EnumCityFilter>;
  FileStatus?: InputMaybe<EnumFileStatusFilter>;
  JobType?: InputMaybe<EnumJobTypeFilter>;
  MailStatus?: InputMaybe<EnumMailStatusFilter>;
  NOT?: InputMaybe<Array<EngagementLetterScalarWhereInput>>;
  OR?: InputMaybe<Array<EngagementLetterScalarWhereInput>>;
  Status?: InputMaybe<EnumEngagementLetterStatusNullableFilter>;
  approvedAt?: InputMaybe<DateTimeNullableFilter>;
  approverId?: InputMaybe<StringNullableFilter>;
  calendarEvent?: InputMaybe<BoolFilter>;
  code?: InputMaybe<StringFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  createdBy?: InputMaybe<StringNullableFilter>;
  date?: InputMaybe<DateTimeFilter>;
  elRefCodeOnly?: InputMaybe<BoolFilter>;
  eventId?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<StringFilter>;
  isMbp?: InputMaybe<BoolFilter>;
  micId?: InputMaybe<StringNullableFilter>;
  name?: InputMaybe<StringFilter>;
  numberOfWeek?: InputMaybe<FloatNullableFilter>;
  remark?: InputMaybe<StringNullableFilter>;
  scopesAndPurposesTags?: InputMaybe<StringNullableListFilter>;
  staff?: InputMaybe<StringNullableListFilter>;
  updatedAt?: InputMaybe<DateTimeFilter>;
  updatedBy?: InputMaybe<StringNullableFilter>;
  valuationDate?: InputMaybe<DateTimeNullableFilter>;
};

export type EngagementLetterScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<EngagementLetterScalarWhereWithAggregatesInput>>;
  City?: InputMaybe<EnumCityWithAggregatesFilter>;
  FileStatus?: InputMaybe<EnumFileStatusWithAggregatesFilter>;
  JobType?: InputMaybe<EnumJobTypeWithAggregatesFilter>;
  MailStatus?: InputMaybe<EnumMailStatusWithAggregatesFilter>;
  NOT?: InputMaybe<Array<EngagementLetterScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<EngagementLetterScalarWhereWithAggregatesInput>>;
  Status?: InputMaybe<EnumEngagementLetterStatusNullableWithAggregatesFilter>;
  approvedAt?: InputMaybe<DateTimeNullableWithAggregatesFilter>;
  approverId?: InputMaybe<StringNullableWithAggregatesFilter>;
  calendarEvent?: InputMaybe<BoolWithAggregatesFilter>;
  code?: InputMaybe<StringWithAggregatesFilter>;
  createdAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  createdBy?: InputMaybe<StringNullableWithAggregatesFilter>;
  date?: InputMaybe<DateTimeWithAggregatesFilter>;
  elRefCodeOnly?: InputMaybe<BoolWithAggregatesFilter>;
  eventId?: InputMaybe<StringNullableWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  isMbp?: InputMaybe<BoolWithAggregatesFilter>;
  micId?: InputMaybe<StringNullableWithAggregatesFilter>;
  name?: InputMaybe<StringWithAggregatesFilter>;
  numberOfWeek?: InputMaybe<FloatNullableWithAggregatesFilter>;
  remark?: InputMaybe<StringNullableWithAggregatesFilter>;
  scopesAndPurposesTags?: InputMaybe<StringNullableListFilter>;
  staff?: InputMaybe<StringNullableListFilter>;
  updatedAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  updatedBy?: InputMaybe<StringNullableWithAggregatesFilter>;
  valuationDate?: InputMaybe<DateTimeNullableWithAggregatesFilter>;
};

export type EngagementLetterScope = {
  descriptionOfEngagements: Array<Scalars["String"]["output"]>;
  purposes: Array<Scalars["String"]["output"]>;
};

export enum EngagementLetterStatus {
  JobCode = "JOB_CODE",
  Pending = "PENDING",
  Terminated = "TERMINATED",
}

export type EngagementLetterSumAggregateOutputType = {
  numberOfWeek?: Maybe<Scalars["Float"]["output"]>;
};

export type EngagementLetterSumOrderByAggregateInput = {
  numberOfWeek?: InputMaybe<SortOrder>;
};

export type EngagementLetterTable = {
  data: Array<EngagementLetterTableRow>;
  total: Scalars["Int"]["output"];
};

export type EngagementLetterTableRow = {
  FileList?: Maybe<Array<Maybe<FileInfo>>>;
  address?: Maybe<Scalars["String"]["output"]>;
  approverId?: Maybe<Scalars["String"]["output"]>;
  background?: Maybe<Scalars["String"]["output"]>;
  city: Scalars["String"]["output"];
  clientName?: Maybe<Scalars["String"]["output"]>;
  code: Scalars["String"]["output"];
  createdBy: Scalars["String"]["output"];
  cscope?: Maybe<Scalars["String"]["output"]>;
  currency: Scalars["String"]["output"];
  date: Scalars["DateTime"]["output"];
  elRefCodeOnly: Scalars["Boolean"]["output"];
  fileStatus?: Maybe<FileStatus>;
  fscope?: Maybe<Scalars["String"]["output"]>;
  htCode?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["ID"]["output"];
  irscope?: Maybe<Scalars["String"]["output"]>;
  jobType: JobType;
  mailStatus?: Maybe<MailStatus>;
  micEmail: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  scopesAndPurposesTags?: Maybe<Array<Maybe<Scalars["String"]["output"]>>>;
  shortForm?: Maybe<Scalars["String"]["output"]>;
  staff?: Maybe<Array<Scalars["String"]["output"]>>;
  status?: Maybe<EngagementLetterStatus>;
  targetBackground?: Maybe<Scalars["String"]["output"]>;
  targetCompany?: Maybe<Scalars["String"]["output"]>;
  targetCompanyShortName?: Maybe<Scalars["String"]["output"]>;
  totalPrice: Scalars["Float"]["output"];
  transaction?: Maybe<Scalars["String"]["output"]>;
  valuationDate?: Maybe<Scalars["DateTime"]["output"]>;
};

export type EngagementLetterUncheckedCreateInput = {
  City: City;
  Client?: InputMaybe<ClientUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  Fee?: InputMaybe<FeeUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  FileList?: InputMaybe<FileUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MailStatus?: InputMaybe<MailStatus>;
  Members?: InputMaybe<MemberUncheckedCreateNestedManyWithoutEngagementLettersAsMemberInput>;
  Purposes?: InputMaybe<PurposesMappingUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approverId?: InputMaybe<Scalars["String"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  eventId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  micId?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterUncheckedCreateNestedManyWithoutApprovedByInput = {
  connect?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<EngagementLetterCreateOrConnectWithoutApprovedByInput>>;
  create?: InputMaybe<Array<EngagementLetterCreateWithoutApprovedByInput>>;
  createMany?: InputMaybe<EngagementLetterCreateManyApprovedByInputEnvelope>;
};

export type EngagementLetterUncheckedCreateNestedManyWithoutMicInput = {
  connect?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<EngagementLetterCreateOrConnectWithoutMicInput>>;
  create?: InputMaybe<Array<EngagementLetterCreateWithoutMicInput>>;
  createMany?: InputMaybe<EngagementLetterCreateManyMicInputEnvelope>;
};

export type EngagementLetterUncheckedCreateNestedManyWithoutMembersInput = {
  connect?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<EngagementLetterCreateOrConnectWithoutMembersInput>>;
  create?: InputMaybe<Array<EngagementLetterCreateWithoutMembersInput>>;
};

export type EngagementLetterUncheckedCreateNestedOneWithoutEventInput = {
  connect?: InputMaybe<EngagementLetterWhereUniqueInput>;
  connectOrCreate?: InputMaybe<EngagementLetterCreateOrConnectWithoutEventInput>;
  create?: InputMaybe<EngagementLetterCreateWithoutEventInput>;
};

export type EngagementLetterUncheckedCreateWithoutApprovedByInput = {
  City: City;
  Client?: InputMaybe<ClientUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  Fee?: InputMaybe<FeeUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  FileList?: InputMaybe<FileUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MailStatus?: InputMaybe<MailStatus>;
  Members?: InputMaybe<MemberUncheckedCreateNestedManyWithoutEngagementLettersAsMemberInput>;
  Purposes?: InputMaybe<PurposesMappingUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  eventId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  micId?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterUncheckedCreateWithoutClientInput = {
  City: City;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  Fee?: InputMaybe<FeeUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  FileList?: InputMaybe<FileUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MailStatus?: InputMaybe<MailStatus>;
  Members?: InputMaybe<MemberUncheckedCreateNestedManyWithoutEngagementLettersAsMemberInput>;
  Purposes?: InputMaybe<PurposesMappingUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approverId?: InputMaybe<Scalars["String"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  eventId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  micId?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterUncheckedCreateWithoutCommentsInput = {
  City: City;
  Client?: InputMaybe<ClientUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  Fee?: InputMaybe<FeeUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  FileList?: InputMaybe<FileUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MailStatus?: InputMaybe<MailStatus>;
  Members?: InputMaybe<MemberUncheckedCreateNestedManyWithoutEngagementLettersAsMemberInput>;
  Purposes?: InputMaybe<PurposesMappingUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approverId?: InputMaybe<Scalars["String"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  eventId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  micId?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterUncheckedCreateWithoutCpvPropertiesInput = {
  City: City;
  Client?: InputMaybe<ClientUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  Fee?: InputMaybe<FeeUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  FileList?: InputMaybe<FileUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MailStatus?: InputMaybe<MailStatus>;
  Members?: InputMaybe<MemberUncheckedCreateNestedManyWithoutEngagementLettersAsMemberInput>;
  Purposes?: InputMaybe<PurposesMappingUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approverId?: InputMaybe<Scalars["String"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  eventId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  micId?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterUncheckedCreateWithoutEventInput = {
  City: City;
  Client?: InputMaybe<ClientUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  Fee?: InputMaybe<FeeUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  FileList?: InputMaybe<FileUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MailStatus?: InputMaybe<MailStatus>;
  Members?: InputMaybe<MemberUncheckedCreateNestedManyWithoutEngagementLettersAsMemberInput>;
  Purposes?: InputMaybe<PurposesMappingUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approverId?: InputMaybe<Scalars["String"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  micId?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterUncheckedCreateWithoutFeeInput = {
  City: City;
  Client?: InputMaybe<ClientUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  FileList?: InputMaybe<FileUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MailStatus?: InputMaybe<MailStatus>;
  Members?: InputMaybe<MemberUncheckedCreateNestedManyWithoutEngagementLettersAsMemberInput>;
  Purposes?: InputMaybe<PurposesMappingUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approverId?: InputMaybe<Scalars["String"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  eventId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  micId?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterUncheckedCreateWithoutFileListInput = {
  City: City;
  Client?: InputMaybe<ClientUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  Fee?: InputMaybe<FeeUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MailStatus?: InputMaybe<MailStatus>;
  Members?: InputMaybe<MemberUncheckedCreateNestedManyWithoutEngagementLettersAsMemberInput>;
  Purposes?: InputMaybe<PurposesMappingUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approverId?: InputMaybe<Scalars["String"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  eventId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  micId?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterUncheckedCreateWithoutMicInput = {
  City: City;
  Client?: InputMaybe<ClientUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  Fee?: InputMaybe<FeeUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  FileList?: InputMaybe<FileUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MailStatus?: InputMaybe<MailStatus>;
  Members?: InputMaybe<MemberUncheckedCreateNestedManyWithoutEngagementLettersAsMemberInput>;
  Purposes?: InputMaybe<PurposesMappingUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approverId?: InputMaybe<Scalars["String"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  eventId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterUncheckedCreateWithoutMembersInput = {
  City: City;
  Client?: InputMaybe<ClientUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  Fee?: InputMaybe<FeeUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  FileList?: InputMaybe<FileUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MailStatus?: InputMaybe<MailStatus>;
  Purposes?: InputMaybe<PurposesMappingUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approverId?: InputMaybe<Scalars["String"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  eventId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  micId?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterUncheckedCreateWithoutPurposesInput = {
  City: City;
  Client?: InputMaybe<ClientUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  Fee?: InputMaybe<FeeUncheckedCreateNestedOneWithoutEngagementLetterInput>;
  FileList?: InputMaybe<FileUncheckedCreateNestedManyWithoutEngagementLetterInput>;
  FileStatus: FileStatus;
  JobType: JobType;
  MailStatus?: InputMaybe<MailStatus>;
  Members?: InputMaybe<MemberUncheckedCreateNestedManyWithoutEngagementLettersAsMemberInput>;
  Status?: InputMaybe<EngagementLetterStatus>;
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approverId?: InputMaybe<Scalars["String"]["input"]>;
  calendarEvent: Scalars["Boolean"]["input"];
  code: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  date: Scalars["DateTime"]["input"];
  elRefCodeOnly: Scalars["Boolean"]["input"];
  eventId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp: Scalars["Boolean"]["input"];
  micId?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  numberOfWeek?: InputMaybe<Scalars["Float"]["input"]>;
  remark?: InputMaybe<Scalars["String"]["input"]>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type EngagementLetterUncheckedUpdateInput = {
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Client?: InputMaybe<ClientUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  Fee?: InputMaybe<FeeUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  FileList?: InputMaybe<FileUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Members?: InputMaybe<MemberUncheckedUpdateManyWithoutEngagementLettersAsMemberNestedInput>;
  Purposes?: InputMaybe<PurposesMappingUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  eventId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  micId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUncheckedUpdateManyInput = {
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  eventId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  micId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUncheckedUpdateManyWithoutApprovedByInput = {
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  eventId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  micId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUncheckedUpdateManyWithoutApprovedByNestedInput = {
  connect?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<EngagementLetterCreateOrConnectWithoutApprovedByInput>>;
  create?: InputMaybe<Array<EngagementLetterCreateWithoutApprovedByInput>>;
  createMany?: InputMaybe<EngagementLetterCreateManyApprovedByInputEnvelope>;
  delete?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<EngagementLetterScalarWhereInput>>;
  disconnect?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  set?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  update?: InputMaybe<Array<EngagementLetterUpdateWithWhereUniqueWithoutApprovedByInput>>;
  updateMany?: InputMaybe<Array<EngagementLetterUpdateManyWithWhereWithoutApprovedByInput>>;
  upsert?: InputMaybe<Array<EngagementLetterUpsertWithWhereUniqueWithoutApprovedByInput>>;
};

export type EngagementLetterUncheckedUpdateManyWithoutMicInput = {
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  eventId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUncheckedUpdateManyWithoutMicNestedInput = {
  connect?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<EngagementLetterCreateOrConnectWithoutMicInput>>;
  create?: InputMaybe<Array<EngagementLetterCreateWithoutMicInput>>;
  createMany?: InputMaybe<EngagementLetterCreateManyMicInputEnvelope>;
  delete?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<EngagementLetterScalarWhereInput>>;
  disconnect?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  set?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  update?: InputMaybe<Array<EngagementLetterUpdateWithWhereUniqueWithoutMicInput>>;
  updateMany?: InputMaybe<Array<EngagementLetterUpdateManyWithWhereWithoutMicInput>>;
  upsert?: InputMaybe<Array<EngagementLetterUpsertWithWhereUniqueWithoutMicInput>>;
};

export type EngagementLetterUncheckedUpdateManyWithoutMembersInput = {
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  eventId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  micId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUncheckedUpdateManyWithoutMembersNestedInput = {
  connect?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<EngagementLetterCreateOrConnectWithoutMembersInput>>;
  create?: InputMaybe<Array<EngagementLetterCreateWithoutMembersInput>>;
  delete?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<EngagementLetterScalarWhereInput>>;
  disconnect?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  set?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  update?: InputMaybe<Array<EngagementLetterUpdateWithWhereUniqueWithoutMembersInput>>;
  updateMany?: InputMaybe<Array<EngagementLetterUpdateManyWithWhereWithoutMembersInput>>;
  upsert?: InputMaybe<Array<EngagementLetterUpsertWithWhereUniqueWithoutMembersInput>>;
};

export type EngagementLetterUncheckedUpdateOneWithoutEventNestedInput = {
  connect?: InputMaybe<EngagementLetterWhereUniqueInput>;
  connectOrCreate?: InputMaybe<EngagementLetterCreateOrConnectWithoutEventInput>;
  create?: InputMaybe<EngagementLetterCreateWithoutEventInput>;
  delete?: InputMaybe<EngagementLetterWhereInput>;
  disconnect?: InputMaybe<EngagementLetterWhereInput>;
  update?: InputMaybe<EngagementLetterUpdateToOneWithWhereWithoutEventInput>;
  upsert?: InputMaybe<EngagementLetterUpsertWithoutEventInput>;
};

export type EngagementLetterUncheckedUpdateWithoutApprovedByInput = {
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Client?: InputMaybe<ClientUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  Fee?: InputMaybe<FeeUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  FileList?: InputMaybe<FileUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Members?: InputMaybe<MemberUncheckedUpdateManyWithoutEngagementLettersAsMemberNestedInput>;
  Purposes?: InputMaybe<PurposesMappingUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  eventId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  micId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUncheckedUpdateWithoutClientInput = {
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  Fee?: InputMaybe<FeeUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  FileList?: InputMaybe<FileUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Members?: InputMaybe<MemberUncheckedUpdateManyWithoutEngagementLettersAsMemberNestedInput>;
  Purposes?: InputMaybe<PurposesMappingUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  eventId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  micId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUncheckedUpdateWithoutCommentsInput = {
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Client?: InputMaybe<ClientUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  Fee?: InputMaybe<FeeUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  FileList?: InputMaybe<FileUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Members?: InputMaybe<MemberUncheckedUpdateManyWithoutEngagementLettersAsMemberNestedInput>;
  Purposes?: InputMaybe<PurposesMappingUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  eventId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  micId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUncheckedUpdateWithoutCpvPropertiesInput = {
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Client?: InputMaybe<ClientUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  Fee?: InputMaybe<FeeUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  FileList?: InputMaybe<FileUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Members?: InputMaybe<MemberUncheckedUpdateManyWithoutEngagementLettersAsMemberNestedInput>;
  Purposes?: InputMaybe<PurposesMappingUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  eventId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  micId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUncheckedUpdateWithoutEventInput = {
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Client?: InputMaybe<ClientUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  Fee?: InputMaybe<FeeUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  FileList?: InputMaybe<FileUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Members?: InputMaybe<MemberUncheckedUpdateManyWithoutEngagementLettersAsMemberNestedInput>;
  Purposes?: InputMaybe<PurposesMappingUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  micId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUncheckedUpdateWithoutFeeInput = {
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Client?: InputMaybe<ClientUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  FileList?: InputMaybe<FileUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Members?: InputMaybe<MemberUncheckedUpdateManyWithoutEngagementLettersAsMemberNestedInput>;
  Purposes?: InputMaybe<PurposesMappingUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  eventId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  micId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUncheckedUpdateWithoutFileListInput = {
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Client?: InputMaybe<ClientUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  Fee?: InputMaybe<FeeUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Members?: InputMaybe<MemberUncheckedUpdateManyWithoutEngagementLettersAsMemberNestedInput>;
  Purposes?: InputMaybe<PurposesMappingUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  eventId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  micId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUncheckedUpdateWithoutMicInput = {
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Client?: InputMaybe<ClientUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  Fee?: InputMaybe<FeeUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  FileList?: InputMaybe<FileUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Members?: InputMaybe<MemberUncheckedUpdateManyWithoutEngagementLettersAsMemberNestedInput>;
  Purposes?: InputMaybe<PurposesMappingUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  eventId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUncheckedUpdateWithoutMembersInput = {
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Client?: InputMaybe<ClientUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  Fee?: InputMaybe<FeeUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  FileList?: InputMaybe<FileUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Purposes?: InputMaybe<PurposesMappingUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  eventId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  micId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUncheckedUpdateWithoutPurposesInput = {
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Client?: InputMaybe<ClientUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  Fee?: InputMaybe<FeeUncheckedUpdateOneWithoutEngagementLetterNestedInput>;
  FileList?: InputMaybe<FileUncheckedUpdateManyWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Members?: InputMaybe<MemberUncheckedUpdateManyWithoutEngagementLettersAsMemberNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  eventId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  micId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUpdateInput = {
  ApprovedBy?: InputMaybe<MemberUpdateOneWithoutApprovedEngagementLettersNestedInput>;
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Client?: InputMaybe<ClientUpdateOneWithoutEngagementLetterNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUpdateManyWithoutEngagementLetterNestedInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUpdateOneWithoutEngagementLetterNestedInput>;
  Event?: InputMaybe<EventUpdateOneWithoutEngagementLetterNestedInput>;
  Fee?: InputMaybe<FeeUpdateOneWithoutEngagementLetterNestedInput>;
  FileList?: InputMaybe<FileUpdateManyWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MIC?: InputMaybe<MemberUpdateOneWithoutEngagementLettersAsMicNestedInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Members?: InputMaybe<MemberUpdateManyWithoutEngagementLettersAsMemberNestedInput>;
  Purposes?: InputMaybe<PurposesMappingUpdateManyWithoutEngagementLetterNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUpdateManyMutationInput = {
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUpdateManyWithWhereWithoutApprovedByInput = {
  data: EngagementLetterUpdateManyMutationInput;
  where: EngagementLetterScalarWhereInput;
};

export type EngagementLetterUpdateManyWithWhereWithoutMicInput = {
  data: EngagementLetterUpdateManyMutationInput;
  where: EngagementLetterScalarWhereInput;
};

export type EngagementLetterUpdateManyWithWhereWithoutMembersInput = {
  data: EngagementLetterUpdateManyMutationInput;
  where: EngagementLetterScalarWhereInput;
};

export type EngagementLetterUpdateManyWithoutApprovedByNestedInput = {
  connect?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<EngagementLetterCreateOrConnectWithoutApprovedByInput>>;
  create?: InputMaybe<Array<EngagementLetterCreateWithoutApprovedByInput>>;
  createMany?: InputMaybe<EngagementLetterCreateManyApprovedByInputEnvelope>;
  delete?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<EngagementLetterScalarWhereInput>>;
  disconnect?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  set?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  update?: InputMaybe<Array<EngagementLetterUpdateWithWhereUniqueWithoutApprovedByInput>>;
  updateMany?: InputMaybe<Array<EngagementLetterUpdateManyWithWhereWithoutApprovedByInput>>;
  upsert?: InputMaybe<Array<EngagementLetterUpsertWithWhereUniqueWithoutApprovedByInput>>;
};

export type EngagementLetterUpdateManyWithoutMicNestedInput = {
  connect?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<EngagementLetterCreateOrConnectWithoutMicInput>>;
  create?: InputMaybe<Array<EngagementLetterCreateWithoutMicInput>>;
  createMany?: InputMaybe<EngagementLetterCreateManyMicInputEnvelope>;
  delete?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<EngagementLetterScalarWhereInput>>;
  disconnect?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  set?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  update?: InputMaybe<Array<EngagementLetterUpdateWithWhereUniqueWithoutMicInput>>;
  updateMany?: InputMaybe<Array<EngagementLetterUpdateManyWithWhereWithoutMicInput>>;
  upsert?: InputMaybe<Array<EngagementLetterUpsertWithWhereUniqueWithoutMicInput>>;
};

export type EngagementLetterUpdateManyWithoutMembersNestedInput = {
  connect?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<EngagementLetterCreateOrConnectWithoutMembersInput>>;
  create?: InputMaybe<Array<EngagementLetterCreateWithoutMembersInput>>;
  delete?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<EngagementLetterScalarWhereInput>>;
  disconnect?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  set?: InputMaybe<Array<EngagementLetterWhereUniqueInput>>;
  update?: InputMaybe<Array<EngagementLetterUpdateWithWhereUniqueWithoutMembersInput>>;
  updateMany?: InputMaybe<Array<EngagementLetterUpdateManyWithWhereWithoutMembersInput>>;
  upsert?: InputMaybe<Array<EngagementLetterUpsertWithWhereUniqueWithoutMembersInput>>;
};

export type EngagementLetterUpdateOneRequiredWithoutCommentsNestedInput = {
  connect?: InputMaybe<EngagementLetterWhereUniqueInput>;
  connectOrCreate?: InputMaybe<EngagementLetterCreateOrConnectWithoutCommentsInput>;
  create?: InputMaybe<EngagementLetterCreateWithoutCommentsInput>;
  update?: InputMaybe<EngagementLetterUpdateToOneWithWhereWithoutCommentsInput>;
  upsert?: InputMaybe<EngagementLetterUpsertWithoutCommentsInput>;
};

export type EngagementLetterUpdateOneRequiredWithoutFileListNestedInput = {
  connect?: InputMaybe<EngagementLetterWhereUniqueInput>;
  connectOrCreate?: InputMaybe<EngagementLetterCreateOrConnectWithoutFileListInput>;
  create?: InputMaybe<EngagementLetterCreateWithoutFileListInput>;
  update?: InputMaybe<EngagementLetterUpdateToOneWithWhereWithoutFileListInput>;
  upsert?: InputMaybe<EngagementLetterUpsertWithoutFileListInput>;
};

export type EngagementLetterUpdateOneRequiredWithoutPurposesNestedInput = {
  connect?: InputMaybe<EngagementLetterWhereUniqueInput>;
  connectOrCreate?: InputMaybe<EngagementLetterCreateOrConnectWithoutPurposesInput>;
  create?: InputMaybe<EngagementLetterCreateWithoutPurposesInput>;
  update?: InputMaybe<EngagementLetterUpdateToOneWithWhereWithoutPurposesInput>;
  upsert?: InputMaybe<EngagementLetterUpsertWithoutPurposesInput>;
};

export type EngagementLetterUpdateOneWithoutClientNestedInput = {
  connect?: InputMaybe<EngagementLetterWhereUniqueInput>;
  connectOrCreate?: InputMaybe<EngagementLetterCreateOrConnectWithoutClientInput>;
  create?: InputMaybe<EngagementLetterCreateWithoutClientInput>;
  delete?: InputMaybe<EngagementLetterWhereInput>;
  disconnect?: InputMaybe<EngagementLetterWhereInput>;
  update?: InputMaybe<EngagementLetterUpdateToOneWithWhereWithoutClientInput>;
  upsert?: InputMaybe<EngagementLetterUpsertWithoutClientInput>;
};

export type EngagementLetterUpdateOneWithoutCpvPropertiesNestedInput = {
  connect?: InputMaybe<EngagementLetterWhereUniqueInput>;
  connectOrCreate?: InputMaybe<EngagementLetterCreateOrConnectWithoutCpvPropertiesInput>;
  create?: InputMaybe<EngagementLetterCreateWithoutCpvPropertiesInput>;
  delete?: InputMaybe<EngagementLetterWhereInput>;
  disconnect?: InputMaybe<EngagementLetterWhereInput>;
  update?: InputMaybe<EngagementLetterUpdateToOneWithWhereWithoutCpvPropertiesInput>;
  upsert?: InputMaybe<EngagementLetterUpsertWithoutCpvPropertiesInput>;
};

export type EngagementLetterUpdateOneWithoutEventNestedInput = {
  connect?: InputMaybe<EngagementLetterWhereUniqueInput>;
  connectOrCreate?: InputMaybe<EngagementLetterCreateOrConnectWithoutEventInput>;
  create?: InputMaybe<EngagementLetterCreateWithoutEventInput>;
  delete?: InputMaybe<EngagementLetterWhereInput>;
  disconnect?: InputMaybe<EngagementLetterWhereInput>;
  update?: InputMaybe<EngagementLetterUpdateToOneWithWhereWithoutEventInput>;
  upsert?: InputMaybe<EngagementLetterUpsertWithoutEventInput>;
};

export type EngagementLetterUpdateOneWithoutFeeNestedInput = {
  connect?: InputMaybe<EngagementLetterWhereUniqueInput>;
  connectOrCreate?: InputMaybe<EngagementLetterCreateOrConnectWithoutFeeInput>;
  create?: InputMaybe<EngagementLetterCreateWithoutFeeInput>;
  delete?: InputMaybe<EngagementLetterWhereInput>;
  disconnect?: InputMaybe<EngagementLetterWhereInput>;
  update?: InputMaybe<EngagementLetterUpdateToOneWithWhereWithoutFeeInput>;
  upsert?: InputMaybe<EngagementLetterUpsertWithoutFeeInput>;
};

export type EngagementLetterUpdateToOneWithWhereWithoutClientInput = {
  data: EngagementLetterUpdateWithoutClientInput;
  where?: InputMaybe<EngagementLetterWhereInput>;
};

export type EngagementLetterUpdateToOneWithWhereWithoutCommentsInput = {
  data: EngagementLetterUpdateWithoutCommentsInput;
  where?: InputMaybe<EngagementLetterWhereInput>;
};

export type EngagementLetterUpdateToOneWithWhereWithoutCpvPropertiesInput = {
  data: EngagementLetterUpdateWithoutCpvPropertiesInput;
  where?: InputMaybe<EngagementLetterWhereInput>;
};

export type EngagementLetterUpdateToOneWithWhereWithoutEventInput = {
  data: EngagementLetterUpdateWithoutEventInput;
  where?: InputMaybe<EngagementLetterWhereInput>;
};

export type EngagementLetterUpdateToOneWithWhereWithoutFeeInput = {
  data: EngagementLetterUpdateWithoutFeeInput;
  where?: InputMaybe<EngagementLetterWhereInput>;
};

export type EngagementLetterUpdateToOneWithWhereWithoutFileListInput = {
  data: EngagementLetterUpdateWithoutFileListInput;
  where?: InputMaybe<EngagementLetterWhereInput>;
};

export type EngagementLetterUpdateToOneWithWhereWithoutPurposesInput = {
  data: EngagementLetterUpdateWithoutPurposesInput;
  where?: InputMaybe<EngagementLetterWhereInput>;
};

export type EngagementLetterUpdateWithWhereUniqueWithoutApprovedByInput = {
  data: EngagementLetterUpdateWithoutApprovedByInput;
  where: EngagementLetterWhereUniqueInput;
};

export type EngagementLetterUpdateWithWhereUniqueWithoutMicInput = {
  data: EngagementLetterUpdateWithoutMicInput;
  where: EngagementLetterWhereUniqueInput;
};

export type EngagementLetterUpdateWithWhereUniqueWithoutMembersInput = {
  data: EngagementLetterUpdateWithoutMembersInput;
  where: EngagementLetterWhereUniqueInput;
};

export type EngagementLetterUpdateWithoutApprovedByInput = {
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Client?: InputMaybe<ClientUpdateOneWithoutEngagementLetterNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUpdateManyWithoutEngagementLetterNestedInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUpdateOneWithoutEngagementLetterNestedInput>;
  Event?: InputMaybe<EventUpdateOneWithoutEngagementLetterNestedInput>;
  Fee?: InputMaybe<FeeUpdateOneWithoutEngagementLetterNestedInput>;
  FileList?: InputMaybe<FileUpdateManyWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MIC?: InputMaybe<MemberUpdateOneWithoutEngagementLettersAsMicNestedInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Members?: InputMaybe<MemberUpdateManyWithoutEngagementLettersAsMemberNestedInput>;
  Purposes?: InputMaybe<PurposesMappingUpdateManyWithoutEngagementLetterNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUpdateWithoutClientInput = {
  ApprovedBy?: InputMaybe<MemberUpdateOneWithoutApprovedEngagementLettersNestedInput>;
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Comments?: InputMaybe<EngagementLetterCommentUpdateManyWithoutEngagementLetterNestedInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUpdateOneWithoutEngagementLetterNestedInput>;
  Event?: InputMaybe<EventUpdateOneWithoutEngagementLetterNestedInput>;
  Fee?: InputMaybe<FeeUpdateOneWithoutEngagementLetterNestedInput>;
  FileList?: InputMaybe<FileUpdateManyWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MIC?: InputMaybe<MemberUpdateOneWithoutEngagementLettersAsMicNestedInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Members?: InputMaybe<MemberUpdateManyWithoutEngagementLettersAsMemberNestedInput>;
  Purposes?: InputMaybe<PurposesMappingUpdateManyWithoutEngagementLetterNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUpdateWithoutCommentsInput = {
  ApprovedBy?: InputMaybe<MemberUpdateOneWithoutApprovedEngagementLettersNestedInput>;
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Client?: InputMaybe<ClientUpdateOneWithoutEngagementLetterNestedInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUpdateOneWithoutEngagementLetterNestedInput>;
  Event?: InputMaybe<EventUpdateOneWithoutEngagementLetterNestedInput>;
  Fee?: InputMaybe<FeeUpdateOneWithoutEngagementLetterNestedInput>;
  FileList?: InputMaybe<FileUpdateManyWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MIC?: InputMaybe<MemberUpdateOneWithoutEngagementLettersAsMicNestedInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Members?: InputMaybe<MemberUpdateManyWithoutEngagementLettersAsMemberNestedInput>;
  Purposes?: InputMaybe<PurposesMappingUpdateManyWithoutEngagementLetterNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUpdateWithoutCpvPropertiesInput = {
  ApprovedBy?: InputMaybe<MemberUpdateOneWithoutApprovedEngagementLettersNestedInput>;
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Client?: InputMaybe<ClientUpdateOneWithoutEngagementLetterNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUpdateManyWithoutEngagementLetterNestedInput>;
  Event?: InputMaybe<EventUpdateOneWithoutEngagementLetterNestedInput>;
  Fee?: InputMaybe<FeeUpdateOneWithoutEngagementLetterNestedInput>;
  FileList?: InputMaybe<FileUpdateManyWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MIC?: InputMaybe<MemberUpdateOneWithoutEngagementLettersAsMicNestedInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Members?: InputMaybe<MemberUpdateManyWithoutEngagementLettersAsMemberNestedInput>;
  Purposes?: InputMaybe<PurposesMappingUpdateManyWithoutEngagementLetterNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUpdateWithoutEventInput = {
  ApprovedBy?: InputMaybe<MemberUpdateOneWithoutApprovedEngagementLettersNestedInput>;
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Client?: InputMaybe<ClientUpdateOneWithoutEngagementLetterNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUpdateManyWithoutEngagementLetterNestedInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUpdateOneWithoutEngagementLetterNestedInput>;
  Fee?: InputMaybe<FeeUpdateOneWithoutEngagementLetterNestedInput>;
  FileList?: InputMaybe<FileUpdateManyWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MIC?: InputMaybe<MemberUpdateOneWithoutEngagementLettersAsMicNestedInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Members?: InputMaybe<MemberUpdateManyWithoutEngagementLettersAsMemberNestedInput>;
  Purposes?: InputMaybe<PurposesMappingUpdateManyWithoutEngagementLetterNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUpdateWithoutFeeInput = {
  ApprovedBy?: InputMaybe<MemberUpdateOneWithoutApprovedEngagementLettersNestedInput>;
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Client?: InputMaybe<ClientUpdateOneWithoutEngagementLetterNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUpdateManyWithoutEngagementLetterNestedInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUpdateOneWithoutEngagementLetterNestedInput>;
  Event?: InputMaybe<EventUpdateOneWithoutEngagementLetterNestedInput>;
  FileList?: InputMaybe<FileUpdateManyWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MIC?: InputMaybe<MemberUpdateOneWithoutEngagementLettersAsMicNestedInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Members?: InputMaybe<MemberUpdateManyWithoutEngagementLettersAsMemberNestedInput>;
  Purposes?: InputMaybe<PurposesMappingUpdateManyWithoutEngagementLetterNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUpdateWithoutFileListInput = {
  ApprovedBy?: InputMaybe<MemberUpdateOneWithoutApprovedEngagementLettersNestedInput>;
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Client?: InputMaybe<ClientUpdateOneWithoutEngagementLetterNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUpdateManyWithoutEngagementLetterNestedInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUpdateOneWithoutEngagementLetterNestedInput>;
  Event?: InputMaybe<EventUpdateOneWithoutEngagementLetterNestedInput>;
  Fee?: InputMaybe<FeeUpdateOneWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MIC?: InputMaybe<MemberUpdateOneWithoutEngagementLettersAsMicNestedInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Members?: InputMaybe<MemberUpdateManyWithoutEngagementLettersAsMemberNestedInput>;
  Purposes?: InputMaybe<PurposesMappingUpdateManyWithoutEngagementLetterNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUpdateWithoutMicInput = {
  ApprovedBy?: InputMaybe<MemberUpdateOneWithoutApprovedEngagementLettersNestedInput>;
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Client?: InputMaybe<ClientUpdateOneWithoutEngagementLetterNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUpdateManyWithoutEngagementLetterNestedInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUpdateOneWithoutEngagementLetterNestedInput>;
  Event?: InputMaybe<EventUpdateOneWithoutEngagementLetterNestedInput>;
  Fee?: InputMaybe<FeeUpdateOneWithoutEngagementLetterNestedInput>;
  FileList?: InputMaybe<FileUpdateManyWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Members?: InputMaybe<MemberUpdateManyWithoutEngagementLettersAsMemberNestedInput>;
  Purposes?: InputMaybe<PurposesMappingUpdateManyWithoutEngagementLetterNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUpdateWithoutMembersInput = {
  ApprovedBy?: InputMaybe<MemberUpdateOneWithoutApprovedEngagementLettersNestedInput>;
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Client?: InputMaybe<ClientUpdateOneWithoutEngagementLetterNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUpdateManyWithoutEngagementLetterNestedInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUpdateOneWithoutEngagementLetterNestedInput>;
  Event?: InputMaybe<EventUpdateOneWithoutEngagementLetterNestedInput>;
  Fee?: InputMaybe<FeeUpdateOneWithoutEngagementLetterNestedInput>;
  FileList?: InputMaybe<FileUpdateManyWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MIC?: InputMaybe<MemberUpdateOneWithoutEngagementLettersAsMicNestedInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Purposes?: InputMaybe<PurposesMappingUpdateManyWithoutEngagementLetterNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUpdateWithoutPurposesInput = {
  ApprovedBy?: InputMaybe<MemberUpdateOneWithoutApprovedEngagementLettersNestedInput>;
  City?: InputMaybe<EnumCityFieldUpdateOperationsInput>;
  Client?: InputMaybe<ClientUpdateOneWithoutEngagementLetterNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUpdateManyWithoutEngagementLetterNestedInput>;
  CpvProperties?: InputMaybe<CpvPropertiesUpdateOneWithoutEngagementLetterNestedInput>;
  Event?: InputMaybe<EventUpdateOneWithoutEngagementLetterNestedInput>;
  Fee?: InputMaybe<FeeUpdateOneWithoutEngagementLetterNestedInput>;
  FileList?: InputMaybe<FileUpdateManyWithoutEngagementLetterNestedInput>;
  FileStatus?: InputMaybe<EnumFileStatusFieldUpdateOperationsInput>;
  JobType?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
  MIC?: InputMaybe<MemberUpdateOneWithoutEngagementLettersAsMicNestedInput>;
  MailStatus?: InputMaybe<EnumMailStatusFieldUpdateOperationsInput>;
  Members?: InputMaybe<MemberUpdateManyWithoutEngagementLettersAsMemberNestedInput>;
  Status?: InputMaybe<NullableEnumEngagementLetterStatusFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  calendarEvent?: InputMaybe<BoolFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  elRefCodeOnly?: InputMaybe<BoolFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isMbp?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  numberOfWeek?: InputMaybe<NullableFloatFieldUpdateOperationsInput>;
  remark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  scopesAndPurposesTags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  staff?: InputMaybe<Array<Scalars["String"]["input"]>>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type EngagementLetterUpdatescopesAndPurposesTagsInput = {
  push?: InputMaybe<Array<Scalars["String"]["input"]>>;
  set?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type EngagementLetterUpdatestaffInput = {
  push?: InputMaybe<Array<Scalars["String"]["input"]>>;
  set?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type EngagementLetterUpsertWithWhereUniqueWithoutApprovedByInput = {
  create: EngagementLetterCreateWithoutApprovedByInput;
  update: EngagementLetterUpdateWithoutApprovedByInput;
  where: EngagementLetterWhereUniqueInput;
};

export type EngagementLetterUpsertWithWhereUniqueWithoutMicInput = {
  create: EngagementLetterCreateWithoutMicInput;
  update: EngagementLetterUpdateWithoutMicInput;
  where: EngagementLetterWhereUniqueInput;
};

export type EngagementLetterUpsertWithWhereUniqueWithoutMembersInput = {
  create: EngagementLetterCreateWithoutMembersInput;
  update: EngagementLetterUpdateWithoutMembersInput;
  where: EngagementLetterWhereUniqueInput;
};

export type EngagementLetterUpsertWithoutClientInput = {
  create: EngagementLetterCreateWithoutClientInput;
  update: EngagementLetterUpdateWithoutClientInput;
  where?: InputMaybe<EngagementLetterWhereInput>;
};

export type EngagementLetterUpsertWithoutCommentsInput = {
  create: EngagementLetterCreateWithoutCommentsInput;
  update: EngagementLetterUpdateWithoutCommentsInput;
  where?: InputMaybe<EngagementLetterWhereInput>;
};

export type EngagementLetterUpsertWithoutCpvPropertiesInput = {
  create: EngagementLetterCreateWithoutCpvPropertiesInput;
  update: EngagementLetterUpdateWithoutCpvPropertiesInput;
  where?: InputMaybe<EngagementLetterWhereInput>;
};

export type EngagementLetterUpsertWithoutEventInput = {
  create: EngagementLetterCreateWithoutEventInput;
  update: EngagementLetterUpdateWithoutEventInput;
  where?: InputMaybe<EngagementLetterWhereInput>;
};

export type EngagementLetterUpsertWithoutFeeInput = {
  create: EngagementLetterCreateWithoutFeeInput;
  update: EngagementLetterUpdateWithoutFeeInput;
  where?: InputMaybe<EngagementLetterWhereInput>;
};

export type EngagementLetterUpsertWithoutFileListInput = {
  create: EngagementLetterCreateWithoutFileListInput;
  update: EngagementLetterUpdateWithoutFileListInput;
  where?: InputMaybe<EngagementLetterWhereInput>;
};

export type EngagementLetterUpsertWithoutPurposesInput = {
  create: EngagementLetterCreateWithoutPurposesInput;
  update: EngagementLetterUpdateWithoutPurposesInput;
  where?: InputMaybe<EngagementLetterWhereInput>;
};

export type EngagementLetterWhereInput = {
  AND?: InputMaybe<Array<EngagementLetterWhereInput>>;
  ApprovedBy?: InputMaybe<MemberNullableRelationFilter>;
  City?: InputMaybe<EnumCityFilter>;
  Client?: InputMaybe<ClientNullableRelationFilter>;
  Comments?: InputMaybe<EngagementLetterCommentListRelationFilter>;
  CpvProperties?: InputMaybe<CpvPropertiesNullableRelationFilter>;
  Event?: InputMaybe<EventNullableRelationFilter>;
  Fee?: InputMaybe<FeeNullableRelationFilter>;
  FileList?: InputMaybe<FileListRelationFilter>;
  FileStatus?: InputMaybe<EnumFileStatusFilter>;
  JobType?: InputMaybe<EnumJobTypeFilter>;
  MIC?: InputMaybe<MemberNullableRelationFilter>;
  MailStatus?: InputMaybe<EnumMailStatusFilter>;
  Members?: InputMaybe<MemberListRelationFilter>;
  NOT?: InputMaybe<Array<EngagementLetterWhereInput>>;
  OR?: InputMaybe<Array<EngagementLetterWhereInput>>;
  Purposes?: InputMaybe<PurposesMappingListRelationFilter>;
  Status?: InputMaybe<EnumEngagementLetterStatusNullableFilter>;
  approvedAt?: InputMaybe<DateTimeNullableFilter>;
  approverId?: InputMaybe<StringNullableFilter>;
  calendarEvent?: InputMaybe<BoolFilter>;
  code?: InputMaybe<StringFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  createdBy?: InputMaybe<StringNullableFilter>;
  date?: InputMaybe<DateTimeFilter>;
  elRefCodeOnly?: InputMaybe<BoolFilter>;
  eventId?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<StringFilter>;
  isMbp?: InputMaybe<BoolFilter>;
  micId?: InputMaybe<StringNullableFilter>;
  name?: InputMaybe<StringFilter>;
  numberOfWeek?: InputMaybe<FloatNullableFilter>;
  remark?: InputMaybe<StringNullableFilter>;
  scopesAndPurposesTags?: InputMaybe<StringNullableListFilter>;
  staff?: InputMaybe<StringNullableListFilter>;
  updatedAt?: InputMaybe<DateTimeFilter>;
  updatedBy?: InputMaybe<StringNullableFilter>;
  valuationDate?: InputMaybe<DateTimeNullableFilter>;
};

export type EngagementLetterWhereUniqueInput = {
  AND?: InputMaybe<Array<EngagementLetterWhereInput>>;
  ApprovedBy?: InputMaybe<MemberNullableRelationFilter>;
  City?: InputMaybe<EnumCityFilter>;
  Client?: InputMaybe<ClientNullableRelationFilter>;
  Comments?: InputMaybe<EngagementLetterCommentListRelationFilter>;
  CpvProperties?: InputMaybe<CpvPropertiesNullableRelationFilter>;
  Event?: InputMaybe<EventNullableRelationFilter>;
  Fee?: InputMaybe<FeeNullableRelationFilter>;
  FileList?: InputMaybe<FileListRelationFilter>;
  FileStatus?: InputMaybe<EnumFileStatusFilter>;
  JobType?: InputMaybe<EnumJobTypeFilter>;
  MIC?: InputMaybe<MemberNullableRelationFilter>;
  MailStatus?: InputMaybe<EnumMailStatusFilter>;
  Members?: InputMaybe<MemberListRelationFilter>;
  NOT?: InputMaybe<Array<EngagementLetterWhereInput>>;
  OR?: InputMaybe<Array<EngagementLetterWhereInput>>;
  Purposes?: InputMaybe<PurposesMappingListRelationFilter>;
  Status?: InputMaybe<EnumEngagementLetterStatusNullableFilter>;
  approvedAt?: InputMaybe<DateTimeNullableFilter>;
  approverId?: InputMaybe<StringNullableFilter>;
  calendarEvent?: InputMaybe<BoolFilter>;
  code?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<DateTimeFilter>;
  createdBy?: InputMaybe<StringNullableFilter>;
  date?: InputMaybe<DateTimeFilter>;
  elRefCodeOnly?: InputMaybe<BoolFilter>;
  eventId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isMbp?: InputMaybe<BoolFilter>;
  micId?: InputMaybe<StringNullableFilter>;
  name?: InputMaybe<StringFilter>;
  numberOfWeek?: InputMaybe<FloatNullableFilter>;
  remark?: InputMaybe<StringNullableFilter>;
  scopesAndPurposesTags?: InputMaybe<StringNullableListFilter>;
  staff?: InputMaybe<StringNullableListFilter>;
  updatedAt?: InputMaybe<DateTimeFilter>;
  updatedBy?: InputMaybe<StringNullableFilter>;
  valuationDate?: InputMaybe<DateTimeNullableFilter>;
};

export type EngagementLetterWithScopes = {
  engagementLetter: EngagementLetter;
  scopes: Array<EngagementLetterScope>;
};

export type EnumCircularScopesFieldUpdateOperationsInput = {
  set?: InputMaybe<CircularScopes>;
};

export type EnumCircularScopesFilter = {
  equals?: InputMaybe<CircularScopes>;
  in?: InputMaybe<Array<CircularScopes>>;
  not?: InputMaybe<NestedEnumCircularScopesFilter>;
  notIn?: InputMaybe<Array<CircularScopes>>;
};

export type EnumCircularScopesWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumCircularScopesFilter>;
  _min?: InputMaybe<NestedEnumCircularScopesFilter>;
  equals?: InputMaybe<CircularScopes>;
  in?: InputMaybe<Array<CircularScopes>>;
  not?: InputMaybe<NestedEnumCircularScopesWithAggregatesFilter>;
  notIn?: InputMaybe<Array<CircularScopes>>;
};

export type EnumCityFieldUpdateOperationsInput = {
  set?: InputMaybe<City>;
};

export type EnumCityFilter = {
  equals?: InputMaybe<City>;
  in?: InputMaybe<Array<City>>;
  not?: InputMaybe<NestedEnumCityFilter>;
  notIn?: InputMaybe<Array<City>>;
};

export type EnumCityWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumCityFilter>;
  _min?: InputMaybe<NestedEnumCityFilter>;
  equals?: InputMaybe<City>;
  in?: InputMaybe<Array<City>>;
  not?: InputMaybe<NestedEnumCityWithAggregatesFilter>;
  notIn?: InputMaybe<Array<City>>;
};

export type EnumCurrencyFieldUpdateOperationsInput = {
  set?: InputMaybe<Currency>;
};

export type EnumCurrencyFilter = {
  equals?: InputMaybe<Currency>;
  in?: InputMaybe<Array<Currency>>;
  not?: InputMaybe<NestedEnumCurrencyFilter>;
  notIn?: InputMaybe<Array<Currency>>;
};

export type EnumCurrencyWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumCurrencyFilter>;
  _min?: InputMaybe<NestedEnumCurrencyFilter>;
  equals?: InputMaybe<Currency>;
  in?: InputMaybe<Array<Currency>>;
  not?: InputMaybe<NestedEnumCurrencyWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Currency>>;
};

export type EnumEngagementLetterStatusNullableFilter = {
  equals?: InputMaybe<EngagementLetterStatus>;
  in?: InputMaybe<Array<EngagementLetterStatus>>;
  not?: InputMaybe<NestedEnumEngagementLetterStatusNullableFilter>;
  notIn?: InputMaybe<Array<EngagementLetterStatus>>;
};

export type EnumEngagementLetterStatusNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedEnumEngagementLetterStatusNullableFilter>;
  _min?: InputMaybe<NestedEnumEngagementLetterStatusNullableFilter>;
  equals?: InputMaybe<EngagementLetterStatus>;
  in?: InputMaybe<Array<EngagementLetterStatus>>;
  not?: InputMaybe<NestedEnumEngagementLetterStatusNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<EngagementLetterStatus>>;
};

export type EnumEventStatusFieldUpdateOperationsInput = {
  set?: InputMaybe<EventStatus>;
};

export type EnumEventStatusFilter = {
  equals?: InputMaybe<EventStatus>;
  in?: InputMaybe<Array<EventStatus>>;
  not?: InputMaybe<NestedEnumEventStatusFilter>;
  notIn?: InputMaybe<Array<EventStatus>>;
};

export type EnumEventStatusWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumEventStatusFilter>;
  _min?: InputMaybe<NestedEnumEventStatusFilter>;
  equals?: InputMaybe<EventStatus>;
  in?: InputMaybe<Array<EventStatus>>;
  not?: InputMaybe<NestedEnumEventStatusWithAggregatesFilter>;
  notIn?: InputMaybe<Array<EventStatus>>;
};

export type EnumEventSubscriptionKindFieldUpdateOperationsInput = {
  set?: InputMaybe<EventSubscriptionKind>;
};

export type EnumEventSubscriptionKindFilter = {
  equals?: InputMaybe<EventSubscriptionKind>;
  in?: InputMaybe<Array<EventSubscriptionKind>>;
  not?: InputMaybe<NestedEnumEventSubscriptionKindFilter>;
  notIn?: InputMaybe<Array<EventSubscriptionKind>>;
};

export type EnumEventSubscriptionKindWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumEventSubscriptionKindFilter>;
  _min?: InputMaybe<NestedEnumEventSubscriptionKindFilter>;
  equals?: InputMaybe<EventSubscriptionKind>;
  in?: InputMaybe<Array<EventSubscriptionKind>>;
  not?: InputMaybe<NestedEnumEventSubscriptionKindWithAggregatesFilter>;
  notIn?: InputMaybe<Array<EventSubscriptionKind>>;
};

export type EnumFileStatusFieldUpdateOperationsInput = {
  set?: InputMaybe<FileStatus>;
};

export type EnumFileStatusFilter = {
  equals?: InputMaybe<FileStatus>;
  in?: InputMaybe<Array<FileStatus>>;
  not?: InputMaybe<NestedEnumFileStatusFilter>;
  notIn?: InputMaybe<Array<FileStatus>>;
};

export type EnumFileStatusWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumFileStatusFilter>;
  _min?: InputMaybe<NestedEnumFileStatusFilter>;
  equals?: InputMaybe<FileStatus>;
  in?: InputMaybe<Array<FileStatus>>;
  not?: InputMaybe<NestedEnumFileStatusWithAggregatesFilter>;
  notIn?: InputMaybe<Array<FileStatus>>;
};

export type EnumFileTagFieldUpdateOperationsInput = {
  set?: InputMaybe<FileTag>;
};

export type EnumFileTagFilter = {
  equals?: InputMaybe<FileTag>;
  in?: InputMaybe<Array<FileTag>>;
  not?: InputMaybe<NestedEnumFileTagFilter>;
  notIn?: InputMaybe<Array<FileTag>>;
};

export type EnumFileTagWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumFileTagFilter>;
  _min?: InputMaybe<NestedEnumFileTagFilter>;
  equals?: InputMaybe<FileTag>;
  in?: InputMaybe<Array<FileTag>>;
  not?: InputMaybe<NestedEnumFileTagWithAggregatesFilter>;
  notIn?: InputMaybe<Array<FileTag>>;
};

export type EnumFinancialReportScopeFieldUpdateOperationsInput = {
  set?: InputMaybe<FinancialReportScope>;
};

export type EnumFinancialReportScopeFilter = {
  equals?: InputMaybe<FinancialReportScope>;
  in?: InputMaybe<Array<FinancialReportScope>>;
  not?: InputMaybe<NestedEnumFinancialReportScopeFilter>;
  notIn?: InputMaybe<Array<FinancialReportScope>>;
};

export type EnumFinancialReportScopeWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumFinancialReportScopeFilter>;
  _min?: InputMaybe<NestedEnumFinancialReportScopeFilter>;
  equals?: InputMaybe<FinancialReportScope>;
  in?: InputMaybe<Array<FinancialReportScope>>;
  not?: InputMaybe<NestedEnumFinancialReportScopeWithAggregatesFilter>;
  notIn?: InputMaybe<Array<FinancialReportScope>>;
};

export type EnumInternalReferenceScopesFieldUpdateOperationsInput = {
  set?: InputMaybe<InternalReferenceScopes>;
};

export type EnumInternalReferenceScopesFilter = {
  equals?: InputMaybe<InternalReferenceScopes>;
  in?: InputMaybe<Array<InternalReferenceScopes>>;
  not?: InputMaybe<NestedEnumInternalReferenceScopesFilter>;
  notIn?: InputMaybe<Array<InternalReferenceScopes>>;
};

export type EnumInternalReferenceScopesWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumInternalReferenceScopesFilter>;
  _min?: InputMaybe<NestedEnumInternalReferenceScopesFilter>;
  equals?: InputMaybe<InternalReferenceScopes>;
  in?: InputMaybe<Array<InternalReferenceScopes>>;
  not?: InputMaybe<NestedEnumInternalReferenceScopesWithAggregatesFilter>;
  notIn?: InputMaybe<Array<InternalReferenceScopes>>;
};

export type EnumIssuerOrGrantorNullableFilter = {
  equals?: InputMaybe<IssuerOrGrantor>;
  in?: InputMaybe<Array<IssuerOrGrantor>>;
  not?: InputMaybe<NestedEnumIssuerOrGrantorNullableFilter>;
  notIn?: InputMaybe<Array<IssuerOrGrantor>>;
};

export type EnumIssuerOrGrantorNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedEnumIssuerOrGrantorNullableFilter>;
  _min?: InputMaybe<NestedEnumIssuerOrGrantorNullableFilter>;
  equals?: InputMaybe<IssuerOrGrantor>;
  in?: InputMaybe<Array<IssuerOrGrantor>>;
  not?: InputMaybe<NestedEnumIssuerOrGrantorNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<IssuerOrGrantor>>;
};

export type EnumJobTypeFieldUpdateOperationsInput = {
  set?: InputMaybe<JobType>;
};

export type EnumJobTypeFilter = {
  equals?: InputMaybe<JobType>;
  in?: InputMaybe<Array<JobType>>;
  not?: InputMaybe<NestedEnumJobTypeFilter>;
  notIn?: InputMaybe<Array<JobType>>;
};

export type EnumJobTypeWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumJobTypeFilter>;
  _min?: InputMaybe<NestedEnumJobTypeFilter>;
  equals?: InputMaybe<JobType>;
  in?: InputMaybe<Array<JobType>>;
  not?: InputMaybe<NestedEnumJobTypeWithAggregatesFilter>;
  notIn?: InputMaybe<Array<JobType>>;
};

export type EnumMailStatusFieldUpdateOperationsInput = {
  set?: InputMaybe<MailStatus>;
};

export type EnumMailStatusFilter = {
  equals?: InputMaybe<MailStatus>;
  in?: InputMaybe<Array<MailStatus>>;
  not?: InputMaybe<NestedEnumMailStatusFilter>;
  notIn?: InputMaybe<Array<MailStatus>>;
};

export type EnumMailStatusWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumMailStatusFilter>;
  _min?: InputMaybe<NestedEnumMailStatusFilter>;
  equals?: InputMaybe<MailStatus>;
  in?: InputMaybe<Array<MailStatus>>;
  not?: InputMaybe<NestedEnumMailStatusWithAggregatesFilter>;
  notIn?: InputMaybe<Array<MailStatus>>;
};

export type EnumReportingGaapNullableListFilter = {
  equals?: InputMaybe<Array<ReportingGaap>>;
  has?: InputMaybe<ReportingGaap>;
  hasEvery?: InputMaybe<Array<ReportingGaap>>;
  hasSome?: InputMaybe<Array<ReportingGaap>>;
  isEmpty?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type EnumTypeOfTransactionFieldUpdateOperationsInput = {
  set?: InputMaybe<TypeOfTransaction>;
};

export type EnumTypeOfTransactionFilter = {
  equals?: InputMaybe<TypeOfTransaction>;
  in?: InputMaybe<Array<TypeOfTransaction>>;
  not?: InputMaybe<NestedEnumTypeOfTransactionFilter>;
  notIn?: InputMaybe<Array<TypeOfTransaction>>;
};

export type EnumTypeOfTransactionNullableFilter = {
  equals?: InputMaybe<TypeOfTransaction>;
  in?: InputMaybe<Array<TypeOfTransaction>>;
  not?: InputMaybe<NestedEnumTypeOfTransactionNullableFilter>;
  notIn?: InputMaybe<Array<TypeOfTransaction>>;
};

export type EnumTypeOfTransactionNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedEnumTypeOfTransactionNullableFilter>;
  _min?: InputMaybe<NestedEnumTypeOfTransactionNullableFilter>;
  equals?: InputMaybe<TypeOfTransaction>;
  in?: InputMaybe<Array<TypeOfTransaction>>;
  not?: InputMaybe<NestedEnumTypeOfTransactionNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<TypeOfTransaction>>;
};

export type EnumTypeOfTransactionWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumTypeOfTransactionFilter>;
  _min?: InputMaybe<NestedEnumTypeOfTransactionFilter>;
  equals?: InputMaybe<TypeOfTransaction>;
  in?: InputMaybe<Array<TypeOfTransaction>>;
  not?: InputMaybe<NestedEnumTypeOfTransactionWithAggregatesFilter>;
  notIn?: InputMaybe<Array<TypeOfTransaction>>;
};

export type EnumValuationMethodNullableFilter = {
  equals?: InputMaybe<ValuationMethod>;
  in?: InputMaybe<Array<ValuationMethod>>;
  not?: InputMaybe<NestedEnumValuationMethodNullableFilter>;
  notIn?: InputMaybe<Array<ValuationMethod>>;
};

export type EnumValuationMethodNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedEnumValuationMethodNullableFilter>;
  _min?: InputMaybe<NestedEnumValuationMethodNullableFilter>;
  equals?: InputMaybe<ValuationMethod>;
  in?: InputMaybe<Array<ValuationMethod>>;
  not?: InputMaybe<NestedEnumValuationMethodNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<ValuationMethod>>;
};

export type Event = {
  EngagementLetter?: Maybe<EngagementLetter>;
  Status: EventStatus;
  createdAt: Scalars["DateTime"]["output"];
  eventId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  updatedAt: Scalars["DateTime"]["output"];
  userEmail: Scalars["String"]["output"];
  userId: Scalars["String"]["output"];
};

export type EventEngagementLetterArgs = {
  where?: InputMaybe<EngagementLetterWhereInput>;
};

export type EventCountAggregateOutputType = {
  Status: Scalars["Int"]["output"];
  _all: Scalars["Int"]["output"];
  createdAt: Scalars["Int"]["output"];
  eventId: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  updatedAt: Scalars["Int"]["output"];
  userEmail: Scalars["Int"]["output"];
  userId: Scalars["Int"]["output"];
};

export type EventCountOrderByAggregateInput = {
  Status?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  eventId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  userEmail?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type EventCreateInput = {
  EngagementLetter?: InputMaybe<EngagementLetterCreateNestedOneWithoutEventInput>;
  Status?: InputMaybe<EventStatus>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  eventId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  userEmail: Scalars["String"]["input"];
  userId: Scalars["String"]["input"];
};

export type EventCreateManyInput = {
  Status?: InputMaybe<EventStatus>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  eventId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  userEmail: Scalars["String"]["input"];
  userId: Scalars["String"]["input"];
};

export type EventCreateNestedOneWithoutEngagementLetterInput = {
  connect?: InputMaybe<EventWhereUniqueInput>;
  connectOrCreate?: InputMaybe<EventCreateOrConnectWithoutEngagementLetterInput>;
  create?: InputMaybe<EventCreateWithoutEngagementLetterInput>;
};

export type EventCreateOrConnectWithoutEngagementLetterInput = {
  create: EventCreateWithoutEngagementLetterInput;
  where: EventWhereUniqueInput;
};

export type EventCreateWithoutEngagementLetterInput = {
  Status?: InputMaybe<EventStatus>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  eventId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  userEmail: Scalars["String"]["input"];
  userId: Scalars["String"]["input"];
};

export type EventMaxAggregateOutputType = {
  Status?: Maybe<EventStatus>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  eventId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  updatedAt?: Maybe<Scalars["DateTime"]["output"]>;
  userEmail?: Maybe<Scalars["String"]["output"]>;
  userId?: Maybe<Scalars["String"]["output"]>;
};

export type EventMaxOrderByAggregateInput = {
  Status?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  eventId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  userEmail?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type EventMinAggregateOutputType = {
  Status?: Maybe<EventStatus>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  eventId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  updatedAt?: Maybe<Scalars["DateTime"]["output"]>;
  userEmail?: Maybe<Scalars["String"]["output"]>;
  userId?: Maybe<Scalars["String"]["output"]>;
};

export type EventMinOrderByAggregateInput = {
  Status?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  eventId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  userEmail?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type EventNullableRelationFilter = {
  is?: InputMaybe<EventWhereInput>;
  isNot?: InputMaybe<EventWhereInput>;
};

export type EventOrderByWithAggregationInput = {
  Status?: InputMaybe<SortOrder>;
  _count?: InputMaybe<EventCountOrderByAggregateInput>;
  _max?: InputMaybe<EventMaxOrderByAggregateInput>;
  _min?: InputMaybe<EventMinOrderByAggregateInput>;
  createdAt?: InputMaybe<SortOrder>;
  eventId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  userEmail?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type EventOrderByWithRelationInput = {
  EngagementLetter?: InputMaybe<EngagementLetterOrderByWithRelationInput>;
  Status?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  eventId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  userEmail?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export enum EventScalarFieldEnum {
  Status = "Status",
  CreatedAt = "createdAt",
  EventId = "eventId",
  Id = "id",
  UpdatedAt = "updatedAt",
  UserEmail = "userEmail",
  UserId = "userId",
}

export type EventScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<EventScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<EventScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<EventScalarWhereWithAggregatesInput>>;
  Status?: InputMaybe<EnumEventStatusWithAggregatesFilter>;
  createdAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  eventId?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  updatedAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  userEmail?: InputMaybe<StringWithAggregatesFilter>;
  userId?: InputMaybe<StringWithAggregatesFilter>;
};

export enum EventStatus {
  Canceled = "CANCELED",
  Completed = "COMPLETED",
  Created = "CREATED",
  Init = "INIT",
}

export type EventSubscription = {
  Kind: EventSubscriptionKind;
  createdAt: Scalars["DateTime"]["output"];
  expiredDate: Scalars["DateTime"]["output"];
  id: Scalars["String"]["output"];
  notificationUrl: Scalars["String"]["output"];
  updatedAt: Scalars["DateTime"]["output"];
  userId: Scalars["String"]["output"];
};

export type EventSubscriptionCountAggregateOutputType = {
  Kind: Scalars["Int"]["output"];
  _all: Scalars["Int"]["output"];
  createdAt: Scalars["Int"]["output"];
  expiredDate: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  notificationUrl: Scalars["Int"]["output"];
  updatedAt: Scalars["Int"]["output"];
  userId: Scalars["Int"]["output"];
};

export type EventSubscriptionCountOrderByAggregateInput = {
  Kind?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  expiredDate?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  notificationUrl?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type EventSubscriptionCreateInput = {
  Kind: EventSubscriptionKind;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  expiredDate: Scalars["DateTime"]["input"];
  id: Scalars["String"]["input"];
  notificationUrl: Scalars["String"]["input"];
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  userId: Scalars["String"]["input"];
};

export type EventSubscriptionCreateManyInput = {
  Kind: EventSubscriptionKind;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  expiredDate: Scalars["DateTime"]["input"];
  id: Scalars["String"]["input"];
  notificationUrl: Scalars["String"]["input"];
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  userId: Scalars["String"]["input"];
};

export enum EventSubscriptionKind {
  Created = "created",
  Deleted = "deleted",
  Updated = "updated",
}

export type EventSubscriptionMaxAggregateOutputType = {
  Kind?: Maybe<EventSubscriptionKind>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  expiredDate?: Maybe<Scalars["DateTime"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  notificationUrl?: Maybe<Scalars["String"]["output"]>;
  updatedAt?: Maybe<Scalars["DateTime"]["output"]>;
  userId?: Maybe<Scalars["String"]["output"]>;
};

export type EventSubscriptionMaxOrderByAggregateInput = {
  Kind?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  expiredDate?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  notificationUrl?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type EventSubscriptionMinAggregateOutputType = {
  Kind?: Maybe<EventSubscriptionKind>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  expiredDate?: Maybe<Scalars["DateTime"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  notificationUrl?: Maybe<Scalars["String"]["output"]>;
  updatedAt?: Maybe<Scalars["DateTime"]["output"]>;
  userId?: Maybe<Scalars["String"]["output"]>;
};

export type EventSubscriptionMinOrderByAggregateInput = {
  Kind?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  expiredDate?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  notificationUrl?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type EventSubscriptionOrderByWithAggregationInput = {
  Kind?: InputMaybe<SortOrder>;
  _count?: InputMaybe<EventSubscriptionCountOrderByAggregateInput>;
  _max?: InputMaybe<EventSubscriptionMaxOrderByAggregateInput>;
  _min?: InputMaybe<EventSubscriptionMinOrderByAggregateInput>;
  createdAt?: InputMaybe<SortOrder>;
  expiredDate?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  notificationUrl?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type EventSubscriptionOrderByWithRelationInput = {
  Kind?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  expiredDate?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  notificationUrl?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export enum EventSubscriptionScalarFieldEnum {
  Kind = "Kind",
  CreatedAt = "createdAt",
  ExpiredDate = "expiredDate",
  Id = "id",
  NotificationUrl = "notificationUrl",
  UpdatedAt = "updatedAt",
  UserId = "userId",
}

export type EventSubscriptionScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<EventSubscriptionScalarWhereWithAggregatesInput>>;
  Kind?: InputMaybe<EnumEventSubscriptionKindWithAggregatesFilter>;
  NOT?: InputMaybe<Array<EventSubscriptionScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<EventSubscriptionScalarWhereWithAggregatesInput>>;
  createdAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  expiredDate?: InputMaybe<DateTimeWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  notificationUrl?: InputMaybe<StringWithAggregatesFilter>;
  updatedAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  userId?: InputMaybe<StringWithAggregatesFilter>;
};

export type EventSubscriptionUncheckedCreateInput = {
  Kind: EventSubscriptionKind;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  expiredDate: Scalars["DateTime"]["input"];
  id: Scalars["String"]["input"];
  notificationUrl: Scalars["String"]["input"];
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  userId: Scalars["String"]["input"];
};

export type EventSubscriptionUncheckedUpdateInput = {
  Kind?: InputMaybe<EnumEventSubscriptionKindFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  expiredDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  notificationUrl?: InputMaybe<StringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type EventSubscriptionUncheckedUpdateManyInput = {
  Kind?: InputMaybe<EnumEventSubscriptionKindFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  expiredDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  notificationUrl?: InputMaybe<StringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type EventSubscriptionUpdateInput = {
  Kind?: InputMaybe<EnumEventSubscriptionKindFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  expiredDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  notificationUrl?: InputMaybe<StringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type EventSubscriptionUpdateManyMutationInput = {
  Kind?: InputMaybe<EnumEventSubscriptionKindFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  expiredDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  notificationUrl?: InputMaybe<StringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type EventSubscriptionWhereInput = {
  AND?: InputMaybe<Array<EventSubscriptionWhereInput>>;
  Kind?: InputMaybe<EnumEventSubscriptionKindFilter>;
  NOT?: InputMaybe<Array<EventSubscriptionWhereInput>>;
  OR?: InputMaybe<Array<EventSubscriptionWhereInput>>;
  createdAt?: InputMaybe<DateTimeFilter>;
  expiredDate?: InputMaybe<DateTimeFilter>;
  id?: InputMaybe<StringFilter>;
  notificationUrl?: InputMaybe<StringFilter>;
  updatedAt?: InputMaybe<DateTimeFilter>;
  userId?: InputMaybe<StringFilter>;
};

export type EventSubscriptionWhereUniqueInput = {
  AND?: InputMaybe<Array<EventSubscriptionWhereInput>>;
  Kind?: InputMaybe<EnumEventSubscriptionKindFilter>;
  NOT?: InputMaybe<Array<EventSubscriptionWhereInput>>;
  OR?: InputMaybe<Array<EventSubscriptionWhereInput>>;
  createdAt?: InputMaybe<DateTimeFilter>;
  expiredDate?: InputMaybe<DateTimeFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  notificationUrl?: InputMaybe<StringFilter>;
  updatedAt?: InputMaybe<DateTimeFilter>;
  userId?: InputMaybe<StringFilter>;
};

export type EventUncheckedCreateInput = {
  EngagementLetter?: InputMaybe<EngagementLetterUncheckedCreateNestedOneWithoutEventInput>;
  Status?: InputMaybe<EventStatus>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  eventId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  userEmail: Scalars["String"]["input"];
  userId: Scalars["String"]["input"];
};

export type EventUncheckedCreateWithoutEngagementLetterInput = {
  Status?: InputMaybe<EventStatus>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  eventId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  userEmail: Scalars["String"]["input"];
  userId: Scalars["String"]["input"];
};

export type EventUncheckedUpdateInput = {
  EngagementLetter?: InputMaybe<EngagementLetterUncheckedUpdateOneWithoutEventNestedInput>;
  Status?: InputMaybe<EnumEventStatusFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  eventId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  userEmail?: InputMaybe<StringFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type EventUncheckedUpdateManyInput = {
  Status?: InputMaybe<EnumEventStatusFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  eventId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  userEmail?: InputMaybe<StringFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type EventUncheckedUpdateWithoutEngagementLetterInput = {
  Status?: InputMaybe<EnumEventStatusFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  eventId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  userEmail?: InputMaybe<StringFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type EventUpdateInput = {
  EngagementLetter?: InputMaybe<EngagementLetterUpdateOneWithoutEventNestedInput>;
  Status?: InputMaybe<EnumEventStatusFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  eventId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  userEmail?: InputMaybe<StringFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type EventUpdateManyMutationInput = {
  Status?: InputMaybe<EnumEventStatusFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  eventId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  userEmail?: InputMaybe<StringFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type EventUpdateOneWithoutEngagementLetterNestedInput = {
  connect?: InputMaybe<EventWhereUniqueInput>;
  connectOrCreate?: InputMaybe<EventCreateOrConnectWithoutEngagementLetterInput>;
  create?: InputMaybe<EventCreateWithoutEngagementLetterInput>;
  delete?: InputMaybe<EventWhereInput>;
  disconnect?: InputMaybe<EventWhereInput>;
  update?: InputMaybe<EventUpdateToOneWithWhereWithoutEngagementLetterInput>;
  upsert?: InputMaybe<EventUpsertWithoutEngagementLetterInput>;
};

export type EventUpdateToOneWithWhereWithoutEngagementLetterInput = {
  data: EventUpdateWithoutEngagementLetterInput;
  where?: InputMaybe<EventWhereInput>;
};

export type EventUpdateWithoutEngagementLetterInput = {
  Status?: InputMaybe<EnumEventStatusFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  eventId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  userEmail?: InputMaybe<StringFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type EventUpsertWithoutEngagementLetterInput = {
  create: EventCreateWithoutEngagementLetterInput;
  update: EventUpdateWithoutEngagementLetterInput;
  where?: InputMaybe<EventWhereInput>;
};

export type EventWhereInput = {
  AND?: InputMaybe<Array<EventWhereInput>>;
  EngagementLetter?: InputMaybe<EngagementLetterNullableRelationFilter>;
  NOT?: InputMaybe<Array<EventWhereInput>>;
  OR?: InputMaybe<Array<EventWhereInput>>;
  Status?: InputMaybe<EnumEventStatusFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  eventId?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  updatedAt?: InputMaybe<DateTimeFilter>;
  userEmail?: InputMaybe<StringFilter>;
  userId?: InputMaybe<StringFilter>;
};

export type EventWhereUniqueInput = {
  AND?: InputMaybe<Array<EventWhereInput>>;
  EngagementLetter?: InputMaybe<EngagementLetterNullableRelationFilter>;
  NOT?: InputMaybe<Array<EventWhereInput>>;
  OR?: InputMaybe<Array<EventWhereInput>>;
  Status?: InputMaybe<EnumEventStatusFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  eventId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<DateTimeFilter>;
  userEmail?: InputMaybe<StringFilter>;
  userId?: InputMaybe<StringFilter>;
};

export type Fee = {
  EngagementLetter?: Maybe<EngagementLetter>;
  Terms: Array<Term>;
  _count: FeeCountOutputType;
  currency: Currency;
  disbursement?: Maybe<Scalars["Boolean"]["output"]>;
  engagementLetterId?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  inclusive?: Maybe<Scalars["Boolean"]["output"]>;
  totalPrice: Scalars["Float"]["output"];
  vat?: Maybe<Scalars["Boolean"]["output"]>;
};

export type FeeEngagementLetterArgs = {
  where?: InputMaybe<EngagementLetterWhereInput>;
};

export type FeeTermsArgs = {
  cursor?: InputMaybe<TermWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<TermScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<TermOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<TermWhereInput>;
};

export type FeeAvgAggregateOutputType = {
  totalPrice?: Maybe<Scalars["Float"]["output"]>;
};

export type FeeAvgOrderByAggregateInput = {
  totalPrice?: InputMaybe<SortOrder>;
};

export type FeeCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  currency: Scalars["Int"]["output"];
  disbursement: Scalars["Int"]["output"];
  engagementLetterId: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  inclusive: Scalars["Int"]["output"];
  totalPrice: Scalars["Int"]["output"];
  vat: Scalars["Int"]["output"];
};

export type FeeCountOrderByAggregateInput = {
  currency?: InputMaybe<SortOrder>;
  disbursement?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  inclusive?: InputMaybe<SortOrder>;
  totalPrice?: InputMaybe<SortOrder>;
  vat?: InputMaybe<SortOrder>;
};

export type FeeCountOutputType = {
  Terms: Scalars["Int"]["output"];
};

export type FeeCreateInput = {
  EngagementLetter?: InputMaybe<EngagementLetterCreateNestedOneWithoutFeeInput>;
  Terms?: InputMaybe<TermCreateNestedManyWithoutFeeInput>;
  currency: Currency;
  disbursement?: InputMaybe<Scalars["Boolean"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  inclusive?: InputMaybe<Scalars["Boolean"]["input"]>;
  totalPrice: Scalars["Float"]["input"];
  vat?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type FeeCreateManyInput = {
  currency: Currency;
  disbursement?: InputMaybe<Scalars["Boolean"]["input"]>;
  engagementLetterId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  inclusive?: InputMaybe<Scalars["Boolean"]["input"]>;
  totalPrice: Scalars["Float"]["input"];
  vat?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type FeeCreateNestedOneWithoutEngagementLetterInput = {
  connect?: InputMaybe<FeeWhereUniqueInput>;
  connectOrCreate?: InputMaybe<FeeCreateOrConnectWithoutEngagementLetterInput>;
  create?: InputMaybe<FeeCreateWithoutEngagementLetterInput>;
};

export type FeeCreateNestedOneWithoutTermsInput = {
  connect?: InputMaybe<FeeWhereUniqueInput>;
  connectOrCreate?: InputMaybe<FeeCreateOrConnectWithoutTermsInput>;
  create?: InputMaybe<FeeCreateWithoutTermsInput>;
};

export type FeeCreateOrConnectWithoutEngagementLetterInput = {
  create: FeeCreateWithoutEngagementLetterInput;
  where: FeeWhereUniqueInput;
};

export type FeeCreateOrConnectWithoutTermsInput = {
  create: FeeCreateWithoutTermsInput;
  where: FeeWhereUniqueInput;
};

export type FeeCreateWithoutEngagementLetterInput = {
  Terms?: InputMaybe<TermCreateNestedManyWithoutFeeInput>;
  currency: Currency;
  disbursement?: InputMaybe<Scalars["Boolean"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  inclusive?: InputMaybe<Scalars["Boolean"]["input"]>;
  totalPrice: Scalars["Float"]["input"];
  vat?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type FeeCreateWithoutTermsInput = {
  EngagementLetter?: InputMaybe<EngagementLetterCreateNestedOneWithoutFeeInput>;
  currency: Currency;
  disbursement?: InputMaybe<Scalars["Boolean"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  inclusive?: InputMaybe<Scalars["Boolean"]["input"]>;
  totalPrice: Scalars["Float"]["input"];
  vat?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type FeeMaxAggregateOutputType = {
  currency?: Maybe<Currency>;
  disbursement?: Maybe<Scalars["Boolean"]["output"]>;
  engagementLetterId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  inclusive?: Maybe<Scalars["Boolean"]["output"]>;
  totalPrice?: Maybe<Scalars["Float"]["output"]>;
  vat?: Maybe<Scalars["Boolean"]["output"]>;
};

export type FeeMaxOrderByAggregateInput = {
  currency?: InputMaybe<SortOrder>;
  disbursement?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  inclusive?: InputMaybe<SortOrder>;
  totalPrice?: InputMaybe<SortOrder>;
  vat?: InputMaybe<SortOrder>;
};

export type FeeMinAggregateOutputType = {
  currency?: Maybe<Currency>;
  disbursement?: Maybe<Scalars["Boolean"]["output"]>;
  engagementLetterId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  inclusive?: Maybe<Scalars["Boolean"]["output"]>;
  totalPrice?: Maybe<Scalars["Float"]["output"]>;
  vat?: Maybe<Scalars["Boolean"]["output"]>;
};

export type FeeMinOrderByAggregateInput = {
  currency?: InputMaybe<SortOrder>;
  disbursement?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  inclusive?: InputMaybe<SortOrder>;
  totalPrice?: InputMaybe<SortOrder>;
  vat?: InputMaybe<SortOrder>;
};

export type FeeNullableRelationFilter = {
  is?: InputMaybe<FeeWhereInput>;
  isNot?: InputMaybe<FeeWhereInput>;
};

export type FeeOrderByWithAggregationInput = {
  _avg?: InputMaybe<FeeAvgOrderByAggregateInput>;
  _count?: InputMaybe<FeeCountOrderByAggregateInput>;
  _max?: InputMaybe<FeeMaxOrderByAggregateInput>;
  _min?: InputMaybe<FeeMinOrderByAggregateInput>;
  _sum?: InputMaybe<FeeSumOrderByAggregateInput>;
  currency?: InputMaybe<SortOrder>;
  disbursement?: InputMaybe<SortOrderInput>;
  engagementLetterId?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  inclusive?: InputMaybe<SortOrderInput>;
  totalPrice?: InputMaybe<SortOrder>;
  vat?: InputMaybe<SortOrderInput>;
};

export type FeeOrderByWithRelationInput = {
  EngagementLetter?: InputMaybe<EngagementLetterOrderByWithRelationInput>;
  Terms?: InputMaybe<TermOrderByRelationAggregateInput>;
  currency?: InputMaybe<SortOrder>;
  disbursement?: InputMaybe<SortOrderInput>;
  engagementLetterId?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  inclusive?: InputMaybe<SortOrderInput>;
  totalPrice?: InputMaybe<SortOrder>;
  vat?: InputMaybe<SortOrderInput>;
};

export enum FeeScalarFieldEnum {
  Currency = "currency",
  Disbursement = "disbursement",
  EngagementLetterId = "engagementLetterId",
  Id = "id",
  Inclusive = "inclusive",
  TotalPrice = "totalPrice",
  Vat = "vat",
}

export type FeeScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<FeeScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<FeeScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<FeeScalarWhereWithAggregatesInput>>;
  currency?: InputMaybe<EnumCurrencyWithAggregatesFilter>;
  disbursement?: InputMaybe<BoolNullableWithAggregatesFilter>;
  engagementLetterId?: InputMaybe<StringNullableWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  inclusive?: InputMaybe<BoolNullableWithAggregatesFilter>;
  totalPrice?: InputMaybe<FloatWithAggregatesFilter>;
  vat?: InputMaybe<BoolNullableWithAggregatesFilter>;
};

export type FeeSumAggregateOutputType = {
  totalPrice?: Maybe<Scalars["Float"]["output"]>;
};

export type FeeSumOrderByAggregateInput = {
  totalPrice?: InputMaybe<SortOrder>;
};

export type FeeUncheckedCreateInput = {
  Terms?: InputMaybe<TermUncheckedCreateNestedManyWithoutFeeInput>;
  currency: Currency;
  disbursement?: InputMaybe<Scalars["Boolean"]["input"]>;
  engagementLetterId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  inclusive?: InputMaybe<Scalars["Boolean"]["input"]>;
  totalPrice: Scalars["Float"]["input"];
  vat?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type FeeUncheckedCreateNestedOneWithoutEngagementLetterInput = {
  connect?: InputMaybe<FeeWhereUniqueInput>;
  connectOrCreate?: InputMaybe<FeeCreateOrConnectWithoutEngagementLetterInput>;
  create?: InputMaybe<FeeCreateWithoutEngagementLetterInput>;
};

export type FeeUncheckedCreateWithoutEngagementLetterInput = {
  Terms?: InputMaybe<TermUncheckedCreateNestedManyWithoutFeeInput>;
  currency: Currency;
  disbursement?: InputMaybe<Scalars["Boolean"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  inclusive?: InputMaybe<Scalars["Boolean"]["input"]>;
  totalPrice: Scalars["Float"]["input"];
  vat?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type FeeUncheckedCreateWithoutTermsInput = {
  currency: Currency;
  disbursement?: InputMaybe<Scalars["Boolean"]["input"]>;
  engagementLetterId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  inclusive?: InputMaybe<Scalars["Boolean"]["input"]>;
  totalPrice: Scalars["Float"]["input"];
  vat?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type FeeUncheckedUpdateInput = {
  Terms?: InputMaybe<TermUncheckedUpdateManyWithoutFeeNestedInput>;
  currency?: InputMaybe<EnumCurrencyFieldUpdateOperationsInput>;
  disbursement?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  engagementLetterId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  inclusive?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  totalPrice?: InputMaybe<FloatFieldUpdateOperationsInput>;
  vat?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
};

export type FeeUncheckedUpdateManyInput = {
  currency?: InputMaybe<EnumCurrencyFieldUpdateOperationsInput>;
  disbursement?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  engagementLetterId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  inclusive?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  totalPrice?: InputMaybe<FloatFieldUpdateOperationsInput>;
  vat?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
};

export type FeeUncheckedUpdateOneWithoutEngagementLetterNestedInput = {
  connect?: InputMaybe<FeeWhereUniqueInput>;
  connectOrCreate?: InputMaybe<FeeCreateOrConnectWithoutEngagementLetterInput>;
  create?: InputMaybe<FeeCreateWithoutEngagementLetterInput>;
  delete?: InputMaybe<FeeWhereInput>;
  disconnect?: InputMaybe<FeeWhereInput>;
  update?: InputMaybe<FeeUpdateToOneWithWhereWithoutEngagementLetterInput>;
  upsert?: InputMaybe<FeeUpsertWithoutEngagementLetterInput>;
};

export type FeeUncheckedUpdateWithoutEngagementLetterInput = {
  Terms?: InputMaybe<TermUncheckedUpdateManyWithoutFeeNestedInput>;
  currency?: InputMaybe<EnumCurrencyFieldUpdateOperationsInput>;
  disbursement?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  inclusive?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  totalPrice?: InputMaybe<FloatFieldUpdateOperationsInput>;
  vat?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
};

export type FeeUncheckedUpdateWithoutTermsInput = {
  currency?: InputMaybe<EnumCurrencyFieldUpdateOperationsInput>;
  disbursement?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  engagementLetterId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  inclusive?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  totalPrice?: InputMaybe<FloatFieldUpdateOperationsInput>;
  vat?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
};

export type FeeUpdateInput = {
  EngagementLetter?: InputMaybe<EngagementLetterUpdateOneWithoutFeeNestedInput>;
  Terms?: InputMaybe<TermUpdateManyWithoutFeeNestedInput>;
  currency?: InputMaybe<EnumCurrencyFieldUpdateOperationsInput>;
  disbursement?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  inclusive?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  totalPrice?: InputMaybe<FloatFieldUpdateOperationsInput>;
  vat?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
};

export type FeeUpdateManyMutationInput = {
  currency?: InputMaybe<EnumCurrencyFieldUpdateOperationsInput>;
  disbursement?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  inclusive?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  totalPrice?: InputMaybe<FloatFieldUpdateOperationsInput>;
  vat?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
};

export type FeeUpdateOneWithoutEngagementLetterNestedInput = {
  connect?: InputMaybe<FeeWhereUniqueInput>;
  connectOrCreate?: InputMaybe<FeeCreateOrConnectWithoutEngagementLetterInput>;
  create?: InputMaybe<FeeCreateWithoutEngagementLetterInput>;
  delete?: InputMaybe<FeeWhereInput>;
  disconnect?: InputMaybe<FeeWhereInput>;
  update?: InputMaybe<FeeUpdateToOneWithWhereWithoutEngagementLetterInput>;
  upsert?: InputMaybe<FeeUpsertWithoutEngagementLetterInput>;
};

export type FeeUpdateOneWithoutTermsNestedInput = {
  connect?: InputMaybe<FeeWhereUniqueInput>;
  connectOrCreate?: InputMaybe<FeeCreateOrConnectWithoutTermsInput>;
  create?: InputMaybe<FeeCreateWithoutTermsInput>;
  delete?: InputMaybe<FeeWhereInput>;
  disconnect?: InputMaybe<FeeWhereInput>;
  update?: InputMaybe<FeeUpdateToOneWithWhereWithoutTermsInput>;
  upsert?: InputMaybe<FeeUpsertWithoutTermsInput>;
};

export type FeeUpdateToOneWithWhereWithoutEngagementLetterInput = {
  data: FeeUpdateWithoutEngagementLetterInput;
  where?: InputMaybe<FeeWhereInput>;
};

export type FeeUpdateToOneWithWhereWithoutTermsInput = {
  data: FeeUpdateWithoutTermsInput;
  where?: InputMaybe<FeeWhereInput>;
};

export type FeeUpdateWithoutEngagementLetterInput = {
  Terms?: InputMaybe<TermUpdateManyWithoutFeeNestedInput>;
  currency?: InputMaybe<EnumCurrencyFieldUpdateOperationsInput>;
  disbursement?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  inclusive?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  totalPrice?: InputMaybe<FloatFieldUpdateOperationsInput>;
  vat?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
};

export type FeeUpdateWithoutTermsInput = {
  EngagementLetter?: InputMaybe<EngagementLetterUpdateOneWithoutFeeNestedInput>;
  currency?: InputMaybe<EnumCurrencyFieldUpdateOperationsInput>;
  disbursement?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  inclusive?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  totalPrice?: InputMaybe<FloatFieldUpdateOperationsInput>;
  vat?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
};

export type FeeUpsertWithoutEngagementLetterInput = {
  create: FeeCreateWithoutEngagementLetterInput;
  update: FeeUpdateWithoutEngagementLetterInput;
  where?: InputMaybe<FeeWhereInput>;
};

export type FeeUpsertWithoutTermsInput = {
  create: FeeCreateWithoutTermsInput;
  update: FeeUpdateWithoutTermsInput;
  where?: InputMaybe<FeeWhereInput>;
};

export type FeeWhereInput = {
  AND?: InputMaybe<Array<FeeWhereInput>>;
  EngagementLetter?: InputMaybe<EngagementLetterNullableRelationFilter>;
  NOT?: InputMaybe<Array<FeeWhereInput>>;
  OR?: InputMaybe<Array<FeeWhereInput>>;
  Terms?: InputMaybe<TermListRelationFilter>;
  currency?: InputMaybe<EnumCurrencyFilter>;
  disbursement?: InputMaybe<BoolNullableFilter>;
  engagementLetterId?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<StringFilter>;
  inclusive?: InputMaybe<BoolNullableFilter>;
  totalPrice?: InputMaybe<FloatFilter>;
  vat?: InputMaybe<BoolNullableFilter>;
};

export type FeeWhereUniqueInput = {
  AND?: InputMaybe<Array<FeeWhereInput>>;
  EngagementLetter?: InputMaybe<EngagementLetterNullableRelationFilter>;
  NOT?: InputMaybe<Array<FeeWhereInput>>;
  OR?: InputMaybe<Array<FeeWhereInput>>;
  Terms?: InputMaybe<TermListRelationFilter>;
  currency?: InputMaybe<EnumCurrencyFilter>;
  disbursement?: InputMaybe<BoolNullableFilter>;
  engagementLetterId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  inclusive?: InputMaybe<BoolNullableFilter>;
  totalPrice?: InputMaybe<FloatFilter>;
  vat?: InputMaybe<BoolNullableFilter>;
};

export type File = {
  EngagementLetter: EngagementLetter;
  FileTag: FileTag;
  engagementLetterId: Scalars["String"]["output"];
  filename: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  mimeType: Scalars["String"]["output"];
  path: Scalars["String"]["output"];
};

export type FileCountAggregateOutputType = {
  FileTag: Scalars["Int"]["output"];
  _all: Scalars["Int"]["output"];
  engagementLetterId: Scalars["Int"]["output"];
  filename: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  mimeType: Scalars["Int"]["output"];
  path: Scalars["Int"]["output"];
};

export type FileCountOrderByAggregateInput = {
  FileTag?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrder>;
  filename?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  mimeType?: InputMaybe<SortOrder>;
  path?: InputMaybe<SortOrder>;
};

export type FileCreateInput = {
  EngagementLetter: EngagementLetterCreateNestedOneWithoutFileListInput;
  FileTag: FileTag;
  filename: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  mimeType: Scalars["String"]["input"];
  path: Scalars["String"]["input"];
};

export type FileCreateManyEngagementLetterInput = {
  FileTag: FileTag;
  filename: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  mimeType: Scalars["String"]["input"];
  path: Scalars["String"]["input"];
};

export type FileCreateManyEngagementLetterInputEnvelope = {
  data: Array<FileCreateManyEngagementLetterInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type FileCreateManyInput = {
  FileTag: FileTag;
  engagementLetterId: Scalars["String"]["input"];
  filename: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  mimeType: Scalars["String"]["input"];
  path: Scalars["String"]["input"];
};

export type FileCreateNestedManyWithoutEngagementLetterInput = {
  connect?: InputMaybe<Array<FileWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<FileCreateOrConnectWithoutEngagementLetterInput>>;
  create?: InputMaybe<Array<FileCreateWithoutEngagementLetterInput>>;
  createMany?: InputMaybe<FileCreateManyEngagementLetterInputEnvelope>;
};

export type FileCreateOrConnectWithoutEngagementLetterInput = {
  create: FileCreateWithoutEngagementLetterInput;
  where: FileWhereUniqueInput;
};

export type FileCreateWithoutEngagementLetterInput = {
  FileTag: FileTag;
  filename: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  mimeType: Scalars["String"]["input"];
  path: Scalars["String"]["input"];
};

export type FileInfo = {
  FileTag?: Maybe<Scalars["String"]["output"]>;
  filename?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  mimeType?: Maybe<Scalars["String"]["output"]>;
};

export type FileListRelationFilter = {
  every?: InputMaybe<FileWhereInput>;
  none?: InputMaybe<FileWhereInput>;
  some?: InputMaybe<FileWhereInput>;
};

export type FileMaxAggregateOutputType = {
  FileTag?: Maybe<FileTag>;
  engagementLetterId?: Maybe<Scalars["String"]["output"]>;
  filename?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  mimeType?: Maybe<Scalars["String"]["output"]>;
  path?: Maybe<Scalars["String"]["output"]>;
};

export type FileMaxOrderByAggregateInput = {
  FileTag?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrder>;
  filename?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  mimeType?: InputMaybe<SortOrder>;
  path?: InputMaybe<SortOrder>;
};

export type FileMinAggregateOutputType = {
  FileTag?: Maybe<FileTag>;
  engagementLetterId?: Maybe<Scalars["String"]["output"]>;
  filename?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  mimeType?: Maybe<Scalars["String"]["output"]>;
  path?: Maybe<Scalars["String"]["output"]>;
};

export type FileMinOrderByAggregateInput = {
  FileTag?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrder>;
  filename?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  mimeType?: InputMaybe<SortOrder>;
  path?: InputMaybe<SortOrder>;
};

export type FileOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type FileOrderByWithAggregationInput = {
  FileTag?: InputMaybe<SortOrder>;
  _count?: InputMaybe<FileCountOrderByAggregateInput>;
  _max?: InputMaybe<FileMaxOrderByAggregateInput>;
  _min?: InputMaybe<FileMinOrderByAggregateInput>;
  engagementLetterId?: InputMaybe<SortOrder>;
  filename?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  mimeType?: InputMaybe<SortOrder>;
  path?: InputMaybe<SortOrder>;
};

export type FileOrderByWithRelationInput = {
  EngagementLetter?: InputMaybe<EngagementLetterOrderByWithRelationInput>;
  FileTag?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrder>;
  filename?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  mimeType?: InputMaybe<SortOrder>;
  path?: InputMaybe<SortOrder>;
};

export enum FileScalarFieldEnum {
  FileTag = "FileTag",
  EngagementLetterId = "engagementLetterId",
  Filename = "filename",
  Id = "id",
  MimeType = "mimeType",
  Path = "path",
}

export type FileScalarWhereInput = {
  AND?: InputMaybe<Array<FileScalarWhereInput>>;
  FileTag?: InputMaybe<EnumFileTagFilter>;
  NOT?: InputMaybe<Array<FileScalarWhereInput>>;
  OR?: InputMaybe<Array<FileScalarWhereInput>>;
  engagementLetterId?: InputMaybe<StringFilter>;
  filename?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  mimeType?: InputMaybe<StringFilter>;
  path?: InputMaybe<StringFilter>;
};

export type FileScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<FileScalarWhereWithAggregatesInput>>;
  FileTag?: InputMaybe<EnumFileTagWithAggregatesFilter>;
  NOT?: InputMaybe<Array<FileScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<FileScalarWhereWithAggregatesInput>>;
  engagementLetterId?: InputMaybe<StringWithAggregatesFilter>;
  filename?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  mimeType?: InputMaybe<StringWithAggregatesFilter>;
  path?: InputMaybe<StringWithAggregatesFilter>;
};

export enum FileStatus {
  Approved = "APPROVED",
  NoFile = "NO_FILE",
  Pending = "PENDING",
  Rejected = "REJECTED",
}

export enum FileTag {
  Annex = "ANNEX",
  DraftEngagementLetter = "DRAFT_ENGAGEMENT_LETTER",
  Signed = "SIGNED",
  Unsigned = "UNSIGNED",
}

export type FileUncheckedCreateInput = {
  FileTag: FileTag;
  engagementLetterId: Scalars["String"]["input"];
  filename: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  mimeType: Scalars["String"]["input"];
  path: Scalars["String"]["input"];
};

export type FileUncheckedCreateNestedManyWithoutEngagementLetterInput = {
  connect?: InputMaybe<Array<FileWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<FileCreateOrConnectWithoutEngagementLetterInput>>;
  create?: InputMaybe<Array<FileCreateWithoutEngagementLetterInput>>;
  createMany?: InputMaybe<FileCreateManyEngagementLetterInputEnvelope>;
};

export type FileUncheckedCreateWithoutEngagementLetterInput = {
  FileTag: FileTag;
  filename: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  mimeType: Scalars["String"]["input"];
  path: Scalars["String"]["input"];
};

export type FileUncheckedUpdateInput = {
  FileTag?: InputMaybe<EnumFileTagFieldUpdateOperationsInput>;
  engagementLetterId?: InputMaybe<StringFieldUpdateOperationsInput>;
  filename?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  mimeType?: InputMaybe<StringFieldUpdateOperationsInput>;
  path?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type FileUncheckedUpdateManyInput = {
  FileTag?: InputMaybe<EnumFileTagFieldUpdateOperationsInput>;
  engagementLetterId?: InputMaybe<StringFieldUpdateOperationsInput>;
  filename?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  mimeType?: InputMaybe<StringFieldUpdateOperationsInput>;
  path?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type FileUncheckedUpdateManyWithoutEngagementLetterInput = {
  FileTag?: InputMaybe<EnumFileTagFieldUpdateOperationsInput>;
  filename?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  mimeType?: InputMaybe<StringFieldUpdateOperationsInput>;
  path?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type FileUncheckedUpdateManyWithoutEngagementLetterNestedInput = {
  connect?: InputMaybe<Array<FileWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<FileCreateOrConnectWithoutEngagementLetterInput>>;
  create?: InputMaybe<Array<FileCreateWithoutEngagementLetterInput>>;
  createMany?: InputMaybe<FileCreateManyEngagementLetterInputEnvelope>;
  delete?: InputMaybe<Array<FileWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<FileScalarWhereInput>>;
  disconnect?: InputMaybe<Array<FileWhereUniqueInput>>;
  set?: InputMaybe<Array<FileWhereUniqueInput>>;
  update?: InputMaybe<Array<FileUpdateWithWhereUniqueWithoutEngagementLetterInput>>;
  updateMany?: InputMaybe<Array<FileUpdateManyWithWhereWithoutEngagementLetterInput>>;
  upsert?: InputMaybe<Array<FileUpsertWithWhereUniqueWithoutEngagementLetterInput>>;
};

export type FileUncheckedUpdateWithoutEngagementLetterInput = {
  FileTag?: InputMaybe<EnumFileTagFieldUpdateOperationsInput>;
  filename?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  mimeType?: InputMaybe<StringFieldUpdateOperationsInput>;
  path?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type FileUpdateInput = {
  EngagementLetter?: InputMaybe<EngagementLetterUpdateOneRequiredWithoutFileListNestedInput>;
  FileTag?: InputMaybe<EnumFileTagFieldUpdateOperationsInput>;
  filename?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  mimeType?: InputMaybe<StringFieldUpdateOperationsInput>;
  path?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type FileUpdateManyMutationInput = {
  FileTag?: InputMaybe<EnumFileTagFieldUpdateOperationsInput>;
  filename?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  mimeType?: InputMaybe<StringFieldUpdateOperationsInput>;
  path?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type FileUpdateManyWithWhereWithoutEngagementLetterInput = {
  data: FileUpdateManyMutationInput;
  where: FileScalarWhereInput;
};

export type FileUpdateManyWithoutEngagementLetterNestedInput = {
  connect?: InputMaybe<Array<FileWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<FileCreateOrConnectWithoutEngagementLetterInput>>;
  create?: InputMaybe<Array<FileCreateWithoutEngagementLetterInput>>;
  createMany?: InputMaybe<FileCreateManyEngagementLetterInputEnvelope>;
  delete?: InputMaybe<Array<FileWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<FileScalarWhereInput>>;
  disconnect?: InputMaybe<Array<FileWhereUniqueInput>>;
  set?: InputMaybe<Array<FileWhereUniqueInput>>;
  update?: InputMaybe<Array<FileUpdateWithWhereUniqueWithoutEngagementLetterInput>>;
  updateMany?: InputMaybe<Array<FileUpdateManyWithWhereWithoutEngagementLetterInput>>;
  upsert?: InputMaybe<Array<FileUpsertWithWhereUniqueWithoutEngagementLetterInput>>;
};

export type FileUpdateWithWhereUniqueWithoutEngagementLetterInput = {
  data: FileUpdateWithoutEngagementLetterInput;
  where: FileWhereUniqueInput;
};

export type FileUpdateWithoutEngagementLetterInput = {
  FileTag?: InputMaybe<EnumFileTagFieldUpdateOperationsInput>;
  filename?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  mimeType?: InputMaybe<StringFieldUpdateOperationsInput>;
  path?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type FileUpsertWithWhereUniqueWithoutEngagementLetterInput = {
  create: FileCreateWithoutEngagementLetterInput;
  update: FileUpdateWithoutEngagementLetterInput;
  where: FileWhereUniqueInput;
};

export type FileWhereInput = {
  AND?: InputMaybe<Array<FileWhereInput>>;
  EngagementLetter?: InputMaybe<EngagementLetterRelationFilter>;
  FileTag?: InputMaybe<EnumFileTagFilter>;
  NOT?: InputMaybe<Array<FileWhereInput>>;
  OR?: InputMaybe<Array<FileWhereInput>>;
  engagementLetterId?: InputMaybe<StringFilter>;
  filename?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  mimeType?: InputMaybe<StringFilter>;
  path?: InputMaybe<StringFilter>;
};

export type FileWhereUniqueInput = {
  AND?: InputMaybe<Array<FileWhereInput>>;
  EngagementLetter?: InputMaybe<EngagementLetterRelationFilter>;
  FileTag?: InputMaybe<EnumFileTagFilter>;
  NOT?: InputMaybe<Array<FileWhereInput>>;
  OR?: InputMaybe<Array<FileWhereInput>>;
  engagementLetterId?: InputMaybe<StringFilter>;
  filename?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  mimeType?: InputMaybe<StringFilter>;
  path?: InputMaybe<StringFilter>;
};

export type FinancialReport = {
  Method?: Maybe<ValuationMethod>;
  PurposesMapping?: Maybe<PurposesMapping>;
  ReportingGAAP: Array<ReportingGaap>;
  Scope: FinancialReportScope;
  id: Scalars["String"]["output"];
  issuerOrGrantor?: Maybe<IssuerOrGrantor>;
  listed?: Maybe<Scalars["Boolean"]["output"]>;
  potential?: Maybe<Scalars["Boolean"]["output"]>;
  proforma?: Maybe<Scalars["Boolean"]["output"]>;
  tangible?: Maybe<Scalars["Boolean"]["output"]>;
  typeOfFinancialInstrument?: Maybe<Scalars["String"]["output"]>;
  typeOfTransaction?: Maybe<TypeOfTransaction>;
};

export type FinancialReportPurposesMappingArgs = {
  where?: InputMaybe<PurposesMappingWhereInput>;
};

export type FinancialReportCountAggregateOutputType = {
  Method: Scalars["Int"]["output"];
  ReportingGAAP: Scalars["Int"]["output"];
  Scope: Scalars["Int"]["output"];
  _all: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  issuerOrGrantor: Scalars["Int"]["output"];
  listed: Scalars["Int"]["output"];
  potential: Scalars["Int"]["output"];
  proforma: Scalars["Int"]["output"];
  tangible: Scalars["Int"]["output"];
  typeOfFinancialInstrument: Scalars["Int"]["output"];
  typeOfTransaction: Scalars["Int"]["output"];
};

export type FinancialReportCountOrderByAggregateInput = {
  Method?: InputMaybe<SortOrder>;
  ReportingGAAP?: InputMaybe<SortOrder>;
  Scope?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  issuerOrGrantor?: InputMaybe<SortOrder>;
  listed?: InputMaybe<SortOrder>;
  potential?: InputMaybe<SortOrder>;
  proforma?: InputMaybe<SortOrder>;
  tangible?: InputMaybe<SortOrder>;
  typeOfFinancialInstrument?: InputMaybe<SortOrder>;
  typeOfTransaction?: InputMaybe<SortOrder>;
};

export type FinancialReportCreateInput = {
  Method?: InputMaybe<ValuationMethod>;
  PurposesMapping?: InputMaybe<PurposesMappingCreateNestedOneWithoutFinancialReportInput>;
  ReportingGAAP?: InputMaybe<Array<ReportingGaap>>;
  Scope: FinancialReportScope;
  id?: InputMaybe<Scalars["String"]["input"]>;
  issuerOrGrantor?: InputMaybe<IssuerOrGrantor>;
  listed?: InputMaybe<Scalars["Boolean"]["input"]>;
  potential?: InputMaybe<Scalars["Boolean"]["input"]>;
  proforma?: InputMaybe<Scalars["Boolean"]["input"]>;
  tangible?: InputMaybe<Scalars["Boolean"]["input"]>;
  typeOfFinancialInstrument?: InputMaybe<Scalars["String"]["input"]>;
  typeOfTransaction?: InputMaybe<TypeOfTransaction>;
};

export type FinancialReportCreateManyInput = {
  Method?: InputMaybe<ValuationMethod>;
  ReportingGAAP?: InputMaybe<Array<ReportingGaap>>;
  Scope: FinancialReportScope;
  id?: InputMaybe<Scalars["String"]["input"]>;
  issuerOrGrantor?: InputMaybe<IssuerOrGrantor>;
  listed?: InputMaybe<Scalars["Boolean"]["input"]>;
  potential?: InputMaybe<Scalars["Boolean"]["input"]>;
  proforma?: InputMaybe<Scalars["Boolean"]["input"]>;
  tangible?: InputMaybe<Scalars["Boolean"]["input"]>;
  typeOfFinancialInstrument?: InputMaybe<Scalars["String"]["input"]>;
  typeOfTransaction?: InputMaybe<TypeOfTransaction>;
};

export type FinancialReportCreateNestedOneWithoutPurposesMappingInput = {
  connect?: InputMaybe<FinancialReportWhereUniqueInput>;
  connectOrCreate?: InputMaybe<FinancialReportCreateOrConnectWithoutPurposesMappingInput>;
  create?: InputMaybe<FinancialReportCreateWithoutPurposesMappingInput>;
};

export type FinancialReportCreateOrConnectWithoutPurposesMappingInput = {
  create: FinancialReportCreateWithoutPurposesMappingInput;
  where: FinancialReportWhereUniqueInput;
};

export type FinancialReportCreateReportingGaapInput = {
  set: Array<ReportingGaap>;
};

export type FinancialReportCreateWithoutPurposesMappingInput = {
  Method?: InputMaybe<ValuationMethod>;
  ReportingGAAP?: InputMaybe<Array<ReportingGaap>>;
  Scope: FinancialReportScope;
  id?: InputMaybe<Scalars["String"]["input"]>;
  issuerOrGrantor?: InputMaybe<IssuerOrGrantor>;
  listed?: InputMaybe<Scalars["Boolean"]["input"]>;
  potential?: InputMaybe<Scalars["Boolean"]["input"]>;
  proforma?: InputMaybe<Scalars["Boolean"]["input"]>;
  tangible?: InputMaybe<Scalars["Boolean"]["input"]>;
  typeOfFinancialInstrument?: InputMaybe<Scalars["String"]["input"]>;
  typeOfTransaction?: InputMaybe<TypeOfTransaction>;
};

export type FinancialReportMaxAggregateOutputType = {
  Method?: Maybe<ValuationMethod>;
  Scope?: Maybe<FinancialReportScope>;
  id?: Maybe<Scalars["String"]["output"]>;
  issuerOrGrantor?: Maybe<IssuerOrGrantor>;
  listed?: Maybe<Scalars["Boolean"]["output"]>;
  potential?: Maybe<Scalars["Boolean"]["output"]>;
  proforma?: Maybe<Scalars["Boolean"]["output"]>;
  tangible?: Maybe<Scalars["Boolean"]["output"]>;
  typeOfFinancialInstrument?: Maybe<Scalars["String"]["output"]>;
  typeOfTransaction?: Maybe<TypeOfTransaction>;
};

export type FinancialReportMaxOrderByAggregateInput = {
  Method?: InputMaybe<SortOrder>;
  Scope?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  issuerOrGrantor?: InputMaybe<SortOrder>;
  listed?: InputMaybe<SortOrder>;
  potential?: InputMaybe<SortOrder>;
  proforma?: InputMaybe<SortOrder>;
  tangible?: InputMaybe<SortOrder>;
  typeOfFinancialInstrument?: InputMaybe<SortOrder>;
  typeOfTransaction?: InputMaybe<SortOrder>;
};

export type FinancialReportMinAggregateOutputType = {
  Method?: Maybe<ValuationMethod>;
  Scope?: Maybe<FinancialReportScope>;
  id?: Maybe<Scalars["String"]["output"]>;
  issuerOrGrantor?: Maybe<IssuerOrGrantor>;
  listed?: Maybe<Scalars["Boolean"]["output"]>;
  potential?: Maybe<Scalars["Boolean"]["output"]>;
  proforma?: Maybe<Scalars["Boolean"]["output"]>;
  tangible?: Maybe<Scalars["Boolean"]["output"]>;
  typeOfFinancialInstrument?: Maybe<Scalars["String"]["output"]>;
  typeOfTransaction?: Maybe<TypeOfTransaction>;
};

export type FinancialReportMinOrderByAggregateInput = {
  Method?: InputMaybe<SortOrder>;
  Scope?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  issuerOrGrantor?: InputMaybe<SortOrder>;
  listed?: InputMaybe<SortOrder>;
  potential?: InputMaybe<SortOrder>;
  proforma?: InputMaybe<SortOrder>;
  tangible?: InputMaybe<SortOrder>;
  typeOfFinancialInstrument?: InputMaybe<SortOrder>;
  typeOfTransaction?: InputMaybe<SortOrder>;
};

export type FinancialReportNullableRelationFilter = {
  is?: InputMaybe<FinancialReportWhereInput>;
  isNot?: InputMaybe<FinancialReportWhereInput>;
};

export type FinancialReportOrderByWithAggregationInput = {
  Method?: InputMaybe<SortOrderInput>;
  ReportingGAAP?: InputMaybe<SortOrder>;
  Scope?: InputMaybe<SortOrder>;
  _count?: InputMaybe<FinancialReportCountOrderByAggregateInput>;
  _max?: InputMaybe<FinancialReportMaxOrderByAggregateInput>;
  _min?: InputMaybe<FinancialReportMinOrderByAggregateInput>;
  id?: InputMaybe<SortOrder>;
  issuerOrGrantor?: InputMaybe<SortOrderInput>;
  listed?: InputMaybe<SortOrderInput>;
  potential?: InputMaybe<SortOrderInput>;
  proforma?: InputMaybe<SortOrderInput>;
  tangible?: InputMaybe<SortOrderInput>;
  typeOfFinancialInstrument?: InputMaybe<SortOrderInput>;
  typeOfTransaction?: InputMaybe<SortOrderInput>;
};

export type FinancialReportOrderByWithRelationInput = {
  Method?: InputMaybe<SortOrderInput>;
  PurposesMapping?: InputMaybe<PurposesMappingOrderByWithRelationInput>;
  ReportingGAAP?: InputMaybe<SortOrder>;
  Scope?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  issuerOrGrantor?: InputMaybe<SortOrderInput>;
  listed?: InputMaybe<SortOrderInput>;
  potential?: InputMaybe<SortOrderInput>;
  proforma?: InputMaybe<SortOrderInput>;
  tangible?: InputMaybe<SortOrderInput>;
  typeOfFinancialInstrument?: InputMaybe<SortOrderInput>;
  typeOfTransaction?: InputMaybe<SortOrderInput>;
};

export enum FinancialReportScalarFieldEnum {
  Method = "Method",
  ReportingGaap = "ReportingGAAP",
  Scope = "Scope",
  Id = "id",
  IssuerOrGrantor = "issuerOrGrantor",
  Listed = "listed",
  Potential = "potential",
  Proforma = "proforma",
  Tangible = "tangible",
  TypeOfFinancialInstrument = "typeOfFinancialInstrument",
  TypeOfTransaction = "typeOfTransaction",
}

export type FinancialReportScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<FinancialReportScalarWhereWithAggregatesInput>>;
  Method?: InputMaybe<EnumValuationMethodNullableWithAggregatesFilter>;
  NOT?: InputMaybe<Array<FinancialReportScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<FinancialReportScalarWhereWithAggregatesInput>>;
  ReportingGAAP?: InputMaybe<EnumReportingGaapNullableListFilter>;
  Scope?: InputMaybe<EnumFinancialReportScopeWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  issuerOrGrantor?: InputMaybe<EnumIssuerOrGrantorNullableWithAggregatesFilter>;
  listed?: InputMaybe<BoolNullableWithAggregatesFilter>;
  potential?: InputMaybe<BoolNullableWithAggregatesFilter>;
  proforma?: InputMaybe<BoolNullableWithAggregatesFilter>;
  tangible?: InputMaybe<BoolNullableWithAggregatesFilter>;
  typeOfFinancialInstrument?: InputMaybe<StringNullableWithAggregatesFilter>;
  typeOfTransaction?: InputMaybe<EnumTypeOfTransactionNullableWithAggregatesFilter>;
};

export enum FinancialReportScope {
  Ecl = "ecl",
  EquityInvestment = "equityInvestment",
  Eso = "eso",
  FinancialInstrument = "financialInstrument",
  Impairment = "impairment",
  Lease = "lease",
  Ppa = "ppa",
}

export type FinancialReportUncheckedCreateInput = {
  Method?: InputMaybe<ValuationMethod>;
  PurposesMapping?: InputMaybe<PurposesMappingUncheckedCreateNestedOneWithoutFinancialReportInput>;
  ReportingGAAP?: InputMaybe<Array<ReportingGaap>>;
  Scope: FinancialReportScope;
  id?: InputMaybe<Scalars["String"]["input"]>;
  issuerOrGrantor?: InputMaybe<IssuerOrGrantor>;
  listed?: InputMaybe<Scalars["Boolean"]["input"]>;
  potential?: InputMaybe<Scalars["Boolean"]["input"]>;
  proforma?: InputMaybe<Scalars["Boolean"]["input"]>;
  tangible?: InputMaybe<Scalars["Boolean"]["input"]>;
  typeOfFinancialInstrument?: InputMaybe<Scalars["String"]["input"]>;
  typeOfTransaction?: InputMaybe<TypeOfTransaction>;
};

export type FinancialReportUncheckedCreateWithoutPurposesMappingInput = {
  Method?: InputMaybe<ValuationMethod>;
  ReportingGAAP?: InputMaybe<Array<ReportingGaap>>;
  Scope: FinancialReportScope;
  id?: InputMaybe<Scalars["String"]["input"]>;
  issuerOrGrantor?: InputMaybe<IssuerOrGrantor>;
  listed?: InputMaybe<Scalars["Boolean"]["input"]>;
  potential?: InputMaybe<Scalars["Boolean"]["input"]>;
  proforma?: InputMaybe<Scalars["Boolean"]["input"]>;
  tangible?: InputMaybe<Scalars["Boolean"]["input"]>;
  typeOfFinancialInstrument?: InputMaybe<Scalars["String"]["input"]>;
  typeOfTransaction?: InputMaybe<TypeOfTransaction>;
};

export type FinancialReportUncheckedUpdateInput = {
  Method?: InputMaybe<NullableEnumValuationMethodFieldUpdateOperationsInput>;
  PurposesMapping?: InputMaybe<PurposesMappingUncheckedUpdateOneWithoutFinancialReportNestedInput>;
  ReportingGAAP?: InputMaybe<Array<ReportingGaap>>;
  Scope?: InputMaybe<EnumFinancialReportScopeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  issuerOrGrantor?: InputMaybe<NullableEnumIssuerOrGrantorFieldUpdateOperationsInput>;
  listed?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  potential?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  proforma?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  tangible?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  typeOfFinancialInstrument?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  typeOfTransaction?: InputMaybe<NullableEnumTypeOfTransactionFieldUpdateOperationsInput>;
};

export type FinancialReportUncheckedUpdateManyInput = {
  Method?: InputMaybe<NullableEnumValuationMethodFieldUpdateOperationsInput>;
  ReportingGAAP?: InputMaybe<Array<ReportingGaap>>;
  Scope?: InputMaybe<EnumFinancialReportScopeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  issuerOrGrantor?: InputMaybe<NullableEnumIssuerOrGrantorFieldUpdateOperationsInput>;
  listed?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  potential?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  proforma?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  tangible?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  typeOfFinancialInstrument?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  typeOfTransaction?: InputMaybe<NullableEnumTypeOfTransactionFieldUpdateOperationsInput>;
};

export type FinancialReportUncheckedUpdateWithoutPurposesMappingInput = {
  Method?: InputMaybe<NullableEnumValuationMethodFieldUpdateOperationsInput>;
  ReportingGAAP?: InputMaybe<Array<ReportingGaap>>;
  Scope?: InputMaybe<EnumFinancialReportScopeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  issuerOrGrantor?: InputMaybe<NullableEnumIssuerOrGrantorFieldUpdateOperationsInput>;
  listed?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  potential?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  proforma?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  tangible?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  typeOfFinancialInstrument?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  typeOfTransaction?: InputMaybe<NullableEnumTypeOfTransactionFieldUpdateOperationsInput>;
};

export type FinancialReportUpdateInput = {
  Method?: InputMaybe<NullableEnumValuationMethodFieldUpdateOperationsInput>;
  PurposesMapping?: InputMaybe<PurposesMappingUpdateOneWithoutFinancialReportNestedInput>;
  ReportingGAAP?: InputMaybe<Array<ReportingGaap>>;
  Scope?: InputMaybe<EnumFinancialReportScopeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  issuerOrGrantor?: InputMaybe<NullableEnumIssuerOrGrantorFieldUpdateOperationsInput>;
  listed?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  potential?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  proforma?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  tangible?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  typeOfFinancialInstrument?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  typeOfTransaction?: InputMaybe<NullableEnumTypeOfTransactionFieldUpdateOperationsInput>;
};

export type FinancialReportUpdateManyMutationInput = {
  Method?: InputMaybe<NullableEnumValuationMethodFieldUpdateOperationsInput>;
  ReportingGAAP?: InputMaybe<Array<ReportingGaap>>;
  Scope?: InputMaybe<EnumFinancialReportScopeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  issuerOrGrantor?: InputMaybe<NullableEnumIssuerOrGrantorFieldUpdateOperationsInput>;
  listed?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  potential?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  proforma?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  tangible?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  typeOfFinancialInstrument?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  typeOfTransaction?: InputMaybe<NullableEnumTypeOfTransactionFieldUpdateOperationsInput>;
};

export type FinancialReportUpdateOneWithoutPurposesMappingNestedInput = {
  connect?: InputMaybe<FinancialReportWhereUniqueInput>;
  connectOrCreate?: InputMaybe<FinancialReportCreateOrConnectWithoutPurposesMappingInput>;
  create?: InputMaybe<FinancialReportCreateWithoutPurposesMappingInput>;
  delete?: InputMaybe<FinancialReportWhereInput>;
  disconnect?: InputMaybe<FinancialReportWhereInput>;
  update?: InputMaybe<FinancialReportUpdateToOneWithWhereWithoutPurposesMappingInput>;
  upsert?: InputMaybe<FinancialReportUpsertWithoutPurposesMappingInput>;
};

export type FinancialReportUpdateReportingGaapInput = {
  push?: InputMaybe<Array<ReportingGaap>>;
  set?: InputMaybe<Array<ReportingGaap>>;
};

export type FinancialReportUpdateToOneWithWhereWithoutPurposesMappingInput = {
  data: FinancialReportUpdateWithoutPurposesMappingInput;
  where?: InputMaybe<FinancialReportWhereInput>;
};

export type FinancialReportUpdateWithoutPurposesMappingInput = {
  Method?: InputMaybe<NullableEnumValuationMethodFieldUpdateOperationsInput>;
  ReportingGAAP?: InputMaybe<Array<ReportingGaap>>;
  Scope?: InputMaybe<EnumFinancialReportScopeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  issuerOrGrantor?: InputMaybe<NullableEnumIssuerOrGrantorFieldUpdateOperationsInput>;
  listed?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  potential?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  proforma?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  tangible?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  typeOfFinancialInstrument?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  typeOfTransaction?: InputMaybe<NullableEnumTypeOfTransactionFieldUpdateOperationsInput>;
};

export type FinancialReportUpsertWithoutPurposesMappingInput = {
  create: FinancialReportCreateWithoutPurposesMappingInput;
  update: FinancialReportUpdateWithoutPurposesMappingInput;
  where?: InputMaybe<FinancialReportWhereInput>;
};

export type FinancialReportWhereInput = {
  AND?: InputMaybe<Array<FinancialReportWhereInput>>;
  Method?: InputMaybe<EnumValuationMethodNullableFilter>;
  NOT?: InputMaybe<Array<FinancialReportWhereInput>>;
  OR?: InputMaybe<Array<FinancialReportWhereInput>>;
  PurposesMapping?: InputMaybe<PurposesMappingNullableRelationFilter>;
  ReportingGAAP?: InputMaybe<EnumReportingGaapNullableListFilter>;
  Scope?: InputMaybe<EnumFinancialReportScopeFilter>;
  id?: InputMaybe<StringFilter>;
  issuerOrGrantor?: InputMaybe<EnumIssuerOrGrantorNullableFilter>;
  listed?: InputMaybe<BoolNullableFilter>;
  potential?: InputMaybe<BoolNullableFilter>;
  proforma?: InputMaybe<BoolNullableFilter>;
  tangible?: InputMaybe<BoolNullableFilter>;
  typeOfFinancialInstrument?: InputMaybe<StringNullableFilter>;
  typeOfTransaction?: InputMaybe<EnumTypeOfTransactionNullableFilter>;
};

export type FinancialReportWhereUniqueInput = {
  AND?: InputMaybe<Array<FinancialReportWhereInput>>;
  Method?: InputMaybe<EnumValuationMethodNullableFilter>;
  NOT?: InputMaybe<Array<FinancialReportWhereInput>>;
  OR?: InputMaybe<Array<FinancialReportWhereInput>>;
  PurposesMapping?: InputMaybe<PurposesMappingNullableRelationFilter>;
  ReportingGAAP?: InputMaybe<EnumReportingGaapNullableListFilter>;
  Scope?: InputMaybe<EnumFinancialReportScopeFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  issuerOrGrantor?: InputMaybe<EnumIssuerOrGrantorNullableFilter>;
  listed?: InputMaybe<BoolNullableFilter>;
  potential?: InputMaybe<BoolNullableFilter>;
  proforma?: InputMaybe<BoolNullableFilter>;
  tangible?: InputMaybe<BoolNullableFilter>;
  typeOfFinancialInstrument?: InputMaybe<StringNullableFilter>;
  typeOfTransaction?: InputMaybe<EnumTypeOfTransactionNullableFilter>;
};

export type FloatFieldUpdateOperationsInput = {
  decrement?: InputMaybe<Scalars["Float"]["input"]>;
  divide?: InputMaybe<Scalars["Float"]["input"]>;
  increment?: InputMaybe<Scalars["Float"]["input"]>;
  multiply?: InputMaybe<Scalars["Float"]["input"]>;
  set?: InputMaybe<Scalars["Float"]["input"]>;
};

export type FloatFilter = {
  equals?: InputMaybe<Scalars["Float"]["input"]>;
  gt?: InputMaybe<Scalars["Float"]["input"]>;
  gte?: InputMaybe<Scalars["Float"]["input"]>;
  in?: InputMaybe<Array<Scalars["Float"]["input"]>>;
  lt?: InputMaybe<Scalars["Float"]["input"]>;
  lte?: InputMaybe<Scalars["Float"]["input"]>;
  not?: InputMaybe<NestedFloatFilter>;
  notIn?: InputMaybe<Array<Scalars["Float"]["input"]>>;
};

export type FloatNullableFilter = {
  equals?: InputMaybe<Scalars["Float"]["input"]>;
  gt?: InputMaybe<Scalars["Float"]["input"]>;
  gte?: InputMaybe<Scalars["Float"]["input"]>;
  in?: InputMaybe<Array<Scalars["Float"]["input"]>>;
  lt?: InputMaybe<Scalars["Float"]["input"]>;
  lte?: InputMaybe<Scalars["Float"]["input"]>;
  not?: InputMaybe<NestedFloatNullableFilter>;
  notIn?: InputMaybe<Array<Scalars["Float"]["input"]>>;
};

export type FloatNullableWithAggregatesFilter = {
  _avg?: InputMaybe<NestedFloatNullableFilter>;
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedFloatNullableFilter>;
  _min?: InputMaybe<NestedFloatNullableFilter>;
  _sum?: InputMaybe<NestedFloatNullableFilter>;
  equals?: InputMaybe<Scalars["Float"]["input"]>;
  gt?: InputMaybe<Scalars["Float"]["input"]>;
  gte?: InputMaybe<Scalars["Float"]["input"]>;
  in?: InputMaybe<Array<Scalars["Float"]["input"]>>;
  lt?: InputMaybe<Scalars["Float"]["input"]>;
  lte?: InputMaybe<Scalars["Float"]["input"]>;
  not?: InputMaybe<NestedFloatNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Scalars["Float"]["input"]>>;
};

export type FloatWithAggregatesFilter = {
  _avg?: InputMaybe<NestedFloatFilter>;
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedFloatFilter>;
  _min?: InputMaybe<NestedFloatFilter>;
  _sum?: InputMaybe<NestedFloatFilter>;
  equals?: InputMaybe<Scalars["Float"]["input"]>;
  gt?: InputMaybe<Scalars["Float"]["input"]>;
  gte?: InputMaybe<Scalars["Float"]["input"]>;
  in?: InputMaybe<Array<Scalars["Float"]["input"]>>;
  lt?: InputMaybe<Scalars["Float"]["input"]>;
  lte?: InputMaybe<Scalars["Float"]["input"]>;
  not?: InputMaybe<NestedFloatWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Scalars["Float"]["input"]>>;
};

export type GraphQlUploadWithFileTagDto = {
  fileTag?: InputMaybe<FileTag>;
  upload?: InputMaybe<Scalars["Upload"]["input"]>;
};

export type IntFieldUpdateOperationsInput = {
  decrement?: InputMaybe<Scalars["Int"]["input"]>;
  divide?: InputMaybe<Scalars["Int"]["input"]>;
  increment?: InputMaybe<Scalars["Int"]["input"]>;
  multiply?: InputMaybe<Scalars["Int"]["input"]>;
  set?: InputMaybe<Scalars["Int"]["input"]>;
};

export type IntFilter = {
  equals?: InputMaybe<Scalars["Int"]["input"]>;
  gt?: InputMaybe<Scalars["Int"]["input"]>;
  gte?: InputMaybe<Scalars["Int"]["input"]>;
  in?: InputMaybe<Array<Scalars["Int"]["input"]>>;
  lt?: InputMaybe<Scalars["Int"]["input"]>;
  lte?: InputMaybe<Scalars["Int"]["input"]>;
  not?: InputMaybe<NestedIntFilter>;
  notIn?: InputMaybe<Array<Scalars["Int"]["input"]>>;
};

export type IntWithAggregatesFilter = {
  _avg?: InputMaybe<NestedFloatFilter>;
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedIntFilter>;
  _min?: InputMaybe<NestedIntFilter>;
  _sum?: InputMaybe<NestedIntFilter>;
  equals?: InputMaybe<Scalars["Int"]["input"]>;
  gt?: InputMaybe<Scalars["Int"]["input"]>;
  gte?: InputMaybe<Scalars["Int"]["input"]>;
  in?: InputMaybe<Array<Scalars["Int"]["input"]>>;
  lt?: InputMaybe<Scalars["Int"]["input"]>;
  lte?: InputMaybe<Scalars["Int"]["input"]>;
  not?: InputMaybe<NestedIntWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Scalars["Int"]["input"]>>;
};

export type InternalReference = {
  PurposesMapping?: Maybe<PurposesMapping>;
  Scope: InternalReferenceScopes;
  id: Scalars["String"]["output"];
  potential: Scalars["Boolean"]["output"];
};

export type InternalReferencePurposesMappingArgs = {
  where?: InputMaybe<PurposesMappingWhereInput>;
};

export type InternalReferenceCountAggregateOutputType = {
  Scope: Scalars["Int"]["output"];
  _all: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  potential: Scalars["Int"]["output"];
};

export type InternalReferenceCountOrderByAggregateInput = {
  Scope?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  potential?: InputMaybe<SortOrder>;
};

export type InternalReferenceCreateInput = {
  PurposesMapping?: InputMaybe<PurposesMappingCreateNestedOneWithoutInternalReferenceInput>;
  Scope: InternalReferenceScopes;
  id?: InputMaybe<Scalars["String"]["input"]>;
  potential?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type InternalReferenceCreateManyInput = {
  Scope: InternalReferenceScopes;
  id?: InputMaybe<Scalars["String"]["input"]>;
  potential?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type InternalReferenceCreateNestedOneWithoutPurposesMappingInput = {
  connect?: InputMaybe<InternalReferenceWhereUniqueInput>;
  connectOrCreate?: InputMaybe<InternalReferenceCreateOrConnectWithoutPurposesMappingInput>;
  create?: InputMaybe<InternalReferenceCreateWithoutPurposesMappingInput>;
};

export type InternalReferenceCreateOrConnectWithoutPurposesMappingInput = {
  create: InternalReferenceCreateWithoutPurposesMappingInput;
  where: InternalReferenceWhereUniqueInput;
};

export type InternalReferenceCreateWithoutPurposesMappingInput = {
  Scope: InternalReferenceScopes;
  id?: InputMaybe<Scalars["String"]["input"]>;
  potential?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type InternalReferenceMaxAggregateOutputType = {
  Scope?: Maybe<InternalReferenceScopes>;
  id?: Maybe<Scalars["String"]["output"]>;
  potential?: Maybe<Scalars["Boolean"]["output"]>;
};

export type InternalReferenceMaxOrderByAggregateInput = {
  Scope?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  potential?: InputMaybe<SortOrder>;
};

export type InternalReferenceMinAggregateOutputType = {
  Scope?: Maybe<InternalReferenceScopes>;
  id?: Maybe<Scalars["String"]["output"]>;
  potential?: Maybe<Scalars["Boolean"]["output"]>;
};

export type InternalReferenceMinOrderByAggregateInput = {
  Scope?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  potential?: InputMaybe<SortOrder>;
};

export type InternalReferenceNullableRelationFilter = {
  is?: InputMaybe<InternalReferenceWhereInput>;
  isNot?: InputMaybe<InternalReferenceWhereInput>;
};

export type InternalReferenceOrderByWithAggregationInput = {
  Scope?: InputMaybe<SortOrder>;
  _count?: InputMaybe<InternalReferenceCountOrderByAggregateInput>;
  _max?: InputMaybe<InternalReferenceMaxOrderByAggregateInput>;
  _min?: InputMaybe<InternalReferenceMinOrderByAggregateInput>;
  id?: InputMaybe<SortOrder>;
  potential?: InputMaybe<SortOrder>;
};

export type InternalReferenceOrderByWithRelationInput = {
  PurposesMapping?: InputMaybe<PurposesMappingOrderByWithRelationInput>;
  Scope?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  potential?: InputMaybe<SortOrder>;
};

export enum InternalReferenceScalarFieldEnum {
  Scope = "Scope",
  Id = "id",
  Potential = "potential",
}

export type InternalReferenceScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<InternalReferenceScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<InternalReferenceScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<InternalReferenceScalarWhereWithAggregatesInput>>;
  Scope?: InputMaybe<EnumInternalReferenceScopesWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  potential?: InputMaybe<BoolWithAggregatesFilter>;
};

export enum InternalReferenceScopes {
  Bev = "BEV",
}

export type InternalReferenceUncheckedCreateInput = {
  PurposesMapping?: InputMaybe<PurposesMappingUncheckedCreateNestedOneWithoutInternalReferenceInput>;
  Scope: InternalReferenceScopes;
  id?: InputMaybe<Scalars["String"]["input"]>;
  potential?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type InternalReferenceUncheckedCreateWithoutPurposesMappingInput = {
  Scope: InternalReferenceScopes;
  id?: InputMaybe<Scalars["String"]["input"]>;
  potential?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type InternalReferenceUncheckedUpdateInput = {
  PurposesMapping?: InputMaybe<PurposesMappingUncheckedUpdateOneWithoutInternalReferenceNestedInput>;
  Scope?: InputMaybe<EnumInternalReferenceScopesFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  potential?: InputMaybe<BoolFieldUpdateOperationsInput>;
};

export type InternalReferenceUncheckedUpdateManyInput = {
  Scope?: InputMaybe<EnumInternalReferenceScopesFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  potential?: InputMaybe<BoolFieldUpdateOperationsInput>;
};

export type InternalReferenceUncheckedUpdateWithoutPurposesMappingInput = {
  Scope?: InputMaybe<EnumInternalReferenceScopesFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  potential?: InputMaybe<BoolFieldUpdateOperationsInput>;
};

export type InternalReferenceUpdateInput = {
  PurposesMapping?: InputMaybe<PurposesMappingUpdateOneWithoutInternalReferenceNestedInput>;
  Scope?: InputMaybe<EnumInternalReferenceScopesFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  potential?: InputMaybe<BoolFieldUpdateOperationsInput>;
};

export type InternalReferenceUpdateManyMutationInput = {
  Scope?: InputMaybe<EnumInternalReferenceScopesFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  potential?: InputMaybe<BoolFieldUpdateOperationsInput>;
};

export type InternalReferenceUpdateOneWithoutPurposesMappingNestedInput = {
  connect?: InputMaybe<InternalReferenceWhereUniqueInput>;
  connectOrCreate?: InputMaybe<InternalReferenceCreateOrConnectWithoutPurposesMappingInput>;
  create?: InputMaybe<InternalReferenceCreateWithoutPurposesMappingInput>;
  delete?: InputMaybe<InternalReferenceWhereInput>;
  disconnect?: InputMaybe<InternalReferenceWhereInput>;
  update?: InputMaybe<InternalReferenceUpdateToOneWithWhereWithoutPurposesMappingInput>;
  upsert?: InputMaybe<InternalReferenceUpsertWithoutPurposesMappingInput>;
};

export type InternalReferenceUpdateToOneWithWhereWithoutPurposesMappingInput = {
  data: InternalReferenceUpdateWithoutPurposesMappingInput;
  where?: InputMaybe<InternalReferenceWhereInput>;
};

export type InternalReferenceUpdateWithoutPurposesMappingInput = {
  Scope?: InputMaybe<EnumInternalReferenceScopesFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  potential?: InputMaybe<BoolFieldUpdateOperationsInput>;
};

export type InternalReferenceUpsertWithoutPurposesMappingInput = {
  create: InternalReferenceCreateWithoutPurposesMappingInput;
  update: InternalReferenceUpdateWithoutPurposesMappingInput;
  where?: InputMaybe<InternalReferenceWhereInput>;
};

export type InternalReferenceWhereInput = {
  AND?: InputMaybe<Array<InternalReferenceWhereInput>>;
  NOT?: InputMaybe<Array<InternalReferenceWhereInput>>;
  OR?: InputMaybe<Array<InternalReferenceWhereInput>>;
  PurposesMapping?: InputMaybe<PurposesMappingNullableRelationFilter>;
  Scope?: InputMaybe<EnumInternalReferenceScopesFilter>;
  id?: InputMaybe<StringFilter>;
  potential?: InputMaybe<BoolFilter>;
};

export type InternalReferenceWhereUniqueInput = {
  AND?: InputMaybe<Array<InternalReferenceWhereInput>>;
  NOT?: InputMaybe<Array<InternalReferenceWhereInput>>;
  OR?: InputMaybe<Array<InternalReferenceWhereInput>>;
  PurposesMapping?: InputMaybe<PurposesMappingNullableRelationFilter>;
  Scope?: InputMaybe<EnumInternalReferenceScopesFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  potential?: InputMaybe<BoolFilter>;
};

export enum IssuerOrGrantor {
  Granted = "granted",
  Issued = "issued",
}

export enum JobType {
  Bj = "BJ",
  BjGf = "BJ_GF",
  Corp = "CORP",
  CpvStv = "CPV_STV",
  CpvSv = "CPV_SV",
  CpvVa = "CPV_VA",
  Esg = "ESG",
  Hk = "HK",
  Ic = "IC",
  Sh = "SH",
  Sz = "SZ",
}

export enum MailStatus {
  Pending = "PENDING",
  Received = "RECEIVED",
  Sent = "SENT",
}

export type Member = {
  ApprovedEngagementLetters: Array<EngagementLetter>;
  Comments: Array<EngagementLetterComment>;
  EngagementLettersAsMember: Array<EngagementLetter>;
  EngagementLettersAsMic: Array<EngagementLetter>;
  _count: MemberCountOutputType;
  email: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
};

export type MemberApprovedEngagementLettersArgs = {
  cursor?: InputMaybe<EngagementLetterWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<EngagementLetterScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<EngagementLetterOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<EngagementLetterWhereInput>;
};

export type MemberCommentsArgs = {
  cursor?: InputMaybe<EngagementLetterCommentWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<EngagementLetterCommentScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<EngagementLetterCommentOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<EngagementLetterCommentWhereInput>;
};

export type MemberEngagementLettersAsMemberArgs = {
  cursor?: InputMaybe<EngagementLetterWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<EngagementLetterScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<EngagementLetterOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<EngagementLetterWhereInput>;
};

export type MemberEngagementLettersAsMicArgs = {
  cursor?: InputMaybe<EngagementLetterWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<EngagementLetterScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<EngagementLetterOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<EngagementLetterWhereInput>;
};

export type MemberCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  email: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
};

export type MemberCountOrderByAggregateInput = {
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export type MemberCountOutputType = {
  ApprovedEngagementLetters: Scalars["Int"]["output"];
  Comments: Scalars["Int"]["output"];
  EngagementLettersAsMember: Scalars["Int"]["output"];
  EngagementLettersAsMic: Scalars["Int"]["output"];
};

export type MemberCreateInput = {
  ApprovedEngagementLetters?: InputMaybe<EngagementLetterCreateNestedManyWithoutApprovedByInput>;
  Comments?: InputMaybe<EngagementLetterCommentCreateNestedManyWithoutAuthorInput>;
  EngagementLettersAsMember?: InputMaybe<EngagementLetterCreateNestedManyWithoutMembersInput>;
  EngagementLettersAsMic?: InputMaybe<EngagementLetterCreateNestedManyWithoutMicInput>;
  email: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type MemberCreateManyInput = {
  email: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type MemberCreateNestedManyWithoutEngagementLettersAsMemberInput = {
  connect?: InputMaybe<Array<MemberWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<MemberCreateOrConnectWithoutEngagementLettersAsMemberInput>>;
  create?: InputMaybe<Array<MemberCreateWithoutEngagementLettersAsMemberInput>>;
};

export type MemberCreateNestedOneWithoutApprovedEngagementLettersInput = {
  connect?: InputMaybe<MemberWhereUniqueInput>;
  connectOrCreate?: InputMaybe<MemberCreateOrConnectWithoutApprovedEngagementLettersInput>;
  create?: InputMaybe<MemberCreateWithoutApprovedEngagementLettersInput>;
};

export type MemberCreateNestedOneWithoutCommentsInput = {
  connect?: InputMaybe<MemberWhereUniqueInput>;
  connectOrCreate?: InputMaybe<MemberCreateOrConnectWithoutCommentsInput>;
  create?: InputMaybe<MemberCreateWithoutCommentsInput>;
};

export type MemberCreateNestedOneWithoutEngagementLettersAsMicInput = {
  connect?: InputMaybe<MemberWhereUniqueInput>;
  connectOrCreate?: InputMaybe<MemberCreateOrConnectWithoutEngagementLettersAsMicInput>;
  create?: InputMaybe<MemberCreateWithoutEngagementLettersAsMicInput>;
};

export type MemberCreateOrConnectWithoutApprovedEngagementLettersInput = {
  create: MemberCreateWithoutApprovedEngagementLettersInput;
  where: MemberWhereUniqueInput;
};

export type MemberCreateOrConnectWithoutCommentsInput = {
  create: MemberCreateWithoutCommentsInput;
  where: MemberWhereUniqueInput;
};

export type MemberCreateOrConnectWithoutEngagementLettersAsMemberInput = {
  create: MemberCreateWithoutEngagementLettersAsMemberInput;
  where: MemberWhereUniqueInput;
};

export type MemberCreateOrConnectWithoutEngagementLettersAsMicInput = {
  create: MemberCreateWithoutEngagementLettersAsMicInput;
  where: MemberWhereUniqueInput;
};

export type MemberCreateWithoutApprovedEngagementLettersInput = {
  Comments?: InputMaybe<EngagementLetterCommentCreateNestedManyWithoutAuthorInput>;
  EngagementLettersAsMember?: InputMaybe<EngagementLetterCreateNestedManyWithoutMembersInput>;
  EngagementLettersAsMic?: InputMaybe<EngagementLetterCreateNestedManyWithoutMicInput>;
  email: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type MemberCreateWithoutCommentsInput = {
  ApprovedEngagementLetters?: InputMaybe<EngagementLetterCreateNestedManyWithoutApprovedByInput>;
  EngagementLettersAsMember?: InputMaybe<EngagementLetterCreateNestedManyWithoutMembersInput>;
  EngagementLettersAsMic?: InputMaybe<EngagementLetterCreateNestedManyWithoutMicInput>;
  email: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type MemberCreateWithoutEngagementLettersAsMemberInput = {
  ApprovedEngagementLetters?: InputMaybe<EngagementLetterCreateNestedManyWithoutApprovedByInput>;
  Comments?: InputMaybe<EngagementLetterCommentCreateNestedManyWithoutAuthorInput>;
  EngagementLettersAsMic?: InputMaybe<EngagementLetterCreateNestedManyWithoutMicInput>;
  email: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type MemberCreateWithoutEngagementLettersAsMicInput = {
  ApprovedEngagementLetters?: InputMaybe<EngagementLetterCreateNestedManyWithoutApprovedByInput>;
  Comments?: InputMaybe<EngagementLetterCommentCreateNestedManyWithoutAuthorInput>;
  EngagementLettersAsMember?: InputMaybe<EngagementLetterCreateNestedManyWithoutMembersInput>;
  email: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type MemberListRelationFilter = {
  every?: InputMaybe<MemberWhereInput>;
  none?: InputMaybe<MemberWhereInput>;
  some?: InputMaybe<MemberWhereInput>;
};

export type MemberMaxAggregateOutputType = {
  email?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
};

export type MemberMaxOrderByAggregateInput = {
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export type MemberMinAggregateOutputType = {
  email?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
};

export type MemberMinOrderByAggregateInput = {
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export type MemberNullableRelationFilter = {
  is?: InputMaybe<MemberWhereInput>;
  isNot?: InputMaybe<MemberWhereInput>;
};

export type MemberOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type MemberOrderByWithAggregationInput = {
  _count?: InputMaybe<MemberCountOrderByAggregateInput>;
  _max?: InputMaybe<MemberMaxOrderByAggregateInput>;
  _min?: InputMaybe<MemberMinOrderByAggregateInput>;
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export type MemberOrderByWithRelationInput = {
  ApprovedEngagementLetters?: InputMaybe<EngagementLetterOrderByRelationAggregateInput>;
  Comments?: InputMaybe<EngagementLetterCommentOrderByRelationAggregateInput>;
  EngagementLettersAsMember?: InputMaybe<EngagementLetterOrderByRelationAggregateInput>;
  EngagementLettersAsMic?: InputMaybe<EngagementLetterOrderByRelationAggregateInput>;
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export type MemberRelationFilter = {
  is?: InputMaybe<MemberWhereInput>;
  isNot?: InputMaybe<MemberWhereInput>;
};

export enum MemberScalarFieldEnum {
  Email = "email",
  Id = "id",
}

export type MemberScalarWhereInput = {
  AND?: InputMaybe<Array<MemberScalarWhereInput>>;
  NOT?: InputMaybe<Array<MemberScalarWhereInput>>;
  OR?: InputMaybe<Array<MemberScalarWhereInput>>;
  email?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
};

export type MemberScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<MemberScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<MemberScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<MemberScalarWhereWithAggregatesInput>>;
  email?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
};

export type MemberUncheckedCreateInput = {
  ApprovedEngagementLetters?: InputMaybe<EngagementLetterUncheckedCreateNestedManyWithoutApprovedByInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedCreateNestedManyWithoutAuthorInput>;
  EngagementLettersAsMember?: InputMaybe<EngagementLetterUncheckedCreateNestedManyWithoutMembersInput>;
  EngagementLettersAsMic?: InputMaybe<EngagementLetterUncheckedCreateNestedManyWithoutMicInput>;
  email: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type MemberUncheckedCreateNestedManyWithoutEngagementLettersAsMemberInput = {
  connect?: InputMaybe<Array<MemberWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<MemberCreateOrConnectWithoutEngagementLettersAsMemberInput>>;
  create?: InputMaybe<Array<MemberCreateWithoutEngagementLettersAsMemberInput>>;
};

export type MemberUncheckedCreateWithoutApprovedEngagementLettersInput = {
  Comments?: InputMaybe<EngagementLetterCommentUncheckedCreateNestedManyWithoutAuthorInput>;
  EngagementLettersAsMember?: InputMaybe<EngagementLetterUncheckedCreateNestedManyWithoutMembersInput>;
  EngagementLettersAsMic?: InputMaybe<EngagementLetterUncheckedCreateNestedManyWithoutMicInput>;
  email: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type MemberUncheckedCreateWithoutCommentsInput = {
  ApprovedEngagementLetters?: InputMaybe<EngagementLetterUncheckedCreateNestedManyWithoutApprovedByInput>;
  EngagementLettersAsMember?: InputMaybe<EngagementLetterUncheckedCreateNestedManyWithoutMembersInput>;
  EngagementLettersAsMic?: InputMaybe<EngagementLetterUncheckedCreateNestedManyWithoutMicInput>;
  email: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type MemberUncheckedCreateWithoutEngagementLettersAsMemberInput = {
  ApprovedEngagementLetters?: InputMaybe<EngagementLetterUncheckedCreateNestedManyWithoutApprovedByInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedCreateNestedManyWithoutAuthorInput>;
  EngagementLettersAsMic?: InputMaybe<EngagementLetterUncheckedCreateNestedManyWithoutMicInput>;
  email: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type MemberUncheckedCreateWithoutEngagementLettersAsMicInput = {
  ApprovedEngagementLetters?: InputMaybe<EngagementLetterUncheckedCreateNestedManyWithoutApprovedByInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedCreateNestedManyWithoutAuthorInput>;
  EngagementLettersAsMember?: InputMaybe<EngagementLetterUncheckedCreateNestedManyWithoutMembersInput>;
  email: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type MemberUncheckedUpdateInput = {
  ApprovedEngagementLetters?: InputMaybe<EngagementLetterUncheckedUpdateManyWithoutApprovedByNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedUpdateManyWithoutAuthorNestedInput>;
  EngagementLettersAsMember?: InputMaybe<EngagementLetterUncheckedUpdateManyWithoutMembersNestedInput>;
  EngagementLettersAsMic?: InputMaybe<EngagementLetterUncheckedUpdateManyWithoutMicNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type MemberUncheckedUpdateManyInput = {
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type MemberUncheckedUpdateManyWithoutEngagementLettersAsMemberInput = {
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type MemberUncheckedUpdateManyWithoutEngagementLettersAsMemberNestedInput = {
  connect?: InputMaybe<Array<MemberWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<MemberCreateOrConnectWithoutEngagementLettersAsMemberInput>>;
  create?: InputMaybe<Array<MemberCreateWithoutEngagementLettersAsMemberInput>>;
  delete?: InputMaybe<Array<MemberWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<MemberScalarWhereInput>>;
  disconnect?: InputMaybe<Array<MemberWhereUniqueInput>>;
  set?: InputMaybe<Array<MemberWhereUniqueInput>>;
  update?: InputMaybe<Array<MemberUpdateWithWhereUniqueWithoutEngagementLettersAsMemberInput>>;
  updateMany?: InputMaybe<Array<MemberUpdateManyWithWhereWithoutEngagementLettersAsMemberInput>>;
  upsert?: InputMaybe<Array<MemberUpsertWithWhereUniqueWithoutEngagementLettersAsMemberInput>>;
};

export type MemberUncheckedUpdateWithoutApprovedEngagementLettersInput = {
  Comments?: InputMaybe<EngagementLetterCommentUncheckedUpdateManyWithoutAuthorNestedInput>;
  EngagementLettersAsMember?: InputMaybe<EngagementLetterUncheckedUpdateManyWithoutMembersNestedInput>;
  EngagementLettersAsMic?: InputMaybe<EngagementLetterUncheckedUpdateManyWithoutMicNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type MemberUncheckedUpdateWithoutCommentsInput = {
  ApprovedEngagementLetters?: InputMaybe<EngagementLetterUncheckedUpdateManyWithoutApprovedByNestedInput>;
  EngagementLettersAsMember?: InputMaybe<EngagementLetterUncheckedUpdateManyWithoutMembersNestedInput>;
  EngagementLettersAsMic?: InputMaybe<EngagementLetterUncheckedUpdateManyWithoutMicNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type MemberUncheckedUpdateWithoutEngagementLettersAsMemberInput = {
  ApprovedEngagementLetters?: InputMaybe<EngagementLetterUncheckedUpdateManyWithoutApprovedByNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedUpdateManyWithoutAuthorNestedInput>;
  EngagementLettersAsMic?: InputMaybe<EngagementLetterUncheckedUpdateManyWithoutMicNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type MemberUncheckedUpdateWithoutEngagementLettersAsMicInput = {
  ApprovedEngagementLetters?: InputMaybe<EngagementLetterUncheckedUpdateManyWithoutApprovedByNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUncheckedUpdateManyWithoutAuthorNestedInput>;
  EngagementLettersAsMember?: InputMaybe<EngagementLetterUncheckedUpdateManyWithoutMembersNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type MemberUpdateInput = {
  ApprovedEngagementLetters?: InputMaybe<EngagementLetterUpdateManyWithoutApprovedByNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUpdateManyWithoutAuthorNestedInput>;
  EngagementLettersAsMember?: InputMaybe<EngagementLetterUpdateManyWithoutMembersNestedInput>;
  EngagementLettersAsMic?: InputMaybe<EngagementLetterUpdateManyWithoutMicNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type MemberUpdateManyMutationInput = {
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type MemberUpdateManyWithWhereWithoutEngagementLettersAsMemberInput = {
  data: MemberUpdateManyMutationInput;
  where: MemberScalarWhereInput;
};

export type MemberUpdateManyWithoutEngagementLettersAsMemberNestedInput = {
  connect?: InputMaybe<Array<MemberWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<MemberCreateOrConnectWithoutEngagementLettersAsMemberInput>>;
  create?: InputMaybe<Array<MemberCreateWithoutEngagementLettersAsMemberInput>>;
  delete?: InputMaybe<Array<MemberWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<MemberScalarWhereInput>>;
  disconnect?: InputMaybe<Array<MemberWhereUniqueInput>>;
  set?: InputMaybe<Array<MemberWhereUniqueInput>>;
  update?: InputMaybe<Array<MemberUpdateWithWhereUniqueWithoutEngagementLettersAsMemberInput>>;
  updateMany?: InputMaybe<Array<MemberUpdateManyWithWhereWithoutEngagementLettersAsMemberInput>>;
  upsert?: InputMaybe<Array<MemberUpsertWithWhereUniqueWithoutEngagementLettersAsMemberInput>>;
};

export type MemberUpdateOneRequiredWithoutCommentsNestedInput = {
  connect?: InputMaybe<MemberWhereUniqueInput>;
  connectOrCreate?: InputMaybe<MemberCreateOrConnectWithoutCommentsInput>;
  create?: InputMaybe<MemberCreateWithoutCommentsInput>;
  update?: InputMaybe<MemberUpdateToOneWithWhereWithoutCommentsInput>;
  upsert?: InputMaybe<MemberUpsertWithoutCommentsInput>;
};

export type MemberUpdateOneWithoutApprovedEngagementLettersNestedInput = {
  connect?: InputMaybe<MemberWhereUniqueInput>;
  connectOrCreate?: InputMaybe<MemberCreateOrConnectWithoutApprovedEngagementLettersInput>;
  create?: InputMaybe<MemberCreateWithoutApprovedEngagementLettersInput>;
  delete?: InputMaybe<MemberWhereInput>;
  disconnect?: InputMaybe<MemberWhereInput>;
  update?: InputMaybe<MemberUpdateToOneWithWhereWithoutApprovedEngagementLettersInput>;
  upsert?: InputMaybe<MemberUpsertWithoutApprovedEngagementLettersInput>;
};

export type MemberUpdateOneWithoutEngagementLettersAsMicNestedInput = {
  connect?: InputMaybe<MemberWhereUniqueInput>;
  connectOrCreate?: InputMaybe<MemberCreateOrConnectWithoutEngagementLettersAsMicInput>;
  create?: InputMaybe<MemberCreateWithoutEngagementLettersAsMicInput>;
  delete?: InputMaybe<MemberWhereInput>;
  disconnect?: InputMaybe<MemberWhereInput>;
  update?: InputMaybe<MemberUpdateToOneWithWhereWithoutEngagementLettersAsMicInput>;
  upsert?: InputMaybe<MemberUpsertWithoutEngagementLettersAsMicInput>;
};

export type MemberUpdateToOneWithWhereWithoutApprovedEngagementLettersInput = {
  data: MemberUpdateWithoutApprovedEngagementLettersInput;
  where?: InputMaybe<MemberWhereInput>;
};

export type MemberUpdateToOneWithWhereWithoutCommentsInput = {
  data: MemberUpdateWithoutCommentsInput;
  where?: InputMaybe<MemberWhereInput>;
};

export type MemberUpdateToOneWithWhereWithoutEngagementLettersAsMicInput = {
  data: MemberUpdateWithoutEngagementLettersAsMicInput;
  where?: InputMaybe<MemberWhereInput>;
};

export type MemberUpdateWithWhereUniqueWithoutEngagementLettersAsMemberInput = {
  data: MemberUpdateWithoutEngagementLettersAsMemberInput;
  where: MemberWhereUniqueInput;
};

export type MemberUpdateWithoutApprovedEngagementLettersInput = {
  Comments?: InputMaybe<EngagementLetterCommentUpdateManyWithoutAuthorNestedInput>;
  EngagementLettersAsMember?: InputMaybe<EngagementLetterUpdateManyWithoutMembersNestedInput>;
  EngagementLettersAsMic?: InputMaybe<EngagementLetterUpdateManyWithoutMicNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type MemberUpdateWithoutCommentsInput = {
  ApprovedEngagementLetters?: InputMaybe<EngagementLetterUpdateManyWithoutApprovedByNestedInput>;
  EngagementLettersAsMember?: InputMaybe<EngagementLetterUpdateManyWithoutMembersNestedInput>;
  EngagementLettersAsMic?: InputMaybe<EngagementLetterUpdateManyWithoutMicNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type MemberUpdateWithoutEngagementLettersAsMemberInput = {
  ApprovedEngagementLetters?: InputMaybe<EngagementLetterUpdateManyWithoutApprovedByNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUpdateManyWithoutAuthorNestedInput>;
  EngagementLettersAsMic?: InputMaybe<EngagementLetterUpdateManyWithoutMicNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type MemberUpdateWithoutEngagementLettersAsMicInput = {
  ApprovedEngagementLetters?: InputMaybe<EngagementLetterUpdateManyWithoutApprovedByNestedInput>;
  Comments?: InputMaybe<EngagementLetterCommentUpdateManyWithoutAuthorNestedInput>;
  EngagementLettersAsMember?: InputMaybe<EngagementLetterUpdateManyWithoutMembersNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type MemberUpsertWithWhereUniqueWithoutEngagementLettersAsMemberInput = {
  create: MemberCreateWithoutEngagementLettersAsMemberInput;
  update: MemberUpdateWithoutEngagementLettersAsMemberInput;
  where: MemberWhereUniqueInput;
};

export type MemberUpsertWithoutApprovedEngagementLettersInput = {
  create: MemberCreateWithoutApprovedEngagementLettersInput;
  update: MemberUpdateWithoutApprovedEngagementLettersInput;
  where?: InputMaybe<MemberWhereInput>;
};

export type MemberUpsertWithoutCommentsInput = {
  create: MemberCreateWithoutCommentsInput;
  update: MemberUpdateWithoutCommentsInput;
  where?: InputMaybe<MemberWhereInput>;
};

export type MemberUpsertWithoutEngagementLettersAsMicInput = {
  create: MemberCreateWithoutEngagementLettersAsMicInput;
  update: MemberUpdateWithoutEngagementLettersAsMicInput;
  where?: InputMaybe<MemberWhereInput>;
};

export type MemberWhereInput = {
  AND?: InputMaybe<Array<MemberWhereInput>>;
  ApprovedEngagementLetters?: InputMaybe<EngagementLetterListRelationFilter>;
  Comments?: InputMaybe<EngagementLetterCommentListRelationFilter>;
  EngagementLettersAsMember?: InputMaybe<EngagementLetterListRelationFilter>;
  EngagementLettersAsMic?: InputMaybe<EngagementLetterListRelationFilter>;
  NOT?: InputMaybe<Array<MemberWhereInput>>;
  OR?: InputMaybe<Array<MemberWhereInput>>;
  email?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
};

export type MemberWhereUniqueInput = {
  AND?: InputMaybe<Array<MemberWhereInput>>;
  ApprovedEngagementLetters?: InputMaybe<EngagementLetterListRelationFilter>;
  Comments?: InputMaybe<EngagementLetterCommentListRelationFilter>;
  EngagementLettersAsMember?: InputMaybe<EngagementLetterListRelationFilter>;
  EngagementLettersAsMic?: InputMaybe<EngagementLetterListRelationFilter>;
  NOT?: InputMaybe<Array<MemberWhereInput>>;
  OR?: InputMaybe<Array<MemberWhereInput>>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type Mutation = {
  approveEngagementLetter: Scalars["Boolean"]["output"];
  createEngagementLetter: EngagementLetter;
  createEngagementLetterComment?: Maybe<EngagementLetterComment>;
  generateDoc: Doc;
  updateEngagementLetter?: Maybe<EngagementLetter>;
  uploadEngagementLetterFile?: Maybe<Scalars["Boolean"]["output"]>;
};

export type MutationApproveEngagementLetterArgs = {
  approvalRemark?: InputMaybe<Scalars["String"]["input"]>;
  id: Scalars["ID"]["input"];
  isApprove: Scalars["Boolean"]["input"];
  jobType: Scalars["String"]["input"];
};

export type MutationCreateEngagementLetterArgs = {
  data: EngagementLetterCreateInput;
};

export type MutationCreateEngagementLetterCommentArgs = {
  comment: Scalars["String"]["input"];
  engagementLetterId: Scalars["ID"]["input"];
};

export type MutationGenerateDocArgs = {
  id: Scalars["ID"]["input"];
};

export type MutationUpdateEngagementLetterArgs = {
  data: EngagementLetterCreateInput;
  id: Scalars["ID"]["input"];
};

export type MutationUploadEngagementLetterFileArgs = {
  fileUploadDTO: EngagementLetterFileUploadDto;
  id: Scalars["ID"]["input"];
};

export type NestedBoolFilter = {
  equals?: InputMaybe<Scalars["Boolean"]["input"]>;
  not?: InputMaybe<NestedBoolFilter>;
};

export type NestedBoolNullableFilter = {
  equals?: InputMaybe<Scalars["Boolean"]["input"]>;
  not?: InputMaybe<NestedBoolNullableFilter>;
};

export type NestedBoolNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedBoolNullableFilter>;
  _min?: InputMaybe<NestedBoolNullableFilter>;
  equals?: InputMaybe<Scalars["Boolean"]["input"]>;
  not?: InputMaybe<NestedBoolNullableWithAggregatesFilter>;
};

export type NestedBoolWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedBoolFilter>;
  _min?: InputMaybe<NestedBoolFilter>;
  equals?: InputMaybe<Scalars["Boolean"]["input"]>;
  not?: InputMaybe<NestedBoolWithAggregatesFilter>;
};

export type NestedDateTimeFilter = {
  equals?: InputMaybe<Scalars["DateTime"]["input"]>;
  gt?: InputMaybe<Scalars["DateTime"]["input"]>;
  gte?: InputMaybe<Scalars["DateTime"]["input"]>;
  in?: InputMaybe<Array<Scalars["DateTime"]["input"]>>;
  lt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lte?: InputMaybe<Scalars["DateTime"]["input"]>;
  not?: InputMaybe<NestedDateTimeFilter>;
  notIn?: InputMaybe<Array<Scalars["DateTime"]["input"]>>;
};

export type NestedDateTimeNullableFilter = {
  equals?: InputMaybe<Scalars["DateTime"]["input"]>;
  gt?: InputMaybe<Scalars["DateTime"]["input"]>;
  gte?: InputMaybe<Scalars["DateTime"]["input"]>;
  in?: InputMaybe<Array<Scalars["DateTime"]["input"]>>;
  lt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lte?: InputMaybe<Scalars["DateTime"]["input"]>;
  not?: InputMaybe<NestedDateTimeNullableFilter>;
  notIn?: InputMaybe<Array<Scalars["DateTime"]["input"]>>;
};

export type NestedDateTimeNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedDateTimeNullableFilter>;
  _min?: InputMaybe<NestedDateTimeNullableFilter>;
  equals?: InputMaybe<Scalars["DateTime"]["input"]>;
  gt?: InputMaybe<Scalars["DateTime"]["input"]>;
  gte?: InputMaybe<Scalars["DateTime"]["input"]>;
  in?: InputMaybe<Array<Scalars["DateTime"]["input"]>>;
  lt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lte?: InputMaybe<Scalars["DateTime"]["input"]>;
  not?: InputMaybe<NestedDateTimeNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Scalars["DateTime"]["input"]>>;
};

export type NestedDateTimeWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedDateTimeFilter>;
  _min?: InputMaybe<NestedDateTimeFilter>;
  equals?: InputMaybe<Scalars["DateTime"]["input"]>;
  gt?: InputMaybe<Scalars["DateTime"]["input"]>;
  gte?: InputMaybe<Scalars["DateTime"]["input"]>;
  in?: InputMaybe<Array<Scalars["DateTime"]["input"]>>;
  lt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lte?: InputMaybe<Scalars["DateTime"]["input"]>;
  not?: InputMaybe<NestedDateTimeWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Scalars["DateTime"]["input"]>>;
};

export type NestedEnumCircularScopesFilter = {
  equals?: InputMaybe<CircularScopes>;
  in?: InputMaybe<Array<CircularScopes>>;
  not?: InputMaybe<NestedEnumCircularScopesFilter>;
  notIn?: InputMaybe<Array<CircularScopes>>;
};

export type NestedEnumCircularScopesWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumCircularScopesFilter>;
  _min?: InputMaybe<NestedEnumCircularScopesFilter>;
  equals?: InputMaybe<CircularScopes>;
  in?: InputMaybe<Array<CircularScopes>>;
  not?: InputMaybe<NestedEnumCircularScopesWithAggregatesFilter>;
  notIn?: InputMaybe<Array<CircularScopes>>;
};

export type NestedEnumCityFilter = {
  equals?: InputMaybe<City>;
  in?: InputMaybe<Array<City>>;
  not?: InputMaybe<NestedEnumCityFilter>;
  notIn?: InputMaybe<Array<City>>;
};

export type NestedEnumCityWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumCityFilter>;
  _min?: InputMaybe<NestedEnumCityFilter>;
  equals?: InputMaybe<City>;
  in?: InputMaybe<Array<City>>;
  not?: InputMaybe<NestedEnumCityWithAggregatesFilter>;
  notIn?: InputMaybe<Array<City>>;
};

export type NestedEnumCurrencyFilter = {
  equals?: InputMaybe<Currency>;
  in?: InputMaybe<Array<Currency>>;
  not?: InputMaybe<NestedEnumCurrencyFilter>;
  notIn?: InputMaybe<Array<Currency>>;
};

export type NestedEnumCurrencyWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumCurrencyFilter>;
  _min?: InputMaybe<NestedEnumCurrencyFilter>;
  equals?: InputMaybe<Currency>;
  in?: InputMaybe<Array<Currency>>;
  not?: InputMaybe<NestedEnumCurrencyWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Currency>>;
};

export type NestedEnumEngagementLetterStatusNullableFilter = {
  equals?: InputMaybe<EngagementLetterStatus>;
  in?: InputMaybe<Array<EngagementLetterStatus>>;
  not?: InputMaybe<NestedEnumEngagementLetterStatusNullableFilter>;
  notIn?: InputMaybe<Array<EngagementLetterStatus>>;
};

export type NestedEnumEngagementLetterStatusNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedEnumEngagementLetterStatusNullableFilter>;
  _min?: InputMaybe<NestedEnumEngagementLetterStatusNullableFilter>;
  equals?: InputMaybe<EngagementLetterStatus>;
  in?: InputMaybe<Array<EngagementLetterStatus>>;
  not?: InputMaybe<NestedEnumEngagementLetterStatusNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<EngagementLetterStatus>>;
};

export type NestedEnumEventStatusFilter = {
  equals?: InputMaybe<EventStatus>;
  in?: InputMaybe<Array<EventStatus>>;
  not?: InputMaybe<NestedEnumEventStatusFilter>;
  notIn?: InputMaybe<Array<EventStatus>>;
};

export type NestedEnumEventStatusWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumEventStatusFilter>;
  _min?: InputMaybe<NestedEnumEventStatusFilter>;
  equals?: InputMaybe<EventStatus>;
  in?: InputMaybe<Array<EventStatus>>;
  not?: InputMaybe<NestedEnumEventStatusWithAggregatesFilter>;
  notIn?: InputMaybe<Array<EventStatus>>;
};

export type NestedEnumEventSubscriptionKindFilter = {
  equals?: InputMaybe<EventSubscriptionKind>;
  in?: InputMaybe<Array<EventSubscriptionKind>>;
  not?: InputMaybe<NestedEnumEventSubscriptionKindFilter>;
  notIn?: InputMaybe<Array<EventSubscriptionKind>>;
};

export type NestedEnumEventSubscriptionKindWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumEventSubscriptionKindFilter>;
  _min?: InputMaybe<NestedEnumEventSubscriptionKindFilter>;
  equals?: InputMaybe<EventSubscriptionKind>;
  in?: InputMaybe<Array<EventSubscriptionKind>>;
  not?: InputMaybe<NestedEnumEventSubscriptionKindWithAggregatesFilter>;
  notIn?: InputMaybe<Array<EventSubscriptionKind>>;
};

export type NestedEnumFileStatusFilter = {
  equals?: InputMaybe<FileStatus>;
  in?: InputMaybe<Array<FileStatus>>;
  not?: InputMaybe<NestedEnumFileStatusFilter>;
  notIn?: InputMaybe<Array<FileStatus>>;
};

export type NestedEnumFileStatusWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumFileStatusFilter>;
  _min?: InputMaybe<NestedEnumFileStatusFilter>;
  equals?: InputMaybe<FileStatus>;
  in?: InputMaybe<Array<FileStatus>>;
  not?: InputMaybe<NestedEnumFileStatusWithAggregatesFilter>;
  notIn?: InputMaybe<Array<FileStatus>>;
};

export type NestedEnumFileTagFilter = {
  equals?: InputMaybe<FileTag>;
  in?: InputMaybe<Array<FileTag>>;
  not?: InputMaybe<NestedEnumFileTagFilter>;
  notIn?: InputMaybe<Array<FileTag>>;
};

export type NestedEnumFileTagWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumFileTagFilter>;
  _min?: InputMaybe<NestedEnumFileTagFilter>;
  equals?: InputMaybe<FileTag>;
  in?: InputMaybe<Array<FileTag>>;
  not?: InputMaybe<NestedEnumFileTagWithAggregatesFilter>;
  notIn?: InputMaybe<Array<FileTag>>;
};

export type NestedEnumFinancialReportScopeFilter = {
  equals?: InputMaybe<FinancialReportScope>;
  in?: InputMaybe<Array<FinancialReportScope>>;
  not?: InputMaybe<NestedEnumFinancialReportScopeFilter>;
  notIn?: InputMaybe<Array<FinancialReportScope>>;
};

export type NestedEnumFinancialReportScopeWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumFinancialReportScopeFilter>;
  _min?: InputMaybe<NestedEnumFinancialReportScopeFilter>;
  equals?: InputMaybe<FinancialReportScope>;
  in?: InputMaybe<Array<FinancialReportScope>>;
  not?: InputMaybe<NestedEnumFinancialReportScopeWithAggregatesFilter>;
  notIn?: InputMaybe<Array<FinancialReportScope>>;
};

export type NestedEnumInternalReferenceScopesFilter = {
  equals?: InputMaybe<InternalReferenceScopes>;
  in?: InputMaybe<Array<InternalReferenceScopes>>;
  not?: InputMaybe<NestedEnumInternalReferenceScopesFilter>;
  notIn?: InputMaybe<Array<InternalReferenceScopes>>;
};

export type NestedEnumInternalReferenceScopesWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumInternalReferenceScopesFilter>;
  _min?: InputMaybe<NestedEnumInternalReferenceScopesFilter>;
  equals?: InputMaybe<InternalReferenceScopes>;
  in?: InputMaybe<Array<InternalReferenceScopes>>;
  not?: InputMaybe<NestedEnumInternalReferenceScopesWithAggregatesFilter>;
  notIn?: InputMaybe<Array<InternalReferenceScopes>>;
};

export type NestedEnumIssuerOrGrantorNullableFilter = {
  equals?: InputMaybe<IssuerOrGrantor>;
  in?: InputMaybe<Array<IssuerOrGrantor>>;
  not?: InputMaybe<NestedEnumIssuerOrGrantorNullableFilter>;
  notIn?: InputMaybe<Array<IssuerOrGrantor>>;
};

export type NestedEnumIssuerOrGrantorNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedEnumIssuerOrGrantorNullableFilter>;
  _min?: InputMaybe<NestedEnumIssuerOrGrantorNullableFilter>;
  equals?: InputMaybe<IssuerOrGrantor>;
  in?: InputMaybe<Array<IssuerOrGrantor>>;
  not?: InputMaybe<NestedEnumIssuerOrGrantorNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<IssuerOrGrantor>>;
};

export type NestedEnumJobTypeFilter = {
  equals?: InputMaybe<JobType>;
  in?: InputMaybe<Array<JobType>>;
  not?: InputMaybe<NestedEnumJobTypeFilter>;
  notIn?: InputMaybe<Array<JobType>>;
};

export type NestedEnumJobTypeWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumJobTypeFilter>;
  _min?: InputMaybe<NestedEnumJobTypeFilter>;
  equals?: InputMaybe<JobType>;
  in?: InputMaybe<Array<JobType>>;
  not?: InputMaybe<NestedEnumJobTypeWithAggregatesFilter>;
  notIn?: InputMaybe<Array<JobType>>;
};

export type NestedEnumMailStatusFilter = {
  equals?: InputMaybe<MailStatus>;
  in?: InputMaybe<Array<MailStatus>>;
  not?: InputMaybe<NestedEnumMailStatusFilter>;
  notIn?: InputMaybe<Array<MailStatus>>;
};

export type NestedEnumMailStatusWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumMailStatusFilter>;
  _min?: InputMaybe<NestedEnumMailStatusFilter>;
  equals?: InputMaybe<MailStatus>;
  in?: InputMaybe<Array<MailStatus>>;
  not?: InputMaybe<NestedEnumMailStatusWithAggregatesFilter>;
  notIn?: InputMaybe<Array<MailStatus>>;
};

export type NestedEnumTypeOfTransactionFilter = {
  equals?: InputMaybe<TypeOfTransaction>;
  in?: InputMaybe<Array<TypeOfTransaction>>;
  not?: InputMaybe<NestedEnumTypeOfTransactionFilter>;
  notIn?: InputMaybe<Array<TypeOfTransaction>>;
};

export type NestedEnumTypeOfTransactionNullableFilter = {
  equals?: InputMaybe<TypeOfTransaction>;
  in?: InputMaybe<Array<TypeOfTransaction>>;
  not?: InputMaybe<NestedEnumTypeOfTransactionNullableFilter>;
  notIn?: InputMaybe<Array<TypeOfTransaction>>;
};

export type NestedEnumTypeOfTransactionNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedEnumTypeOfTransactionNullableFilter>;
  _min?: InputMaybe<NestedEnumTypeOfTransactionNullableFilter>;
  equals?: InputMaybe<TypeOfTransaction>;
  in?: InputMaybe<Array<TypeOfTransaction>>;
  not?: InputMaybe<NestedEnumTypeOfTransactionNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<TypeOfTransaction>>;
};

export type NestedEnumTypeOfTransactionWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumTypeOfTransactionFilter>;
  _min?: InputMaybe<NestedEnumTypeOfTransactionFilter>;
  equals?: InputMaybe<TypeOfTransaction>;
  in?: InputMaybe<Array<TypeOfTransaction>>;
  not?: InputMaybe<NestedEnumTypeOfTransactionWithAggregatesFilter>;
  notIn?: InputMaybe<Array<TypeOfTransaction>>;
};

export type NestedEnumValuationMethodNullableFilter = {
  equals?: InputMaybe<ValuationMethod>;
  in?: InputMaybe<Array<ValuationMethod>>;
  not?: InputMaybe<NestedEnumValuationMethodNullableFilter>;
  notIn?: InputMaybe<Array<ValuationMethod>>;
};

export type NestedEnumValuationMethodNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedEnumValuationMethodNullableFilter>;
  _min?: InputMaybe<NestedEnumValuationMethodNullableFilter>;
  equals?: InputMaybe<ValuationMethod>;
  in?: InputMaybe<Array<ValuationMethod>>;
  not?: InputMaybe<NestedEnumValuationMethodNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<ValuationMethod>>;
};

export type NestedFloatFilter = {
  equals?: InputMaybe<Scalars["Float"]["input"]>;
  gt?: InputMaybe<Scalars["Float"]["input"]>;
  gte?: InputMaybe<Scalars["Float"]["input"]>;
  in?: InputMaybe<Array<Scalars["Float"]["input"]>>;
  lt?: InputMaybe<Scalars["Float"]["input"]>;
  lte?: InputMaybe<Scalars["Float"]["input"]>;
  not?: InputMaybe<NestedFloatFilter>;
  notIn?: InputMaybe<Array<Scalars["Float"]["input"]>>;
};

export type NestedFloatNullableFilter = {
  equals?: InputMaybe<Scalars["Float"]["input"]>;
  gt?: InputMaybe<Scalars["Float"]["input"]>;
  gte?: InputMaybe<Scalars["Float"]["input"]>;
  in?: InputMaybe<Array<Scalars["Float"]["input"]>>;
  lt?: InputMaybe<Scalars["Float"]["input"]>;
  lte?: InputMaybe<Scalars["Float"]["input"]>;
  not?: InputMaybe<NestedFloatNullableFilter>;
  notIn?: InputMaybe<Array<Scalars["Float"]["input"]>>;
};

export type NestedFloatNullableWithAggregatesFilter = {
  _avg?: InputMaybe<NestedFloatNullableFilter>;
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedFloatNullableFilter>;
  _min?: InputMaybe<NestedFloatNullableFilter>;
  _sum?: InputMaybe<NestedFloatNullableFilter>;
  equals?: InputMaybe<Scalars["Float"]["input"]>;
  gt?: InputMaybe<Scalars["Float"]["input"]>;
  gte?: InputMaybe<Scalars["Float"]["input"]>;
  in?: InputMaybe<Array<Scalars["Float"]["input"]>>;
  lt?: InputMaybe<Scalars["Float"]["input"]>;
  lte?: InputMaybe<Scalars["Float"]["input"]>;
  not?: InputMaybe<NestedFloatNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Scalars["Float"]["input"]>>;
};

export type NestedFloatWithAggregatesFilter = {
  _avg?: InputMaybe<NestedFloatFilter>;
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedFloatFilter>;
  _min?: InputMaybe<NestedFloatFilter>;
  _sum?: InputMaybe<NestedFloatFilter>;
  equals?: InputMaybe<Scalars["Float"]["input"]>;
  gt?: InputMaybe<Scalars["Float"]["input"]>;
  gte?: InputMaybe<Scalars["Float"]["input"]>;
  in?: InputMaybe<Array<Scalars["Float"]["input"]>>;
  lt?: InputMaybe<Scalars["Float"]["input"]>;
  lte?: InputMaybe<Scalars["Float"]["input"]>;
  not?: InputMaybe<NestedFloatWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Scalars["Float"]["input"]>>;
};

export type NestedIntFilter = {
  equals?: InputMaybe<Scalars["Int"]["input"]>;
  gt?: InputMaybe<Scalars["Int"]["input"]>;
  gte?: InputMaybe<Scalars["Int"]["input"]>;
  in?: InputMaybe<Array<Scalars["Int"]["input"]>>;
  lt?: InputMaybe<Scalars["Int"]["input"]>;
  lte?: InputMaybe<Scalars["Int"]["input"]>;
  not?: InputMaybe<NestedIntFilter>;
  notIn?: InputMaybe<Array<Scalars["Int"]["input"]>>;
};

export type NestedIntNullableFilter = {
  equals?: InputMaybe<Scalars["Int"]["input"]>;
  gt?: InputMaybe<Scalars["Int"]["input"]>;
  gte?: InputMaybe<Scalars["Int"]["input"]>;
  in?: InputMaybe<Array<Scalars["Int"]["input"]>>;
  lt?: InputMaybe<Scalars["Int"]["input"]>;
  lte?: InputMaybe<Scalars["Int"]["input"]>;
  not?: InputMaybe<NestedIntNullableFilter>;
  notIn?: InputMaybe<Array<Scalars["Int"]["input"]>>;
};

export type NestedIntWithAggregatesFilter = {
  _avg?: InputMaybe<NestedFloatFilter>;
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedIntFilter>;
  _min?: InputMaybe<NestedIntFilter>;
  _sum?: InputMaybe<NestedIntFilter>;
  equals?: InputMaybe<Scalars["Int"]["input"]>;
  gt?: InputMaybe<Scalars["Int"]["input"]>;
  gte?: InputMaybe<Scalars["Int"]["input"]>;
  in?: InputMaybe<Array<Scalars["Int"]["input"]>>;
  lt?: InputMaybe<Scalars["Int"]["input"]>;
  lte?: InputMaybe<Scalars["Int"]["input"]>;
  not?: InputMaybe<NestedIntWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Scalars["Int"]["input"]>>;
};

export type NestedStringFilter = {
  contains?: InputMaybe<Scalars["String"]["input"]>;
  endsWith?: InputMaybe<Scalars["String"]["input"]>;
  equals?: InputMaybe<Scalars["String"]["input"]>;
  gt?: InputMaybe<Scalars["String"]["input"]>;
  gte?: InputMaybe<Scalars["String"]["input"]>;
  in?: InputMaybe<Array<Scalars["String"]["input"]>>;
  lt?: InputMaybe<Scalars["String"]["input"]>;
  lte?: InputMaybe<Scalars["String"]["input"]>;
  not?: InputMaybe<NestedStringFilter>;
  notIn?: InputMaybe<Array<Scalars["String"]["input"]>>;
  startsWith?: InputMaybe<Scalars["String"]["input"]>;
};

export type NestedStringNullableFilter = {
  contains?: InputMaybe<Scalars["String"]["input"]>;
  endsWith?: InputMaybe<Scalars["String"]["input"]>;
  equals?: InputMaybe<Scalars["String"]["input"]>;
  gt?: InputMaybe<Scalars["String"]["input"]>;
  gte?: InputMaybe<Scalars["String"]["input"]>;
  in?: InputMaybe<Array<Scalars["String"]["input"]>>;
  lt?: InputMaybe<Scalars["String"]["input"]>;
  lte?: InputMaybe<Scalars["String"]["input"]>;
  not?: InputMaybe<NestedStringNullableFilter>;
  notIn?: InputMaybe<Array<Scalars["String"]["input"]>>;
  startsWith?: InputMaybe<Scalars["String"]["input"]>;
};

export type NestedStringNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedStringNullableFilter>;
  _min?: InputMaybe<NestedStringNullableFilter>;
  contains?: InputMaybe<Scalars["String"]["input"]>;
  endsWith?: InputMaybe<Scalars["String"]["input"]>;
  equals?: InputMaybe<Scalars["String"]["input"]>;
  gt?: InputMaybe<Scalars["String"]["input"]>;
  gte?: InputMaybe<Scalars["String"]["input"]>;
  in?: InputMaybe<Array<Scalars["String"]["input"]>>;
  lt?: InputMaybe<Scalars["String"]["input"]>;
  lte?: InputMaybe<Scalars["String"]["input"]>;
  not?: InputMaybe<NestedStringNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Scalars["String"]["input"]>>;
  startsWith?: InputMaybe<Scalars["String"]["input"]>;
};

export type NestedStringWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedStringFilter>;
  _min?: InputMaybe<NestedStringFilter>;
  contains?: InputMaybe<Scalars["String"]["input"]>;
  endsWith?: InputMaybe<Scalars["String"]["input"]>;
  equals?: InputMaybe<Scalars["String"]["input"]>;
  gt?: InputMaybe<Scalars["String"]["input"]>;
  gte?: InputMaybe<Scalars["String"]["input"]>;
  in?: InputMaybe<Array<Scalars["String"]["input"]>>;
  lt?: InputMaybe<Scalars["String"]["input"]>;
  lte?: InputMaybe<Scalars["String"]["input"]>;
  not?: InputMaybe<NestedStringWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Scalars["String"]["input"]>>;
  startsWith?: InputMaybe<Scalars["String"]["input"]>;
};

export type NullableBoolFieldUpdateOperationsInput = {
  set?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type NullableDateTimeFieldUpdateOperationsInput = {
  set?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type NullableEnumEngagementLetterStatusFieldUpdateOperationsInput = {
  set?: InputMaybe<EngagementLetterStatus>;
};

export type NullableEnumIssuerOrGrantorFieldUpdateOperationsInput = {
  set?: InputMaybe<IssuerOrGrantor>;
};

export type NullableEnumTypeOfTransactionFieldUpdateOperationsInput = {
  set?: InputMaybe<TypeOfTransaction>;
};

export type NullableEnumValuationMethodFieldUpdateOperationsInput = {
  set?: InputMaybe<ValuationMethod>;
};

export type NullableFloatFieldUpdateOperationsInput = {
  decrement?: InputMaybe<Scalars["Float"]["input"]>;
  divide?: InputMaybe<Scalars["Float"]["input"]>;
  increment?: InputMaybe<Scalars["Float"]["input"]>;
  multiply?: InputMaybe<Scalars["Float"]["input"]>;
  set?: InputMaybe<Scalars["Float"]["input"]>;
};

export type NullableStringFieldUpdateOperationsInput = {
  set?: InputMaybe<Scalars["String"]["input"]>;
};

export enum NullsOrder {
  First = "first",
  Last = "last",
}

export type PaginationInput = {
  limit: Scalars["Float"]["input"];
  offset: Scalars["Float"]["input"];
};

export type PurposesMapping = {
  AutoGenerateCode?: Maybe<AutoGenerateCode>;
  Circular?: Maybe<Circular>;
  EngagementLetter: EngagementLetter;
  FinancialReport?: Maybe<FinancialReport>;
  InternalReference?: Maybe<InternalReference>;
  TargetInfo?: Maybe<Target>;
  autoGenerateCodeId?: Maybe<Scalars["String"]["output"]>;
  circularId?: Maybe<Scalars["String"]["output"]>;
  clientAsIssuer?: Maybe<Scalars["Boolean"]["output"]>;
  engagementLetterBackground: Scalars["String"]["output"];
  engagementLetterId: Scalars["String"]["output"];
  financialReportId?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  internalReferenceId?: Maybe<Scalars["String"]["output"]>;
  proposedFee: Scalars["Float"]["output"];
  title: Scalars["String"]["output"];
  valuationDate?: Maybe<Scalars["DateTime"]["output"]>;
};

export type PurposesMappingAutoGenerateCodeArgs = {
  where?: InputMaybe<AutoGenerateCodeWhereInput>;
};

export type PurposesMappingCircularArgs = {
  where?: InputMaybe<CircularWhereInput>;
};

export type PurposesMappingFinancialReportArgs = {
  where?: InputMaybe<FinancialReportWhereInput>;
};

export type PurposesMappingInternalReferenceArgs = {
  where?: InputMaybe<InternalReferenceWhereInput>;
};

export type PurposesMappingTargetInfoArgs = {
  where?: InputMaybe<TargetWhereInput>;
};

export type PurposesMappingAvgAggregateOutputType = {
  proposedFee?: Maybe<Scalars["Float"]["output"]>;
};

export type PurposesMappingAvgOrderByAggregateInput = {
  proposedFee?: InputMaybe<SortOrder>;
};

export type PurposesMappingCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  autoGenerateCodeId: Scalars["Int"]["output"];
  circularId: Scalars["Int"]["output"];
  clientAsIssuer: Scalars["Int"]["output"];
  engagementLetterBackground: Scalars["Int"]["output"];
  engagementLetterId: Scalars["Int"]["output"];
  financialReportId: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  internalReferenceId: Scalars["Int"]["output"];
  proposedFee: Scalars["Int"]["output"];
  title: Scalars["Int"]["output"];
  valuationDate: Scalars["Int"]["output"];
};

export type PurposesMappingCountOrderByAggregateInput = {
  autoGenerateCodeId?: InputMaybe<SortOrder>;
  circularId?: InputMaybe<SortOrder>;
  clientAsIssuer?: InputMaybe<SortOrder>;
  engagementLetterBackground?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrder>;
  financialReportId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  internalReferenceId?: InputMaybe<SortOrder>;
  proposedFee?: InputMaybe<SortOrder>;
  title?: InputMaybe<SortOrder>;
  valuationDate?: InputMaybe<SortOrder>;
};

export type PurposesMappingCreateInput = {
  AutoGenerateCode?: InputMaybe<AutoGenerateCodeCreateNestedOneWithoutPurposesMappingInput>;
  Circular?: InputMaybe<CircularCreateNestedOneWithoutPurposesMappingInput>;
  EngagementLetter: EngagementLetterCreateNestedOneWithoutPurposesInput;
  FinancialReport?: InputMaybe<FinancialReportCreateNestedOneWithoutPurposesMappingInput>;
  InternalReference?: InputMaybe<InternalReferenceCreateNestedOneWithoutPurposesMappingInput>;
  TargetInfo?: InputMaybe<TargetCreateNestedOneWithoutPurposesMappingInput>;
  clientAsIssuer?: InputMaybe<Scalars["Boolean"]["input"]>;
  engagementLetterBackground: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  proposedFee: Scalars["Float"]["input"];
  title: Scalars["String"]["input"];
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type PurposesMappingCreateManyEngagementLetterInput = {
  autoGenerateCodeId?: InputMaybe<Scalars["String"]["input"]>;
  circularId?: InputMaybe<Scalars["String"]["input"]>;
  clientAsIssuer?: InputMaybe<Scalars["Boolean"]["input"]>;
  engagementLetterBackground: Scalars["String"]["input"];
  financialReportId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  internalReferenceId?: InputMaybe<Scalars["String"]["input"]>;
  proposedFee: Scalars["Float"]["input"];
  title: Scalars["String"]["input"];
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type PurposesMappingCreateManyEngagementLetterInputEnvelope = {
  data: Array<PurposesMappingCreateManyEngagementLetterInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type PurposesMappingCreateManyInput = {
  autoGenerateCodeId?: InputMaybe<Scalars["String"]["input"]>;
  circularId?: InputMaybe<Scalars["String"]["input"]>;
  clientAsIssuer?: InputMaybe<Scalars["Boolean"]["input"]>;
  engagementLetterBackground: Scalars["String"]["input"];
  engagementLetterId: Scalars["String"]["input"];
  financialReportId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  internalReferenceId?: InputMaybe<Scalars["String"]["input"]>;
  proposedFee: Scalars["Float"]["input"];
  title: Scalars["String"]["input"];
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type PurposesMappingCreateNestedManyWithoutEngagementLetterInput = {
  connect?: InputMaybe<Array<PurposesMappingWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<PurposesMappingCreateOrConnectWithoutEngagementLetterInput>>;
  create?: InputMaybe<Array<PurposesMappingCreateWithoutEngagementLetterInput>>;
  createMany?: InputMaybe<PurposesMappingCreateManyEngagementLetterInputEnvelope>;
};

export type PurposesMappingCreateNestedOneWithoutAutoGenerateCodeInput = {
  connect?: InputMaybe<PurposesMappingWhereUniqueInput>;
  connectOrCreate?: InputMaybe<PurposesMappingCreateOrConnectWithoutAutoGenerateCodeInput>;
  create?: InputMaybe<PurposesMappingCreateWithoutAutoGenerateCodeInput>;
};

export type PurposesMappingCreateNestedOneWithoutCircularInput = {
  connect?: InputMaybe<PurposesMappingWhereUniqueInput>;
  connectOrCreate?: InputMaybe<PurposesMappingCreateOrConnectWithoutCircularInput>;
  create?: InputMaybe<PurposesMappingCreateWithoutCircularInput>;
};

export type PurposesMappingCreateNestedOneWithoutFinancialReportInput = {
  connect?: InputMaybe<PurposesMappingWhereUniqueInput>;
  connectOrCreate?: InputMaybe<PurposesMappingCreateOrConnectWithoutFinancialReportInput>;
  create?: InputMaybe<PurposesMappingCreateWithoutFinancialReportInput>;
};

export type PurposesMappingCreateNestedOneWithoutInternalReferenceInput = {
  connect?: InputMaybe<PurposesMappingWhereUniqueInput>;
  connectOrCreate?: InputMaybe<PurposesMappingCreateOrConnectWithoutInternalReferenceInput>;
  create?: InputMaybe<PurposesMappingCreateWithoutInternalReferenceInput>;
};

export type PurposesMappingCreateNestedOneWithoutTargetInfoInput = {
  connect?: InputMaybe<PurposesMappingWhereUniqueInput>;
  connectOrCreate?: InputMaybe<PurposesMappingCreateOrConnectWithoutTargetInfoInput>;
  create?: InputMaybe<PurposesMappingCreateWithoutTargetInfoInput>;
};

export type PurposesMappingCreateOrConnectWithoutAutoGenerateCodeInput = {
  create: PurposesMappingCreateWithoutAutoGenerateCodeInput;
  where: PurposesMappingWhereUniqueInput;
};

export type PurposesMappingCreateOrConnectWithoutCircularInput = {
  create: PurposesMappingCreateWithoutCircularInput;
  where: PurposesMappingWhereUniqueInput;
};

export type PurposesMappingCreateOrConnectWithoutEngagementLetterInput = {
  create: PurposesMappingCreateWithoutEngagementLetterInput;
  where: PurposesMappingWhereUniqueInput;
};

export type PurposesMappingCreateOrConnectWithoutFinancialReportInput = {
  create: PurposesMappingCreateWithoutFinancialReportInput;
  where: PurposesMappingWhereUniqueInput;
};

export type PurposesMappingCreateOrConnectWithoutInternalReferenceInput = {
  create: PurposesMappingCreateWithoutInternalReferenceInput;
  where: PurposesMappingWhereUniqueInput;
};

export type PurposesMappingCreateOrConnectWithoutTargetInfoInput = {
  create: PurposesMappingCreateWithoutTargetInfoInput;
  where: PurposesMappingWhereUniqueInput;
};

export type PurposesMappingCreateWithoutAutoGenerateCodeInput = {
  Circular?: InputMaybe<CircularCreateNestedOneWithoutPurposesMappingInput>;
  EngagementLetter: EngagementLetterCreateNestedOneWithoutPurposesInput;
  FinancialReport?: InputMaybe<FinancialReportCreateNestedOneWithoutPurposesMappingInput>;
  InternalReference?: InputMaybe<InternalReferenceCreateNestedOneWithoutPurposesMappingInput>;
  TargetInfo?: InputMaybe<TargetCreateNestedOneWithoutPurposesMappingInput>;
  clientAsIssuer?: InputMaybe<Scalars["Boolean"]["input"]>;
  engagementLetterBackground: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  proposedFee: Scalars["Float"]["input"];
  title: Scalars["String"]["input"];
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type PurposesMappingCreateWithoutCircularInput = {
  AutoGenerateCode?: InputMaybe<AutoGenerateCodeCreateNestedOneWithoutPurposesMappingInput>;
  EngagementLetter: EngagementLetterCreateNestedOneWithoutPurposesInput;
  FinancialReport?: InputMaybe<FinancialReportCreateNestedOneWithoutPurposesMappingInput>;
  InternalReference?: InputMaybe<InternalReferenceCreateNestedOneWithoutPurposesMappingInput>;
  TargetInfo?: InputMaybe<TargetCreateNestedOneWithoutPurposesMappingInput>;
  clientAsIssuer?: InputMaybe<Scalars["Boolean"]["input"]>;
  engagementLetterBackground: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  proposedFee: Scalars["Float"]["input"];
  title: Scalars["String"]["input"];
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type PurposesMappingCreateWithoutEngagementLetterInput = {
  AutoGenerateCode?: InputMaybe<AutoGenerateCodeCreateNestedOneWithoutPurposesMappingInput>;
  Circular?: InputMaybe<CircularCreateNestedOneWithoutPurposesMappingInput>;
  FinancialReport?: InputMaybe<FinancialReportCreateNestedOneWithoutPurposesMappingInput>;
  InternalReference?: InputMaybe<InternalReferenceCreateNestedOneWithoutPurposesMappingInput>;
  TargetInfo?: InputMaybe<TargetCreateNestedOneWithoutPurposesMappingInput>;
  clientAsIssuer?: InputMaybe<Scalars["Boolean"]["input"]>;
  engagementLetterBackground: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  proposedFee: Scalars["Float"]["input"];
  title: Scalars["String"]["input"];
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type PurposesMappingCreateWithoutFinancialReportInput = {
  AutoGenerateCode?: InputMaybe<AutoGenerateCodeCreateNestedOneWithoutPurposesMappingInput>;
  Circular?: InputMaybe<CircularCreateNestedOneWithoutPurposesMappingInput>;
  EngagementLetter: EngagementLetterCreateNestedOneWithoutPurposesInput;
  InternalReference?: InputMaybe<InternalReferenceCreateNestedOneWithoutPurposesMappingInput>;
  TargetInfo?: InputMaybe<TargetCreateNestedOneWithoutPurposesMappingInput>;
  clientAsIssuer?: InputMaybe<Scalars["Boolean"]["input"]>;
  engagementLetterBackground: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  proposedFee: Scalars["Float"]["input"];
  title: Scalars["String"]["input"];
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type PurposesMappingCreateWithoutInternalReferenceInput = {
  AutoGenerateCode?: InputMaybe<AutoGenerateCodeCreateNestedOneWithoutPurposesMappingInput>;
  Circular?: InputMaybe<CircularCreateNestedOneWithoutPurposesMappingInput>;
  EngagementLetter: EngagementLetterCreateNestedOneWithoutPurposesInput;
  FinancialReport?: InputMaybe<FinancialReportCreateNestedOneWithoutPurposesMappingInput>;
  TargetInfo?: InputMaybe<TargetCreateNestedOneWithoutPurposesMappingInput>;
  clientAsIssuer?: InputMaybe<Scalars["Boolean"]["input"]>;
  engagementLetterBackground: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  proposedFee: Scalars["Float"]["input"];
  title: Scalars["String"]["input"];
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type PurposesMappingCreateWithoutTargetInfoInput = {
  AutoGenerateCode?: InputMaybe<AutoGenerateCodeCreateNestedOneWithoutPurposesMappingInput>;
  Circular?: InputMaybe<CircularCreateNestedOneWithoutPurposesMappingInput>;
  EngagementLetter: EngagementLetterCreateNestedOneWithoutPurposesInput;
  FinancialReport?: InputMaybe<FinancialReportCreateNestedOneWithoutPurposesMappingInput>;
  InternalReference?: InputMaybe<InternalReferenceCreateNestedOneWithoutPurposesMappingInput>;
  clientAsIssuer?: InputMaybe<Scalars["Boolean"]["input"]>;
  engagementLetterBackground: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  proposedFee: Scalars["Float"]["input"];
  title: Scalars["String"]["input"];
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type PurposesMappingListRelationFilter = {
  every?: InputMaybe<PurposesMappingWhereInput>;
  none?: InputMaybe<PurposesMappingWhereInput>;
  some?: InputMaybe<PurposesMappingWhereInput>;
};

export type PurposesMappingMaxAggregateOutputType = {
  autoGenerateCodeId?: Maybe<Scalars["String"]["output"]>;
  circularId?: Maybe<Scalars["String"]["output"]>;
  clientAsIssuer?: Maybe<Scalars["Boolean"]["output"]>;
  engagementLetterBackground?: Maybe<Scalars["String"]["output"]>;
  engagementLetterId?: Maybe<Scalars["String"]["output"]>;
  financialReportId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  internalReferenceId?: Maybe<Scalars["String"]["output"]>;
  proposedFee?: Maybe<Scalars["Float"]["output"]>;
  title?: Maybe<Scalars["String"]["output"]>;
  valuationDate?: Maybe<Scalars["DateTime"]["output"]>;
};

export type PurposesMappingMaxOrderByAggregateInput = {
  autoGenerateCodeId?: InputMaybe<SortOrder>;
  circularId?: InputMaybe<SortOrder>;
  clientAsIssuer?: InputMaybe<SortOrder>;
  engagementLetterBackground?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrder>;
  financialReportId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  internalReferenceId?: InputMaybe<SortOrder>;
  proposedFee?: InputMaybe<SortOrder>;
  title?: InputMaybe<SortOrder>;
  valuationDate?: InputMaybe<SortOrder>;
};

export type PurposesMappingMinAggregateOutputType = {
  autoGenerateCodeId?: Maybe<Scalars["String"]["output"]>;
  circularId?: Maybe<Scalars["String"]["output"]>;
  clientAsIssuer?: Maybe<Scalars["Boolean"]["output"]>;
  engagementLetterBackground?: Maybe<Scalars["String"]["output"]>;
  engagementLetterId?: Maybe<Scalars["String"]["output"]>;
  financialReportId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  internalReferenceId?: Maybe<Scalars["String"]["output"]>;
  proposedFee?: Maybe<Scalars["Float"]["output"]>;
  title?: Maybe<Scalars["String"]["output"]>;
  valuationDate?: Maybe<Scalars["DateTime"]["output"]>;
};

export type PurposesMappingMinOrderByAggregateInput = {
  autoGenerateCodeId?: InputMaybe<SortOrder>;
  circularId?: InputMaybe<SortOrder>;
  clientAsIssuer?: InputMaybe<SortOrder>;
  engagementLetterBackground?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrder>;
  financialReportId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  internalReferenceId?: InputMaybe<SortOrder>;
  proposedFee?: InputMaybe<SortOrder>;
  title?: InputMaybe<SortOrder>;
  valuationDate?: InputMaybe<SortOrder>;
};

export type PurposesMappingNullableRelationFilter = {
  is?: InputMaybe<PurposesMappingWhereInput>;
  isNot?: InputMaybe<PurposesMappingWhereInput>;
};

export type PurposesMappingOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type PurposesMappingOrderByWithAggregationInput = {
  _avg?: InputMaybe<PurposesMappingAvgOrderByAggregateInput>;
  _count?: InputMaybe<PurposesMappingCountOrderByAggregateInput>;
  _max?: InputMaybe<PurposesMappingMaxOrderByAggregateInput>;
  _min?: InputMaybe<PurposesMappingMinOrderByAggregateInput>;
  _sum?: InputMaybe<PurposesMappingSumOrderByAggregateInput>;
  autoGenerateCodeId?: InputMaybe<SortOrderInput>;
  circularId?: InputMaybe<SortOrderInput>;
  clientAsIssuer?: InputMaybe<SortOrderInput>;
  engagementLetterBackground?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrder>;
  financialReportId?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  internalReferenceId?: InputMaybe<SortOrderInput>;
  proposedFee?: InputMaybe<SortOrder>;
  title?: InputMaybe<SortOrder>;
  valuationDate?: InputMaybe<SortOrderInput>;
};

export type PurposesMappingOrderByWithRelationInput = {
  AutoGenerateCode?: InputMaybe<AutoGenerateCodeOrderByWithRelationInput>;
  Circular?: InputMaybe<CircularOrderByWithRelationInput>;
  EngagementLetter?: InputMaybe<EngagementLetterOrderByWithRelationInput>;
  FinancialReport?: InputMaybe<FinancialReportOrderByWithRelationInput>;
  InternalReference?: InputMaybe<InternalReferenceOrderByWithRelationInput>;
  TargetInfo?: InputMaybe<TargetOrderByWithRelationInput>;
  autoGenerateCodeId?: InputMaybe<SortOrderInput>;
  circularId?: InputMaybe<SortOrderInput>;
  clientAsIssuer?: InputMaybe<SortOrderInput>;
  engagementLetterBackground?: InputMaybe<SortOrder>;
  engagementLetterId?: InputMaybe<SortOrder>;
  financialReportId?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  internalReferenceId?: InputMaybe<SortOrderInput>;
  proposedFee?: InputMaybe<SortOrder>;
  title?: InputMaybe<SortOrder>;
  valuationDate?: InputMaybe<SortOrderInput>;
};

export enum PurposesMappingScalarFieldEnum {
  AutoGenerateCodeId = "autoGenerateCodeId",
  CircularId = "circularId",
  ClientAsIssuer = "clientAsIssuer",
  EngagementLetterBackground = "engagementLetterBackground",
  EngagementLetterId = "engagementLetterId",
  FinancialReportId = "financialReportId",
  Id = "id",
  InternalReferenceId = "internalReferenceId",
  ProposedFee = "proposedFee",
  Title = "title",
  ValuationDate = "valuationDate",
}

export type PurposesMappingScalarWhereInput = {
  AND?: InputMaybe<Array<PurposesMappingScalarWhereInput>>;
  NOT?: InputMaybe<Array<PurposesMappingScalarWhereInput>>;
  OR?: InputMaybe<Array<PurposesMappingScalarWhereInput>>;
  autoGenerateCodeId?: InputMaybe<StringNullableFilter>;
  circularId?: InputMaybe<StringNullableFilter>;
  clientAsIssuer?: InputMaybe<BoolNullableFilter>;
  engagementLetterBackground?: InputMaybe<StringFilter>;
  engagementLetterId?: InputMaybe<StringFilter>;
  financialReportId?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<StringFilter>;
  internalReferenceId?: InputMaybe<StringNullableFilter>;
  proposedFee?: InputMaybe<FloatFilter>;
  title?: InputMaybe<StringFilter>;
  valuationDate?: InputMaybe<DateTimeNullableFilter>;
};

export type PurposesMappingScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<PurposesMappingScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<PurposesMappingScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<PurposesMappingScalarWhereWithAggregatesInput>>;
  autoGenerateCodeId?: InputMaybe<StringNullableWithAggregatesFilter>;
  circularId?: InputMaybe<StringNullableWithAggregatesFilter>;
  clientAsIssuer?: InputMaybe<BoolNullableWithAggregatesFilter>;
  engagementLetterBackground?: InputMaybe<StringWithAggregatesFilter>;
  engagementLetterId?: InputMaybe<StringWithAggregatesFilter>;
  financialReportId?: InputMaybe<StringNullableWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  internalReferenceId?: InputMaybe<StringNullableWithAggregatesFilter>;
  proposedFee?: InputMaybe<FloatWithAggregatesFilter>;
  title?: InputMaybe<StringWithAggregatesFilter>;
  valuationDate?: InputMaybe<DateTimeNullableWithAggregatesFilter>;
};

export type PurposesMappingSumAggregateOutputType = {
  proposedFee?: Maybe<Scalars["Float"]["output"]>;
};

export type PurposesMappingSumOrderByAggregateInput = {
  proposedFee?: InputMaybe<SortOrder>;
};

export type PurposesMappingUncheckedCreateInput = {
  TargetInfo?: InputMaybe<TargetUncheckedCreateNestedOneWithoutPurposesMappingInput>;
  autoGenerateCodeId?: InputMaybe<Scalars["String"]["input"]>;
  circularId?: InputMaybe<Scalars["String"]["input"]>;
  clientAsIssuer?: InputMaybe<Scalars["Boolean"]["input"]>;
  engagementLetterBackground: Scalars["String"]["input"];
  engagementLetterId: Scalars["String"]["input"];
  financialReportId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  internalReferenceId?: InputMaybe<Scalars["String"]["input"]>;
  proposedFee: Scalars["Float"]["input"];
  title: Scalars["String"]["input"];
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type PurposesMappingUncheckedCreateNestedManyWithoutEngagementLetterInput = {
  connect?: InputMaybe<Array<PurposesMappingWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<PurposesMappingCreateOrConnectWithoutEngagementLetterInput>>;
  create?: InputMaybe<Array<PurposesMappingCreateWithoutEngagementLetterInput>>;
  createMany?: InputMaybe<PurposesMappingCreateManyEngagementLetterInputEnvelope>;
};

export type PurposesMappingUncheckedCreateNestedOneWithoutAutoGenerateCodeInput = {
  connect?: InputMaybe<PurposesMappingWhereUniqueInput>;
  connectOrCreate?: InputMaybe<PurposesMappingCreateOrConnectWithoutAutoGenerateCodeInput>;
  create?: InputMaybe<PurposesMappingCreateWithoutAutoGenerateCodeInput>;
};

export type PurposesMappingUncheckedCreateNestedOneWithoutCircularInput = {
  connect?: InputMaybe<PurposesMappingWhereUniqueInput>;
  connectOrCreate?: InputMaybe<PurposesMappingCreateOrConnectWithoutCircularInput>;
  create?: InputMaybe<PurposesMappingCreateWithoutCircularInput>;
};

export type PurposesMappingUncheckedCreateNestedOneWithoutFinancialReportInput = {
  connect?: InputMaybe<PurposesMappingWhereUniqueInput>;
  connectOrCreate?: InputMaybe<PurposesMappingCreateOrConnectWithoutFinancialReportInput>;
  create?: InputMaybe<PurposesMappingCreateWithoutFinancialReportInput>;
};

export type PurposesMappingUncheckedCreateNestedOneWithoutInternalReferenceInput = {
  connect?: InputMaybe<PurposesMappingWhereUniqueInput>;
  connectOrCreate?: InputMaybe<PurposesMappingCreateOrConnectWithoutInternalReferenceInput>;
  create?: InputMaybe<PurposesMappingCreateWithoutInternalReferenceInput>;
};

export type PurposesMappingUncheckedCreateWithoutAutoGenerateCodeInput = {
  TargetInfo?: InputMaybe<TargetUncheckedCreateNestedOneWithoutPurposesMappingInput>;
  circularId?: InputMaybe<Scalars["String"]["input"]>;
  clientAsIssuer?: InputMaybe<Scalars["Boolean"]["input"]>;
  engagementLetterBackground: Scalars["String"]["input"];
  engagementLetterId: Scalars["String"]["input"];
  financialReportId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  internalReferenceId?: InputMaybe<Scalars["String"]["input"]>;
  proposedFee: Scalars["Float"]["input"];
  title: Scalars["String"]["input"];
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type PurposesMappingUncheckedCreateWithoutCircularInput = {
  TargetInfo?: InputMaybe<TargetUncheckedCreateNestedOneWithoutPurposesMappingInput>;
  autoGenerateCodeId?: InputMaybe<Scalars["String"]["input"]>;
  clientAsIssuer?: InputMaybe<Scalars["Boolean"]["input"]>;
  engagementLetterBackground: Scalars["String"]["input"];
  engagementLetterId: Scalars["String"]["input"];
  financialReportId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  internalReferenceId?: InputMaybe<Scalars["String"]["input"]>;
  proposedFee: Scalars["Float"]["input"];
  title: Scalars["String"]["input"];
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type PurposesMappingUncheckedCreateWithoutEngagementLetterInput = {
  TargetInfo?: InputMaybe<TargetUncheckedCreateNestedOneWithoutPurposesMappingInput>;
  autoGenerateCodeId?: InputMaybe<Scalars["String"]["input"]>;
  circularId?: InputMaybe<Scalars["String"]["input"]>;
  clientAsIssuer?: InputMaybe<Scalars["Boolean"]["input"]>;
  engagementLetterBackground: Scalars["String"]["input"];
  financialReportId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  internalReferenceId?: InputMaybe<Scalars["String"]["input"]>;
  proposedFee: Scalars["Float"]["input"];
  title: Scalars["String"]["input"];
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type PurposesMappingUncheckedCreateWithoutFinancialReportInput = {
  TargetInfo?: InputMaybe<TargetUncheckedCreateNestedOneWithoutPurposesMappingInput>;
  autoGenerateCodeId?: InputMaybe<Scalars["String"]["input"]>;
  circularId?: InputMaybe<Scalars["String"]["input"]>;
  clientAsIssuer?: InputMaybe<Scalars["Boolean"]["input"]>;
  engagementLetterBackground: Scalars["String"]["input"];
  engagementLetterId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  internalReferenceId?: InputMaybe<Scalars["String"]["input"]>;
  proposedFee: Scalars["Float"]["input"];
  title: Scalars["String"]["input"];
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type PurposesMappingUncheckedCreateWithoutInternalReferenceInput = {
  TargetInfo?: InputMaybe<TargetUncheckedCreateNestedOneWithoutPurposesMappingInput>;
  autoGenerateCodeId?: InputMaybe<Scalars["String"]["input"]>;
  circularId?: InputMaybe<Scalars["String"]["input"]>;
  clientAsIssuer?: InputMaybe<Scalars["Boolean"]["input"]>;
  engagementLetterBackground: Scalars["String"]["input"];
  engagementLetterId: Scalars["String"]["input"];
  financialReportId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  proposedFee: Scalars["Float"]["input"];
  title: Scalars["String"]["input"];
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type PurposesMappingUncheckedCreateWithoutTargetInfoInput = {
  autoGenerateCodeId?: InputMaybe<Scalars["String"]["input"]>;
  circularId?: InputMaybe<Scalars["String"]["input"]>;
  clientAsIssuer?: InputMaybe<Scalars["Boolean"]["input"]>;
  engagementLetterBackground: Scalars["String"]["input"];
  engagementLetterId: Scalars["String"]["input"];
  financialReportId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  internalReferenceId?: InputMaybe<Scalars["String"]["input"]>;
  proposedFee: Scalars["Float"]["input"];
  title: Scalars["String"]["input"];
  valuationDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type PurposesMappingUncheckedUpdateInput = {
  TargetInfo?: InputMaybe<TargetUncheckedUpdateOneWithoutPurposesMappingNestedInput>;
  autoGenerateCodeId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  circularId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientAsIssuer?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  engagementLetterBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  engagementLetterId?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  internalReferenceId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  proposedFee?: InputMaybe<FloatFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type PurposesMappingUncheckedUpdateManyInput = {
  autoGenerateCodeId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  circularId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientAsIssuer?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  engagementLetterBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  engagementLetterId?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  internalReferenceId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  proposedFee?: InputMaybe<FloatFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type PurposesMappingUncheckedUpdateManyWithoutEngagementLetterInput = {
  autoGenerateCodeId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  circularId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientAsIssuer?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  engagementLetterBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  internalReferenceId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  proposedFee?: InputMaybe<FloatFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type PurposesMappingUncheckedUpdateManyWithoutEngagementLetterNestedInput = {
  connect?: InputMaybe<Array<PurposesMappingWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<PurposesMappingCreateOrConnectWithoutEngagementLetterInput>>;
  create?: InputMaybe<Array<PurposesMappingCreateWithoutEngagementLetterInput>>;
  createMany?: InputMaybe<PurposesMappingCreateManyEngagementLetterInputEnvelope>;
  delete?: InputMaybe<Array<PurposesMappingWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<PurposesMappingScalarWhereInput>>;
  disconnect?: InputMaybe<Array<PurposesMappingWhereUniqueInput>>;
  set?: InputMaybe<Array<PurposesMappingWhereUniqueInput>>;
  update?: InputMaybe<Array<PurposesMappingUpdateWithWhereUniqueWithoutEngagementLetterInput>>;
  updateMany?: InputMaybe<Array<PurposesMappingUpdateManyWithWhereWithoutEngagementLetterInput>>;
  upsert?: InputMaybe<Array<PurposesMappingUpsertWithWhereUniqueWithoutEngagementLetterInput>>;
};

export type PurposesMappingUncheckedUpdateOneWithoutAutoGenerateCodeNestedInput = {
  connect?: InputMaybe<PurposesMappingWhereUniqueInput>;
  connectOrCreate?: InputMaybe<PurposesMappingCreateOrConnectWithoutAutoGenerateCodeInput>;
  create?: InputMaybe<PurposesMappingCreateWithoutAutoGenerateCodeInput>;
  delete?: InputMaybe<PurposesMappingWhereInput>;
  disconnect?: InputMaybe<PurposesMappingWhereInput>;
  update?: InputMaybe<PurposesMappingUpdateToOneWithWhereWithoutAutoGenerateCodeInput>;
  upsert?: InputMaybe<PurposesMappingUpsertWithoutAutoGenerateCodeInput>;
};

export type PurposesMappingUncheckedUpdateOneWithoutCircularNestedInput = {
  connect?: InputMaybe<PurposesMappingWhereUniqueInput>;
  connectOrCreate?: InputMaybe<PurposesMappingCreateOrConnectWithoutCircularInput>;
  create?: InputMaybe<PurposesMappingCreateWithoutCircularInput>;
  delete?: InputMaybe<PurposesMappingWhereInput>;
  disconnect?: InputMaybe<PurposesMappingWhereInput>;
  update?: InputMaybe<PurposesMappingUpdateToOneWithWhereWithoutCircularInput>;
  upsert?: InputMaybe<PurposesMappingUpsertWithoutCircularInput>;
};

export type PurposesMappingUncheckedUpdateOneWithoutFinancialReportNestedInput = {
  connect?: InputMaybe<PurposesMappingWhereUniqueInput>;
  connectOrCreate?: InputMaybe<PurposesMappingCreateOrConnectWithoutFinancialReportInput>;
  create?: InputMaybe<PurposesMappingCreateWithoutFinancialReportInput>;
  delete?: InputMaybe<PurposesMappingWhereInput>;
  disconnect?: InputMaybe<PurposesMappingWhereInput>;
  update?: InputMaybe<PurposesMappingUpdateToOneWithWhereWithoutFinancialReportInput>;
  upsert?: InputMaybe<PurposesMappingUpsertWithoutFinancialReportInput>;
};

export type PurposesMappingUncheckedUpdateOneWithoutInternalReferenceNestedInput = {
  connect?: InputMaybe<PurposesMappingWhereUniqueInput>;
  connectOrCreate?: InputMaybe<PurposesMappingCreateOrConnectWithoutInternalReferenceInput>;
  create?: InputMaybe<PurposesMappingCreateWithoutInternalReferenceInput>;
  delete?: InputMaybe<PurposesMappingWhereInput>;
  disconnect?: InputMaybe<PurposesMappingWhereInput>;
  update?: InputMaybe<PurposesMappingUpdateToOneWithWhereWithoutInternalReferenceInput>;
  upsert?: InputMaybe<PurposesMappingUpsertWithoutInternalReferenceInput>;
};

export type PurposesMappingUncheckedUpdateWithoutAutoGenerateCodeInput = {
  TargetInfo?: InputMaybe<TargetUncheckedUpdateOneWithoutPurposesMappingNestedInput>;
  circularId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientAsIssuer?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  engagementLetterBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  engagementLetterId?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  internalReferenceId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  proposedFee?: InputMaybe<FloatFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type PurposesMappingUncheckedUpdateWithoutCircularInput = {
  TargetInfo?: InputMaybe<TargetUncheckedUpdateOneWithoutPurposesMappingNestedInput>;
  autoGenerateCodeId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientAsIssuer?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  engagementLetterBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  engagementLetterId?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  internalReferenceId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  proposedFee?: InputMaybe<FloatFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type PurposesMappingUncheckedUpdateWithoutEngagementLetterInput = {
  TargetInfo?: InputMaybe<TargetUncheckedUpdateOneWithoutPurposesMappingNestedInput>;
  autoGenerateCodeId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  circularId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientAsIssuer?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  engagementLetterBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  internalReferenceId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  proposedFee?: InputMaybe<FloatFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type PurposesMappingUncheckedUpdateWithoutFinancialReportInput = {
  TargetInfo?: InputMaybe<TargetUncheckedUpdateOneWithoutPurposesMappingNestedInput>;
  autoGenerateCodeId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  circularId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientAsIssuer?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  engagementLetterBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  engagementLetterId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  internalReferenceId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  proposedFee?: InputMaybe<FloatFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type PurposesMappingUncheckedUpdateWithoutInternalReferenceInput = {
  TargetInfo?: InputMaybe<TargetUncheckedUpdateOneWithoutPurposesMappingNestedInput>;
  autoGenerateCodeId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  circularId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientAsIssuer?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  engagementLetterBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  engagementLetterId?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  proposedFee?: InputMaybe<FloatFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type PurposesMappingUncheckedUpdateWithoutTargetInfoInput = {
  autoGenerateCodeId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  circularId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientAsIssuer?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  engagementLetterBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  engagementLetterId?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  internalReferenceId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  proposedFee?: InputMaybe<FloatFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type PurposesMappingUpdateInput = {
  AutoGenerateCode?: InputMaybe<AutoGenerateCodeUpdateOneWithoutPurposesMappingNestedInput>;
  Circular?: InputMaybe<CircularUpdateOneWithoutPurposesMappingNestedInput>;
  EngagementLetter?: InputMaybe<EngagementLetterUpdateOneRequiredWithoutPurposesNestedInput>;
  FinancialReport?: InputMaybe<FinancialReportUpdateOneWithoutPurposesMappingNestedInput>;
  InternalReference?: InputMaybe<InternalReferenceUpdateOneWithoutPurposesMappingNestedInput>;
  TargetInfo?: InputMaybe<TargetUpdateOneWithoutPurposesMappingNestedInput>;
  clientAsIssuer?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  engagementLetterBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  proposedFee?: InputMaybe<FloatFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type PurposesMappingUpdateManyMutationInput = {
  clientAsIssuer?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  engagementLetterBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  proposedFee?: InputMaybe<FloatFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type PurposesMappingUpdateManyWithWhereWithoutEngagementLetterInput = {
  data: PurposesMappingUpdateManyMutationInput;
  where: PurposesMappingScalarWhereInput;
};

export type PurposesMappingUpdateManyWithoutEngagementLetterNestedInput = {
  connect?: InputMaybe<Array<PurposesMappingWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<PurposesMappingCreateOrConnectWithoutEngagementLetterInput>>;
  create?: InputMaybe<Array<PurposesMappingCreateWithoutEngagementLetterInput>>;
  createMany?: InputMaybe<PurposesMappingCreateManyEngagementLetterInputEnvelope>;
  delete?: InputMaybe<Array<PurposesMappingWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<PurposesMappingScalarWhereInput>>;
  disconnect?: InputMaybe<Array<PurposesMappingWhereUniqueInput>>;
  set?: InputMaybe<Array<PurposesMappingWhereUniqueInput>>;
  update?: InputMaybe<Array<PurposesMappingUpdateWithWhereUniqueWithoutEngagementLetterInput>>;
  updateMany?: InputMaybe<Array<PurposesMappingUpdateManyWithWhereWithoutEngagementLetterInput>>;
  upsert?: InputMaybe<Array<PurposesMappingUpsertWithWhereUniqueWithoutEngagementLetterInput>>;
};

export type PurposesMappingUpdateOneWithoutAutoGenerateCodeNestedInput = {
  connect?: InputMaybe<PurposesMappingWhereUniqueInput>;
  connectOrCreate?: InputMaybe<PurposesMappingCreateOrConnectWithoutAutoGenerateCodeInput>;
  create?: InputMaybe<PurposesMappingCreateWithoutAutoGenerateCodeInput>;
  delete?: InputMaybe<PurposesMappingWhereInput>;
  disconnect?: InputMaybe<PurposesMappingWhereInput>;
  update?: InputMaybe<PurposesMappingUpdateToOneWithWhereWithoutAutoGenerateCodeInput>;
  upsert?: InputMaybe<PurposesMappingUpsertWithoutAutoGenerateCodeInput>;
};

export type PurposesMappingUpdateOneWithoutCircularNestedInput = {
  connect?: InputMaybe<PurposesMappingWhereUniqueInput>;
  connectOrCreate?: InputMaybe<PurposesMappingCreateOrConnectWithoutCircularInput>;
  create?: InputMaybe<PurposesMappingCreateWithoutCircularInput>;
  delete?: InputMaybe<PurposesMappingWhereInput>;
  disconnect?: InputMaybe<PurposesMappingWhereInput>;
  update?: InputMaybe<PurposesMappingUpdateToOneWithWhereWithoutCircularInput>;
  upsert?: InputMaybe<PurposesMappingUpsertWithoutCircularInput>;
};

export type PurposesMappingUpdateOneWithoutFinancialReportNestedInput = {
  connect?: InputMaybe<PurposesMappingWhereUniqueInput>;
  connectOrCreate?: InputMaybe<PurposesMappingCreateOrConnectWithoutFinancialReportInput>;
  create?: InputMaybe<PurposesMappingCreateWithoutFinancialReportInput>;
  delete?: InputMaybe<PurposesMappingWhereInput>;
  disconnect?: InputMaybe<PurposesMappingWhereInput>;
  update?: InputMaybe<PurposesMappingUpdateToOneWithWhereWithoutFinancialReportInput>;
  upsert?: InputMaybe<PurposesMappingUpsertWithoutFinancialReportInput>;
};

export type PurposesMappingUpdateOneWithoutInternalReferenceNestedInput = {
  connect?: InputMaybe<PurposesMappingWhereUniqueInput>;
  connectOrCreate?: InputMaybe<PurposesMappingCreateOrConnectWithoutInternalReferenceInput>;
  create?: InputMaybe<PurposesMappingCreateWithoutInternalReferenceInput>;
  delete?: InputMaybe<PurposesMappingWhereInput>;
  disconnect?: InputMaybe<PurposesMappingWhereInput>;
  update?: InputMaybe<PurposesMappingUpdateToOneWithWhereWithoutInternalReferenceInput>;
  upsert?: InputMaybe<PurposesMappingUpsertWithoutInternalReferenceInput>;
};

export type PurposesMappingUpdateOneWithoutTargetInfoNestedInput = {
  connect?: InputMaybe<PurposesMappingWhereUniqueInput>;
  connectOrCreate?: InputMaybe<PurposesMappingCreateOrConnectWithoutTargetInfoInput>;
  create?: InputMaybe<PurposesMappingCreateWithoutTargetInfoInput>;
  delete?: InputMaybe<PurposesMappingWhereInput>;
  disconnect?: InputMaybe<PurposesMappingWhereInput>;
  update?: InputMaybe<PurposesMappingUpdateToOneWithWhereWithoutTargetInfoInput>;
  upsert?: InputMaybe<PurposesMappingUpsertWithoutTargetInfoInput>;
};

export type PurposesMappingUpdateToOneWithWhereWithoutAutoGenerateCodeInput = {
  data: PurposesMappingUpdateWithoutAutoGenerateCodeInput;
  where?: InputMaybe<PurposesMappingWhereInput>;
};

export type PurposesMappingUpdateToOneWithWhereWithoutCircularInput = {
  data: PurposesMappingUpdateWithoutCircularInput;
  where?: InputMaybe<PurposesMappingWhereInput>;
};

export type PurposesMappingUpdateToOneWithWhereWithoutFinancialReportInput = {
  data: PurposesMappingUpdateWithoutFinancialReportInput;
  where?: InputMaybe<PurposesMappingWhereInput>;
};

export type PurposesMappingUpdateToOneWithWhereWithoutInternalReferenceInput = {
  data: PurposesMappingUpdateWithoutInternalReferenceInput;
  where?: InputMaybe<PurposesMappingWhereInput>;
};

export type PurposesMappingUpdateToOneWithWhereWithoutTargetInfoInput = {
  data: PurposesMappingUpdateWithoutTargetInfoInput;
  where?: InputMaybe<PurposesMappingWhereInput>;
};

export type PurposesMappingUpdateWithWhereUniqueWithoutEngagementLetterInput = {
  data: PurposesMappingUpdateWithoutEngagementLetterInput;
  where: PurposesMappingWhereUniqueInput;
};

export type PurposesMappingUpdateWithoutAutoGenerateCodeInput = {
  Circular?: InputMaybe<CircularUpdateOneWithoutPurposesMappingNestedInput>;
  EngagementLetter?: InputMaybe<EngagementLetterUpdateOneRequiredWithoutPurposesNestedInput>;
  FinancialReport?: InputMaybe<FinancialReportUpdateOneWithoutPurposesMappingNestedInput>;
  InternalReference?: InputMaybe<InternalReferenceUpdateOneWithoutPurposesMappingNestedInput>;
  TargetInfo?: InputMaybe<TargetUpdateOneWithoutPurposesMappingNestedInput>;
  clientAsIssuer?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  engagementLetterBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  proposedFee?: InputMaybe<FloatFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type PurposesMappingUpdateWithoutCircularInput = {
  AutoGenerateCode?: InputMaybe<AutoGenerateCodeUpdateOneWithoutPurposesMappingNestedInput>;
  EngagementLetter?: InputMaybe<EngagementLetterUpdateOneRequiredWithoutPurposesNestedInput>;
  FinancialReport?: InputMaybe<FinancialReportUpdateOneWithoutPurposesMappingNestedInput>;
  InternalReference?: InputMaybe<InternalReferenceUpdateOneWithoutPurposesMappingNestedInput>;
  TargetInfo?: InputMaybe<TargetUpdateOneWithoutPurposesMappingNestedInput>;
  clientAsIssuer?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  engagementLetterBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  proposedFee?: InputMaybe<FloatFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type PurposesMappingUpdateWithoutEngagementLetterInput = {
  AutoGenerateCode?: InputMaybe<AutoGenerateCodeUpdateOneWithoutPurposesMappingNestedInput>;
  Circular?: InputMaybe<CircularUpdateOneWithoutPurposesMappingNestedInput>;
  FinancialReport?: InputMaybe<FinancialReportUpdateOneWithoutPurposesMappingNestedInput>;
  InternalReference?: InputMaybe<InternalReferenceUpdateOneWithoutPurposesMappingNestedInput>;
  TargetInfo?: InputMaybe<TargetUpdateOneWithoutPurposesMappingNestedInput>;
  clientAsIssuer?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  engagementLetterBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  proposedFee?: InputMaybe<FloatFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type PurposesMappingUpdateWithoutFinancialReportInput = {
  AutoGenerateCode?: InputMaybe<AutoGenerateCodeUpdateOneWithoutPurposesMappingNestedInput>;
  Circular?: InputMaybe<CircularUpdateOneWithoutPurposesMappingNestedInput>;
  EngagementLetter?: InputMaybe<EngagementLetterUpdateOneRequiredWithoutPurposesNestedInput>;
  InternalReference?: InputMaybe<InternalReferenceUpdateOneWithoutPurposesMappingNestedInput>;
  TargetInfo?: InputMaybe<TargetUpdateOneWithoutPurposesMappingNestedInput>;
  clientAsIssuer?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  engagementLetterBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  proposedFee?: InputMaybe<FloatFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type PurposesMappingUpdateWithoutInternalReferenceInput = {
  AutoGenerateCode?: InputMaybe<AutoGenerateCodeUpdateOneWithoutPurposesMappingNestedInput>;
  Circular?: InputMaybe<CircularUpdateOneWithoutPurposesMappingNestedInput>;
  EngagementLetter?: InputMaybe<EngagementLetterUpdateOneRequiredWithoutPurposesNestedInput>;
  FinancialReport?: InputMaybe<FinancialReportUpdateOneWithoutPurposesMappingNestedInput>;
  TargetInfo?: InputMaybe<TargetUpdateOneWithoutPurposesMappingNestedInput>;
  clientAsIssuer?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  engagementLetterBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  proposedFee?: InputMaybe<FloatFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type PurposesMappingUpdateWithoutTargetInfoInput = {
  AutoGenerateCode?: InputMaybe<AutoGenerateCodeUpdateOneWithoutPurposesMappingNestedInput>;
  Circular?: InputMaybe<CircularUpdateOneWithoutPurposesMappingNestedInput>;
  EngagementLetter?: InputMaybe<EngagementLetterUpdateOneRequiredWithoutPurposesNestedInput>;
  FinancialReport?: InputMaybe<FinancialReportUpdateOneWithoutPurposesMappingNestedInput>;
  InternalReference?: InputMaybe<InternalReferenceUpdateOneWithoutPurposesMappingNestedInput>;
  clientAsIssuer?: InputMaybe<NullableBoolFieldUpdateOperationsInput>;
  engagementLetterBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  proposedFee?: InputMaybe<FloatFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
  valuationDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
};

export type PurposesMappingUpsertWithWhereUniqueWithoutEngagementLetterInput = {
  create: PurposesMappingCreateWithoutEngagementLetterInput;
  update: PurposesMappingUpdateWithoutEngagementLetterInput;
  where: PurposesMappingWhereUniqueInput;
};

export type PurposesMappingUpsertWithoutAutoGenerateCodeInput = {
  create: PurposesMappingCreateWithoutAutoGenerateCodeInput;
  update: PurposesMappingUpdateWithoutAutoGenerateCodeInput;
  where?: InputMaybe<PurposesMappingWhereInput>;
};

export type PurposesMappingUpsertWithoutCircularInput = {
  create: PurposesMappingCreateWithoutCircularInput;
  update: PurposesMappingUpdateWithoutCircularInput;
  where?: InputMaybe<PurposesMappingWhereInput>;
};

export type PurposesMappingUpsertWithoutFinancialReportInput = {
  create: PurposesMappingCreateWithoutFinancialReportInput;
  update: PurposesMappingUpdateWithoutFinancialReportInput;
  where?: InputMaybe<PurposesMappingWhereInput>;
};

export type PurposesMappingUpsertWithoutInternalReferenceInput = {
  create: PurposesMappingCreateWithoutInternalReferenceInput;
  update: PurposesMappingUpdateWithoutInternalReferenceInput;
  where?: InputMaybe<PurposesMappingWhereInput>;
};

export type PurposesMappingUpsertWithoutTargetInfoInput = {
  create: PurposesMappingCreateWithoutTargetInfoInput;
  update: PurposesMappingUpdateWithoutTargetInfoInput;
  where?: InputMaybe<PurposesMappingWhereInput>;
};

export type PurposesMappingWhereInput = {
  AND?: InputMaybe<Array<PurposesMappingWhereInput>>;
  AutoGenerateCode?: InputMaybe<AutoGenerateCodeNullableRelationFilter>;
  Circular?: InputMaybe<CircularNullableRelationFilter>;
  EngagementLetter?: InputMaybe<EngagementLetterRelationFilter>;
  FinancialReport?: InputMaybe<FinancialReportNullableRelationFilter>;
  InternalReference?: InputMaybe<InternalReferenceNullableRelationFilter>;
  NOT?: InputMaybe<Array<PurposesMappingWhereInput>>;
  OR?: InputMaybe<Array<PurposesMappingWhereInput>>;
  TargetInfo?: InputMaybe<TargetNullableRelationFilter>;
  autoGenerateCodeId?: InputMaybe<StringNullableFilter>;
  circularId?: InputMaybe<StringNullableFilter>;
  clientAsIssuer?: InputMaybe<BoolNullableFilter>;
  engagementLetterBackground?: InputMaybe<StringFilter>;
  engagementLetterId?: InputMaybe<StringFilter>;
  financialReportId?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<StringFilter>;
  internalReferenceId?: InputMaybe<StringNullableFilter>;
  proposedFee?: InputMaybe<FloatFilter>;
  title?: InputMaybe<StringFilter>;
  valuationDate?: InputMaybe<DateTimeNullableFilter>;
};

export type PurposesMappingWhereUniqueInput = {
  AND?: InputMaybe<Array<PurposesMappingWhereInput>>;
  AutoGenerateCode?: InputMaybe<AutoGenerateCodeNullableRelationFilter>;
  Circular?: InputMaybe<CircularNullableRelationFilter>;
  EngagementLetter?: InputMaybe<EngagementLetterRelationFilter>;
  FinancialReport?: InputMaybe<FinancialReportNullableRelationFilter>;
  InternalReference?: InputMaybe<InternalReferenceNullableRelationFilter>;
  NOT?: InputMaybe<Array<PurposesMappingWhereInput>>;
  OR?: InputMaybe<Array<PurposesMappingWhereInput>>;
  TargetInfo?: InputMaybe<TargetNullableRelationFilter>;
  autoGenerateCodeId?: InputMaybe<Scalars["String"]["input"]>;
  circularId?: InputMaybe<Scalars["String"]["input"]>;
  clientAsIssuer?: InputMaybe<BoolNullableFilter>;
  engagementLetterBackground?: InputMaybe<StringFilter>;
  engagementLetterId?: InputMaybe<StringFilter>;
  financialReportId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  internalReferenceId?: InputMaybe<Scalars["String"]["input"]>;
  proposedFee?: InputMaybe<FloatFilter>;
  title?: InputMaybe<StringFilter>;
  valuationDate?: InputMaybe<DateTimeNullableFilter>;
};

export type Query = {
  engagementLetter?: Maybe<EngagementLetter>;
  engagementLetterByCode?: Maybe<EngagementLetter>;
  engagementLetterComments: Array<EngagementLetterComment>;
  engagementLetterFiles: Array<FileInfo>;
  engagementLetterTable: EngagementLetterTable;
  engagementLetters: Array<EngagementLetter>;
  engagementLettersByClients: Array<EngagementLetter>;
  engagementLettersByCode: Array<EngagementLetter>;
  engagementLettersByCodes: Array<EngagementLetter>;
  engagementLettersByStaffEmail: Array<EngagementLetter>;
  engagementLettersWithScopesByDateRange: Array<EngagementLetterWithScopes>;
  getUsers?: Maybe<Array<User>>;
  pendingEngagementLettersByCode: Array<EngagementLetter>;
  pendingEngagementLettersByStaffEmail: Array<EngagementLetter>;
};

export type QueryEngagementLetterArgs = {
  id: Scalars["ID"]["input"];
};

export type QueryEngagementLetterByCodeArgs = {
  code: Scalars["String"]["input"];
};

export type QueryEngagementLetterCommentsArgs = {
  engagementLetterId: Scalars["ID"]["input"];
};

export type QueryEngagementLetterFilesArgs = {
  engagementLetterId: Scalars["ID"]["input"];
};

export type QueryEngagementLetterTableArgs = {
  filterInput: Scalars["String"]["input"];
  paginationInput: PaginationInput;
  searchInput?: InputMaybe<Scalars["String"]["input"]>;
  sortByInput: Array<InputMaybe<SortByInput>>;
};

export type QueryEngagementLettersByClientsArgs = {
  clientIds: Array<Scalars["ID"]["input"]>;
};

export type QueryEngagementLettersByCodeArgs = {
  code: Scalars["String"]["input"];
  orderBy?: InputMaybe<Array<InputMaybe<EngagementLetterOrderByWithRelationInput>>>;
};

export type QueryEngagementLettersByCodesArgs = {
  code: Array<Scalars["String"]["input"]>;
};

export type QueryEngagementLettersByStaffEmailArgs = {
  email: Scalars["String"]["input"];
};

export type QueryEngagementLettersWithScopesByDateRangeArgs = {
  endDate: Scalars["DateTime"]["input"];
  startDate: Scalars["DateTime"]["input"];
};

export type QueryPendingEngagementLettersByCodeArgs = {
  code: Scalars["String"]["input"];
};

export type QueryPendingEngagementLettersByStaffEmailArgs = {
  email: Scalars["String"]["input"];
  orderBy?: InputMaybe<Array<InputMaybe<EngagementLetterOrderByWithRelationInput>>>;
};

export enum QueryMode {
  Default = "default",
  Insensitive = "insensitive",
}

export enum ReportingGaap {
  Gaap = "GAAP",
  Hkfrs = "HKFRS",
  Ifrs = "IFRS",
}

export type SortByInput = {
  desc: Scalars["Boolean"]["input"];
  id: Scalars["String"]["input"];
};

export enum SortOrder {
  Asc = "asc",
  Desc = "desc",
}

export type SortOrderInput = {
  nulls?: InputMaybe<NullsOrder>;
  sort: SortOrder;
};

export type StringFieldUpdateOperationsInput = {
  set?: InputMaybe<Scalars["String"]["input"]>;
};

export type StringFilter = {
  contains?: InputMaybe<Scalars["String"]["input"]>;
  endsWith?: InputMaybe<Scalars["String"]["input"]>;
  equals?: InputMaybe<Scalars["String"]["input"]>;
  gt?: InputMaybe<Scalars["String"]["input"]>;
  gte?: InputMaybe<Scalars["String"]["input"]>;
  in?: InputMaybe<Array<Scalars["String"]["input"]>>;
  lt?: InputMaybe<Scalars["String"]["input"]>;
  lte?: InputMaybe<Scalars["String"]["input"]>;
  mode?: InputMaybe<QueryMode>;
  not?: InputMaybe<NestedStringFilter>;
  notIn?: InputMaybe<Array<Scalars["String"]["input"]>>;
  startsWith?: InputMaybe<Scalars["String"]["input"]>;
};

export type StringNullableFilter = {
  contains?: InputMaybe<Scalars["String"]["input"]>;
  endsWith?: InputMaybe<Scalars["String"]["input"]>;
  equals?: InputMaybe<Scalars["String"]["input"]>;
  gt?: InputMaybe<Scalars["String"]["input"]>;
  gte?: InputMaybe<Scalars["String"]["input"]>;
  in?: InputMaybe<Array<Scalars["String"]["input"]>>;
  lt?: InputMaybe<Scalars["String"]["input"]>;
  lte?: InputMaybe<Scalars["String"]["input"]>;
  mode?: InputMaybe<QueryMode>;
  not?: InputMaybe<NestedStringNullableFilter>;
  notIn?: InputMaybe<Array<Scalars["String"]["input"]>>;
  startsWith?: InputMaybe<Scalars["String"]["input"]>;
};

export type StringNullableListFilter = {
  equals?: InputMaybe<Array<Scalars["String"]["input"]>>;
  has?: InputMaybe<Scalars["String"]["input"]>;
  hasEvery?: InputMaybe<Array<Scalars["String"]["input"]>>;
  hasSome?: InputMaybe<Array<Scalars["String"]["input"]>>;
  isEmpty?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type StringNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedStringNullableFilter>;
  _min?: InputMaybe<NestedStringNullableFilter>;
  contains?: InputMaybe<Scalars["String"]["input"]>;
  endsWith?: InputMaybe<Scalars["String"]["input"]>;
  equals?: InputMaybe<Scalars["String"]["input"]>;
  gt?: InputMaybe<Scalars["String"]["input"]>;
  gte?: InputMaybe<Scalars["String"]["input"]>;
  in?: InputMaybe<Array<Scalars["String"]["input"]>>;
  lt?: InputMaybe<Scalars["String"]["input"]>;
  lte?: InputMaybe<Scalars["String"]["input"]>;
  mode?: InputMaybe<QueryMode>;
  not?: InputMaybe<NestedStringNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Scalars["String"]["input"]>>;
  startsWith?: InputMaybe<Scalars["String"]["input"]>;
};

export type StringWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedStringFilter>;
  _min?: InputMaybe<NestedStringFilter>;
  contains?: InputMaybe<Scalars["String"]["input"]>;
  endsWith?: InputMaybe<Scalars["String"]["input"]>;
  equals?: InputMaybe<Scalars["String"]["input"]>;
  gt?: InputMaybe<Scalars["String"]["input"]>;
  gte?: InputMaybe<Scalars["String"]["input"]>;
  in?: InputMaybe<Array<Scalars["String"]["input"]>>;
  lt?: InputMaybe<Scalars["String"]["input"]>;
  lte?: InputMaybe<Scalars["String"]["input"]>;
  mode?: InputMaybe<QueryMode>;
  not?: InputMaybe<NestedStringWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Scalars["String"]["input"]>>;
  startsWith?: InputMaybe<Scalars["String"]["input"]>;
};

export type Target = {
  PurposesMapping?: Maybe<PurposesMapping>;
  id: Scalars["String"]["output"];
  purposesMappingId?: Maybe<Scalars["String"]["output"]>;
  targetBackground: Scalars["String"]["output"];
  targetCompany: Scalars["String"]["output"];
  targetCompanyShortName: Scalars["String"]["output"];
  targetId: Scalars["String"]["output"];
};

export type TargetPurposesMappingArgs = {
  where?: InputMaybe<PurposesMappingWhereInput>;
};

export type TargetCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  purposesMappingId: Scalars["Int"]["output"];
  targetBackground: Scalars["Int"]["output"];
  targetCompany: Scalars["Int"]["output"];
  targetCompanyShortName: Scalars["Int"]["output"];
  targetId: Scalars["Int"]["output"];
};

export type TargetCountOrderByAggregateInput = {
  id?: InputMaybe<SortOrder>;
  purposesMappingId?: InputMaybe<SortOrder>;
  targetBackground?: InputMaybe<SortOrder>;
  targetCompany?: InputMaybe<SortOrder>;
  targetCompanyShortName?: InputMaybe<SortOrder>;
  targetId?: InputMaybe<SortOrder>;
};

export type TargetCreateInput = {
  PurposesMapping?: InputMaybe<PurposesMappingCreateNestedOneWithoutTargetInfoInput>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  targetBackground: Scalars["String"]["input"];
  targetCompany: Scalars["String"]["input"];
  targetCompanyShortName: Scalars["String"]["input"];
  targetId: Scalars["String"]["input"];
};

export type TargetCreateManyInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  purposesMappingId?: InputMaybe<Scalars["String"]["input"]>;
  targetBackground: Scalars["String"]["input"];
  targetCompany: Scalars["String"]["input"];
  targetCompanyShortName: Scalars["String"]["input"];
  targetId: Scalars["String"]["input"];
};

export type TargetCreateNestedOneWithoutPurposesMappingInput = {
  connect?: InputMaybe<TargetWhereUniqueInput>;
  connectOrCreate?: InputMaybe<TargetCreateOrConnectWithoutPurposesMappingInput>;
  create?: InputMaybe<TargetCreateWithoutPurposesMappingInput>;
};

export type TargetCreateOrConnectWithoutPurposesMappingInput = {
  create: TargetCreateWithoutPurposesMappingInput;
  where: TargetWhereUniqueInput;
};

export type TargetCreateWithoutPurposesMappingInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  targetBackground: Scalars["String"]["input"];
  targetCompany: Scalars["String"]["input"];
  targetCompanyShortName: Scalars["String"]["input"];
  targetId: Scalars["String"]["input"];
};

export type TargetMaxAggregateOutputType = {
  id?: Maybe<Scalars["String"]["output"]>;
  purposesMappingId?: Maybe<Scalars["String"]["output"]>;
  targetBackground?: Maybe<Scalars["String"]["output"]>;
  targetCompany?: Maybe<Scalars["String"]["output"]>;
  targetCompanyShortName?: Maybe<Scalars["String"]["output"]>;
  targetId?: Maybe<Scalars["String"]["output"]>;
};

export type TargetMaxOrderByAggregateInput = {
  id?: InputMaybe<SortOrder>;
  purposesMappingId?: InputMaybe<SortOrder>;
  targetBackground?: InputMaybe<SortOrder>;
  targetCompany?: InputMaybe<SortOrder>;
  targetCompanyShortName?: InputMaybe<SortOrder>;
  targetId?: InputMaybe<SortOrder>;
};

export type TargetMinAggregateOutputType = {
  id?: Maybe<Scalars["String"]["output"]>;
  purposesMappingId?: Maybe<Scalars["String"]["output"]>;
  targetBackground?: Maybe<Scalars["String"]["output"]>;
  targetCompany?: Maybe<Scalars["String"]["output"]>;
  targetCompanyShortName?: Maybe<Scalars["String"]["output"]>;
  targetId?: Maybe<Scalars["String"]["output"]>;
};

export type TargetMinOrderByAggregateInput = {
  id?: InputMaybe<SortOrder>;
  purposesMappingId?: InputMaybe<SortOrder>;
  targetBackground?: InputMaybe<SortOrder>;
  targetCompany?: InputMaybe<SortOrder>;
  targetCompanyShortName?: InputMaybe<SortOrder>;
  targetId?: InputMaybe<SortOrder>;
};

export type TargetNullableRelationFilter = {
  is?: InputMaybe<TargetWhereInput>;
  isNot?: InputMaybe<TargetWhereInput>;
};

export type TargetOrderByWithAggregationInput = {
  _count?: InputMaybe<TargetCountOrderByAggregateInput>;
  _max?: InputMaybe<TargetMaxOrderByAggregateInput>;
  _min?: InputMaybe<TargetMinOrderByAggregateInput>;
  id?: InputMaybe<SortOrder>;
  purposesMappingId?: InputMaybe<SortOrderInput>;
  targetBackground?: InputMaybe<SortOrder>;
  targetCompany?: InputMaybe<SortOrder>;
  targetCompanyShortName?: InputMaybe<SortOrder>;
  targetId?: InputMaybe<SortOrder>;
};

export type TargetOrderByWithRelationInput = {
  PurposesMapping?: InputMaybe<PurposesMappingOrderByWithRelationInput>;
  id?: InputMaybe<SortOrder>;
  purposesMappingId?: InputMaybe<SortOrderInput>;
  targetBackground?: InputMaybe<SortOrder>;
  targetCompany?: InputMaybe<SortOrder>;
  targetCompanyShortName?: InputMaybe<SortOrder>;
  targetId?: InputMaybe<SortOrder>;
};

export enum TargetScalarFieldEnum {
  Id = "id",
  PurposesMappingId = "purposesMappingId",
  TargetBackground = "targetBackground",
  TargetCompany = "targetCompany",
  TargetCompanyShortName = "targetCompanyShortName",
  TargetId = "targetId",
}

export type TargetScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<TargetScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<TargetScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<TargetScalarWhereWithAggregatesInput>>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  purposesMappingId?: InputMaybe<StringNullableWithAggregatesFilter>;
  targetBackground?: InputMaybe<StringWithAggregatesFilter>;
  targetCompany?: InputMaybe<StringWithAggregatesFilter>;
  targetCompanyShortName?: InputMaybe<StringWithAggregatesFilter>;
  targetId?: InputMaybe<StringWithAggregatesFilter>;
};

export type TargetUncheckedCreateInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  purposesMappingId?: InputMaybe<Scalars["String"]["input"]>;
  targetBackground: Scalars["String"]["input"];
  targetCompany: Scalars["String"]["input"];
  targetCompanyShortName: Scalars["String"]["input"];
  targetId: Scalars["String"]["input"];
};

export type TargetUncheckedCreateNestedOneWithoutPurposesMappingInput = {
  connect?: InputMaybe<TargetWhereUniqueInput>;
  connectOrCreate?: InputMaybe<TargetCreateOrConnectWithoutPurposesMappingInput>;
  create?: InputMaybe<TargetCreateWithoutPurposesMappingInput>;
};

export type TargetUncheckedCreateWithoutPurposesMappingInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  targetBackground: Scalars["String"]["input"];
  targetCompany: Scalars["String"]["input"];
  targetCompanyShortName: Scalars["String"]["input"];
  targetId: Scalars["String"]["input"];
};

export type TargetUncheckedUpdateInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  purposesMappingId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  targetBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetCompany?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetCompanyShortName?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type TargetUncheckedUpdateManyInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  purposesMappingId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  targetBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetCompany?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetCompanyShortName?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type TargetUncheckedUpdateOneWithoutPurposesMappingNestedInput = {
  connect?: InputMaybe<TargetWhereUniqueInput>;
  connectOrCreate?: InputMaybe<TargetCreateOrConnectWithoutPurposesMappingInput>;
  create?: InputMaybe<TargetCreateWithoutPurposesMappingInput>;
  delete?: InputMaybe<TargetWhereInput>;
  disconnect?: InputMaybe<TargetWhereInput>;
  update?: InputMaybe<TargetUpdateToOneWithWhereWithoutPurposesMappingInput>;
  upsert?: InputMaybe<TargetUpsertWithoutPurposesMappingInput>;
};

export type TargetUncheckedUpdateWithoutPurposesMappingInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetCompany?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetCompanyShortName?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type TargetUpdateInput = {
  PurposesMapping?: InputMaybe<PurposesMappingUpdateOneWithoutTargetInfoNestedInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetCompany?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetCompanyShortName?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type TargetUpdateManyMutationInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetCompany?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetCompanyShortName?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type TargetUpdateOneWithoutPurposesMappingNestedInput = {
  connect?: InputMaybe<TargetWhereUniqueInput>;
  connectOrCreate?: InputMaybe<TargetCreateOrConnectWithoutPurposesMappingInput>;
  create?: InputMaybe<TargetCreateWithoutPurposesMappingInput>;
  delete?: InputMaybe<TargetWhereInput>;
  disconnect?: InputMaybe<TargetWhereInput>;
  update?: InputMaybe<TargetUpdateToOneWithWhereWithoutPurposesMappingInput>;
  upsert?: InputMaybe<TargetUpsertWithoutPurposesMappingInput>;
};

export type TargetUpdateToOneWithWhereWithoutPurposesMappingInput = {
  data: TargetUpdateWithoutPurposesMappingInput;
  where?: InputMaybe<TargetWhereInput>;
};

export type TargetUpdateWithoutPurposesMappingInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetBackground?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetCompany?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetCompanyShortName?: InputMaybe<StringFieldUpdateOperationsInput>;
  targetId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type TargetUpsertWithoutPurposesMappingInput = {
  create: TargetCreateWithoutPurposesMappingInput;
  update: TargetUpdateWithoutPurposesMappingInput;
  where?: InputMaybe<TargetWhereInput>;
};

export type TargetWhereInput = {
  AND?: InputMaybe<Array<TargetWhereInput>>;
  NOT?: InputMaybe<Array<TargetWhereInput>>;
  OR?: InputMaybe<Array<TargetWhereInput>>;
  PurposesMapping?: InputMaybe<PurposesMappingNullableRelationFilter>;
  id?: InputMaybe<StringFilter>;
  purposesMappingId?: InputMaybe<StringNullableFilter>;
  targetBackground?: InputMaybe<StringFilter>;
  targetCompany?: InputMaybe<StringFilter>;
  targetCompanyShortName?: InputMaybe<StringFilter>;
  targetId?: InputMaybe<StringFilter>;
};

export type TargetWhereUniqueInput = {
  AND?: InputMaybe<Array<TargetWhereInput>>;
  NOT?: InputMaybe<Array<TargetWhereInput>>;
  OR?: InputMaybe<Array<TargetWhereInput>>;
  PurposesMapping?: InputMaybe<PurposesMappingNullableRelationFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  purposesMappingId?: InputMaybe<Scalars["String"]["input"]>;
  targetBackground?: InputMaybe<StringFilter>;
  targetCompany?: InputMaybe<StringFilter>;
  targetCompanyShortName?: InputMaybe<StringFilter>;
  targetId?: InputMaybe<StringFilter>;
};

export type Term = {
  Fee?: Maybe<Fee>;
  feeId?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  percentage: Scalars["Int"]["output"];
  price: Scalars["Float"]["output"];
};

export type TermFeeArgs = {
  where?: InputMaybe<FeeWhereInput>;
};

export type TermAvgAggregateOutputType = {
  percentage?: Maybe<Scalars["Float"]["output"]>;
  price?: Maybe<Scalars["Float"]["output"]>;
};

export type TermAvgOrderByAggregateInput = {
  percentage?: InputMaybe<SortOrder>;
  price?: InputMaybe<SortOrder>;
};

export type TermCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  feeId: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  percentage: Scalars["Int"]["output"];
  price: Scalars["Int"]["output"];
};

export type TermCountOrderByAggregateInput = {
  feeId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  percentage?: InputMaybe<SortOrder>;
  price?: InputMaybe<SortOrder>;
};

export type TermCreateInput = {
  Fee?: InputMaybe<FeeCreateNestedOneWithoutTermsInput>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  percentage: Scalars["Int"]["input"];
  price: Scalars["Float"]["input"];
};

export type TermCreateManyFeeInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  percentage: Scalars["Int"]["input"];
  price: Scalars["Float"]["input"];
};

export type TermCreateManyFeeInputEnvelope = {
  data: Array<TermCreateManyFeeInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type TermCreateManyInput = {
  feeId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  percentage: Scalars["Int"]["input"];
  price: Scalars["Float"]["input"];
};

export type TermCreateNestedManyWithoutFeeInput = {
  connect?: InputMaybe<Array<TermWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<TermCreateOrConnectWithoutFeeInput>>;
  create?: InputMaybe<Array<TermCreateWithoutFeeInput>>;
  createMany?: InputMaybe<TermCreateManyFeeInputEnvelope>;
};

export type TermCreateOrConnectWithoutFeeInput = {
  create: TermCreateWithoutFeeInput;
  where: TermWhereUniqueInput;
};

export type TermCreateWithoutFeeInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  percentage: Scalars["Int"]["input"];
  price: Scalars["Float"]["input"];
};

export type TermListRelationFilter = {
  every?: InputMaybe<TermWhereInput>;
  none?: InputMaybe<TermWhereInput>;
  some?: InputMaybe<TermWhereInput>;
};

export type TermMaxAggregateOutputType = {
  feeId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  percentage?: Maybe<Scalars["Int"]["output"]>;
  price?: Maybe<Scalars["Float"]["output"]>;
};

export type TermMaxOrderByAggregateInput = {
  feeId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  percentage?: InputMaybe<SortOrder>;
  price?: InputMaybe<SortOrder>;
};

export type TermMinAggregateOutputType = {
  feeId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  percentage?: Maybe<Scalars["Int"]["output"]>;
  price?: Maybe<Scalars["Float"]["output"]>;
};

export type TermMinOrderByAggregateInput = {
  feeId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  percentage?: InputMaybe<SortOrder>;
  price?: InputMaybe<SortOrder>;
};

export type TermOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type TermOrderByWithAggregationInput = {
  _avg?: InputMaybe<TermAvgOrderByAggregateInput>;
  _count?: InputMaybe<TermCountOrderByAggregateInput>;
  _max?: InputMaybe<TermMaxOrderByAggregateInput>;
  _min?: InputMaybe<TermMinOrderByAggregateInput>;
  _sum?: InputMaybe<TermSumOrderByAggregateInput>;
  feeId?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  percentage?: InputMaybe<SortOrder>;
  price?: InputMaybe<SortOrder>;
};

export type TermOrderByWithRelationInput = {
  Fee?: InputMaybe<FeeOrderByWithRelationInput>;
  feeId?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  percentage?: InputMaybe<SortOrder>;
  price?: InputMaybe<SortOrder>;
};

export enum TermScalarFieldEnum {
  FeeId = "feeId",
  Id = "id",
  Percentage = "percentage",
  Price = "price",
}

export type TermScalarWhereInput = {
  AND?: InputMaybe<Array<TermScalarWhereInput>>;
  NOT?: InputMaybe<Array<TermScalarWhereInput>>;
  OR?: InputMaybe<Array<TermScalarWhereInput>>;
  feeId?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<StringFilter>;
  percentage?: InputMaybe<IntFilter>;
  price?: InputMaybe<FloatFilter>;
};

export type TermScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<TermScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<TermScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<TermScalarWhereWithAggregatesInput>>;
  feeId?: InputMaybe<StringNullableWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  percentage?: InputMaybe<IntWithAggregatesFilter>;
  price?: InputMaybe<FloatWithAggregatesFilter>;
};

export type TermSumAggregateOutputType = {
  percentage?: Maybe<Scalars["Int"]["output"]>;
  price?: Maybe<Scalars["Float"]["output"]>;
};

export type TermSumOrderByAggregateInput = {
  percentage?: InputMaybe<SortOrder>;
  price?: InputMaybe<SortOrder>;
};

export type TermUncheckedCreateInput = {
  feeId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  percentage: Scalars["Int"]["input"];
  price: Scalars["Float"]["input"];
};

export type TermUncheckedCreateNestedManyWithoutFeeInput = {
  connect?: InputMaybe<Array<TermWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<TermCreateOrConnectWithoutFeeInput>>;
  create?: InputMaybe<Array<TermCreateWithoutFeeInput>>;
  createMany?: InputMaybe<TermCreateManyFeeInputEnvelope>;
};

export type TermUncheckedCreateWithoutFeeInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  percentage: Scalars["Int"]["input"];
  price: Scalars["Float"]["input"];
};

export type TermUncheckedUpdateInput = {
  feeId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  percentage?: InputMaybe<IntFieldUpdateOperationsInput>;
  price?: InputMaybe<FloatFieldUpdateOperationsInput>;
};

export type TermUncheckedUpdateManyInput = {
  feeId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  percentage?: InputMaybe<IntFieldUpdateOperationsInput>;
  price?: InputMaybe<FloatFieldUpdateOperationsInput>;
};

export type TermUncheckedUpdateManyWithoutFeeInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  percentage?: InputMaybe<IntFieldUpdateOperationsInput>;
  price?: InputMaybe<FloatFieldUpdateOperationsInput>;
};

export type TermUncheckedUpdateManyWithoutFeeNestedInput = {
  connect?: InputMaybe<Array<TermWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<TermCreateOrConnectWithoutFeeInput>>;
  create?: InputMaybe<Array<TermCreateWithoutFeeInput>>;
  createMany?: InputMaybe<TermCreateManyFeeInputEnvelope>;
  delete?: InputMaybe<Array<TermWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<TermScalarWhereInput>>;
  disconnect?: InputMaybe<Array<TermWhereUniqueInput>>;
  set?: InputMaybe<Array<TermWhereUniqueInput>>;
  update?: InputMaybe<Array<TermUpdateWithWhereUniqueWithoutFeeInput>>;
  updateMany?: InputMaybe<Array<TermUpdateManyWithWhereWithoutFeeInput>>;
  upsert?: InputMaybe<Array<TermUpsertWithWhereUniqueWithoutFeeInput>>;
};

export type TermUncheckedUpdateWithoutFeeInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  percentage?: InputMaybe<IntFieldUpdateOperationsInput>;
  price?: InputMaybe<FloatFieldUpdateOperationsInput>;
};

export type TermUpdateInput = {
  Fee?: InputMaybe<FeeUpdateOneWithoutTermsNestedInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  percentage?: InputMaybe<IntFieldUpdateOperationsInput>;
  price?: InputMaybe<FloatFieldUpdateOperationsInput>;
};

export type TermUpdateManyMutationInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  percentage?: InputMaybe<IntFieldUpdateOperationsInput>;
  price?: InputMaybe<FloatFieldUpdateOperationsInput>;
};

export type TermUpdateManyWithWhereWithoutFeeInput = {
  data: TermUpdateManyMutationInput;
  where: TermScalarWhereInput;
};

export type TermUpdateManyWithoutFeeNestedInput = {
  connect?: InputMaybe<Array<TermWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<TermCreateOrConnectWithoutFeeInput>>;
  create?: InputMaybe<Array<TermCreateWithoutFeeInput>>;
  createMany?: InputMaybe<TermCreateManyFeeInputEnvelope>;
  delete?: InputMaybe<Array<TermWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<TermScalarWhereInput>>;
  disconnect?: InputMaybe<Array<TermWhereUniqueInput>>;
  set?: InputMaybe<Array<TermWhereUniqueInput>>;
  update?: InputMaybe<Array<TermUpdateWithWhereUniqueWithoutFeeInput>>;
  updateMany?: InputMaybe<Array<TermUpdateManyWithWhereWithoutFeeInput>>;
  upsert?: InputMaybe<Array<TermUpsertWithWhereUniqueWithoutFeeInput>>;
};

export type TermUpdateWithWhereUniqueWithoutFeeInput = {
  data: TermUpdateWithoutFeeInput;
  where: TermWhereUniqueInput;
};

export type TermUpdateWithoutFeeInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  percentage?: InputMaybe<IntFieldUpdateOperationsInput>;
  price?: InputMaybe<FloatFieldUpdateOperationsInput>;
};

export type TermUpsertWithWhereUniqueWithoutFeeInput = {
  create: TermCreateWithoutFeeInput;
  update: TermUpdateWithoutFeeInput;
  where: TermWhereUniqueInput;
};

export type TermWhereInput = {
  AND?: InputMaybe<Array<TermWhereInput>>;
  Fee?: InputMaybe<FeeNullableRelationFilter>;
  NOT?: InputMaybe<Array<TermWhereInput>>;
  OR?: InputMaybe<Array<TermWhereInput>>;
  feeId?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<StringFilter>;
  percentage?: InputMaybe<IntFilter>;
  price?: InputMaybe<FloatFilter>;
};

export type TermWhereUniqueInput = {
  AND?: InputMaybe<Array<TermWhereInput>>;
  Fee?: InputMaybe<FeeNullableRelationFilter>;
  NOT?: InputMaybe<Array<TermWhereInput>>;
  OR?: InputMaybe<Array<TermWhereInput>>;
  feeId?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  percentage?: InputMaybe<IntFilter>;
  price?: InputMaybe<FloatFilter>;
};

export enum TransactionIsolationLevel {
  ReadCommitted = "ReadCommitted",
  ReadUncommitted = "ReadUncommitted",
  RepeatableRead = "RepeatableRead",
  Serializable = "Serializable",
}

export enum TypeOfTransaction {
  Disclosedable = "disclosedable",
  MajorAcquisition = "major_acquisition",
  MajorDisposal = "major_disposal",
  SubstantialAcquisition = "substantial_acquisition",
  SubstantialDisposal = "substantial_disposal",
}

export type User = {
  displayName: Scalars["String"]["output"];
  mail: Scalars["String"]["output"];
  userId: Scalars["String"]["output"];
};

export enum ValuationMethod {
  Dcf = "DCF",
  Valuation = "valuation",
}

export type GetEngagementLettersForExcelQueryVariables = Exact<{
  startDate: Scalars["DateTime"]["input"];
  endDate: Scalars["DateTime"]["input"];
}>;

export type GetEngagementLettersForExcelQuery = {
  engagementLettersWithScopesByDateRange: Array<{
    engagementLetter: {
      date: string;
      JobType: JobType;
      code: string;
      name: string;
      createdBy?: string | null;
      MIC?: { email: string } | null;
      Purposes: Array<{
        title: string;
        FinancialReport?: { id: string } | null;
        InternalReference?: { id: string } | null;
        AutoGenerateCode?: { purpose: string } | null;
        Circular?: { id: string } | null;
      }>;
      Client?: { clientId: string; name: string } | null;
      Fee?: { currency: Currency; totalPrice: number } | null;
    };
  }>;
};

export type GetEngagementLetterMicQueryVariables = Exact<{
  code: Scalars["String"]["input"];
}>;

export type GetEngagementLetterMicQuery = {
  engagementLetterByCode?: { MIC?: { id: string; email: string } | null } | null;
};

export const GetEngagementLettersForExcelDocument = gql`
  query getEngagementLettersForExcel($startDate: DateTime!, $endDate: DateTime!) {
    engagementLettersWithScopesByDateRange(startDate: $startDate, endDate: $endDate) {
      engagementLetter {
        date
        JobType
        code
        name
        MIC {
          email
        }
        Purposes {
          title
          FinancialReport {
            id
          }
          InternalReference {
            id
          }
          AutoGenerateCode {
            purpose
          }
          Circular {
            id
          }
        }
        Client {
          clientId
          name
        }
        Fee {
          currency
          totalPrice
        }
        createdBy
      }
    }
  }
`;
export const GetEngagementLetterMicDocument = gql`
  query getEngagementLetterMic($code: String!) {
    engagementLetterByCode(code: $code) {
      MIC {
        id
        email
      }
    }
  }
`;

export type SdkFunctionWrapper = <T>(
  action: (requestHeaders?: Record<string, string>) => Promise<T>,
  operationName: string,
  operationType?: string,
  variables?: any,
) => Promise<T>;

const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) =>
  action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    getEngagementLettersForExcel(
      variables: GetEngagementLettersForExcelQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<GetEngagementLettersForExcelQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<GetEngagementLettersForExcelQuery>(
            GetEngagementLettersForExcelDocument,
            variables,
            { ...requestHeaders, ...wrappedRequestHeaders },
          ),
        "getEngagementLettersForExcel",
        "query",
        variables,
      );
    },
    getEngagementLetterMic(
      variables: GetEngagementLetterMicQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<GetEngagementLetterMicQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<GetEngagementLetterMicQuery>(GetEngagementLetterMicDocument, variables, {
            ...requestHeaders,
            ...wrappedRequestHeaders,
          }),
        "getEngagementLetterMic",
        "query",
        variables,
      );
    },
  };
}
export type Sdk = ReturnType<typeof getSdk>;
