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

export type Addresses = {
  allAddress: Array<Scalars["String"]["output"]>;
  chinesePostalAddress: Scalars["String"]["output"];
  chineseRegisteredAddress: Scalars["String"]["output"];
  otherAddress: Array<Scalars["String"]["output"]>;
  postalAddress: Scalars["String"]["output"];
  registeredAddress: Scalars["String"]["output"];
};

export type AggregateBusinessAssociate = {
  _count?: Maybe<BusinessAssociateCountAggregateOutputType>;
  _max?: Maybe<BusinessAssociateMaxAggregateOutputType>;
  _min?: Maybe<BusinessAssociateMinAggregateOutputType>;
};

export type AggregateClient = {
  _avg?: Maybe<ClientAvgAggregateOutputType>;
  _count?: Maybe<ClientCountAggregateOutputType>;
  _max?: Maybe<ClientMaxAggregateOutputType>;
  _min?: Maybe<ClientMinAggregateOutputType>;
  _sum?: Maybe<ClientSumAggregateOutputType>;
};

export type AggregateClientCheckRecord = {
  _count?: Maybe<ClientCheckRecordCountAggregateOutputType>;
  _max?: Maybe<ClientCheckRecordMaxAggregateOutputType>;
  _min?: Maybe<ClientCheckRecordMinAggregateOutputType>;
};

export type AggregateClientIndustry = {
  _count?: Maybe<ClientIndustryCountAggregateOutputType>;
  _max?: Maybe<ClientIndustryMaxAggregateOutputType>;
  _min?: Maybe<ClientIndustryMinAggregateOutputType>;
};

export type AggregateClientListedInfo = {
  _count?: Maybe<ClientListedInfoCountAggregateOutputType>;
  _max?: Maybe<ClientListedInfoMaxAggregateOutputType>;
  _min?: Maybe<ClientListedInfoMinAggregateOutputType>;
};

export type AggregateContact = {
  _count?: Maybe<ContactCountAggregateOutputType>;
  _max?: Maybe<ContactMaxAggregateOutputType>;
  _min?: Maybe<ContactMinAggregateOutputType>;
};

export type AggregateFile = {
  _count?: Maybe<FileCountAggregateOutputType>;
  _max?: Maybe<FileMaxAggregateOutputType>;
  _min?: Maybe<FileMinAggregateOutputType>;
};

export type AggregateFollowUpAction = {
  _count?: Maybe<FollowUpActionCountAggregateOutputType>;
  _max?: Maybe<FollowUpActionMaxAggregateOutputType>;
  _min?: Maybe<FollowUpActionMinAggregateOutputType>;
};

export type AggregateHoldingCompany = {
  _count?: Maybe<HoldingCompanyCountAggregateOutputType>;
  _max?: Maybe<HoldingCompanyMaxAggregateOutputType>;
  _min?: Maybe<HoldingCompanyMinAggregateOutputType>;
};

export type AggregateHoldingCompanyCheckRecord = {
  _count?: Maybe<HoldingCompanyCheckRecordCountAggregateOutputType>;
  _max?: Maybe<HoldingCompanyCheckRecordMaxAggregateOutputType>;
  _min?: Maybe<HoldingCompanyCheckRecordMinAggregateOutputType>;
};

export type AggregateHoldingCompanyIndustry = {
  _count?: Maybe<HoldingCompanyIndustryCountAggregateOutputType>;
  _max?: Maybe<HoldingCompanyIndustryMaxAggregateOutputType>;
  _min?: Maybe<HoldingCompanyIndustryMinAggregateOutputType>;
};

export type AggregateHoldingCompanyListedInfo = {
  _count?: Maybe<HoldingCompanyListedInfoCountAggregateOutputType>;
  _max?: Maybe<HoldingCompanyListedInfoMaxAggregateOutputType>;
  _min?: Maybe<HoldingCompanyListedInfoMinAggregateOutputType>;
};

export type AggregateIndustry = {
  _count?: Maybe<IndustryCountAggregateOutputType>;
  _max?: Maybe<IndustryMaxAggregateOutputType>;
  _min?: Maybe<IndustryMinAggregateOutputType>;
};

export type AggregateInstantMessage = {
  _count?: Maybe<InstantMessageCountAggregateOutputType>;
  _max?: Maybe<InstantMessageMaxAggregateOutputType>;
  _min?: Maybe<InstantMessageMinAggregateOutputType>;
};

export type AggregateLog = {
  _count?: Maybe<LogCountAggregateOutputType>;
  _max?: Maybe<LogMaxAggregateOutputType>;
  _min?: Maybe<LogMinAggregateOutputType>;
};

export type AggregateUser = {
  _count?: Maybe<UserCountAggregateOutputType>;
  _max?: Maybe<UserMaxAggregateOutputType>;
  _min?: Maybe<UserMinAggregateOutputType>;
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

export type BoolWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedBoolFilter>;
  _min?: InputMaybe<NestedBoolFilter>;
  equals?: InputMaybe<Scalars["Boolean"]["input"]>;
  not?: InputMaybe<NestedBoolWithAggregatesFilter>;
};

export type BusinessAssociate = {
  Partners: Array<Contact>;
  _count: BusinessAssociateCountOutputType;
  businessAssociateCode: Scalars["String"]["output"];
  businessLocation: Array<Scalars["String"]["output"]>;
  businessType: Array<BusinessType>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  chinesePostalAddress?: Maybe<Scalars["String"]["output"]>;
  chineseRegisteredAddress?: Maybe<Scalars["String"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  createdBy: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  isActive: Scalars["Boolean"]["output"];
  isVerified: Scalars["Boolean"]["output"];
  name?: Maybe<Scalars["String"]["output"]>;
  otherAddress: Array<Scalars["String"]["output"]>;
  postalAddress?: Maybe<Scalars["String"]["output"]>;
  registeredAddress?: Maybe<Scalars["String"]["output"]>;
  serviceLine: Array<ServiceLine>;
  shortName?: Maybe<Scalars["String"]["output"]>;
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy: Scalars["String"]["output"];
  website?: Maybe<Scalars["String"]["output"]>;
};

export type BusinessAssociatePartnersArgs = {
  cursor?: InputMaybe<ContactWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ContactScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ContactOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ContactWhereInput>;
};

export type BusinessAssociateCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  businessAssociateCode: Scalars["Int"]["output"];
  businessLocation: Scalars["Int"]["output"];
  businessType: Scalars["Int"]["output"];
  chineseName: Scalars["Int"]["output"];
  chinesePostalAddress: Scalars["Int"]["output"];
  chineseRegisteredAddress: Scalars["Int"]["output"];
  createdAt: Scalars["Int"]["output"];
  createdBy: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  isActive: Scalars["Int"]["output"];
  isVerified: Scalars["Int"]["output"];
  name: Scalars["Int"]["output"];
  otherAddress: Scalars["Int"]["output"];
  postalAddress: Scalars["Int"]["output"];
  registeredAddress: Scalars["Int"]["output"];
  serviceLine: Scalars["Int"]["output"];
  shortName: Scalars["Int"]["output"];
  updatedAt: Scalars["Int"]["output"];
  updatedBy: Scalars["Int"]["output"];
  website: Scalars["Int"]["output"];
};

export type BusinessAssociateCountOrderByAggregateInput = {
  businessAssociateCode?: InputMaybe<SortOrder>;
  businessLocation?: InputMaybe<SortOrder>;
  businessType?: InputMaybe<SortOrder>;
  chineseName?: InputMaybe<SortOrder>;
  chinesePostalAddress?: InputMaybe<SortOrder>;
  chineseRegisteredAddress?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  isActive?: InputMaybe<SortOrder>;
  isVerified?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  otherAddress?: InputMaybe<SortOrder>;
  postalAddress?: InputMaybe<SortOrder>;
  registeredAddress?: InputMaybe<SortOrder>;
  serviceLine?: InputMaybe<SortOrder>;
  shortName?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
  website?: InputMaybe<SortOrder>;
};

export type BusinessAssociateCountOutputType = {
  Partners: Scalars["Int"]["output"];
};

export type BusinessAssociateCreateInput = {
  Partners?: InputMaybe<ContactCreateNestedManyWithoutPartnerOfInput>;
  businessAssociateCode: Scalars["String"]["input"];
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  businessType?: InputMaybe<Array<BusinessType>>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type BusinessAssociateCreateManyInput = {
  businessAssociateCode: Scalars["String"]["input"];
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  businessType?: InputMaybe<Array<BusinessType>>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type BusinessAssociateCreateNestedManyWithoutPartnersInput = {
  connect?: InputMaybe<Array<BusinessAssociateWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<BusinessAssociateCreateOrConnectWithoutPartnersInput>>;
  create?: InputMaybe<Array<BusinessAssociateCreateWithoutPartnersInput>>;
};

export type BusinessAssociateCreateOrConnectWithoutPartnersInput = {
  create: BusinessAssociateCreateWithoutPartnersInput;
  where: BusinessAssociateWhereUniqueInput;
};

export type BusinessAssociateCreateWithoutPartnersInput = {
  businessAssociateCode: Scalars["String"]["input"];
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  businessType?: InputMaybe<Array<BusinessType>>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type BusinessAssociateCreatebusinessLocationInput = {
  set: Array<Scalars["String"]["input"]>;
};

export type BusinessAssociateCreatebusinessTypeInput = {
  set: Array<BusinessType>;
};

export type BusinessAssociateCreateotherAddressInput = {
  set: Array<Scalars["String"]["input"]>;
};

export type BusinessAssociateCreateserviceLineInput = {
  set: Array<ServiceLine>;
};

export type BusinessAssociateGroupByOutputType = {
  _count?: Maybe<BusinessAssociateCountAggregateOutputType>;
  _max?: Maybe<BusinessAssociateMaxAggregateOutputType>;
  _min?: Maybe<BusinessAssociateMinAggregateOutputType>;
  businessAssociateCode: Scalars["String"]["output"];
  businessLocation?: Maybe<Array<Scalars["String"]["output"]>>;
  businessType?: Maybe<Array<BusinessType>>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  chinesePostalAddress?: Maybe<Scalars["String"]["output"]>;
  chineseRegisteredAddress?: Maybe<Scalars["String"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  createdBy: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  isActive: Scalars["Boolean"]["output"];
  isVerified: Scalars["Boolean"]["output"];
  name?: Maybe<Scalars["String"]["output"]>;
  otherAddress?: Maybe<Array<Scalars["String"]["output"]>>;
  postalAddress?: Maybe<Scalars["String"]["output"]>;
  registeredAddress?: Maybe<Scalars["String"]["output"]>;
  serviceLine?: Maybe<Array<ServiceLine>>;
  shortName?: Maybe<Scalars["String"]["output"]>;
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy: Scalars["String"]["output"];
  website?: Maybe<Scalars["String"]["output"]>;
};

export type BusinessAssociateListRelationFilter = {
  every?: InputMaybe<BusinessAssociateWhereInput>;
  none?: InputMaybe<BusinessAssociateWhereInput>;
  some?: InputMaybe<BusinessAssociateWhereInput>;
};

export type BusinessAssociateMaxAggregateOutputType = {
  businessAssociateCode?: Maybe<Scalars["String"]["output"]>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  chinesePostalAddress?: Maybe<Scalars["String"]["output"]>;
  chineseRegisteredAddress?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  createdBy?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  isActive?: Maybe<Scalars["Boolean"]["output"]>;
  isVerified?: Maybe<Scalars["Boolean"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  postalAddress?: Maybe<Scalars["String"]["output"]>;
  registeredAddress?: Maybe<Scalars["String"]["output"]>;
  shortName?: Maybe<Scalars["String"]["output"]>;
  updatedAt?: Maybe<Scalars["DateTime"]["output"]>;
  updatedBy?: Maybe<Scalars["String"]["output"]>;
  website?: Maybe<Scalars["String"]["output"]>;
};

export type BusinessAssociateMaxOrderByAggregateInput = {
  businessAssociateCode?: InputMaybe<SortOrder>;
  chineseName?: InputMaybe<SortOrder>;
  chinesePostalAddress?: InputMaybe<SortOrder>;
  chineseRegisteredAddress?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  isActive?: InputMaybe<SortOrder>;
  isVerified?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  postalAddress?: InputMaybe<SortOrder>;
  registeredAddress?: InputMaybe<SortOrder>;
  shortName?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
  website?: InputMaybe<SortOrder>;
};

export type BusinessAssociateMinAggregateOutputType = {
  businessAssociateCode?: Maybe<Scalars["String"]["output"]>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  chinesePostalAddress?: Maybe<Scalars["String"]["output"]>;
  chineseRegisteredAddress?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  createdBy?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  isActive?: Maybe<Scalars["Boolean"]["output"]>;
  isVerified?: Maybe<Scalars["Boolean"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  postalAddress?: Maybe<Scalars["String"]["output"]>;
  registeredAddress?: Maybe<Scalars["String"]["output"]>;
  shortName?: Maybe<Scalars["String"]["output"]>;
  updatedAt?: Maybe<Scalars["DateTime"]["output"]>;
  updatedBy?: Maybe<Scalars["String"]["output"]>;
  website?: Maybe<Scalars["String"]["output"]>;
};

export type BusinessAssociateMinOrderByAggregateInput = {
  businessAssociateCode?: InputMaybe<SortOrder>;
  chineseName?: InputMaybe<SortOrder>;
  chinesePostalAddress?: InputMaybe<SortOrder>;
  chineseRegisteredAddress?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  isActive?: InputMaybe<SortOrder>;
  isVerified?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  postalAddress?: InputMaybe<SortOrder>;
  registeredAddress?: InputMaybe<SortOrder>;
  shortName?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
  website?: InputMaybe<SortOrder>;
};

export type BusinessAssociateOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type BusinessAssociateOrderByWithAggregationInput = {
  _count?: InputMaybe<BusinessAssociateCountOrderByAggregateInput>;
  _max?: InputMaybe<BusinessAssociateMaxOrderByAggregateInput>;
  _min?: InputMaybe<BusinessAssociateMinOrderByAggregateInput>;
  businessAssociateCode?: InputMaybe<SortOrder>;
  businessLocation?: InputMaybe<SortOrder>;
  businessType?: InputMaybe<SortOrder>;
  chineseName?: InputMaybe<SortOrderInput>;
  chinesePostalAddress?: InputMaybe<SortOrderInput>;
  chineseRegisteredAddress?: InputMaybe<SortOrderInput>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  isActive?: InputMaybe<SortOrder>;
  isVerified?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrderInput>;
  otherAddress?: InputMaybe<SortOrder>;
  postalAddress?: InputMaybe<SortOrderInput>;
  registeredAddress?: InputMaybe<SortOrderInput>;
  serviceLine?: InputMaybe<SortOrder>;
  shortName?: InputMaybe<SortOrderInput>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
  website?: InputMaybe<SortOrderInput>;
};

export type BusinessAssociateOrderByWithRelationInput = {
  Partners?: InputMaybe<ContactOrderByRelationAggregateInput>;
  businessAssociateCode?: InputMaybe<SortOrder>;
  businessLocation?: InputMaybe<SortOrder>;
  businessType?: InputMaybe<SortOrder>;
  chineseName?: InputMaybe<SortOrderInput>;
  chinesePostalAddress?: InputMaybe<SortOrderInput>;
  chineseRegisteredAddress?: InputMaybe<SortOrderInput>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  isActive?: InputMaybe<SortOrder>;
  isVerified?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrderInput>;
  otherAddress?: InputMaybe<SortOrder>;
  postalAddress?: InputMaybe<SortOrderInput>;
  registeredAddress?: InputMaybe<SortOrderInput>;
  serviceLine?: InputMaybe<SortOrder>;
  shortName?: InputMaybe<SortOrderInput>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
  website?: InputMaybe<SortOrderInput>;
};

export enum BusinessAssociateScalarFieldEnum {
  BusinessAssociateCode = "businessAssociateCode",
  BusinessLocation = "businessLocation",
  BusinessType = "businessType",
  ChineseName = "chineseName",
  ChinesePostalAddress = "chinesePostalAddress",
  ChineseRegisteredAddress = "chineseRegisteredAddress",
  CreatedAt = "createdAt",
  CreatedBy = "createdBy",
  Id = "id",
  IsActive = "isActive",
  IsVerified = "isVerified",
  Name = "name",
  OtherAddress = "otherAddress",
  PostalAddress = "postalAddress",
  RegisteredAddress = "registeredAddress",
  ServiceLine = "serviceLine",
  ShortName = "shortName",
  UpdatedAt = "updatedAt",
  UpdatedBy = "updatedBy",
  Website = "website",
}

export type BusinessAssociateScalarWhereInput = {
  AND?: InputMaybe<Array<BusinessAssociateScalarWhereInput>>;
  NOT?: InputMaybe<Array<BusinessAssociateScalarWhereInput>>;
  OR?: InputMaybe<Array<BusinessAssociateScalarWhereInput>>;
  businessAssociateCode?: InputMaybe<StringFilter>;
  businessLocation?: InputMaybe<StringNullableListFilter>;
  businessType?: InputMaybe<EnumBusinessTypeNullableListFilter>;
  chineseName?: InputMaybe<StringNullableFilter>;
  chinesePostalAddress?: InputMaybe<StringNullableFilter>;
  chineseRegisteredAddress?: InputMaybe<StringNullableFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  createdBy?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  isActive?: InputMaybe<BoolFilter>;
  isVerified?: InputMaybe<BoolFilter>;
  name?: InputMaybe<StringNullableFilter>;
  otherAddress?: InputMaybe<StringNullableListFilter>;
  postalAddress?: InputMaybe<StringNullableFilter>;
  registeredAddress?: InputMaybe<StringNullableFilter>;
  serviceLine?: InputMaybe<EnumServiceLineNullableListFilter>;
  shortName?: InputMaybe<StringNullableFilter>;
  updatedAt?: InputMaybe<DateTimeFilter>;
  updatedBy?: InputMaybe<StringFilter>;
  website?: InputMaybe<StringNullableFilter>;
};

export type BusinessAssociateScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<BusinessAssociateScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<BusinessAssociateScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<BusinessAssociateScalarWhereWithAggregatesInput>>;
  businessAssociateCode?: InputMaybe<StringWithAggregatesFilter>;
  businessLocation?: InputMaybe<StringNullableListFilter>;
  businessType?: InputMaybe<EnumBusinessTypeNullableListFilter>;
  chineseName?: InputMaybe<StringNullableWithAggregatesFilter>;
  chinesePostalAddress?: InputMaybe<StringNullableWithAggregatesFilter>;
  chineseRegisteredAddress?: InputMaybe<StringNullableWithAggregatesFilter>;
  createdAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  createdBy?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  isActive?: InputMaybe<BoolWithAggregatesFilter>;
  isVerified?: InputMaybe<BoolWithAggregatesFilter>;
  name?: InputMaybe<StringNullableWithAggregatesFilter>;
  otherAddress?: InputMaybe<StringNullableListFilter>;
  postalAddress?: InputMaybe<StringNullableWithAggregatesFilter>;
  registeredAddress?: InputMaybe<StringNullableWithAggregatesFilter>;
  serviceLine?: InputMaybe<EnumServiceLineNullableListFilter>;
  shortName?: InputMaybe<StringNullableWithAggregatesFilter>;
  updatedAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  updatedBy?: InputMaybe<StringWithAggregatesFilter>;
  website?: InputMaybe<StringNullableWithAggregatesFilter>;
};

export type BusinessAssociateUncheckedCreateInput = {
  Partners?: InputMaybe<ContactUncheckedCreateNestedManyWithoutPartnerOfInput>;
  businessAssociateCode: Scalars["String"]["input"];
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  businessType?: InputMaybe<Array<BusinessType>>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type BusinessAssociateUncheckedCreateNestedManyWithoutPartnersInput = {
  connect?: InputMaybe<Array<BusinessAssociateWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<BusinessAssociateCreateOrConnectWithoutPartnersInput>>;
  create?: InputMaybe<Array<BusinessAssociateCreateWithoutPartnersInput>>;
};

export type BusinessAssociateUncheckedCreateWithoutPartnersInput = {
  businessAssociateCode: Scalars["String"]["input"];
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  businessType?: InputMaybe<Array<BusinessType>>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type BusinessAssociateUncheckedUpdateInput = {
  Partners?: InputMaybe<ContactUncheckedUpdateManyWithoutPartnerOfNestedInput>;
  businessAssociateCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  businessType?: InputMaybe<Array<BusinessType>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type BusinessAssociateUncheckedUpdateManyInput = {
  businessAssociateCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  businessType?: InputMaybe<Array<BusinessType>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type BusinessAssociateUncheckedUpdateManyWithoutPartnersInput = {
  businessAssociateCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  businessType?: InputMaybe<Array<BusinessType>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type BusinessAssociateUncheckedUpdateManyWithoutPartnersNestedInput = {
  connect?: InputMaybe<Array<BusinessAssociateWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<BusinessAssociateCreateOrConnectWithoutPartnersInput>>;
  create?: InputMaybe<Array<BusinessAssociateCreateWithoutPartnersInput>>;
  delete?: InputMaybe<Array<BusinessAssociateWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<BusinessAssociateScalarWhereInput>>;
  disconnect?: InputMaybe<Array<BusinessAssociateWhereUniqueInput>>;
  set?: InputMaybe<Array<BusinessAssociateWhereUniqueInput>>;
  update?: InputMaybe<Array<BusinessAssociateUpdateWithWhereUniqueWithoutPartnersInput>>;
  updateMany?: InputMaybe<Array<BusinessAssociateUpdateManyWithWhereWithoutPartnersInput>>;
  upsert?: InputMaybe<Array<BusinessAssociateUpsertWithWhereUniqueWithoutPartnersInput>>;
};

export type BusinessAssociateUncheckedUpdateWithoutPartnersInput = {
  businessAssociateCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  businessType?: InputMaybe<Array<BusinessType>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type BusinessAssociateUpdateInput = {
  Partners?: InputMaybe<ContactUpdateManyWithoutPartnerOfNestedInput>;
  businessAssociateCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  businessType?: InputMaybe<Array<BusinessType>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type BusinessAssociateUpdateManyMutationInput = {
  businessAssociateCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  businessType?: InputMaybe<Array<BusinessType>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type BusinessAssociateUpdateManyWithWhereWithoutPartnersInput = {
  data: BusinessAssociateUpdateManyMutationInput;
  where: BusinessAssociateScalarWhereInput;
};

export type BusinessAssociateUpdateManyWithoutPartnersNestedInput = {
  connect?: InputMaybe<Array<BusinessAssociateWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<BusinessAssociateCreateOrConnectWithoutPartnersInput>>;
  create?: InputMaybe<Array<BusinessAssociateCreateWithoutPartnersInput>>;
  delete?: InputMaybe<Array<BusinessAssociateWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<BusinessAssociateScalarWhereInput>>;
  disconnect?: InputMaybe<Array<BusinessAssociateWhereUniqueInput>>;
  set?: InputMaybe<Array<BusinessAssociateWhereUniqueInput>>;
  update?: InputMaybe<Array<BusinessAssociateUpdateWithWhereUniqueWithoutPartnersInput>>;
  updateMany?: InputMaybe<Array<BusinessAssociateUpdateManyWithWhereWithoutPartnersInput>>;
  upsert?: InputMaybe<Array<BusinessAssociateUpsertWithWhereUniqueWithoutPartnersInput>>;
};

export type BusinessAssociateUpdateWithWhereUniqueWithoutPartnersInput = {
  data: BusinessAssociateUpdateWithoutPartnersInput;
  where: BusinessAssociateWhereUniqueInput;
};

export type BusinessAssociateUpdateWithoutPartnersInput = {
  businessAssociateCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  businessType?: InputMaybe<Array<BusinessType>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type BusinessAssociateUpdatebusinessLocationInput = {
  push?: InputMaybe<Array<Scalars["String"]["input"]>>;
  set?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type BusinessAssociateUpdatebusinessTypeInput = {
  push?: InputMaybe<Array<BusinessType>>;
  set?: InputMaybe<Array<BusinessType>>;
};

export type BusinessAssociateUpdateotherAddressInput = {
  push?: InputMaybe<Array<Scalars["String"]["input"]>>;
  set?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type BusinessAssociateUpdateserviceLineInput = {
  push?: InputMaybe<Array<ServiceLine>>;
  set?: InputMaybe<Array<ServiceLine>>;
};

export type BusinessAssociateUpsertWithWhereUniqueWithoutPartnersInput = {
  create: BusinessAssociateCreateWithoutPartnersInput;
  update: BusinessAssociateUpdateWithoutPartnersInput;
  where: BusinessAssociateWhereUniqueInput;
};

export type BusinessAssociateWhereInput = {
  AND?: InputMaybe<Array<BusinessAssociateWhereInput>>;
  NOT?: InputMaybe<Array<BusinessAssociateWhereInput>>;
  OR?: InputMaybe<Array<BusinessAssociateWhereInput>>;
  Partners?: InputMaybe<ContactListRelationFilter>;
  businessAssociateCode?: InputMaybe<StringFilter>;
  businessLocation?: InputMaybe<StringNullableListFilter>;
  businessType?: InputMaybe<EnumBusinessTypeNullableListFilter>;
  chineseName?: InputMaybe<StringNullableFilter>;
  chinesePostalAddress?: InputMaybe<StringNullableFilter>;
  chineseRegisteredAddress?: InputMaybe<StringNullableFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  createdBy?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  isActive?: InputMaybe<BoolFilter>;
  isVerified?: InputMaybe<BoolFilter>;
  name?: InputMaybe<StringNullableFilter>;
  otherAddress?: InputMaybe<StringNullableListFilter>;
  postalAddress?: InputMaybe<StringNullableFilter>;
  registeredAddress?: InputMaybe<StringNullableFilter>;
  serviceLine?: InputMaybe<EnumServiceLineNullableListFilter>;
  shortName?: InputMaybe<StringNullableFilter>;
  updatedAt?: InputMaybe<DateTimeFilter>;
  updatedBy?: InputMaybe<StringFilter>;
  website?: InputMaybe<StringNullableFilter>;
};

export type BusinessAssociateWhereUniqueInput = {
  AND?: InputMaybe<Array<BusinessAssociateWhereInput>>;
  NOT?: InputMaybe<Array<BusinessAssociateWhereInput>>;
  OR?: InputMaybe<Array<BusinessAssociateWhereInput>>;
  Partners?: InputMaybe<ContactListRelationFilter>;
  businessAssociateCode?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<StringNullableListFilter>;
  businessType?: InputMaybe<EnumBusinessTypeNullableListFilter>;
  chineseName?: InputMaybe<StringNullableFilter>;
  chinesePostalAddress?: InputMaybe<StringNullableFilter>;
  chineseRegisteredAddress?: InputMaybe<StringNullableFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  createdBy?: InputMaybe<StringFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<BoolFilter>;
  isVerified?: InputMaybe<BoolFilter>;
  name?: InputMaybe<StringNullableFilter>;
  otherAddress?: InputMaybe<StringNullableListFilter>;
  postalAddress?: InputMaybe<StringNullableFilter>;
  registeredAddress?: InputMaybe<StringNullableFilter>;
  serviceLine?: InputMaybe<EnumServiceLineNullableListFilter>;
  shortName?: InputMaybe<StringNullableFilter>;
  updatedAt?: InputMaybe<DateTimeFilter>;
  updatedBy?: InputMaybe<StringFilter>;
  website?: InputMaybe<StringNullableFilter>;
};

export enum BusinessType {
  Auditor = "Auditor",
  FinancialAdvisor = "Financial_Advisor",
  IndependentFinancialAdvisor = "Independent_Financial_Advisor",
  Lawyer = "Lawyer",
  Others = "Others",
  Printer = "Printer",
  Sponsor = "Sponsor",
}

export type Client = {
  CheckRecords: Array<ClientCheckRecord>;
  ClientIndustry?: Maybe<ClientIndustry>;
  Contacts: Array<Contact>;
  Creator: User;
  FollowupActions: Array<FollowUpAction>;
  HoldingCompany?: Maybe<HoldingCompany>;
  Industry?: Maybe<Industry>;
  ListedInfo: Array<ClientListedInfo>;
  ProfessionalParties: Array<Contact>;
  Referrers: Array<Contact>;
  _count: ClientCountOutputType;
  auditor?: Maybe<Scalars["String"]["output"]>;
  background?: Maybe<Scalars["String"]["output"]>;
  businessLocation: Array<Scalars["String"]["output"]>;
  chineseBackground?: Maybe<Scalars["String"]["output"]>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  chinesePostalAddress?: Maybe<Scalars["String"]["output"]>;
  chineseRegisteredAddress?: Maybe<Scalars["String"]["output"]>;
  clientIndustryId?: Maybe<Scalars["String"]["output"]>;
  conflictRemark?: Maybe<Scalars["String"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  createdBy: Scalars["String"]["output"];
  customerCode: Scalars["String"]["output"];
  financialReportingStandard: Scalars["String"]["output"];
  holdingCompanyId?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  industryId?: Maybe<Scalars["String"]["output"]>;
  isActive: Scalars["Boolean"]["output"];
  isConflict: Scalars["Boolean"]["output"];
  isRestricted: Scalars["Boolean"]["output"];
  isVerified: Scalars["Boolean"]["output"];
  name?: Maybe<Scalars["String"]["output"]>;
  otherAddress: Array<Scalars["String"]["output"]>;
  postalAddress?: Maybe<Scalars["String"]["output"]>;
  registeredAddress?: Maybe<Scalars["String"]["output"]>;
  reportDate: Scalars["DateTime"]["output"];
  restrictedRemark?: Maybe<Scalars["String"]["output"]>;
  serviceLine: Array<ServiceLine>;
  shortName?: Maybe<Scalars["String"]["output"]>;
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy: Scalars["String"]["output"];
  vatAddress: Scalars["String"]["output"];
  vatBankAccountNumber: Scalars["String"]["output"];
  vatBankName: Scalars["String"]["output"];
  vatBillNumber: Scalars["String"]["output"];
  vatPhoneNumber: Scalars["String"]["output"];
  vatValue: Scalars["Float"]["output"];
  website?: Maybe<Scalars["String"]["output"]>;
};

export type ClientCheckRecordsArgs = {
  cursor?: InputMaybe<ClientCheckRecordWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientCheckRecordScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientCheckRecordOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientCheckRecordWhereInput>;
};

export type ClientClientIndustryArgs = {
  where?: InputMaybe<ClientIndustryWhereInput>;
};

export type ClientContactsArgs = {
  cursor?: InputMaybe<ContactWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ContactScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ContactOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ContactWhereInput>;
};

export type ClientFollowupActionsArgs = {
  cursor?: InputMaybe<FollowUpActionWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<FollowUpActionScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<FollowUpActionOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<FollowUpActionWhereInput>;
};

export type ClientHoldingCompanyArgs = {
  where?: InputMaybe<HoldingCompanyWhereInput>;
};

export type ClientIndustryArgs = {
  where?: InputMaybe<IndustryWhereInput>;
};

export type ClientListedInfoArgs = {
  cursor?: InputMaybe<ClientListedInfoWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientListedInfoScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientListedInfoOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientListedInfoWhereInput>;
};

export type ClientProfessionalPartiesArgs = {
  cursor?: InputMaybe<ContactWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ContactScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ContactOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ContactWhereInput>;
};

export type ClientReferrersArgs = {
  cursor?: InputMaybe<ContactWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ContactScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ContactOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ContactWhereInput>;
};

export type ClientAvgAggregateOutputType = {
  vatValue?: Maybe<Scalars["Float"]["output"]>;
};

export type ClientAvgOrderByAggregateInput = {
  vatValue?: InputMaybe<SortOrder>;
};

export type ClientCheckRecord = {
  Checker: User;
  Client: Client;
  checkedAt: Scalars["DateTime"]["output"];
  checkedBy: Scalars["String"]["output"];
  clientId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
};

export type ClientCheckRecordCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  checkedAt: Scalars["Int"]["output"];
  checkedBy: Scalars["Int"]["output"];
  clientId: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
};

export type ClientCheckRecordCountOrderByAggregateInput = {
  checkedAt?: InputMaybe<SortOrder>;
  checkedBy?: InputMaybe<SortOrder>;
  clientId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export type ClientCheckRecordCreateInput = {
  Checker: UserCreateNestedOneWithoutClientCheckRecordInput;
  Client: ClientCreateNestedOneWithoutCheckRecordsInput;
  checkedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCheckRecordCreateManyCheckerInput = {
  checkedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  clientId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCheckRecordCreateManyCheckerInputEnvelope = {
  data: Array<ClientCheckRecordCreateManyCheckerInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type ClientCheckRecordCreateManyClientInput = {
  checkedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  checkedBy: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCheckRecordCreateManyClientInputEnvelope = {
  data: Array<ClientCheckRecordCreateManyClientInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type ClientCheckRecordCreateManyInput = {
  checkedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  checkedBy: Scalars["String"]["input"];
  clientId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCheckRecordCreateNestedManyWithoutCheckerInput = {
  connect?: InputMaybe<Array<ClientCheckRecordWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCheckRecordCreateOrConnectWithoutCheckerInput>>;
  create?: InputMaybe<Array<ClientCheckRecordCreateWithoutCheckerInput>>;
  createMany?: InputMaybe<ClientCheckRecordCreateManyCheckerInputEnvelope>;
};

export type ClientCheckRecordCreateNestedManyWithoutClientInput = {
  connect?: InputMaybe<Array<ClientCheckRecordWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCheckRecordCreateOrConnectWithoutClientInput>>;
  create?: InputMaybe<Array<ClientCheckRecordCreateWithoutClientInput>>;
  createMany?: InputMaybe<ClientCheckRecordCreateManyClientInputEnvelope>;
};

export type ClientCheckRecordCreateOrConnectWithoutCheckerInput = {
  create: ClientCheckRecordCreateWithoutCheckerInput;
  where: ClientCheckRecordWhereUniqueInput;
};

export type ClientCheckRecordCreateOrConnectWithoutClientInput = {
  create: ClientCheckRecordCreateWithoutClientInput;
  where: ClientCheckRecordWhereUniqueInput;
};

export type ClientCheckRecordCreateWithoutCheckerInput = {
  Client: ClientCreateNestedOneWithoutCheckRecordsInput;
  checkedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCheckRecordCreateWithoutClientInput = {
  Checker: UserCreateNestedOneWithoutClientCheckRecordInput;
  checkedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCheckRecordGroupByOutputType = {
  _count?: Maybe<ClientCheckRecordCountAggregateOutputType>;
  _max?: Maybe<ClientCheckRecordMaxAggregateOutputType>;
  _min?: Maybe<ClientCheckRecordMinAggregateOutputType>;
  checkedAt: Scalars["DateTime"]["output"];
  checkedBy: Scalars["String"]["output"];
  clientId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
};

export type ClientCheckRecordListRelationFilter = {
  every?: InputMaybe<ClientCheckRecordWhereInput>;
  none?: InputMaybe<ClientCheckRecordWhereInput>;
  some?: InputMaybe<ClientCheckRecordWhereInput>;
};

export type ClientCheckRecordMaxAggregateOutputType = {
  checkedAt?: Maybe<Scalars["DateTime"]["output"]>;
  checkedBy?: Maybe<Scalars["String"]["output"]>;
  clientId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
};

export type ClientCheckRecordMaxOrderByAggregateInput = {
  checkedAt?: InputMaybe<SortOrder>;
  checkedBy?: InputMaybe<SortOrder>;
  clientId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export type ClientCheckRecordMinAggregateOutputType = {
  checkedAt?: Maybe<Scalars["DateTime"]["output"]>;
  checkedBy?: Maybe<Scalars["String"]["output"]>;
  clientId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
};

export type ClientCheckRecordMinOrderByAggregateInput = {
  checkedAt?: InputMaybe<SortOrder>;
  checkedBy?: InputMaybe<SortOrder>;
  clientId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export type ClientCheckRecordOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type ClientCheckRecordOrderByWithAggregationInput = {
  _count?: InputMaybe<ClientCheckRecordCountOrderByAggregateInput>;
  _max?: InputMaybe<ClientCheckRecordMaxOrderByAggregateInput>;
  _min?: InputMaybe<ClientCheckRecordMinOrderByAggregateInput>;
  checkedAt?: InputMaybe<SortOrder>;
  checkedBy?: InputMaybe<SortOrder>;
  clientId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export type ClientCheckRecordOrderByWithRelationInput = {
  Checker?: InputMaybe<UserOrderByWithRelationInput>;
  Client?: InputMaybe<ClientOrderByWithRelationInput>;
  checkedAt?: InputMaybe<SortOrder>;
  checkedBy?: InputMaybe<SortOrder>;
  clientId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export enum ClientCheckRecordScalarFieldEnum {
  CheckedAt = "checkedAt",
  CheckedBy = "checkedBy",
  ClientId = "clientId",
  Id = "id",
}

export type ClientCheckRecordScalarWhereInput = {
  AND?: InputMaybe<Array<ClientCheckRecordScalarWhereInput>>;
  NOT?: InputMaybe<Array<ClientCheckRecordScalarWhereInput>>;
  OR?: InputMaybe<Array<ClientCheckRecordScalarWhereInput>>;
  checkedAt?: InputMaybe<DateTimeFilter>;
  checkedBy?: InputMaybe<StringFilter>;
  clientId?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
};

export type ClientCheckRecordScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<ClientCheckRecordScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<ClientCheckRecordScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<ClientCheckRecordScalarWhereWithAggregatesInput>>;
  checkedAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  checkedBy?: InputMaybe<StringWithAggregatesFilter>;
  clientId?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
};

export type ClientCheckRecordUncheckedCreateInput = {
  checkedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  checkedBy: Scalars["String"]["input"];
  clientId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCheckRecordUncheckedCreateNestedManyWithoutCheckerInput = {
  connect?: InputMaybe<Array<ClientCheckRecordWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCheckRecordCreateOrConnectWithoutCheckerInput>>;
  create?: InputMaybe<Array<ClientCheckRecordCreateWithoutCheckerInput>>;
  createMany?: InputMaybe<ClientCheckRecordCreateManyCheckerInputEnvelope>;
};

export type ClientCheckRecordUncheckedCreateNestedManyWithoutClientInput = {
  connect?: InputMaybe<Array<ClientCheckRecordWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCheckRecordCreateOrConnectWithoutClientInput>>;
  create?: InputMaybe<Array<ClientCheckRecordCreateWithoutClientInput>>;
  createMany?: InputMaybe<ClientCheckRecordCreateManyClientInputEnvelope>;
};

export type ClientCheckRecordUncheckedCreateWithoutCheckerInput = {
  checkedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  clientId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCheckRecordUncheckedCreateWithoutClientInput = {
  checkedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  checkedBy: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCheckRecordUncheckedUpdateInput = {
  checkedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  checkedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  clientId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientCheckRecordUncheckedUpdateManyInput = {
  checkedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  checkedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  clientId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientCheckRecordUncheckedUpdateManyWithoutCheckerInput = {
  checkedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  clientId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientCheckRecordUncheckedUpdateManyWithoutCheckerNestedInput = {
  connect?: InputMaybe<Array<ClientCheckRecordWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCheckRecordCreateOrConnectWithoutCheckerInput>>;
  create?: InputMaybe<Array<ClientCheckRecordCreateWithoutCheckerInput>>;
  createMany?: InputMaybe<ClientCheckRecordCreateManyCheckerInputEnvelope>;
  delete?: InputMaybe<Array<ClientCheckRecordWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ClientCheckRecordScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ClientCheckRecordWhereUniqueInput>>;
  set?: InputMaybe<Array<ClientCheckRecordWhereUniqueInput>>;
  update?: InputMaybe<Array<ClientCheckRecordUpdateWithWhereUniqueWithoutCheckerInput>>;
  updateMany?: InputMaybe<Array<ClientCheckRecordUpdateManyWithWhereWithoutCheckerInput>>;
  upsert?: InputMaybe<Array<ClientCheckRecordUpsertWithWhereUniqueWithoutCheckerInput>>;
};

export type ClientCheckRecordUncheckedUpdateManyWithoutClientInput = {
  checkedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  checkedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientCheckRecordUncheckedUpdateManyWithoutClientNestedInput = {
  connect?: InputMaybe<Array<ClientCheckRecordWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCheckRecordCreateOrConnectWithoutClientInput>>;
  create?: InputMaybe<Array<ClientCheckRecordCreateWithoutClientInput>>;
  createMany?: InputMaybe<ClientCheckRecordCreateManyClientInputEnvelope>;
  delete?: InputMaybe<Array<ClientCheckRecordWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ClientCheckRecordScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ClientCheckRecordWhereUniqueInput>>;
  set?: InputMaybe<Array<ClientCheckRecordWhereUniqueInput>>;
  update?: InputMaybe<Array<ClientCheckRecordUpdateWithWhereUniqueWithoutClientInput>>;
  updateMany?: InputMaybe<Array<ClientCheckRecordUpdateManyWithWhereWithoutClientInput>>;
  upsert?: InputMaybe<Array<ClientCheckRecordUpsertWithWhereUniqueWithoutClientInput>>;
};

export type ClientCheckRecordUncheckedUpdateWithoutCheckerInput = {
  checkedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  clientId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientCheckRecordUncheckedUpdateWithoutClientInput = {
  checkedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  checkedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientCheckRecordUpdateInput = {
  Checker?: InputMaybe<UserUpdateOneRequiredWithoutClientCheckRecordNestedInput>;
  Client?: InputMaybe<ClientUpdateOneRequiredWithoutCheckRecordsNestedInput>;
  checkedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientCheckRecordUpdateManyMutationInput = {
  checkedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientCheckRecordUpdateManyWithWhereWithoutCheckerInput = {
  data: ClientCheckRecordUpdateManyMutationInput;
  where: ClientCheckRecordScalarWhereInput;
};

export type ClientCheckRecordUpdateManyWithWhereWithoutClientInput = {
  data: ClientCheckRecordUpdateManyMutationInput;
  where: ClientCheckRecordScalarWhereInput;
};

export type ClientCheckRecordUpdateManyWithoutCheckerNestedInput = {
  connect?: InputMaybe<Array<ClientCheckRecordWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCheckRecordCreateOrConnectWithoutCheckerInput>>;
  create?: InputMaybe<Array<ClientCheckRecordCreateWithoutCheckerInput>>;
  createMany?: InputMaybe<ClientCheckRecordCreateManyCheckerInputEnvelope>;
  delete?: InputMaybe<Array<ClientCheckRecordWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ClientCheckRecordScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ClientCheckRecordWhereUniqueInput>>;
  set?: InputMaybe<Array<ClientCheckRecordWhereUniqueInput>>;
  update?: InputMaybe<Array<ClientCheckRecordUpdateWithWhereUniqueWithoutCheckerInput>>;
  updateMany?: InputMaybe<Array<ClientCheckRecordUpdateManyWithWhereWithoutCheckerInput>>;
  upsert?: InputMaybe<Array<ClientCheckRecordUpsertWithWhereUniqueWithoutCheckerInput>>;
};

export type ClientCheckRecordUpdateManyWithoutClientNestedInput = {
  connect?: InputMaybe<Array<ClientCheckRecordWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCheckRecordCreateOrConnectWithoutClientInput>>;
  create?: InputMaybe<Array<ClientCheckRecordCreateWithoutClientInput>>;
  createMany?: InputMaybe<ClientCheckRecordCreateManyClientInputEnvelope>;
  delete?: InputMaybe<Array<ClientCheckRecordWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ClientCheckRecordScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ClientCheckRecordWhereUniqueInput>>;
  set?: InputMaybe<Array<ClientCheckRecordWhereUniqueInput>>;
  update?: InputMaybe<Array<ClientCheckRecordUpdateWithWhereUniqueWithoutClientInput>>;
  updateMany?: InputMaybe<Array<ClientCheckRecordUpdateManyWithWhereWithoutClientInput>>;
  upsert?: InputMaybe<Array<ClientCheckRecordUpsertWithWhereUniqueWithoutClientInput>>;
};

export type ClientCheckRecordUpdateWithWhereUniqueWithoutCheckerInput = {
  data: ClientCheckRecordUpdateWithoutCheckerInput;
  where: ClientCheckRecordWhereUniqueInput;
};

export type ClientCheckRecordUpdateWithWhereUniqueWithoutClientInput = {
  data: ClientCheckRecordUpdateWithoutClientInput;
  where: ClientCheckRecordWhereUniqueInput;
};

export type ClientCheckRecordUpdateWithoutCheckerInput = {
  Client?: InputMaybe<ClientUpdateOneRequiredWithoutCheckRecordsNestedInput>;
  checkedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientCheckRecordUpdateWithoutClientInput = {
  Checker?: InputMaybe<UserUpdateOneRequiredWithoutClientCheckRecordNestedInput>;
  checkedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientCheckRecordUpsertWithWhereUniqueWithoutCheckerInput = {
  create: ClientCheckRecordCreateWithoutCheckerInput;
  update: ClientCheckRecordUpdateWithoutCheckerInput;
  where: ClientCheckRecordWhereUniqueInput;
};

export type ClientCheckRecordUpsertWithWhereUniqueWithoutClientInput = {
  create: ClientCheckRecordCreateWithoutClientInput;
  update: ClientCheckRecordUpdateWithoutClientInput;
  where: ClientCheckRecordWhereUniqueInput;
};

export type ClientCheckRecordWhereInput = {
  AND?: InputMaybe<Array<ClientCheckRecordWhereInput>>;
  Checker?: InputMaybe<UserScalarRelationFilter>;
  Client?: InputMaybe<ClientScalarRelationFilter>;
  NOT?: InputMaybe<Array<ClientCheckRecordWhereInput>>;
  OR?: InputMaybe<Array<ClientCheckRecordWhereInput>>;
  checkedAt?: InputMaybe<DateTimeFilter>;
  checkedBy?: InputMaybe<StringFilter>;
  clientId?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
};

export type ClientCheckRecordWhereUniqueInput = {
  AND?: InputMaybe<Array<ClientCheckRecordWhereInput>>;
  Checker?: InputMaybe<UserScalarRelationFilter>;
  Client?: InputMaybe<ClientScalarRelationFilter>;
  NOT?: InputMaybe<Array<ClientCheckRecordWhereInput>>;
  OR?: InputMaybe<Array<ClientCheckRecordWhereInput>>;
  checkedAt?: InputMaybe<DateTimeFilter>;
  checkedBy?: InputMaybe<StringFilter>;
  clientId?: InputMaybe<StringFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  auditor: Scalars["Int"]["output"];
  background: Scalars["Int"]["output"];
  businessLocation: Scalars["Int"]["output"];
  chineseBackground: Scalars["Int"]["output"];
  chineseName: Scalars["Int"]["output"];
  chinesePostalAddress: Scalars["Int"]["output"];
  chineseRegisteredAddress: Scalars["Int"]["output"];
  clientIndustryId: Scalars["Int"]["output"];
  conflictRemark: Scalars["Int"]["output"];
  createdAt: Scalars["Int"]["output"];
  createdBy: Scalars["Int"]["output"];
  customerCode: Scalars["Int"]["output"];
  financialReportingStandard: Scalars["Int"]["output"];
  holdingCompanyId: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  industryId: Scalars["Int"]["output"];
  isActive: Scalars["Int"]["output"];
  isConflict: Scalars["Int"]["output"];
  isRestricted: Scalars["Int"]["output"];
  isVerified: Scalars["Int"]["output"];
  name: Scalars["Int"]["output"];
  otherAddress: Scalars["Int"]["output"];
  postalAddress: Scalars["Int"]["output"];
  registeredAddress: Scalars["Int"]["output"];
  reportDate: Scalars["Int"]["output"];
  restrictedRemark: Scalars["Int"]["output"];
  serviceLine: Scalars["Int"]["output"];
  shortName: Scalars["Int"]["output"];
  updatedAt: Scalars["Int"]["output"];
  updatedBy: Scalars["Int"]["output"];
  vatAddress: Scalars["Int"]["output"];
  vatBankAccountNumber: Scalars["Int"]["output"];
  vatBankName: Scalars["Int"]["output"];
  vatBillNumber: Scalars["Int"]["output"];
  vatPhoneNumber: Scalars["Int"]["output"];
  vatValue: Scalars["Int"]["output"];
  website: Scalars["Int"]["output"];
};

export type ClientCountOrderByAggregateInput = {
  auditor?: InputMaybe<SortOrder>;
  background?: InputMaybe<SortOrder>;
  businessLocation?: InputMaybe<SortOrder>;
  chineseBackground?: InputMaybe<SortOrder>;
  chineseName?: InputMaybe<SortOrder>;
  chinesePostalAddress?: InputMaybe<SortOrder>;
  chineseRegisteredAddress?: InputMaybe<SortOrder>;
  clientIndustryId?: InputMaybe<SortOrder>;
  conflictRemark?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  customerCode?: InputMaybe<SortOrder>;
  financialReportingStandard?: InputMaybe<SortOrder>;
  holdingCompanyId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  industryId?: InputMaybe<SortOrder>;
  isActive?: InputMaybe<SortOrder>;
  isConflict?: InputMaybe<SortOrder>;
  isRestricted?: InputMaybe<SortOrder>;
  isVerified?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  otherAddress?: InputMaybe<SortOrder>;
  postalAddress?: InputMaybe<SortOrder>;
  registeredAddress?: InputMaybe<SortOrder>;
  reportDate?: InputMaybe<SortOrder>;
  restrictedRemark?: InputMaybe<SortOrder>;
  serviceLine?: InputMaybe<SortOrder>;
  shortName?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
  vatAddress?: InputMaybe<SortOrder>;
  vatBankAccountNumber?: InputMaybe<SortOrder>;
  vatBankName?: InputMaybe<SortOrder>;
  vatBillNumber?: InputMaybe<SortOrder>;
  vatPhoneNumber?: InputMaybe<SortOrder>;
  vatValue?: InputMaybe<SortOrder>;
  website?: InputMaybe<SortOrder>;
};

export type ClientCountOutputType = {
  CheckRecords: Scalars["Int"]["output"];
  Contacts: Scalars["Int"]["output"];
  FollowupActions: Scalars["Int"]["output"];
  ListedInfo: Scalars["Int"]["output"];
  ProfessionalParties: Scalars["Int"]["output"];
  Referrers: Scalars["Int"]["output"];
};

export type ClientCreateInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordCreateNestedManyWithoutClientInput>;
  ClientIndustry?: InputMaybe<ClientIndustryCreateNestedOneWithoutClientInput>;
  Contacts?: InputMaybe<ContactCreateNestedManyWithoutContactOfInput>;
  Creator: UserCreateNestedOneWithoutClientInput;
  FollowupActions?: InputMaybe<FollowUpActionCreateNestedManyWithoutFollowUpActionOfInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyCreateNestedOneWithoutClientsInput>;
  Industry?: InputMaybe<IndustryCreateNestedOneWithoutClientInput>;
  ListedInfo?: InputMaybe<ClientListedInfoCreateNestedManyWithoutListedInfoOfInput>;
  ProfessionalParties?: InputMaybe<ContactCreateNestedManyWithoutProfessionalPartyOfInput>;
  Referrers?: InputMaybe<ContactCreateNestedManyWithoutReferrerOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCreateManyClientIndustryInput = {
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  holdingCompanyId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  industryId?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCreateManyClientIndustryInputEnvelope = {
  data: Array<ClientCreateManyClientIndustryInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type ClientCreateManyCreatorInput = {
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  clientIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  holdingCompanyId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  industryId?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCreateManyCreatorInputEnvelope = {
  data: Array<ClientCreateManyCreatorInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type ClientCreateManyHoldingCompanyInput = {
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  clientIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  industryId?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCreateManyHoldingCompanyInputEnvelope = {
  data: Array<ClientCreateManyHoldingCompanyInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type ClientCreateManyIndustryInput = {
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  clientIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  holdingCompanyId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCreateManyIndustryInputEnvelope = {
  data: Array<ClientCreateManyIndustryInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type ClientCreateManyInput = {
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  clientIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  holdingCompanyId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  industryId?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCreateNestedManyWithoutClientIndustryInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutClientIndustryInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutClientIndustryInput>>;
  createMany?: InputMaybe<ClientCreateManyClientIndustryInputEnvelope>;
};

export type ClientCreateNestedManyWithoutContactsInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutContactsInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutContactsInput>>;
};

export type ClientCreateNestedManyWithoutCreatorInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutCreatorInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutCreatorInput>>;
  createMany?: InputMaybe<ClientCreateManyCreatorInputEnvelope>;
};

export type ClientCreateNestedManyWithoutHoldingCompanyInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutHoldingCompanyInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutHoldingCompanyInput>>;
  createMany?: InputMaybe<ClientCreateManyHoldingCompanyInputEnvelope>;
};

export type ClientCreateNestedManyWithoutIndustryInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutIndustryInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutIndustryInput>>;
  createMany?: InputMaybe<ClientCreateManyIndustryInputEnvelope>;
};

export type ClientCreateNestedManyWithoutProfessionalPartiesInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutProfessionalPartiesInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutProfessionalPartiesInput>>;
};

export type ClientCreateNestedManyWithoutReferrersInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutReferrersInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutReferrersInput>>;
};

export type ClientCreateNestedOneWithoutCheckRecordsInput = {
  connect?: InputMaybe<ClientWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ClientCreateOrConnectWithoutCheckRecordsInput>;
  create?: InputMaybe<ClientCreateWithoutCheckRecordsInput>;
};

export type ClientCreateNestedOneWithoutFollowupActionsInput = {
  connect?: InputMaybe<ClientWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ClientCreateOrConnectWithoutFollowupActionsInput>;
  create?: InputMaybe<ClientCreateWithoutFollowupActionsInput>;
};

export type ClientCreateNestedOneWithoutListedInfoInput = {
  connect?: InputMaybe<ClientWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ClientCreateOrConnectWithoutListedInfoInput>;
  create?: InputMaybe<ClientCreateWithoutListedInfoInput>;
};

export type ClientCreateOrConnectWithoutCheckRecordsInput = {
  create: ClientCreateWithoutCheckRecordsInput;
  where: ClientWhereUniqueInput;
};

export type ClientCreateOrConnectWithoutClientIndustryInput = {
  create: ClientCreateWithoutClientIndustryInput;
  where: ClientWhereUniqueInput;
};

export type ClientCreateOrConnectWithoutContactsInput = {
  create: ClientCreateWithoutContactsInput;
  where: ClientWhereUniqueInput;
};

export type ClientCreateOrConnectWithoutCreatorInput = {
  create: ClientCreateWithoutCreatorInput;
  where: ClientWhereUniqueInput;
};

export type ClientCreateOrConnectWithoutFollowupActionsInput = {
  create: ClientCreateWithoutFollowupActionsInput;
  where: ClientWhereUniqueInput;
};

export type ClientCreateOrConnectWithoutHoldingCompanyInput = {
  create: ClientCreateWithoutHoldingCompanyInput;
  where: ClientWhereUniqueInput;
};

export type ClientCreateOrConnectWithoutIndustryInput = {
  create: ClientCreateWithoutIndustryInput;
  where: ClientWhereUniqueInput;
};

export type ClientCreateOrConnectWithoutListedInfoInput = {
  create: ClientCreateWithoutListedInfoInput;
  where: ClientWhereUniqueInput;
};

export type ClientCreateOrConnectWithoutProfessionalPartiesInput = {
  create: ClientCreateWithoutProfessionalPartiesInput;
  where: ClientWhereUniqueInput;
};

export type ClientCreateOrConnectWithoutReferrersInput = {
  create: ClientCreateWithoutReferrersInput;
  where: ClientWhereUniqueInput;
};

export type ClientCreateWithoutCheckRecordsInput = {
  ClientIndustry?: InputMaybe<ClientIndustryCreateNestedOneWithoutClientInput>;
  Contacts?: InputMaybe<ContactCreateNestedManyWithoutContactOfInput>;
  Creator: UserCreateNestedOneWithoutClientInput;
  FollowupActions?: InputMaybe<FollowUpActionCreateNestedManyWithoutFollowUpActionOfInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyCreateNestedOneWithoutClientsInput>;
  Industry?: InputMaybe<IndustryCreateNestedOneWithoutClientInput>;
  ListedInfo?: InputMaybe<ClientListedInfoCreateNestedManyWithoutListedInfoOfInput>;
  ProfessionalParties?: InputMaybe<ContactCreateNestedManyWithoutProfessionalPartyOfInput>;
  Referrers?: InputMaybe<ContactCreateNestedManyWithoutReferrerOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCreateWithoutClientIndustryInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordCreateNestedManyWithoutClientInput>;
  Contacts?: InputMaybe<ContactCreateNestedManyWithoutContactOfInput>;
  Creator: UserCreateNestedOneWithoutClientInput;
  FollowupActions?: InputMaybe<FollowUpActionCreateNestedManyWithoutFollowUpActionOfInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyCreateNestedOneWithoutClientsInput>;
  Industry?: InputMaybe<IndustryCreateNestedOneWithoutClientInput>;
  ListedInfo?: InputMaybe<ClientListedInfoCreateNestedManyWithoutListedInfoOfInput>;
  ProfessionalParties?: InputMaybe<ContactCreateNestedManyWithoutProfessionalPartyOfInput>;
  Referrers?: InputMaybe<ContactCreateNestedManyWithoutReferrerOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCreateWithoutContactsInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordCreateNestedManyWithoutClientInput>;
  ClientIndustry?: InputMaybe<ClientIndustryCreateNestedOneWithoutClientInput>;
  Creator: UserCreateNestedOneWithoutClientInput;
  FollowupActions?: InputMaybe<FollowUpActionCreateNestedManyWithoutFollowUpActionOfInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyCreateNestedOneWithoutClientsInput>;
  Industry?: InputMaybe<IndustryCreateNestedOneWithoutClientInput>;
  ListedInfo?: InputMaybe<ClientListedInfoCreateNestedManyWithoutListedInfoOfInput>;
  ProfessionalParties?: InputMaybe<ContactCreateNestedManyWithoutProfessionalPartyOfInput>;
  Referrers?: InputMaybe<ContactCreateNestedManyWithoutReferrerOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCreateWithoutCreatorInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordCreateNestedManyWithoutClientInput>;
  ClientIndustry?: InputMaybe<ClientIndustryCreateNestedOneWithoutClientInput>;
  Contacts?: InputMaybe<ContactCreateNestedManyWithoutContactOfInput>;
  FollowupActions?: InputMaybe<FollowUpActionCreateNestedManyWithoutFollowUpActionOfInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyCreateNestedOneWithoutClientsInput>;
  Industry?: InputMaybe<IndustryCreateNestedOneWithoutClientInput>;
  ListedInfo?: InputMaybe<ClientListedInfoCreateNestedManyWithoutListedInfoOfInput>;
  ProfessionalParties?: InputMaybe<ContactCreateNestedManyWithoutProfessionalPartyOfInput>;
  Referrers?: InputMaybe<ContactCreateNestedManyWithoutReferrerOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCreateWithoutFollowupActionsInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordCreateNestedManyWithoutClientInput>;
  ClientIndustry?: InputMaybe<ClientIndustryCreateNestedOneWithoutClientInput>;
  Contacts?: InputMaybe<ContactCreateNestedManyWithoutContactOfInput>;
  Creator: UserCreateNestedOneWithoutClientInput;
  HoldingCompany?: InputMaybe<HoldingCompanyCreateNestedOneWithoutClientsInput>;
  Industry?: InputMaybe<IndustryCreateNestedOneWithoutClientInput>;
  ListedInfo?: InputMaybe<ClientListedInfoCreateNestedManyWithoutListedInfoOfInput>;
  ProfessionalParties?: InputMaybe<ContactCreateNestedManyWithoutProfessionalPartyOfInput>;
  Referrers?: InputMaybe<ContactCreateNestedManyWithoutReferrerOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCreateWithoutHoldingCompanyInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordCreateNestedManyWithoutClientInput>;
  ClientIndustry?: InputMaybe<ClientIndustryCreateNestedOneWithoutClientInput>;
  Contacts?: InputMaybe<ContactCreateNestedManyWithoutContactOfInput>;
  Creator: UserCreateNestedOneWithoutClientInput;
  FollowupActions?: InputMaybe<FollowUpActionCreateNestedManyWithoutFollowUpActionOfInput>;
  Industry?: InputMaybe<IndustryCreateNestedOneWithoutClientInput>;
  ListedInfo?: InputMaybe<ClientListedInfoCreateNestedManyWithoutListedInfoOfInput>;
  ProfessionalParties?: InputMaybe<ContactCreateNestedManyWithoutProfessionalPartyOfInput>;
  Referrers?: InputMaybe<ContactCreateNestedManyWithoutReferrerOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCreateWithoutIndustryInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordCreateNestedManyWithoutClientInput>;
  ClientIndustry?: InputMaybe<ClientIndustryCreateNestedOneWithoutClientInput>;
  Contacts?: InputMaybe<ContactCreateNestedManyWithoutContactOfInput>;
  Creator: UserCreateNestedOneWithoutClientInput;
  FollowupActions?: InputMaybe<FollowUpActionCreateNestedManyWithoutFollowUpActionOfInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyCreateNestedOneWithoutClientsInput>;
  ListedInfo?: InputMaybe<ClientListedInfoCreateNestedManyWithoutListedInfoOfInput>;
  ProfessionalParties?: InputMaybe<ContactCreateNestedManyWithoutProfessionalPartyOfInput>;
  Referrers?: InputMaybe<ContactCreateNestedManyWithoutReferrerOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCreateWithoutListedInfoInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordCreateNestedManyWithoutClientInput>;
  ClientIndustry?: InputMaybe<ClientIndustryCreateNestedOneWithoutClientInput>;
  Contacts?: InputMaybe<ContactCreateNestedManyWithoutContactOfInput>;
  Creator: UserCreateNestedOneWithoutClientInput;
  FollowupActions?: InputMaybe<FollowUpActionCreateNestedManyWithoutFollowUpActionOfInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyCreateNestedOneWithoutClientsInput>;
  Industry?: InputMaybe<IndustryCreateNestedOneWithoutClientInput>;
  ProfessionalParties?: InputMaybe<ContactCreateNestedManyWithoutProfessionalPartyOfInput>;
  Referrers?: InputMaybe<ContactCreateNestedManyWithoutReferrerOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCreateWithoutProfessionalPartiesInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordCreateNestedManyWithoutClientInput>;
  ClientIndustry?: InputMaybe<ClientIndustryCreateNestedOneWithoutClientInput>;
  Contacts?: InputMaybe<ContactCreateNestedManyWithoutContactOfInput>;
  Creator: UserCreateNestedOneWithoutClientInput;
  FollowupActions?: InputMaybe<FollowUpActionCreateNestedManyWithoutFollowUpActionOfInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyCreateNestedOneWithoutClientsInput>;
  Industry?: InputMaybe<IndustryCreateNestedOneWithoutClientInput>;
  ListedInfo?: InputMaybe<ClientListedInfoCreateNestedManyWithoutListedInfoOfInput>;
  Referrers?: InputMaybe<ContactCreateNestedManyWithoutReferrerOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCreateWithoutReferrersInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordCreateNestedManyWithoutClientInput>;
  ClientIndustry?: InputMaybe<ClientIndustryCreateNestedOneWithoutClientInput>;
  Contacts?: InputMaybe<ContactCreateNestedManyWithoutContactOfInput>;
  Creator: UserCreateNestedOneWithoutClientInput;
  FollowupActions?: InputMaybe<FollowUpActionCreateNestedManyWithoutFollowUpActionOfInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyCreateNestedOneWithoutClientsInput>;
  Industry?: InputMaybe<IndustryCreateNestedOneWithoutClientInput>;
  ListedInfo?: InputMaybe<ClientListedInfoCreateNestedManyWithoutListedInfoOfInput>;
  ProfessionalParties?: InputMaybe<ContactCreateNestedManyWithoutProfessionalPartyOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientCreatebusinessLocationInput = {
  set: Array<Scalars["String"]["input"]>;
};

export type ClientCreateotherAddressInput = {
  set: Array<Scalars["String"]["input"]>;
};

export type ClientCreateserviceLineInput = {
  set: Array<ServiceLine>;
};

export type ClientGroupByOutputType = {
  _avg?: Maybe<ClientAvgAggregateOutputType>;
  _count?: Maybe<ClientCountAggregateOutputType>;
  _max?: Maybe<ClientMaxAggregateOutputType>;
  _min?: Maybe<ClientMinAggregateOutputType>;
  _sum?: Maybe<ClientSumAggregateOutputType>;
  auditor?: Maybe<Scalars["String"]["output"]>;
  background?: Maybe<Scalars["String"]["output"]>;
  businessLocation?: Maybe<Array<Scalars["String"]["output"]>>;
  chineseBackground?: Maybe<Scalars["String"]["output"]>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  chinesePostalAddress?: Maybe<Scalars["String"]["output"]>;
  chineseRegisteredAddress?: Maybe<Scalars["String"]["output"]>;
  clientIndustryId?: Maybe<Scalars["String"]["output"]>;
  conflictRemark?: Maybe<Scalars["String"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  createdBy: Scalars["String"]["output"];
  customerCode: Scalars["String"]["output"];
  financialReportingStandard: Scalars["String"]["output"];
  holdingCompanyId?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  industryId?: Maybe<Scalars["String"]["output"]>;
  isActive: Scalars["Boolean"]["output"];
  isConflict: Scalars["Boolean"]["output"];
  isRestricted: Scalars["Boolean"]["output"];
  isVerified: Scalars["Boolean"]["output"];
  name?: Maybe<Scalars["String"]["output"]>;
  otherAddress?: Maybe<Array<Scalars["String"]["output"]>>;
  postalAddress?: Maybe<Scalars["String"]["output"]>;
  registeredAddress?: Maybe<Scalars["String"]["output"]>;
  reportDate: Scalars["DateTime"]["output"];
  restrictedRemark?: Maybe<Scalars["String"]["output"]>;
  serviceLine?: Maybe<Array<ServiceLine>>;
  shortName?: Maybe<Scalars["String"]["output"]>;
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy: Scalars["String"]["output"];
  vatAddress: Scalars["String"]["output"];
  vatBankAccountNumber: Scalars["String"]["output"];
  vatBankName: Scalars["String"]["output"];
  vatBillNumber: Scalars["String"]["output"];
  vatPhoneNumber: Scalars["String"]["output"];
  vatValue: Scalars["Float"]["output"];
  website?: Maybe<Scalars["String"]["output"]>;
};

export type ClientIndustry = {
  Client: Array<Client>;
  _count: ClientIndustryCountOutputType;
  code: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
};

export type ClientIndustryClientArgs = {
  cursor?: InputMaybe<ClientWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientWhereInput>;
};

export type ClientIndustryCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  code: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  name: Scalars["Int"]["output"];
};

export type ClientIndustryCountOrderByAggregateInput = {
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type ClientIndustryCountOutputType = {
  Client: Scalars["Int"]["output"];
};

export type ClientIndustryCreateInput = {
  Client?: InputMaybe<ClientCreateNestedManyWithoutClientIndustryInput>;
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
};

export type ClientIndustryCreateManyInput = {
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
};

export type ClientIndustryCreateNestedOneWithoutClientInput = {
  connect?: InputMaybe<ClientIndustryWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ClientIndustryCreateOrConnectWithoutClientInput>;
  create?: InputMaybe<ClientIndustryCreateWithoutClientInput>;
};

export type ClientIndustryCreateOrConnectWithoutClientInput = {
  create: ClientIndustryCreateWithoutClientInput;
  where: ClientIndustryWhereUniqueInput;
};

export type ClientIndustryCreateWithoutClientInput = {
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
};

export type ClientIndustryGroupByOutputType = {
  _count?: Maybe<ClientIndustryCountAggregateOutputType>;
  _max?: Maybe<ClientIndustryMaxAggregateOutputType>;
  _min?: Maybe<ClientIndustryMinAggregateOutputType>;
  code: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
};

export type ClientIndustryMaxAggregateOutputType = {
  code?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
};

export type ClientIndustryMaxOrderByAggregateInput = {
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type ClientIndustryMinAggregateOutputType = {
  code?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
};

export type ClientIndustryMinOrderByAggregateInput = {
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type ClientIndustryNullableScalarRelationFilter = {
  is?: InputMaybe<ClientIndustryWhereInput>;
  isNot?: InputMaybe<ClientIndustryWhereInput>;
};

export type ClientIndustryOrderByWithAggregationInput = {
  _count?: InputMaybe<ClientIndustryCountOrderByAggregateInput>;
  _max?: InputMaybe<ClientIndustryMaxOrderByAggregateInput>;
  _min?: InputMaybe<ClientIndustryMinOrderByAggregateInput>;
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type ClientIndustryOrderByWithRelationInput = {
  Client?: InputMaybe<ClientOrderByRelationAggregateInput>;
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export enum ClientIndustryScalarFieldEnum {
  Code = "code",
  Id = "id",
  Name = "name",
}

export type ClientIndustryScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<ClientIndustryScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<ClientIndustryScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<ClientIndustryScalarWhereWithAggregatesInput>>;
  code?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  name?: InputMaybe<StringWithAggregatesFilter>;
};

export type ClientIndustryUncheckedCreateInput = {
  Client?: InputMaybe<ClientUncheckedCreateNestedManyWithoutClientIndustryInput>;
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
};

export type ClientIndustryUncheckedCreateWithoutClientInput = {
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
};

export type ClientIndustryUncheckedUpdateInput = {
  Client?: InputMaybe<ClientUncheckedUpdateManyWithoutClientIndustryNestedInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientIndustryUncheckedUpdateManyInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientIndustryUncheckedUpdateWithoutClientInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientIndustryUpdateInput = {
  Client?: InputMaybe<ClientUpdateManyWithoutClientIndustryNestedInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientIndustryUpdateManyMutationInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientIndustryUpdateOneWithoutClientNestedInput = {
  connect?: InputMaybe<ClientIndustryWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ClientIndustryCreateOrConnectWithoutClientInput>;
  create?: InputMaybe<ClientIndustryCreateWithoutClientInput>;
  delete?: InputMaybe<ClientIndustryWhereInput>;
  disconnect?: InputMaybe<ClientIndustryWhereInput>;
  update?: InputMaybe<ClientIndustryUpdateToOneWithWhereWithoutClientInput>;
  upsert?: InputMaybe<ClientIndustryUpsertWithoutClientInput>;
};

export type ClientIndustryUpdateToOneWithWhereWithoutClientInput = {
  data: ClientIndustryUpdateWithoutClientInput;
  where?: InputMaybe<ClientIndustryWhereInput>;
};

export type ClientIndustryUpdateWithoutClientInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientIndustryUpsertWithoutClientInput = {
  create: ClientIndustryCreateWithoutClientInput;
  update: ClientIndustryUpdateWithoutClientInput;
  where?: InputMaybe<ClientIndustryWhereInput>;
};

export type ClientIndustryWhereInput = {
  AND?: InputMaybe<Array<ClientIndustryWhereInput>>;
  Client?: InputMaybe<ClientListRelationFilter>;
  NOT?: InputMaybe<Array<ClientIndustryWhereInput>>;
  OR?: InputMaybe<Array<ClientIndustryWhereInput>>;
  code?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  name?: InputMaybe<StringFilter>;
};

export type ClientIndustryWhereUniqueInput = {
  AND?: InputMaybe<Array<ClientIndustryWhereInput>>;
  Client?: InputMaybe<ClientListRelationFilter>;
  NOT?: InputMaybe<Array<ClientIndustryWhereInput>>;
  OR?: InputMaybe<Array<ClientIndustryWhereInput>>;
  code?: InputMaybe<StringFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<StringFilter>;
};

export type ClientListRelationFilter = {
  every?: InputMaybe<ClientWhereInput>;
  none?: InputMaybe<ClientWhereInput>;
  some?: InputMaybe<ClientWhereInput>;
};

export type ClientListedInfo = {
  ListedInfoOf?: Maybe<Client>;
  clientId?: Maybe<Scalars["String"]["output"]>;
  code: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  stockExchange: Scalars["String"]["output"];
};

export type ClientListedInfoListedInfoOfArgs = {
  where?: InputMaybe<ClientWhereInput>;
};

export type ClientListedInfoCodeStockExchangeCompoundUniqueInput = {
  code: Scalars["String"]["input"];
  stockExchange: Scalars["String"]["input"];
};

export type ClientListedInfoCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  clientId: Scalars["Int"]["output"];
  code: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  stockExchange: Scalars["Int"]["output"];
};

export type ClientListedInfoCountOrderByAggregateInput = {
  clientId?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  stockExchange?: InputMaybe<SortOrder>;
};

export type ClientListedInfoCreateInput = {
  ListedInfoOf?: InputMaybe<ClientCreateNestedOneWithoutListedInfoInput>;
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  stockExchange: Scalars["String"]["input"];
};

export type ClientListedInfoCreateManyInput = {
  clientId?: InputMaybe<Scalars["String"]["input"]>;
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  stockExchange: Scalars["String"]["input"];
};

export type ClientListedInfoCreateManyListedInfoOfInput = {
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  stockExchange: Scalars["String"]["input"];
};

export type ClientListedInfoCreateManyListedInfoOfInputEnvelope = {
  data: Array<ClientListedInfoCreateManyListedInfoOfInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type ClientListedInfoCreateNestedManyWithoutListedInfoOfInput = {
  connect?: InputMaybe<Array<ClientListedInfoWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientListedInfoCreateOrConnectWithoutListedInfoOfInput>>;
  create?: InputMaybe<Array<ClientListedInfoCreateWithoutListedInfoOfInput>>;
  createMany?: InputMaybe<ClientListedInfoCreateManyListedInfoOfInputEnvelope>;
};

export type ClientListedInfoCreateOrConnectWithoutListedInfoOfInput = {
  create: ClientListedInfoCreateWithoutListedInfoOfInput;
  where: ClientListedInfoWhereUniqueInput;
};

export type ClientListedInfoCreateWithoutListedInfoOfInput = {
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  stockExchange: Scalars["String"]["input"];
};

export type ClientListedInfoGroupByOutputType = {
  _count?: Maybe<ClientListedInfoCountAggregateOutputType>;
  _max?: Maybe<ClientListedInfoMaxAggregateOutputType>;
  _min?: Maybe<ClientListedInfoMinAggregateOutputType>;
  clientId?: Maybe<Scalars["String"]["output"]>;
  code: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  stockExchange: Scalars["String"]["output"];
};

export type ClientListedInfoListRelationFilter = {
  every?: InputMaybe<ClientListedInfoWhereInput>;
  none?: InputMaybe<ClientListedInfoWhereInput>;
  some?: InputMaybe<ClientListedInfoWhereInput>;
};

export type ClientListedInfoMaxAggregateOutputType = {
  clientId?: Maybe<Scalars["String"]["output"]>;
  code?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  stockExchange?: Maybe<Scalars["String"]["output"]>;
};

export type ClientListedInfoMaxOrderByAggregateInput = {
  clientId?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  stockExchange?: InputMaybe<SortOrder>;
};

export type ClientListedInfoMinAggregateOutputType = {
  clientId?: Maybe<Scalars["String"]["output"]>;
  code?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  stockExchange?: Maybe<Scalars["String"]["output"]>;
};

export type ClientListedInfoMinOrderByAggregateInput = {
  clientId?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  stockExchange?: InputMaybe<SortOrder>;
};

export type ClientListedInfoOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type ClientListedInfoOrderByWithAggregationInput = {
  _count?: InputMaybe<ClientListedInfoCountOrderByAggregateInput>;
  _max?: InputMaybe<ClientListedInfoMaxOrderByAggregateInput>;
  _min?: InputMaybe<ClientListedInfoMinOrderByAggregateInput>;
  clientId?: InputMaybe<SortOrderInput>;
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  stockExchange?: InputMaybe<SortOrder>;
};

export type ClientListedInfoOrderByWithRelationInput = {
  ListedInfoOf?: InputMaybe<ClientOrderByWithRelationInput>;
  clientId?: InputMaybe<SortOrderInput>;
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  stockExchange?: InputMaybe<SortOrder>;
};

export enum ClientListedInfoScalarFieldEnum {
  ClientId = "clientId",
  Code = "code",
  Id = "id",
  StockExchange = "stockExchange",
}

export type ClientListedInfoScalarWhereInput = {
  AND?: InputMaybe<Array<ClientListedInfoScalarWhereInput>>;
  NOT?: InputMaybe<Array<ClientListedInfoScalarWhereInput>>;
  OR?: InputMaybe<Array<ClientListedInfoScalarWhereInput>>;
  clientId?: InputMaybe<StringNullableFilter>;
  code?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  stockExchange?: InputMaybe<StringFilter>;
};

export type ClientListedInfoScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<ClientListedInfoScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<ClientListedInfoScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<ClientListedInfoScalarWhereWithAggregatesInput>>;
  clientId?: InputMaybe<StringNullableWithAggregatesFilter>;
  code?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  stockExchange?: InputMaybe<StringWithAggregatesFilter>;
};

export type ClientListedInfoUncheckedCreateInput = {
  clientId?: InputMaybe<Scalars["String"]["input"]>;
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  stockExchange: Scalars["String"]["input"];
};

export type ClientListedInfoUncheckedCreateNestedManyWithoutListedInfoOfInput = {
  connect?: InputMaybe<Array<ClientListedInfoWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientListedInfoCreateOrConnectWithoutListedInfoOfInput>>;
  create?: InputMaybe<Array<ClientListedInfoCreateWithoutListedInfoOfInput>>;
  createMany?: InputMaybe<ClientListedInfoCreateManyListedInfoOfInputEnvelope>;
};

export type ClientListedInfoUncheckedCreateWithoutListedInfoOfInput = {
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  stockExchange: Scalars["String"]["input"];
};

export type ClientListedInfoUncheckedUpdateInput = {
  clientId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  stockExchange?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientListedInfoUncheckedUpdateManyInput = {
  clientId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  stockExchange?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientListedInfoUncheckedUpdateManyWithoutListedInfoOfInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  stockExchange?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientListedInfoUncheckedUpdateManyWithoutListedInfoOfNestedInput = {
  connect?: InputMaybe<Array<ClientListedInfoWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientListedInfoCreateOrConnectWithoutListedInfoOfInput>>;
  create?: InputMaybe<Array<ClientListedInfoCreateWithoutListedInfoOfInput>>;
  createMany?: InputMaybe<ClientListedInfoCreateManyListedInfoOfInputEnvelope>;
  delete?: InputMaybe<Array<ClientListedInfoWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ClientListedInfoScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ClientListedInfoWhereUniqueInput>>;
  set?: InputMaybe<Array<ClientListedInfoWhereUniqueInput>>;
  update?: InputMaybe<Array<ClientListedInfoUpdateWithWhereUniqueWithoutListedInfoOfInput>>;
  updateMany?: InputMaybe<Array<ClientListedInfoUpdateManyWithWhereWithoutListedInfoOfInput>>;
  upsert?: InputMaybe<Array<ClientListedInfoUpsertWithWhereUniqueWithoutListedInfoOfInput>>;
};

export type ClientListedInfoUncheckedUpdateWithoutListedInfoOfInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  stockExchange?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientListedInfoUpdateInput = {
  ListedInfoOf?: InputMaybe<ClientUpdateOneWithoutListedInfoNestedInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  stockExchange?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientListedInfoUpdateManyMutationInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  stockExchange?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientListedInfoUpdateManyWithWhereWithoutListedInfoOfInput = {
  data: ClientListedInfoUpdateManyMutationInput;
  where: ClientListedInfoScalarWhereInput;
};

export type ClientListedInfoUpdateManyWithoutListedInfoOfNestedInput = {
  connect?: InputMaybe<Array<ClientListedInfoWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientListedInfoCreateOrConnectWithoutListedInfoOfInput>>;
  create?: InputMaybe<Array<ClientListedInfoCreateWithoutListedInfoOfInput>>;
  createMany?: InputMaybe<ClientListedInfoCreateManyListedInfoOfInputEnvelope>;
  delete?: InputMaybe<Array<ClientListedInfoWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ClientListedInfoScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ClientListedInfoWhereUniqueInput>>;
  set?: InputMaybe<Array<ClientListedInfoWhereUniqueInput>>;
  update?: InputMaybe<Array<ClientListedInfoUpdateWithWhereUniqueWithoutListedInfoOfInput>>;
  updateMany?: InputMaybe<Array<ClientListedInfoUpdateManyWithWhereWithoutListedInfoOfInput>>;
  upsert?: InputMaybe<Array<ClientListedInfoUpsertWithWhereUniqueWithoutListedInfoOfInput>>;
};

export type ClientListedInfoUpdateWithWhereUniqueWithoutListedInfoOfInput = {
  data: ClientListedInfoUpdateWithoutListedInfoOfInput;
  where: ClientListedInfoWhereUniqueInput;
};

export type ClientListedInfoUpdateWithoutListedInfoOfInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  stockExchange?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ClientListedInfoUpsertWithWhereUniqueWithoutListedInfoOfInput = {
  create: ClientListedInfoCreateWithoutListedInfoOfInput;
  update: ClientListedInfoUpdateWithoutListedInfoOfInput;
  where: ClientListedInfoWhereUniqueInput;
};

export type ClientListedInfoWhereInput = {
  AND?: InputMaybe<Array<ClientListedInfoWhereInput>>;
  ListedInfoOf?: InputMaybe<ClientNullableScalarRelationFilter>;
  NOT?: InputMaybe<Array<ClientListedInfoWhereInput>>;
  OR?: InputMaybe<Array<ClientListedInfoWhereInput>>;
  clientId?: InputMaybe<StringNullableFilter>;
  code?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  stockExchange?: InputMaybe<StringFilter>;
};

export type ClientListedInfoWhereUniqueInput = {
  AND?: InputMaybe<Array<ClientListedInfoWhereInput>>;
  ListedInfoOf?: InputMaybe<ClientNullableScalarRelationFilter>;
  NOT?: InputMaybe<Array<ClientListedInfoWhereInput>>;
  OR?: InputMaybe<Array<ClientListedInfoWhereInput>>;
  clientId?: InputMaybe<StringNullableFilter>;
  code?: InputMaybe<StringFilter>;
  code_stockExchange?: InputMaybe<ClientListedInfoCodeStockExchangeCompoundUniqueInput>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  stockExchange?: InputMaybe<StringFilter>;
};

export type ClientMaxAggregateOutputType = {
  auditor?: Maybe<Scalars["String"]["output"]>;
  background?: Maybe<Scalars["String"]["output"]>;
  chineseBackground?: Maybe<Scalars["String"]["output"]>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  chinesePostalAddress?: Maybe<Scalars["String"]["output"]>;
  chineseRegisteredAddress?: Maybe<Scalars["String"]["output"]>;
  clientIndustryId?: Maybe<Scalars["String"]["output"]>;
  conflictRemark?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  createdBy?: Maybe<Scalars["String"]["output"]>;
  customerCode?: Maybe<Scalars["String"]["output"]>;
  financialReportingStandard?: Maybe<Scalars["String"]["output"]>;
  holdingCompanyId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  industryId?: Maybe<Scalars["String"]["output"]>;
  isActive?: Maybe<Scalars["Boolean"]["output"]>;
  isConflict?: Maybe<Scalars["Boolean"]["output"]>;
  isRestricted?: Maybe<Scalars["Boolean"]["output"]>;
  isVerified?: Maybe<Scalars["Boolean"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  postalAddress?: Maybe<Scalars["String"]["output"]>;
  registeredAddress?: Maybe<Scalars["String"]["output"]>;
  reportDate?: Maybe<Scalars["DateTime"]["output"]>;
  restrictedRemark?: Maybe<Scalars["String"]["output"]>;
  shortName?: Maybe<Scalars["String"]["output"]>;
  updatedAt?: Maybe<Scalars["DateTime"]["output"]>;
  updatedBy?: Maybe<Scalars["String"]["output"]>;
  vatAddress?: Maybe<Scalars["String"]["output"]>;
  vatBankAccountNumber?: Maybe<Scalars["String"]["output"]>;
  vatBankName?: Maybe<Scalars["String"]["output"]>;
  vatBillNumber?: Maybe<Scalars["String"]["output"]>;
  vatPhoneNumber?: Maybe<Scalars["String"]["output"]>;
  vatValue?: Maybe<Scalars["Float"]["output"]>;
  website?: Maybe<Scalars["String"]["output"]>;
};

export type ClientMaxOrderByAggregateInput = {
  auditor?: InputMaybe<SortOrder>;
  background?: InputMaybe<SortOrder>;
  chineseBackground?: InputMaybe<SortOrder>;
  chineseName?: InputMaybe<SortOrder>;
  chinesePostalAddress?: InputMaybe<SortOrder>;
  chineseRegisteredAddress?: InputMaybe<SortOrder>;
  clientIndustryId?: InputMaybe<SortOrder>;
  conflictRemark?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  customerCode?: InputMaybe<SortOrder>;
  financialReportingStandard?: InputMaybe<SortOrder>;
  holdingCompanyId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  industryId?: InputMaybe<SortOrder>;
  isActive?: InputMaybe<SortOrder>;
  isConflict?: InputMaybe<SortOrder>;
  isRestricted?: InputMaybe<SortOrder>;
  isVerified?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  postalAddress?: InputMaybe<SortOrder>;
  registeredAddress?: InputMaybe<SortOrder>;
  reportDate?: InputMaybe<SortOrder>;
  restrictedRemark?: InputMaybe<SortOrder>;
  shortName?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
  vatAddress?: InputMaybe<SortOrder>;
  vatBankAccountNumber?: InputMaybe<SortOrder>;
  vatBankName?: InputMaybe<SortOrder>;
  vatBillNumber?: InputMaybe<SortOrder>;
  vatPhoneNumber?: InputMaybe<SortOrder>;
  vatValue?: InputMaybe<SortOrder>;
  website?: InputMaybe<SortOrder>;
};

export type ClientMinAggregateOutputType = {
  auditor?: Maybe<Scalars["String"]["output"]>;
  background?: Maybe<Scalars["String"]["output"]>;
  chineseBackground?: Maybe<Scalars["String"]["output"]>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  chinesePostalAddress?: Maybe<Scalars["String"]["output"]>;
  chineseRegisteredAddress?: Maybe<Scalars["String"]["output"]>;
  clientIndustryId?: Maybe<Scalars["String"]["output"]>;
  conflictRemark?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  createdBy?: Maybe<Scalars["String"]["output"]>;
  customerCode?: Maybe<Scalars["String"]["output"]>;
  financialReportingStandard?: Maybe<Scalars["String"]["output"]>;
  holdingCompanyId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  industryId?: Maybe<Scalars["String"]["output"]>;
  isActive?: Maybe<Scalars["Boolean"]["output"]>;
  isConflict?: Maybe<Scalars["Boolean"]["output"]>;
  isRestricted?: Maybe<Scalars["Boolean"]["output"]>;
  isVerified?: Maybe<Scalars["Boolean"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  postalAddress?: Maybe<Scalars["String"]["output"]>;
  registeredAddress?: Maybe<Scalars["String"]["output"]>;
  reportDate?: Maybe<Scalars["DateTime"]["output"]>;
  restrictedRemark?: Maybe<Scalars["String"]["output"]>;
  shortName?: Maybe<Scalars["String"]["output"]>;
  updatedAt?: Maybe<Scalars["DateTime"]["output"]>;
  updatedBy?: Maybe<Scalars["String"]["output"]>;
  vatAddress?: Maybe<Scalars["String"]["output"]>;
  vatBankAccountNumber?: Maybe<Scalars["String"]["output"]>;
  vatBankName?: Maybe<Scalars["String"]["output"]>;
  vatBillNumber?: Maybe<Scalars["String"]["output"]>;
  vatPhoneNumber?: Maybe<Scalars["String"]["output"]>;
  vatValue?: Maybe<Scalars["Float"]["output"]>;
  website?: Maybe<Scalars["String"]["output"]>;
};

export type ClientMinOrderByAggregateInput = {
  auditor?: InputMaybe<SortOrder>;
  background?: InputMaybe<SortOrder>;
  chineseBackground?: InputMaybe<SortOrder>;
  chineseName?: InputMaybe<SortOrder>;
  chinesePostalAddress?: InputMaybe<SortOrder>;
  chineseRegisteredAddress?: InputMaybe<SortOrder>;
  clientIndustryId?: InputMaybe<SortOrder>;
  conflictRemark?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  customerCode?: InputMaybe<SortOrder>;
  financialReportingStandard?: InputMaybe<SortOrder>;
  holdingCompanyId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  industryId?: InputMaybe<SortOrder>;
  isActive?: InputMaybe<SortOrder>;
  isConflict?: InputMaybe<SortOrder>;
  isRestricted?: InputMaybe<SortOrder>;
  isVerified?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  postalAddress?: InputMaybe<SortOrder>;
  registeredAddress?: InputMaybe<SortOrder>;
  reportDate?: InputMaybe<SortOrder>;
  restrictedRemark?: InputMaybe<SortOrder>;
  shortName?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
  vatAddress?: InputMaybe<SortOrder>;
  vatBankAccountNumber?: InputMaybe<SortOrder>;
  vatBankName?: InputMaybe<SortOrder>;
  vatBillNumber?: InputMaybe<SortOrder>;
  vatPhoneNumber?: InputMaybe<SortOrder>;
  vatValue?: InputMaybe<SortOrder>;
  website?: InputMaybe<SortOrder>;
};

export type ClientNullableScalarRelationFilter = {
  is?: InputMaybe<ClientWhereInput>;
  isNot?: InputMaybe<ClientWhereInput>;
};

export type ClientOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type ClientOrderByWithAggregationInput = {
  _avg?: InputMaybe<ClientAvgOrderByAggregateInput>;
  _count?: InputMaybe<ClientCountOrderByAggregateInput>;
  _max?: InputMaybe<ClientMaxOrderByAggregateInput>;
  _min?: InputMaybe<ClientMinOrderByAggregateInput>;
  _sum?: InputMaybe<ClientSumOrderByAggregateInput>;
  auditor?: InputMaybe<SortOrderInput>;
  background?: InputMaybe<SortOrderInput>;
  businessLocation?: InputMaybe<SortOrder>;
  chineseBackground?: InputMaybe<SortOrderInput>;
  chineseName?: InputMaybe<SortOrderInput>;
  chinesePostalAddress?: InputMaybe<SortOrderInput>;
  chineseRegisteredAddress?: InputMaybe<SortOrderInput>;
  clientIndustryId?: InputMaybe<SortOrderInput>;
  conflictRemark?: InputMaybe<SortOrderInput>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  customerCode?: InputMaybe<SortOrder>;
  financialReportingStandard?: InputMaybe<SortOrder>;
  holdingCompanyId?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  industryId?: InputMaybe<SortOrderInput>;
  isActive?: InputMaybe<SortOrder>;
  isConflict?: InputMaybe<SortOrder>;
  isRestricted?: InputMaybe<SortOrder>;
  isVerified?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrderInput>;
  otherAddress?: InputMaybe<SortOrder>;
  postalAddress?: InputMaybe<SortOrderInput>;
  registeredAddress?: InputMaybe<SortOrderInput>;
  reportDate?: InputMaybe<SortOrder>;
  restrictedRemark?: InputMaybe<SortOrderInput>;
  serviceLine?: InputMaybe<SortOrder>;
  shortName?: InputMaybe<SortOrderInput>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
  vatAddress?: InputMaybe<SortOrder>;
  vatBankAccountNumber?: InputMaybe<SortOrder>;
  vatBankName?: InputMaybe<SortOrder>;
  vatBillNumber?: InputMaybe<SortOrder>;
  vatPhoneNumber?: InputMaybe<SortOrder>;
  vatValue?: InputMaybe<SortOrder>;
  website?: InputMaybe<SortOrderInput>;
};

export type ClientOrderByWithRelationInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordOrderByRelationAggregateInput>;
  ClientIndustry?: InputMaybe<ClientIndustryOrderByWithRelationInput>;
  Contacts?: InputMaybe<ContactOrderByRelationAggregateInput>;
  Creator?: InputMaybe<UserOrderByWithRelationInput>;
  FollowupActions?: InputMaybe<FollowUpActionOrderByRelationAggregateInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyOrderByWithRelationInput>;
  Industry?: InputMaybe<IndustryOrderByWithRelationInput>;
  ListedInfo?: InputMaybe<ClientListedInfoOrderByRelationAggregateInput>;
  ProfessionalParties?: InputMaybe<ContactOrderByRelationAggregateInput>;
  Referrers?: InputMaybe<ContactOrderByRelationAggregateInput>;
  auditor?: InputMaybe<SortOrderInput>;
  background?: InputMaybe<SortOrderInput>;
  businessLocation?: InputMaybe<SortOrder>;
  chineseBackground?: InputMaybe<SortOrderInput>;
  chineseName?: InputMaybe<SortOrderInput>;
  chinesePostalAddress?: InputMaybe<SortOrderInput>;
  chineseRegisteredAddress?: InputMaybe<SortOrderInput>;
  clientIndustryId?: InputMaybe<SortOrderInput>;
  conflictRemark?: InputMaybe<SortOrderInput>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  customerCode?: InputMaybe<SortOrder>;
  financialReportingStandard?: InputMaybe<SortOrder>;
  holdingCompanyId?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  industryId?: InputMaybe<SortOrderInput>;
  isActive?: InputMaybe<SortOrder>;
  isConflict?: InputMaybe<SortOrder>;
  isRestricted?: InputMaybe<SortOrder>;
  isVerified?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrderInput>;
  otherAddress?: InputMaybe<SortOrder>;
  postalAddress?: InputMaybe<SortOrderInput>;
  registeredAddress?: InputMaybe<SortOrderInput>;
  reportDate?: InputMaybe<SortOrder>;
  restrictedRemark?: InputMaybe<SortOrderInput>;
  serviceLine?: InputMaybe<SortOrder>;
  shortName?: InputMaybe<SortOrderInput>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
  vatAddress?: InputMaybe<SortOrder>;
  vatBankAccountNumber?: InputMaybe<SortOrder>;
  vatBankName?: InputMaybe<SortOrder>;
  vatBillNumber?: InputMaybe<SortOrder>;
  vatPhoneNumber?: InputMaybe<SortOrder>;
  vatValue?: InputMaybe<SortOrder>;
  website?: InputMaybe<SortOrderInput>;
};

export enum ClientScalarFieldEnum {
  Auditor = "auditor",
  Background = "background",
  BusinessLocation = "businessLocation",
  ChineseBackground = "chineseBackground",
  ChineseName = "chineseName",
  ChinesePostalAddress = "chinesePostalAddress",
  ChineseRegisteredAddress = "chineseRegisteredAddress",
  ClientIndustryId = "clientIndustryId",
  ConflictRemark = "conflictRemark",
  CreatedAt = "createdAt",
  CreatedBy = "createdBy",
  CustomerCode = "customerCode",
  FinancialReportingStandard = "financialReportingStandard",
  HoldingCompanyId = "holdingCompanyId",
  Id = "id",
  IndustryId = "industryId",
  IsActive = "isActive",
  IsConflict = "isConflict",
  IsRestricted = "isRestricted",
  IsVerified = "isVerified",
  Name = "name",
  OtherAddress = "otherAddress",
  PostalAddress = "postalAddress",
  RegisteredAddress = "registeredAddress",
  ReportDate = "reportDate",
  RestrictedRemark = "restrictedRemark",
  ServiceLine = "serviceLine",
  ShortName = "shortName",
  UpdatedAt = "updatedAt",
  UpdatedBy = "updatedBy",
  VatAddress = "vatAddress",
  VatBankAccountNumber = "vatBankAccountNumber",
  VatBankName = "vatBankName",
  VatBillNumber = "vatBillNumber",
  VatPhoneNumber = "vatPhoneNumber",
  VatValue = "vatValue",
  Website = "website",
}

export type ClientScalarRelationFilter = {
  is?: InputMaybe<ClientWhereInput>;
  isNot?: InputMaybe<ClientWhereInput>;
};

export type ClientScalarWhereInput = {
  AND?: InputMaybe<Array<ClientScalarWhereInput>>;
  NOT?: InputMaybe<Array<ClientScalarWhereInput>>;
  OR?: InputMaybe<Array<ClientScalarWhereInput>>;
  auditor?: InputMaybe<StringNullableFilter>;
  background?: InputMaybe<StringNullableFilter>;
  businessLocation?: InputMaybe<StringNullableListFilter>;
  chineseBackground?: InputMaybe<StringNullableFilter>;
  chineseName?: InputMaybe<StringNullableFilter>;
  chinesePostalAddress?: InputMaybe<StringNullableFilter>;
  chineseRegisteredAddress?: InputMaybe<StringNullableFilter>;
  clientIndustryId?: InputMaybe<StringNullableFilter>;
  conflictRemark?: InputMaybe<StringNullableFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  createdBy?: InputMaybe<StringFilter>;
  customerCode?: InputMaybe<StringFilter>;
  financialReportingStandard?: InputMaybe<StringFilter>;
  holdingCompanyId?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<StringFilter>;
  industryId?: InputMaybe<StringNullableFilter>;
  isActive?: InputMaybe<BoolFilter>;
  isConflict?: InputMaybe<BoolFilter>;
  isRestricted?: InputMaybe<BoolFilter>;
  isVerified?: InputMaybe<BoolFilter>;
  name?: InputMaybe<StringNullableFilter>;
  otherAddress?: InputMaybe<StringNullableListFilter>;
  postalAddress?: InputMaybe<StringNullableFilter>;
  registeredAddress?: InputMaybe<StringNullableFilter>;
  reportDate?: InputMaybe<DateTimeFilter>;
  restrictedRemark?: InputMaybe<StringNullableFilter>;
  serviceLine?: InputMaybe<EnumServiceLineNullableListFilter>;
  shortName?: InputMaybe<StringNullableFilter>;
  updatedAt?: InputMaybe<DateTimeFilter>;
  updatedBy?: InputMaybe<StringFilter>;
  vatAddress?: InputMaybe<StringFilter>;
  vatBankAccountNumber?: InputMaybe<StringFilter>;
  vatBankName?: InputMaybe<StringFilter>;
  vatBillNumber?: InputMaybe<StringFilter>;
  vatPhoneNumber?: InputMaybe<StringFilter>;
  vatValue?: InputMaybe<FloatFilter>;
  website?: InputMaybe<StringNullableFilter>;
};

export type ClientScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<ClientScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<ClientScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<ClientScalarWhereWithAggregatesInput>>;
  auditor?: InputMaybe<StringNullableWithAggregatesFilter>;
  background?: InputMaybe<StringNullableWithAggregatesFilter>;
  businessLocation?: InputMaybe<StringNullableListFilter>;
  chineseBackground?: InputMaybe<StringNullableWithAggregatesFilter>;
  chineseName?: InputMaybe<StringNullableWithAggregatesFilter>;
  chinesePostalAddress?: InputMaybe<StringNullableWithAggregatesFilter>;
  chineseRegisteredAddress?: InputMaybe<StringNullableWithAggregatesFilter>;
  clientIndustryId?: InputMaybe<StringNullableWithAggregatesFilter>;
  conflictRemark?: InputMaybe<StringNullableWithAggregatesFilter>;
  createdAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  createdBy?: InputMaybe<StringWithAggregatesFilter>;
  customerCode?: InputMaybe<StringWithAggregatesFilter>;
  financialReportingStandard?: InputMaybe<StringWithAggregatesFilter>;
  holdingCompanyId?: InputMaybe<StringNullableWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  industryId?: InputMaybe<StringNullableWithAggregatesFilter>;
  isActive?: InputMaybe<BoolWithAggregatesFilter>;
  isConflict?: InputMaybe<BoolWithAggregatesFilter>;
  isRestricted?: InputMaybe<BoolWithAggregatesFilter>;
  isVerified?: InputMaybe<BoolWithAggregatesFilter>;
  name?: InputMaybe<StringNullableWithAggregatesFilter>;
  otherAddress?: InputMaybe<StringNullableListFilter>;
  postalAddress?: InputMaybe<StringNullableWithAggregatesFilter>;
  registeredAddress?: InputMaybe<StringNullableWithAggregatesFilter>;
  reportDate?: InputMaybe<DateTimeWithAggregatesFilter>;
  restrictedRemark?: InputMaybe<StringNullableWithAggregatesFilter>;
  serviceLine?: InputMaybe<EnumServiceLineNullableListFilter>;
  shortName?: InputMaybe<StringNullableWithAggregatesFilter>;
  updatedAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  updatedBy?: InputMaybe<StringWithAggregatesFilter>;
  vatAddress?: InputMaybe<StringWithAggregatesFilter>;
  vatBankAccountNumber?: InputMaybe<StringWithAggregatesFilter>;
  vatBankName?: InputMaybe<StringWithAggregatesFilter>;
  vatBillNumber?: InputMaybe<StringWithAggregatesFilter>;
  vatPhoneNumber?: InputMaybe<StringWithAggregatesFilter>;
  vatValue?: InputMaybe<FloatWithAggregatesFilter>;
  website?: InputMaybe<StringNullableWithAggregatesFilter>;
};

export type ClientSumAggregateOutputType = {
  vatValue?: Maybe<Scalars["Float"]["output"]>;
};

export type ClientSumOrderByAggregateInput = {
  vatValue?: InputMaybe<SortOrder>;
};

export type ClientTableData = {
  CheckRecords?: Maybe<Array<Maybe<ClientCheckRecord>>>;
  Creator?: Maybe<User>;
  ListedInfo: Array<Maybe<ClientTableListedInfo>>;
  businessLocation?: Maybe<Array<Scalars["String"]["output"]>>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  clientIndustryId?: Maybe<Scalars["String"]["output"]>;
  customerCode: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  isConflict?: Maybe<Scalars["Boolean"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  reportDate: Scalars["DateTime"]["output"];
  serviceLine: Array<ServiceLine>;
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy: Scalars["String"]["output"];
};

export type ClientTableListedInfo = {
  code?: Maybe<Scalars["String"]["output"]>;
  stockExchange?: Maybe<Scalars["String"]["output"]>;
};

export type ClientUncheckedCreateInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUncheckedCreateNestedManyWithoutClientInput>;
  Contacts?: InputMaybe<ContactUncheckedCreateNestedManyWithoutContactOfInput>;
  FollowupActions?: InputMaybe<FollowUpActionUncheckedCreateNestedManyWithoutFollowUpActionOfInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUncheckedCreateNestedManyWithoutListedInfoOfInput>;
  ProfessionalParties?: InputMaybe<ContactUncheckedCreateNestedManyWithoutProfessionalPartyOfInput>;
  Referrers?: InputMaybe<ContactUncheckedCreateNestedManyWithoutReferrerOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  clientIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  holdingCompanyId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  industryId?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientUncheckedCreateNestedManyWithoutClientIndustryInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutClientIndustryInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutClientIndustryInput>>;
  createMany?: InputMaybe<ClientCreateManyClientIndustryInputEnvelope>;
};

export type ClientUncheckedCreateNestedManyWithoutContactsInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutContactsInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutContactsInput>>;
};

export type ClientUncheckedCreateNestedManyWithoutCreatorInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutCreatorInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutCreatorInput>>;
  createMany?: InputMaybe<ClientCreateManyCreatorInputEnvelope>;
};

export type ClientUncheckedCreateNestedManyWithoutHoldingCompanyInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutHoldingCompanyInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutHoldingCompanyInput>>;
  createMany?: InputMaybe<ClientCreateManyHoldingCompanyInputEnvelope>;
};

export type ClientUncheckedCreateNestedManyWithoutIndustryInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutIndustryInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutIndustryInput>>;
  createMany?: InputMaybe<ClientCreateManyIndustryInputEnvelope>;
};

export type ClientUncheckedCreateNestedManyWithoutProfessionalPartiesInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutProfessionalPartiesInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutProfessionalPartiesInput>>;
};

export type ClientUncheckedCreateNestedManyWithoutReferrersInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutReferrersInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutReferrersInput>>;
};

export type ClientUncheckedCreateWithoutCheckRecordsInput = {
  Contacts?: InputMaybe<ContactUncheckedCreateNestedManyWithoutContactOfInput>;
  FollowupActions?: InputMaybe<FollowUpActionUncheckedCreateNestedManyWithoutFollowUpActionOfInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUncheckedCreateNestedManyWithoutListedInfoOfInput>;
  ProfessionalParties?: InputMaybe<ContactUncheckedCreateNestedManyWithoutProfessionalPartyOfInput>;
  Referrers?: InputMaybe<ContactUncheckedCreateNestedManyWithoutReferrerOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  clientIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  holdingCompanyId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  industryId?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientUncheckedCreateWithoutClientIndustryInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUncheckedCreateNestedManyWithoutClientInput>;
  Contacts?: InputMaybe<ContactUncheckedCreateNestedManyWithoutContactOfInput>;
  FollowupActions?: InputMaybe<FollowUpActionUncheckedCreateNestedManyWithoutFollowUpActionOfInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUncheckedCreateNestedManyWithoutListedInfoOfInput>;
  ProfessionalParties?: InputMaybe<ContactUncheckedCreateNestedManyWithoutProfessionalPartyOfInput>;
  Referrers?: InputMaybe<ContactUncheckedCreateNestedManyWithoutReferrerOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  holdingCompanyId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  industryId?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientUncheckedCreateWithoutContactsInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUncheckedCreateNestedManyWithoutClientInput>;
  FollowupActions?: InputMaybe<FollowUpActionUncheckedCreateNestedManyWithoutFollowUpActionOfInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUncheckedCreateNestedManyWithoutListedInfoOfInput>;
  ProfessionalParties?: InputMaybe<ContactUncheckedCreateNestedManyWithoutProfessionalPartyOfInput>;
  Referrers?: InputMaybe<ContactUncheckedCreateNestedManyWithoutReferrerOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  clientIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  holdingCompanyId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  industryId?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientUncheckedCreateWithoutCreatorInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUncheckedCreateNestedManyWithoutClientInput>;
  Contacts?: InputMaybe<ContactUncheckedCreateNestedManyWithoutContactOfInput>;
  FollowupActions?: InputMaybe<FollowUpActionUncheckedCreateNestedManyWithoutFollowUpActionOfInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUncheckedCreateNestedManyWithoutListedInfoOfInput>;
  ProfessionalParties?: InputMaybe<ContactUncheckedCreateNestedManyWithoutProfessionalPartyOfInput>;
  Referrers?: InputMaybe<ContactUncheckedCreateNestedManyWithoutReferrerOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  clientIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  holdingCompanyId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  industryId?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientUncheckedCreateWithoutFollowupActionsInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUncheckedCreateNestedManyWithoutClientInput>;
  Contacts?: InputMaybe<ContactUncheckedCreateNestedManyWithoutContactOfInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUncheckedCreateNestedManyWithoutListedInfoOfInput>;
  ProfessionalParties?: InputMaybe<ContactUncheckedCreateNestedManyWithoutProfessionalPartyOfInput>;
  Referrers?: InputMaybe<ContactUncheckedCreateNestedManyWithoutReferrerOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  clientIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  holdingCompanyId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  industryId?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientUncheckedCreateWithoutHoldingCompanyInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUncheckedCreateNestedManyWithoutClientInput>;
  Contacts?: InputMaybe<ContactUncheckedCreateNestedManyWithoutContactOfInput>;
  FollowupActions?: InputMaybe<FollowUpActionUncheckedCreateNestedManyWithoutFollowUpActionOfInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUncheckedCreateNestedManyWithoutListedInfoOfInput>;
  ProfessionalParties?: InputMaybe<ContactUncheckedCreateNestedManyWithoutProfessionalPartyOfInput>;
  Referrers?: InputMaybe<ContactUncheckedCreateNestedManyWithoutReferrerOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  clientIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  industryId?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientUncheckedCreateWithoutIndustryInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUncheckedCreateNestedManyWithoutClientInput>;
  Contacts?: InputMaybe<ContactUncheckedCreateNestedManyWithoutContactOfInput>;
  FollowupActions?: InputMaybe<FollowUpActionUncheckedCreateNestedManyWithoutFollowUpActionOfInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUncheckedCreateNestedManyWithoutListedInfoOfInput>;
  ProfessionalParties?: InputMaybe<ContactUncheckedCreateNestedManyWithoutProfessionalPartyOfInput>;
  Referrers?: InputMaybe<ContactUncheckedCreateNestedManyWithoutReferrerOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  clientIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  holdingCompanyId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientUncheckedCreateWithoutListedInfoInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUncheckedCreateNestedManyWithoutClientInput>;
  Contacts?: InputMaybe<ContactUncheckedCreateNestedManyWithoutContactOfInput>;
  FollowupActions?: InputMaybe<FollowUpActionUncheckedCreateNestedManyWithoutFollowUpActionOfInput>;
  ProfessionalParties?: InputMaybe<ContactUncheckedCreateNestedManyWithoutProfessionalPartyOfInput>;
  Referrers?: InputMaybe<ContactUncheckedCreateNestedManyWithoutReferrerOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  clientIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  holdingCompanyId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  industryId?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientUncheckedCreateWithoutProfessionalPartiesInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUncheckedCreateNestedManyWithoutClientInput>;
  Contacts?: InputMaybe<ContactUncheckedCreateNestedManyWithoutContactOfInput>;
  FollowupActions?: InputMaybe<FollowUpActionUncheckedCreateNestedManyWithoutFollowUpActionOfInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUncheckedCreateNestedManyWithoutListedInfoOfInput>;
  Referrers?: InputMaybe<ContactUncheckedCreateNestedManyWithoutReferrerOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  clientIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  holdingCompanyId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  industryId?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientUncheckedCreateWithoutReferrersInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUncheckedCreateNestedManyWithoutClientInput>;
  Contacts?: InputMaybe<ContactUncheckedCreateNestedManyWithoutContactOfInput>;
  FollowupActions?: InputMaybe<FollowUpActionUncheckedCreateNestedManyWithoutFollowUpActionOfInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUncheckedCreateNestedManyWithoutListedInfoOfInput>;
  ProfessionalParties?: InputMaybe<ContactUncheckedCreateNestedManyWithoutProfessionalPartyOfInput>;
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  clientIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  customerCode: Scalars["String"]["input"];
  financialReportingStandard: Scalars["String"]["input"];
  holdingCompanyId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  industryId?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate: Scalars["DateTime"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type ClientUncheckedUpdateInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUncheckedUpdateManyWithoutClientNestedInput>;
  Contacts?: InputMaybe<ContactUncheckedUpdateManyWithoutContactOfNestedInput>;
  FollowupActions?: InputMaybe<FollowUpActionUncheckedUpdateManyWithoutFollowUpActionOfNestedInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUncheckedUpdateManyWithoutListedInfoOfNestedInput>;
  ProfessionalParties?: InputMaybe<ContactUncheckedUpdateManyWithoutProfessionalPartyOfNestedInput>;
  Referrers?: InputMaybe<ContactUncheckedUpdateManyWithoutReferrerOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  industryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUncheckedUpdateManyInput = {
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  industryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUncheckedUpdateManyWithoutClientIndustryInput = {
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  industryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUncheckedUpdateManyWithoutClientIndustryNestedInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutClientIndustryInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutClientIndustryInput>>;
  createMany?: InputMaybe<ClientCreateManyClientIndustryInputEnvelope>;
  delete?: InputMaybe<Array<ClientWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ClientScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  set?: InputMaybe<Array<ClientWhereUniqueInput>>;
  update?: InputMaybe<Array<ClientUpdateWithWhereUniqueWithoutClientIndustryInput>>;
  updateMany?: InputMaybe<Array<ClientUpdateManyWithWhereWithoutClientIndustryInput>>;
  upsert?: InputMaybe<Array<ClientUpsertWithWhereUniqueWithoutClientIndustryInput>>;
};

export type ClientUncheckedUpdateManyWithoutContactsInput = {
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  industryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUncheckedUpdateManyWithoutContactsNestedInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutContactsInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutContactsInput>>;
  delete?: InputMaybe<Array<ClientWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ClientScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  set?: InputMaybe<Array<ClientWhereUniqueInput>>;
  update?: InputMaybe<Array<ClientUpdateWithWhereUniqueWithoutContactsInput>>;
  updateMany?: InputMaybe<Array<ClientUpdateManyWithWhereWithoutContactsInput>>;
  upsert?: InputMaybe<Array<ClientUpsertWithWhereUniqueWithoutContactsInput>>;
};

export type ClientUncheckedUpdateManyWithoutCreatorInput = {
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  industryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUncheckedUpdateManyWithoutCreatorNestedInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutCreatorInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutCreatorInput>>;
  createMany?: InputMaybe<ClientCreateManyCreatorInputEnvelope>;
  delete?: InputMaybe<Array<ClientWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ClientScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  set?: InputMaybe<Array<ClientWhereUniqueInput>>;
  update?: InputMaybe<Array<ClientUpdateWithWhereUniqueWithoutCreatorInput>>;
  updateMany?: InputMaybe<Array<ClientUpdateManyWithWhereWithoutCreatorInput>>;
  upsert?: InputMaybe<Array<ClientUpsertWithWhereUniqueWithoutCreatorInput>>;
};

export type ClientUncheckedUpdateManyWithoutHoldingCompanyInput = {
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  industryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUncheckedUpdateManyWithoutHoldingCompanyNestedInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutHoldingCompanyInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutHoldingCompanyInput>>;
  createMany?: InputMaybe<ClientCreateManyHoldingCompanyInputEnvelope>;
  delete?: InputMaybe<Array<ClientWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ClientScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  set?: InputMaybe<Array<ClientWhereUniqueInput>>;
  update?: InputMaybe<Array<ClientUpdateWithWhereUniqueWithoutHoldingCompanyInput>>;
  updateMany?: InputMaybe<Array<ClientUpdateManyWithWhereWithoutHoldingCompanyInput>>;
  upsert?: InputMaybe<Array<ClientUpsertWithWhereUniqueWithoutHoldingCompanyInput>>;
};

export type ClientUncheckedUpdateManyWithoutIndustryInput = {
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUncheckedUpdateManyWithoutIndustryNestedInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutIndustryInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutIndustryInput>>;
  createMany?: InputMaybe<ClientCreateManyIndustryInputEnvelope>;
  delete?: InputMaybe<Array<ClientWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ClientScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  set?: InputMaybe<Array<ClientWhereUniqueInput>>;
  update?: InputMaybe<Array<ClientUpdateWithWhereUniqueWithoutIndustryInput>>;
  updateMany?: InputMaybe<Array<ClientUpdateManyWithWhereWithoutIndustryInput>>;
  upsert?: InputMaybe<Array<ClientUpsertWithWhereUniqueWithoutIndustryInput>>;
};

export type ClientUncheckedUpdateManyWithoutProfessionalPartiesInput = {
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  industryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUncheckedUpdateManyWithoutProfessionalPartiesNestedInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutProfessionalPartiesInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutProfessionalPartiesInput>>;
  delete?: InputMaybe<Array<ClientWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ClientScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  set?: InputMaybe<Array<ClientWhereUniqueInput>>;
  update?: InputMaybe<Array<ClientUpdateWithWhereUniqueWithoutProfessionalPartiesInput>>;
  updateMany?: InputMaybe<Array<ClientUpdateManyWithWhereWithoutProfessionalPartiesInput>>;
  upsert?: InputMaybe<Array<ClientUpsertWithWhereUniqueWithoutProfessionalPartiesInput>>;
};

export type ClientUncheckedUpdateManyWithoutReferrersInput = {
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  industryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUncheckedUpdateManyWithoutReferrersNestedInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutReferrersInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutReferrersInput>>;
  delete?: InputMaybe<Array<ClientWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ClientScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  set?: InputMaybe<Array<ClientWhereUniqueInput>>;
  update?: InputMaybe<Array<ClientUpdateWithWhereUniqueWithoutReferrersInput>>;
  updateMany?: InputMaybe<Array<ClientUpdateManyWithWhereWithoutReferrersInput>>;
  upsert?: InputMaybe<Array<ClientUpsertWithWhereUniqueWithoutReferrersInput>>;
};

export type ClientUncheckedUpdateWithoutCheckRecordsInput = {
  Contacts?: InputMaybe<ContactUncheckedUpdateManyWithoutContactOfNestedInput>;
  FollowupActions?: InputMaybe<FollowUpActionUncheckedUpdateManyWithoutFollowUpActionOfNestedInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUncheckedUpdateManyWithoutListedInfoOfNestedInput>;
  ProfessionalParties?: InputMaybe<ContactUncheckedUpdateManyWithoutProfessionalPartyOfNestedInput>;
  Referrers?: InputMaybe<ContactUncheckedUpdateManyWithoutReferrerOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  industryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUncheckedUpdateWithoutClientIndustryInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUncheckedUpdateManyWithoutClientNestedInput>;
  Contacts?: InputMaybe<ContactUncheckedUpdateManyWithoutContactOfNestedInput>;
  FollowupActions?: InputMaybe<FollowUpActionUncheckedUpdateManyWithoutFollowUpActionOfNestedInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUncheckedUpdateManyWithoutListedInfoOfNestedInput>;
  ProfessionalParties?: InputMaybe<ContactUncheckedUpdateManyWithoutProfessionalPartyOfNestedInput>;
  Referrers?: InputMaybe<ContactUncheckedUpdateManyWithoutReferrerOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  industryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUncheckedUpdateWithoutContactsInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUncheckedUpdateManyWithoutClientNestedInput>;
  FollowupActions?: InputMaybe<FollowUpActionUncheckedUpdateManyWithoutFollowUpActionOfNestedInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUncheckedUpdateManyWithoutListedInfoOfNestedInput>;
  ProfessionalParties?: InputMaybe<ContactUncheckedUpdateManyWithoutProfessionalPartyOfNestedInput>;
  Referrers?: InputMaybe<ContactUncheckedUpdateManyWithoutReferrerOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  industryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUncheckedUpdateWithoutCreatorInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUncheckedUpdateManyWithoutClientNestedInput>;
  Contacts?: InputMaybe<ContactUncheckedUpdateManyWithoutContactOfNestedInput>;
  FollowupActions?: InputMaybe<FollowUpActionUncheckedUpdateManyWithoutFollowUpActionOfNestedInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUncheckedUpdateManyWithoutListedInfoOfNestedInput>;
  ProfessionalParties?: InputMaybe<ContactUncheckedUpdateManyWithoutProfessionalPartyOfNestedInput>;
  Referrers?: InputMaybe<ContactUncheckedUpdateManyWithoutReferrerOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  industryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUncheckedUpdateWithoutFollowupActionsInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUncheckedUpdateManyWithoutClientNestedInput>;
  Contacts?: InputMaybe<ContactUncheckedUpdateManyWithoutContactOfNestedInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUncheckedUpdateManyWithoutListedInfoOfNestedInput>;
  ProfessionalParties?: InputMaybe<ContactUncheckedUpdateManyWithoutProfessionalPartyOfNestedInput>;
  Referrers?: InputMaybe<ContactUncheckedUpdateManyWithoutReferrerOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  industryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUncheckedUpdateWithoutHoldingCompanyInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUncheckedUpdateManyWithoutClientNestedInput>;
  Contacts?: InputMaybe<ContactUncheckedUpdateManyWithoutContactOfNestedInput>;
  FollowupActions?: InputMaybe<FollowUpActionUncheckedUpdateManyWithoutFollowUpActionOfNestedInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUncheckedUpdateManyWithoutListedInfoOfNestedInput>;
  ProfessionalParties?: InputMaybe<ContactUncheckedUpdateManyWithoutProfessionalPartyOfNestedInput>;
  Referrers?: InputMaybe<ContactUncheckedUpdateManyWithoutReferrerOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  industryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUncheckedUpdateWithoutIndustryInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUncheckedUpdateManyWithoutClientNestedInput>;
  Contacts?: InputMaybe<ContactUncheckedUpdateManyWithoutContactOfNestedInput>;
  FollowupActions?: InputMaybe<FollowUpActionUncheckedUpdateManyWithoutFollowUpActionOfNestedInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUncheckedUpdateManyWithoutListedInfoOfNestedInput>;
  ProfessionalParties?: InputMaybe<ContactUncheckedUpdateManyWithoutProfessionalPartyOfNestedInput>;
  Referrers?: InputMaybe<ContactUncheckedUpdateManyWithoutReferrerOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUncheckedUpdateWithoutListedInfoInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUncheckedUpdateManyWithoutClientNestedInput>;
  Contacts?: InputMaybe<ContactUncheckedUpdateManyWithoutContactOfNestedInput>;
  FollowupActions?: InputMaybe<FollowUpActionUncheckedUpdateManyWithoutFollowUpActionOfNestedInput>;
  ProfessionalParties?: InputMaybe<ContactUncheckedUpdateManyWithoutProfessionalPartyOfNestedInput>;
  Referrers?: InputMaybe<ContactUncheckedUpdateManyWithoutReferrerOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  industryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUncheckedUpdateWithoutProfessionalPartiesInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUncheckedUpdateManyWithoutClientNestedInput>;
  Contacts?: InputMaybe<ContactUncheckedUpdateManyWithoutContactOfNestedInput>;
  FollowupActions?: InputMaybe<FollowUpActionUncheckedUpdateManyWithoutFollowUpActionOfNestedInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUncheckedUpdateManyWithoutListedInfoOfNestedInput>;
  Referrers?: InputMaybe<ContactUncheckedUpdateManyWithoutReferrerOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  industryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUncheckedUpdateWithoutReferrersInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUncheckedUpdateManyWithoutClientNestedInput>;
  Contacts?: InputMaybe<ContactUncheckedUpdateManyWithoutContactOfNestedInput>;
  FollowupActions?: InputMaybe<FollowUpActionUncheckedUpdateManyWithoutFollowUpActionOfNestedInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUncheckedUpdateManyWithoutListedInfoOfNestedInput>;
  ProfessionalParties?: InputMaybe<ContactUncheckedUpdateManyWithoutProfessionalPartyOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  clientIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  industryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUpdateInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUpdateManyWithoutClientNestedInput>;
  ClientIndustry?: InputMaybe<ClientIndustryUpdateOneWithoutClientNestedInput>;
  Contacts?: InputMaybe<ContactUpdateManyWithoutContactOfNestedInput>;
  Creator?: InputMaybe<UserUpdateOneRequiredWithoutClientNestedInput>;
  FollowupActions?: InputMaybe<FollowUpActionUpdateManyWithoutFollowUpActionOfNestedInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUpdateOneWithoutClientsNestedInput>;
  Industry?: InputMaybe<IndustryUpdateOneWithoutClientNestedInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUpdateManyWithoutListedInfoOfNestedInput>;
  ProfessionalParties?: InputMaybe<ContactUpdateManyWithoutProfessionalPartyOfNestedInput>;
  Referrers?: InputMaybe<ContactUpdateManyWithoutReferrerOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUpdateManyMutationInput = {
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUpdateManyWithWhereWithoutClientIndustryInput = {
  data: ClientUpdateManyMutationInput;
  where: ClientScalarWhereInput;
};

export type ClientUpdateManyWithWhereWithoutContactsInput = {
  data: ClientUpdateManyMutationInput;
  where: ClientScalarWhereInput;
};

export type ClientUpdateManyWithWhereWithoutCreatorInput = {
  data: ClientUpdateManyMutationInput;
  where: ClientScalarWhereInput;
};

export type ClientUpdateManyWithWhereWithoutHoldingCompanyInput = {
  data: ClientUpdateManyMutationInput;
  where: ClientScalarWhereInput;
};

export type ClientUpdateManyWithWhereWithoutIndustryInput = {
  data: ClientUpdateManyMutationInput;
  where: ClientScalarWhereInput;
};

export type ClientUpdateManyWithWhereWithoutProfessionalPartiesInput = {
  data: ClientUpdateManyMutationInput;
  where: ClientScalarWhereInput;
};

export type ClientUpdateManyWithWhereWithoutReferrersInput = {
  data: ClientUpdateManyMutationInput;
  where: ClientScalarWhereInput;
};

export type ClientUpdateManyWithoutClientIndustryNestedInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutClientIndustryInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutClientIndustryInput>>;
  createMany?: InputMaybe<ClientCreateManyClientIndustryInputEnvelope>;
  delete?: InputMaybe<Array<ClientWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ClientScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  set?: InputMaybe<Array<ClientWhereUniqueInput>>;
  update?: InputMaybe<Array<ClientUpdateWithWhereUniqueWithoutClientIndustryInput>>;
  updateMany?: InputMaybe<Array<ClientUpdateManyWithWhereWithoutClientIndustryInput>>;
  upsert?: InputMaybe<Array<ClientUpsertWithWhereUniqueWithoutClientIndustryInput>>;
};

export type ClientUpdateManyWithoutContactsNestedInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutContactsInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutContactsInput>>;
  delete?: InputMaybe<Array<ClientWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ClientScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  set?: InputMaybe<Array<ClientWhereUniqueInput>>;
  update?: InputMaybe<Array<ClientUpdateWithWhereUniqueWithoutContactsInput>>;
  updateMany?: InputMaybe<Array<ClientUpdateManyWithWhereWithoutContactsInput>>;
  upsert?: InputMaybe<Array<ClientUpsertWithWhereUniqueWithoutContactsInput>>;
};

export type ClientUpdateManyWithoutCreatorNestedInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutCreatorInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutCreatorInput>>;
  createMany?: InputMaybe<ClientCreateManyCreatorInputEnvelope>;
  delete?: InputMaybe<Array<ClientWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ClientScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  set?: InputMaybe<Array<ClientWhereUniqueInput>>;
  update?: InputMaybe<Array<ClientUpdateWithWhereUniqueWithoutCreatorInput>>;
  updateMany?: InputMaybe<Array<ClientUpdateManyWithWhereWithoutCreatorInput>>;
  upsert?: InputMaybe<Array<ClientUpsertWithWhereUniqueWithoutCreatorInput>>;
};

export type ClientUpdateManyWithoutHoldingCompanyNestedInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutHoldingCompanyInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutHoldingCompanyInput>>;
  createMany?: InputMaybe<ClientCreateManyHoldingCompanyInputEnvelope>;
  delete?: InputMaybe<Array<ClientWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ClientScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  set?: InputMaybe<Array<ClientWhereUniqueInput>>;
  update?: InputMaybe<Array<ClientUpdateWithWhereUniqueWithoutHoldingCompanyInput>>;
  updateMany?: InputMaybe<Array<ClientUpdateManyWithWhereWithoutHoldingCompanyInput>>;
  upsert?: InputMaybe<Array<ClientUpsertWithWhereUniqueWithoutHoldingCompanyInput>>;
};

export type ClientUpdateManyWithoutIndustryNestedInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutIndustryInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutIndustryInput>>;
  createMany?: InputMaybe<ClientCreateManyIndustryInputEnvelope>;
  delete?: InputMaybe<Array<ClientWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ClientScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  set?: InputMaybe<Array<ClientWhereUniqueInput>>;
  update?: InputMaybe<Array<ClientUpdateWithWhereUniqueWithoutIndustryInput>>;
  updateMany?: InputMaybe<Array<ClientUpdateManyWithWhereWithoutIndustryInput>>;
  upsert?: InputMaybe<Array<ClientUpsertWithWhereUniqueWithoutIndustryInput>>;
};

export type ClientUpdateManyWithoutProfessionalPartiesNestedInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutProfessionalPartiesInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutProfessionalPartiesInput>>;
  delete?: InputMaybe<Array<ClientWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ClientScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  set?: InputMaybe<Array<ClientWhereUniqueInput>>;
  update?: InputMaybe<Array<ClientUpdateWithWhereUniqueWithoutProfessionalPartiesInput>>;
  updateMany?: InputMaybe<Array<ClientUpdateManyWithWhereWithoutProfessionalPartiesInput>>;
  upsert?: InputMaybe<Array<ClientUpsertWithWhereUniqueWithoutProfessionalPartiesInput>>;
};

export type ClientUpdateManyWithoutReferrersNestedInput = {
  connect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ClientCreateOrConnectWithoutReferrersInput>>;
  create?: InputMaybe<Array<ClientCreateWithoutReferrersInput>>;
  delete?: InputMaybe<Array<ClientWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ClientScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ClientWhereUniqueInput>>;
  set?: InputMaybe<Array<ClientWhereUniqueInput>>;
  update?: InputMaybe<Array<ClientUpdateWithWhereUniqueWithoutReferrersInput>>;
  updateMany?: InputMaybe<Array<ClientUpdateManyWithWhereWithoutReferrersInput>>;
  upsert?: InputMaybe<Array<ClientUpsertWithWhereUniqueWithoutReferrersInput>>;
};

export type ClientUpdateOneRequiredWithoutCheckRecordsNestedInput = {
  connect?: InputMaybe<ClientWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ClientCreateOrConnectWithoutCheckRecordsInput>;
  create?: InputMaybe<ClientCreateWithoutCheckRecordsInput>;
  update?: InputMaybe<ClientUpdateToOneWithWhereWithoutCheckRecordsInput>;
  upsert?: InputMaybe<ClientUpsertWithoutCheckRecordsInput>;
};

export type ClientUpdateOneRequiredWithoutFollowupActionsNestedInput = {
  connect?: InputMaybe<ClientWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ClientCreateOrConnectWithoutFollowupActionsInput>;
  create?: InputMaybe<ClientCreateWithoutFollowupActionsInput>;
  update?: InputMaybe<ClientUpdateToOneWithWhereWithoutFollowupActionsInput>;
  upsert?: InputMaybe<ClientUpsertWithoutFollowupActionsInput>;
};

export type ClientUpdateOneWithoutListedInfoNestedInput = {
  connect?: InputMaybe<ClientWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ClientCreateOrConnectWithoutListedInfoInput>;
  create?: InputMaybe<ClientCreateWithoutListedInfoInput>;
  delete?: InputMaybe<ClientWhereInput>;
  disconnect?: InputMaybe<ClientWhereInput>;
  update?: InputMaybe<ClientUpdateToOneWithWhereWithoutListedInfoInput>;
  upsert?: InputMaybe<ClientUpsertWithoutListedInfoInput>;
};

export type ClientUpdateToOneWithWhereWithoutCheckRecordsInput = {
  data: ClientUpdateWithoutCheckRecordsInput;
  where?: InputMaybe<ClientWhereInput>;
};

export type ClientUpdateToOneWithWhereWithoutFollowupActionsInput = {
  data: ClientUpdateWithoutFollowupActionsInput;
  where?: InputMaybe<ClientWhereInput>;
};

export type ClientUpdateToOneWithWhereWithoutListedInfoInput = {
  data: ClientUpdateWithoutListedInfoInput;
  where?: InputMaybe<ClientWhereInput>;
};

export type ClientUpdateWithWhereUniqueWithoutClientIndustryInput = {
  data: ClientUpdateWithoutClientIndustryInput;
  where: ClientWhereUniqueInput;
};

export type ClientUpdateWithWhereUniqueWithoutContactsInput = {
  data: ClientUpdateWithoutContactsInput;
  where: ClientWhereUniqueInput;
};

export type ClientUpdateWithWhereUniqueWithoutCreatorInput = {
  data: ClientUpdateWithoutCreatorInput;
  where: ClientWhereUniqueInput;
};

export type ClientUpdateWithWhereUniqueWithoutHoldingCompanyInput = {
  data: ClientUpdateWithoutHoldingCompanyInput;
  where: ClientWhereUniqueInput;
};

export type ClientUpdateWithWhereUniqueWithoutIndustryInput = {
  data: ClientUpdateWithoutIndustryInput;
  where: ClientWhereUniqueInput;
};

export type ClientUpdateWithWhereUniqueWithoutProfessionalPartiesInput = {
  data: ClientUpdateWithoutProfessionalPartiesInput;
  where: ClientWhereUniqueInput;
};

export type ClientUpdateWithWhereUniqueWithoutReferrersInput = {
  data: ClientUpdateWithoutReferrersInput;
  where: ClientWhereUniqueInput;
};

export type ClientUpdateWithoutCheckRecordsInput = {
  ClientIndustry?: InputMaybe<ClientIndustryUpdateOneWithoutClientNestedInput>;
  Contacts?: InputMaybe<ContactUpdateManyWithoutContactOfNestedInput>;
  Creator?: InputMaybe<UserUpdateOneRequiredWithoutClientNestedInput>;
  FollowupActions?: InputMaybe<FollowUpActionUpdateManyWithoutFollowUpActionOfNestedInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUpdateOneWithoutClientsNestedInput>;
  Industry?: InputMaybe<IndustryUpdateOneWithoutClientNestedInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUpdateManyWithoutListedInfoOfNestedInput>;
  ProfessionalParties?: InputMaybe<ContactUpdateManyWithoutProfessionalPartyOfNestedInput>;
  Referrers?: InputMaybe<ContactUpdateManyWithoutReferrerOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUpdateWithoutClientIndustryInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUpdateManyWithoutClientNestedInput>;
  Contacts?: InputMaybe<ContactUpdateManyWithoutContactOfNestedInput>;
  Creator?: InputMaybe<UserUpdateOneRequiredWithoutClientNestedInput>;
  FollowupActions?: InputMaybe<FollowUpActionUpdateManyWithoutFollowUpActionOfNestedInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUpdateOneWithoutClientsNestedInput>;
  Industry?: InputMaybe<IndustryUpdateOneWithoutClientNestedInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUpdateManyWithoutListedInfoOfNestedInput>;
  ProfessionalParties?: InputMaybe<ContactUpdateManyWithoutProfessionalPartyOfNestedInput>;
  Referrers?: InputMaybe<ContactUpdateManyWithoutReferrerOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUpdateWithoutContactsInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUpdateManyWithoutClientNestedInput>;
  ClientIndustry?: InputMaybe<ClientIndustryUpdateOneWithoutClientNestedInput>;
  Creator?: InputMaybe<UserUpdateOneRequiredWithoutClientNestedInput>;
  FollowupActions?: InputMaybe<FollowUpActionUpdateManyWithoutFollowUpActionOfNestedInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUpdateOneWithoutClientsNestedInput>;
  Industry?: InputMaybe<IndustryUpdateOneWithoutClientNestedInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUpdateManyWithoutListedInfoOfNestedInput>;
  ProfessionalParties?: InputMaybe<ContactUpdateManyWithoutProfessionalPartyOfNestedInput>;
  Referrers?: InputMaybe<ContactUpdateManyWithoutReferrerOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUpdateWithoutCreatorInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUpdateManyWithoutClientNestedInput>;
  ClientIndustry?: InputMaybe<ClientIndustryUpdateOneWithoutClientNestedInput>;
  Contacts?: InputMaybe<ContactUpdateManyWithoutContactOfNestedInput>;
  FollowupActions?: InputMaybe<FollowUpActionUpdateManyWithoutFollowUpActionOfNestedInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUpdateOneWithoutClientsNestedInput>;
  Industry?: InputMaybe<IndustryUpdateOneWithoutClientNestedInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUpdateManyWithoutListedInfoOfNestedInput>;
  ProfessionalParties?: InputMaybe<ContactUpdateManyWithoutProfessionalPartyOfNestedInput>;
  Referrers?: InputMaybe<ContactUpdateManyWithoutReferrerOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUpdateWithoutFollowupActionsInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUpdateManyWithoutClientNestedInput>;
  ClientIndustry?: InputMaybe<ClientIndustryUpdateOneWithoutClientNestedInput>;
  Contacts?: InputMaybe<ContactUpdateManyWithoutContactOfNestedInput>;
  Creator?: InputMaybe<UserUpdateOneRequiredWithoutClientNestedInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUpdateOneWithoutClientsNestedInput>;
  Industry?: InputMaybe<IndustryUpdateOneWithoutClientNestedInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUpdateManyWithoutListedInfoOfNestedInput>;
  ProfessionalParties?: InputMaybe<ContactUpdateManyWithoutProfessionalPartyOfNestedInput>;
  Referrers?: InputMaybe<ContactUpdateManyWithoutReferrerOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUpdateWithoutHoldingCompanyInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUpdateManyWithoutClientNestedInput>;
  ClientIndustry?: InputMaybe<ClientIndustryUpdateOneWithoutClientNestedInput>;
  Contacts?: InputMaybe<ContactUpdateManyWithoutContactOfNestedInput>;
  Creator?: InputMaybe<UserUpdateOneRequiredWithoutClientNestedInput>;
  FollowupActions?: InputMaybe<FollowUpActionUpdateManyWithoutFollowUpActionOfNestedInput>;
  Industry?: InputMaybe<IndustryUpdateOneWithoutClientNestedInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUpdateManyWithoutListedInfoOfNestedInput>;
  ProfessionalParties?: InputMaybe<ContactUpdateManyWithoutProfessionalPartyOfNestedInput>;
  Referrers?: InputMaybe<ContactUpdateManyWithoutReferrerOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUpdateWithoutIndustryInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUpdateManyWithoutClientNestedInput>;
  ClientIndustry?: InputMaybe<ClientIndustryUpdateOneWithoutClientNestedInput>;
  Contacts?: InputMaybe<ContactUpdateManyWithoutContactOfNestedInput>;
  Creator?: InputMaybe<UserUpdateOneRequiredWithoutClientNestedInput>;
  FollowupActions?: InputMaybe<FollowUpActionUpdateManyWithoutFollowUpActionOfNestedInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUpdateOneWithoutClientsNestedInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUpdateManyWithoutListedInfoOfNestedInput>;
  ProfessionalParties?: InputMaybe<ContactUpdateManyWithoutProfessionalPartyOfNestedInput>;
  Referrers?: InputMaybe<ContactUpdateManyWithoutReferrerOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUpdateWithoutListedInfoInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUpdateManyWithoutClientNestedInput>;
  ClientIndustry?: InputMaybe<ClientIndustryUpdateOneWithoutClientNestedInput>;
  Contacts?: InputMaybe<ContactUpdateManyWithoutContactOfNestedInput>;
  Creator?: InputMaybe<UserUpdateOneRequiredWithoutClientNestedInput>;
  FollowupActions?: InputMaybe<FollowUpActionUpdateManyWithoutFollowUpActionOfNestedInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUpdateOneWithoutClientsNestedInput>;
  Industry?: InputMaybe<IndustryUpdateOneWithoutClientNestedInput>;
  ProfessionalParties?: InputMaybe<ContactUpdateManyWithoutProfessionalPartyOfNestedInput>;
  Referrers?: InputMaybe<ContactUpdateManyWithoutReferrerOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUpdateWithoutProfessionalPartiesInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUpdateManyWithoutClientNestedInput>;
  ClientIndustry?: InputMaybe<ClientIndustryUpdateOneWithoutClientNestedInput>;
  Contacts?: InputMaybe<ContactUpdateManyWithoutContactOfNestedInput>;
  Creator?: InputMaybe<UserUpdateOneRequiredWithoutClientNestedInput>;
  FollowupActions?: InputMaybe<FollowUpActionUpdateManyWithoutFollowUpActionOfNestedInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUpdateOneWithoutClientsNestedInput>;
  Industry?: InputMaybe<IndustryUpdateOneWithoutClientNestedInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUpdateManyWithoutListedInfoOfNestedInput>;
  Referrers?: InputMaybe<ContactUpdateManyWithoutReferrerOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUpdateWithoutReferrersInput = {
  CheckRecords?: InputMaybe<ClientCheckRecordUpdateManyWithoutClientNestedInput>;
  ClientIndustry?: InputMaybe<ClientIndustryUpdateOneWithoutClientNestedInput>;
  Contacts?: InputMaybe<ContactUpdateManyWithoutContactOfNestedInput>;
  Creator?: InputMaybe<UserUpdateOneRequiredWithoutClientNestedInput>;
  FollowupActions?: InputMaybe<FollowUpActionUpdateManyWithoutFollowUpActionOfNestedInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUpdateOneWithoutClientsNestedInput>;
  Industry?: InputMaybe<IndustryUpdateOneWithoutClientNestedInput>;
  ListedInfo?: InputMaybe<ClientListedInfoUpdateManyWithoutListedInfoOfNestedInput>;
  ProfessionalParties?: InputMaybe<ContactUpdateManyWithoutProfessionalPartyOfNestedInput>;
  auditor?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  background?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseBackground?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chinesePostalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  chineseRegisteredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  customerCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  financialReportingStandard?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  otherAddress?: InputMaybe<Array<Scalars["String"]["input"]>>;
  postalAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  registeredAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  reportDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  serviceLine?: InputMaybe<Array<ServiceLine>>;
  shortName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatAddress?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankAccountNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBankName?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatBillNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatPhoneNumber?: InputMaybe<StringFieldUpdateOperationsInput>;
  vatValue?: InputMaybe<FloatFieldUpdateOperationsInput>;
  website?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type ClientUpdatebusinessLocationInput = {
  push?: InputMaybe<Array<Scalars["String"]["input"]>>;
  set?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type ClientUpdateotherAddressInput = {
  push?: InputMaybe<Array<Scalars["String"]["input"]>>;
  set?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type ClientUpdateserviceLineInput = {
  push?: InputMaybe<Array<ServiceLine>>;
  set?: InputMaybe<Array<ServiceLine>>;
};

export type ClientUpsertWithWhereUniqueWithoutClientIndustryInput = {
  create: ClientCreateWithoutClientIndustryInput;
  update: ClientUpdateWithoutClientIndustryInput;
  where: ClientWhereUniqueInput;
};

export type ClientUpsertWithWhereUniqueWithoutContactsInput = {
  create: ClientCreateWithoutContactsInput;
  update: ClientUpdateWithoutContactsInput;
  where: ClientWhereUniqueInput;
};

export type ClientUpsertWithWhereUniqueWithoutCreatorInput = {
  create: ClientCreateWithoutCreatorInput;
  update: ClientUpdateWithoutCreatorInput;
  where: ClientWhereUniqueInput;
};

export type ClientUpsertWithWhereUniqueWithoutHoldingCompanyInput = {
  create: ClientCreateWithoutHoldingCompanyInput;
  update: ClientUpdateWithoutHoldingCompanyInput;
  where: ClientWhereUniqueInput;
};

export type ClientUpsertWithWhereUniqueWithoutIndustryInput = {
  create: ClientCreateWithoutIndustryInput;
  update: ClientUpdateWithoutIndustryInput;
  where: ClientWhereUniqueInput;
};

export type ClientUpsertWithWhereUniqueWithoutProfessionalPartiesInput = {
  create: ClientCreateWithoutProfessionalPartiesInput;
  update: ClientUpdateWithoutProfessionalPartiesInput;
  where: ClientWhereUniqueInput;
};

export type ClientUpsertWithWhereUniqueWithoutReferrersInput = {
  create: ClientCreateWithoutReferrersInput;
  update: ClientUpdateWithoutReferrersInput;
  where: ClientWhereUniqueInput;
};

export type ClientUpsertWithoutCheckRecordsInput = {
  create: ClientCreateWithoutCheckRecordsInput;
  update: ClientUpdateWithoutCheckRecordsInput;
  where?: InputMaybe<ClientWhereInput>;
};

export type ClientUpsertWithoutFollowupActionsInput = {
  create: ClientCreateWithoutFollowupActionsInput;
  update: ClientUpdateWithoutFollowupActionsInput;
  where?: InputMaybe<ClientWhereInput>;
};

export type ClientUpsertWithoutListedInfoInput = {
  create: ClientCreateWithoutListedInfoInput;
  update: ClientUpdateWithoutListedInfoInput;
  where?: InputMaybe<ClientWhereInput>;
};

export type ClientWhereInput = {
  AND?: InputMaybe<Array<ClientWhereInput>>;
  CheckRecords?: InputMaybe<ClientCheckRecordListRelationFilter>;
  ClientIndustry?: InputMaybe<ClientIndustryNullableScalarRelationFilter>;
  Contacts?: InputMaybe<ContactListRelationFilter>;
  Creator?: InputMaybe<UserScalarRelationFilter>;
  FollowupActions?: InputMaybe<FollowUpActionListRelationFilter>;
  HoldingCompany?: InputMaybe<HoldingCompanyNullableScalarRelationFilter>;
  Industry?: InputMaybe<IndustryNullableScalarRelationFilter>;
  ListedInfo?: InputMaybe<ClientListedInfoListRelationFilter>;
  NOT?: InputMaybe<Array<ClientWhereInput>>;
  OR?: InputMaybe<Array<ClientWhereInput>>;
  ProfessionalParties?: InputMaybe<ContactListRelationFilter>;
  Referrers?: InputMaybe<ContactListRelationFilter>;
  auditor?: InputMaybe<StringNullableFilter>;
  background?: InputMaybe<StringNullableFilter>;
  businessLocation?: InputMaybe<StringNullableListFilter>;
  chineseBackground?: InputMaybe<StringNullableFilter>;
  chineseName?: InputMaybe<StringNullableFilter>;
  chinesePostalAddress?: InputMaybe<StringNullableFilter>;
  chineseRegisteredAddress?: InputMaybe<StringNullableFilter>;
  clientIndustryId?: InputMaybe<StringNullableFilter>;
  conflictRemark?: InputMaybe<StringNullableFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  createdBy?: InputMaybe<StringFilter>;
  customerCode?: InputMaybe<StringFilter>;
  financialReportingStandard?: InputMaybe<StringFilter>;
  holdingCompanyId?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<StringFilter>;
  industryId?: InputMaybe<StringNullableFilter>;
  isActive?: InputMaybe<BoolFilter>;
  isConflict?: InputMaybe<BoolFilter>;
  isRestricted?: InputMaybe<BoolFilter>;
  isVerified?: InputMaybe<BoolFilter>;
  name?: InputMaybe<StringNullableFilter>;
  otherAddress?: InputMaybe<StringNullableListFilter>;
  postalAddress?: InputMaybe<StringNullableFilter>;
  registeredAddress?: InputMaybe<StringNullableFilter>;
  reportDate?: InputMaybe<DateTimeFilter>;
  restrictedRemark?: InputMaybe<StringNullableFilter>;
  serviceLine?: InputMaybe<EnumServiceLineNullableListFilter>;
  shortName?: InputMaybe<StringNullableFilter>;
  updatedAt?: InputMaybe<DateTimeFilter>;
  updatedBy?: InputMaybe<StringFilter>;
  vatAddress?: InputMaybe<StringFilter>;
  vatBankAccountNumber?: InputMaybe<StringFilter>;
  vatBankName?: InputMaybe<StringFilter>;
  vatBillNumber?: InputMaybe<StringFilter>;
  vatPhoneNumber?: InputMaybe<StringFilter>;
  vatValue?: InputMaybe<FloatFilter>;
  website?: InputMaybe<StringNullableFilter>;
};

export type ClientWhereUniqueInput = {
  AND?: InputMaybe<Array<ClientWhereInput>>;
  CheckRecords?: InputMaybe<ClientCheckRecordListRelationFilter>;
  ClientIndustry?: InputMaybe<ClientIndustryNullableScalarRelationFilter>;
  Contacts?: InputMaybe<ContactListRelationFilter>;
  Creator?: InputMaybe<UserScalarRelationFilter>;
  FollowupActions?: InputMaybe<FollowUpActionListRelationFilter>;
  HoldingCompany?: InputMaybe<HoldingCompanyNullableScalarRelationFilter>;
  Industry?: InputMaybe<IndustryNullableScalarRelationFilter>;
  ListedInfo?: InputMaybe<ClientListedInfoListRelationFilter>;
  NOT?: InputMaybe<Array<ClientWhereInput>>;
  OR?: InputMaybe<Array<ClientWhereInput>>;
  ProfessionalParties?: InputMaybe<ContactListRelationFilter>;
  Referrers?: InputMaybe<ContactListRelationFilter>;
  auditor?: InputMaybe<StringNullableFilter>;
  background?: InputMaybe<StringNullableFilter>;
  businessLocation?: InputMaybe<StringNullableListFilter>;
  chineseBackground?: InputMaybe<StringNullableFilter>;
  chineseName?: InputMaybe<StringNullableFilter>;
  chinesePostalAddress?: InputMaybe<StringNullableFilter>;
  chineseRegisteredAddress?: InputMaybe<StringNullableFilter>;
  clientIndustryId?: InputMaybe<StringNullableFilter>;
  conflictRemark?: InputMaybe<StringNullableFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  createdBy?: InputMaybe<StringFilter>;
  customerCode?: InputMaybe<Scalars["String"]["input"]>;
  financialReportingStandard?: InputMaybe<StringFilter>;
  holdingCompanyId?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  industryId?: InputMaybe<StringNullableFilter>;
  isActive?: InputMaybe<BoolFilter>;
  isConflict?: InputMaybe<BoolFilter>;
  isRestricted?: InputMaybe<BoolFilter>;
  isVerified?: InputMaybe<BoolFilter>;
  name?: InputMaybe<StringNullableFilter>;
  otherAddress?: InputMaybe<StringNullableListFilter>;
  postalAddress?: InputMaybe<StringNullableFilter>;
  registeredAddress?: InputMaybe<StringNullableFilter>;
  reportDate?: InputMaybe<DateTimeFilter>;
  restrictedRemark?: InputMaybe<StringNullableFilter>;
  serviceLine?: InputMaybe<EnumServiceLineNullableListFilter>;
  shortName?: InputMaybe<StringNullableFilter>;
  updatedAt?: InputMaybe<DateTimeFilter>;
  updatedBy?: InputMaybe<StringFilter>;
  vatAddress?: InputMaybe<StringFilter>;
  vatBankAccountNumber?: InputMaybe<StringFilter>;
  vatBankName?: InputMaybe<StringFilter>;
  vatBillNumber?: InputMaybe<StringFilter>;
  vatPhoneNumber?: InputMaybe<StringFilter>;
  vatValue?: InputMaybe<FloatFilter>;
  website?: InputMaybe<StringNullableFilter>;
};

export type Contact = {
  ContactOf: Array<Client>;
  ContactPersonLocation: Array<LocationType>;
  InstantMessage: Array<InstantMessage>;
  NameCardImage?: Maybe<File>;
  PartnerOf: Array<BusinessAssociate>;
  PersonalTitle?: Maybe<PersonalTitleType>;
  ProfessionalPartyOf: Array<Client>;
  ReferrerOf: Array<Client>;
  SeminarTargetAudience: Array<SeminarTargetAudienceType>;
  _count: ContactCountOutputType;
  address?: Maybe<Scalars["String"]["output"]>;
  businessLocation: Array<Scalars["String"]["output"]>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  createdBy: Scalars["String"]["output"];
  crmMaterialLanguage?: Maybe<Language>;
  department?: Maybe<Scalars["String"]["output"]>;
  email?: Maybe<Scalars["String"]["output"]>;
  fileId?: Maybe<Scalars["String"]["output"]>;
  giftAddress?: Maybe<Scalars["String"]["output"]>;
  gifting?: Maybe<GiftingOptions>;
  id: Scalars["String"]["output"];
  isActive: Scalars["Boolean"]["output"];
  isCrmContact: Scalars["Boolean"]["output"];
  isProjectMember: Scalars["Boolean"]["output"];
  isVerified: Scalars["Boolean"]["output"];
  mobilePhone?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  nonJobContactRole?: Maybe<Scalars["String"]["output"]>;
  officePhone?: Maybe<Scalars["String"]["output"]>;
  title?: Maybe<Scalars["String"]["output"]>;
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy: Scalars["String"]["output"];
};

export type ContactContactOfArgs = {
  cursor?: InputMaybe<ClientWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientWhereInput>;
};

export type ContactInstantMessageArgs = {
  cursor?: InputMaybe<InstantMessageWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<InstantMessageScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<InstantMessageOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<InstantMessageWhereInput>;
};

export type ContactNameCardImageArgs = {
  where?: InputMaybe<FileWhereInput>;
};

export type ContactPartnerOfArgs = {
  cursor?: InputMaybe<BusinessAssociateWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<BusinessAssociateScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<BusinessAssociateOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<BusinessAssociateWhereInput>;
};

export type ContactProfessionalPartyOfArgs = {
  cursor?: InputMaybe<ClientWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientWhereInput>;
};

export type ContactReferrerOfArgs = {
  cursor?: InputMaybe<ClientWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientWhereInput>;
};

export type ContactCountAggregateOutputType = {
  ContactPersonLocation: Scalars["Int"]["output"];
  PersonalTitle: Scalars["Int"]["output"];
  SeminarTargetAudience: Scalars["Int"]["output"];
  _all: Scalars["Int"]["output"];
  address: Scalars["Int"]["output"];
  businessLocation: Scalars["Int"]["output"];
  chineseName: Scalars["Int"]["output"];
  createdAt: Scalars["Int"]["output"];
  createdBy: Scalars["Int"]["output"];
  crmMaterialLanguage: Scalars["Int"]["output"];
  department: Scalars["Int"]["output"];
  email: Scalars["Int"]["output"];
  fileId: Scalars["Int"]["output"];
  giftAddress: Scalars["Int"]["output"];
  gifting: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  isActive: Scalars["Int"]["output"];
  isCrmContact: Scalars["Int"]["output"];
  isProjectMember: Scalars["Int"]["output"];
  isVerified: Scalars["Int"]["output"];
  mobilePhone: Scalars["Int"]["output"];
  name: Scalars["Int"]["output"];
  nonJobContactRole: Scalars["Int"]["output"];
  officePhone: Scalars["Int"]["output"];
  title: Scalars["Int"]["output"];
  updatedAt: Scalars["Int"]["output"];
  updatedBy: Scalars["Int"]["output"];
};

export type ContactCountOrderByAggregateInput = {
  ContactPersonLocation?: InputMaybe<SortOrder>;
  PersonalTitle?: InputMaybe<SortOrder>;
  SeminarTargetAudience?: InputMaybe<SortOrder>;
  address?: InputMaybe<SortOrder>;
  businessLocation?: InputMaybe<SortOrder>;
  chineseName?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  crmMaterialLanguage?: InputMaybe<SortOrder>;
  department?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  fileId?: InputMaybe<SortOrder>;
  giftAddress?: InputMaybe<SortOrder>;
  gifting?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  isActive?: InputMaybe<SortOrder>;
  isCrmContact?: InputMaybe<SortOrder>;
  isProjectMember?: InputMaybe<SortOrder>;
  isVerified?: InputMaybe<SortOrder>;
  mobilePhone?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  nonJobContactRole?: InputMaybe<SortOrder>;
  officePhone?: InputMaybe<SortOrder>;
  title?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
};

export type ContactCountOutputType = {
  ContactOf: Scalars["Int"]["output"];
  InstantMessage: Scalars["Int"]["output"];
  PartnerOf: Scalars["Int"]["output"];
  ProfessionalPartyOf: Scalars["Int"]["output"];
  ReferrerOf: Scalars["Int"]["output"];
};

export type ContactCreateContactPersonLocationInput = {
  set: Array<LocationType>;
};

export type ContactCreateInput = {
  ContactOf?: InputMaybe<ClientCreateNestedManyWithoutContactsInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageCreateNestedManyWithoutContactInput>;
  NameCardImage?: InputMaybe<FileCreateNestedOneWithoutContactInput>;
  PartnerOf?: InputMaybe<BusinessAssociateCreateNestedManyWithoutPartnersInput>;
  PersonalTitle?: InputMaybe<PersonalTitleType>;
  ProfessionalPartyOf?: InputMaybe<ClientCreateNestedManyWithoutProfessionalPartiesInput>;
  ReferrerOf?: InputMaybe<ClientCreateNestedManyWithoutReferrersInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  crmMaterialLanguage?: InputMaybe<Language>;
  department?: InputMaybe<Scalars["String"]["input"]>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  giftAddress?: InputMaybe<Scalars["String"]["input"]>;
  gifting?: InputMaybe<GiftingOptions>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isCrmContact?: InputMaybe<Scalars["Boolean"]["input"]>;
  isProjectMember?: InputMaybe<Scalars["Boolean"]["input"]>;
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  mobilePhone?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  nonJobContactRole?: InputMaybe<Scalars["String"]["input"]>;
  officePhone?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type ContactCreateManyInput = {
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  PersonalTitle?: InputMaybe<PersonalTitleType>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  crmMaterialLanguage?: InputMaybe<Language>;
  department?: InputMaybe<Scalars["String"]["input"]>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  fileId?: InputMaybe<Scalars["String"]["input"]>;
  giftAddress?: InputMaybe<Scalars["String"]["input"]>;
  gifting?: InputMaybe<GiftingOptions>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isCrmContact?: InputMaybe<Scalars["Boolean"]["input"]>;
  isProjectMember?: InputMaybe<Scalars["Boolean"]["input"]>;
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  mobilePhone?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  nonJobContactRole?: InputMaybe<Scalars["String"]["input"]>;
  officePhone?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type ContactCreateNestedManyWithoutContactOfInput = {
  connect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ContactCreateOrConnectWithoutContactOfInput>>;
  create?: InputMaybe<Array<ContactCreateWithoutContactOfInput>>;
};

export type ContactCreateNestedManyWithoutPartnerOfInput = {
  connect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ContactCreateOrConnectWithoutPartnerOfInput>>;
  create?: InputMaybe<Array<ContactCreateWithoutPartnerOfInput>>;
};

export type ContactCreateNestedManyWithoutProfessionalPartyOfInput = {
  connect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ContactCreateOrConnectWithoutProfessionalPartyOfInput>>;
  create?: InputMaybe<Array<ContactCreateWithoutProfessionalPartyOfInput>>;
};

export type ContactCreateNestedManyWithoutReferrerOfInput = {
  connect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ContactCreateOrConnectWithoutReferrerOfInput>>;
  create?: InputMaybe<Array<ContactCreateWithoutReferrerOfInput>>;
};

export type ContactCreateNestedOneWithoutInstantMessageInput = {
  connect?: InputMaybe<ContactWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ContactCreateOrConnectWithoutInstantMessageInput>;
  create?: InputMaybe<ContactCreateWithoutInstantMessageInput>;
};

export type ContactCreateNestedOneWithoutNameCardImageInput = {
  connect?: InputMaybe<ContactWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ContactCreateOrConnectWithoutNameCardImageInput>;
  create?: InputMaybe<ContactCreateWithoutNameCardImageInput>;
};

export type ContactCreateOrConnectWithoutContactOfInput = {
  create: ContactCreateWithoutContactOfInput;
  where: ContactWhereUniqueInput;
};

export type ContactCreateOrConnectWithoutInstantMessageInput = {
  create: ContactCreateWithoutInstantMessageInput;
  where: ContactWhereUniqueInput;
};

export type ContactCreateOrConnectWithoutNameCardImageInput = {
  create: ContactCreateWithoutNameCardImageInput;
  where: ContactWhereUniqueInput;
};

export type ContactCreateOrConnectWithoutPartnerOfInput = {
  create: ContactCreateWithoutPartnerOfInput;
  where: ContactWhereUniqueInput;
};

export type ContactCreateOrConnectWithoutProfessionalPartyOfInput = {
  create: ContactCreateWithoutProfessionalPartyOfInput;
  where: ContactWhereUniqueInput;
};

export type ContactCreateOrConnectWithoutReferrerOfInput = {
  create: ContactCreateWithoutReferrerOfInput;
  where: ContactWhereUniqueInput;
};

export type ContactCreateSeminarTargetAudienceInput = {
  set: Array<SeminarTargetAudienceType>;
};

export type ContactCreateWithoutContactOfInput = {
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageCreateNestedManyWithoutContactInput>;
  NameCardImage?: InputMaybe<FileCreateNestedOneWithoutContactInput>;
  PartnerOf?: InputMaybe<BusinessAssociateCreateNestedManyWithoutPartnersInput>;
  PersonalTitle?: InputMaybe<PersonalTitleType>;
  ProfessionalPartyOf?: InputMaybe<ClientCreateNestedManyWithoutProfessionalPartiesInput>;
  ReferrerOf?: InputMaybe<ClientCreateNestedManyWithoutReferrersInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  crmMaterialLanguage?: InputMaybe<Language>;
  department?: InputMaybe<Scalars["String"]["input"]>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  giftAddress?: InputMaybe<Scalars["String"]["input"]>;
  gifting?: InputMaybe<GiftingOptions>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isCrmContact?: InputMaybe<Scalars["Boolean"]["input"]>;
  isProjectMember?: InputMaybe<Scalars["Boolean"]["input"]>;
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  mobilePhone?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  nonJobContactRole?: InputMaybe<Scalars["String"]["input"]>;
  officePhone?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type ContactCreateWithoutInstantMessageInput = {
  ContactOf?: InputMaybe<ClientCreateNestedManyWithoutContactsInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  NameCardImage?: InputMaybe<FileCreateNestedOneWithoutContactInput>;
  PartnerOf?: InputMaybe<BusinessAssociateCreateNestedManyWithoutPartnersInput>;
  PersonalTitle?: InputMaybe<PersonalTitleType>;
  ProfessionalPartyOf?: InputMaybe<ClientCreateNestedManyWithoutProfessionalPartiesInput>;
  ReferrerOf?: InputMaybe<ClientCreateNestedManyWithoutReferrersInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  crmMaterialLanguage?: InputMaybe<Language>;
  department?: InputMaybe<Scalars["String"]["input"]>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  giftAddress?: InputMaybe<Scalars["String"]["input"]>;
  gifting?: InputMaybe<GiftingOptions>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isCrmContact?: InputMaybe<Scalars["Boolean"]["input"]>;
  isProjectMember?: InputMaybe<Scalars["Boolean"]["input"]>;
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  mobilePhone?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  nonJobContactRole?: InputMaybe<Scalars["String"]["input"]>;
  officePhone?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type ContactCreateWithoutNameCardImageInput = {
  ContactOf?: InputMaybe<ClientCreateNestedManyWithoutContactsInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageCreateNestedManyWithoutContactInput>;
  PartnerOf?: InputMaybe<BusinessAssociateCreateNestedManyWithoutPartnersInput>;
  PersonalTitle?: InputMaybe<PersonalTitleType>;
  ProfessionalPartyOf?: InputMaybe<ClientCreateNestedManyWithoutProfessionalPartiesInput>;
  ReferrerOf?: InputMaybe<ClientCreateNestedManyWithoutReferrersInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  crmMaterialLanguage?: InputMaybe<Language>;
  department?: InputMaybe<Scalars["String"]["input"]>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  giftAddress?: InputMaybe<Scalars["String"]["input"]>;
  gifting?: InputMaybe<GiftingOptions>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isCrmContact?: InputMaybe<Scalars["Boolean"]["input"]>;
  isProjectMember?: InputMaybe<Scalars["Boolean"]["input"]>;
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  mobilePhone?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  nonJobContactRole?: InputMaybe<Scalars["String"]["input"]>;
  officePhone?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type ContactCreateWithoutPartnerOfInput = {
  ContactOf?: InputMaybe<ClientCreateNestedManyWithoutContactsInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageCreateNestedManyWithoutContactInput>;
  NameCardImage?: InputMaybe<FileCreateNestedOneWithoutContactInput>;
  PersonalTitle?: InputMaybe<PersonalTitleType>;
  ProfessionalPartyOf?: InputMaybe<ClientCreateNestedManyWithoutProfessionalPartiesInput>;
  ReferrerOf?: InputMaybe<ClientCreateNestedManyWithoutReferrersInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  crmMaterialLanguage?: InputMaybe<Language>;
  department?: InputMaybe<Scalars["String"]["input"]>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  giftAddress?: InputMaybe<Scalars["String"]["input"]>;
  gifting?: InputMaybe<GiftingOptions>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isCrmContact?: InputMaybe<Scalars["Boolean"]["input"]>;
  isProjectMember?: InputMaybe<Scalars["Boolean"]["input"]>;
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  mobilePhone?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  nonJobContactRole?: InputMaybe<Scalars["String"]["input"]>;
  officePhone?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type ContactCreateWithoutProfessionalPartyOfInput = {
  ContactOf?: InputMaybe<ClientCreateNestedManyWithoutContactsInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageCreateNestedManyWithoutContactInput>;
  NameCardImage?: InputMaybe<FileCreateNestedOneWithoutContactInput>;
  PartnerOf?: InputMaybe<BusinessAssociateCreateNestedManyWithoutPartnersInput>;
  PersonalTitle?: InputMaybe<PersonalTitleType>;
  ReferrerOf?: InputMaybe<ClientCreateNestedManyWithoutReferrersInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  crmMaterialLanguage?: InputMaybe<Language>;
  department?: InputMaybe<Scalars["String"]["input"]>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  giftAddress?: InputMaybe<Scalars["String"]["input"]>;
  gifting?: InputMaybe<GiftingOptions>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isCrmContact?: InputMaybe<Scalars["Boolean"]["input"]>;
  isProjectMember?: InputMaybe<Scalars["Boolean"]["input"]>;
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  mobilePhone?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  nonJobContactRole?: InputMaybe<Scalars["String"]["input"]>;
  officePhone?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type ContactCreateWithoutReferrerOfInput = {
  ContactOf?: InputMaybe<ClientCreateNestedManyWithoutContactsInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageCreateNestedManyWithoutContactInput>;
  NameCardImage?: InputMaybe<FileCreateNestedOneWithoutContactInput>;
  PartnerOf?: InputMaybe<BusinessAssociateCreateNestedManyWithoutPartnersInput>;
  PersonalTitle?: InputMaybe<PersonalTitleType>;
  ProfessionalPartyOf?: InputMaybe<ClientCreateNestedManyWithoutProfessionalPartiesInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  crmMaterialLanguage?: InputMaybe<Language>;
  department?: InputMaybe<Scalars["String"]["input"]>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  giftAddress?: InputMaybe<Scalars["String"]["input"]>;
  gifting?: InputMaybe<GiftingOptions>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isCrmContact?: InputMaybe<Scalars["Boolean"]["input"]>;
  isProjectMember?: InputMaybe<Scalars["Boolean"]["input"]>;
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  mobilePhone?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  nonJobContactRole?: InputMaybe<Scalars["String"]["input"]>;
  officePhone?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type ContactCreatebusinessLocationInput = {
  set: Array<Scalars["String"]["input"]>;
};

export type ContactGroupByOutputType = {
  ContactPersonLocation?: Maybe<Array<LocationType>>;
  PersonalTitle?: Maybe<PersonalTitleType>;
  SeminarTargetAudience?: Maybe<Array<SeminarTargetAudienceType>>;
  _count?: Maybe<ContactCountAggregateOutputType>;
  _max?: Maybe<ContactMaxAggregateOutputType>;
  _min?: Maybe<ContactMinAggregateOutputType>;
  address?: Maybe<Scalars["String"]["output"]>;
  businessLocation?: Maybe<Array<Scalars["String"]["output"]>>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  createdBy: Scalars["String"]["output"];
  crmMaterialLanguage?: Maybe<Language>;
  department?: Maybe<Scalars["String"]["output"]>;
  email?: Maybe<Scalars["String"]["output"]>;
  fileId?: Maybe<Scalars["String"]["output"]>;
  giftAddress?: Maybe<Scalars["String"]["output"]>;
  gifting?: Maybe<GiftingOptions>;
  id: Scalars["String"]["output"];
  isActive: Scalars["Boolean"]["output"];
  isCrmContact: Scalars["Boolean"]["output"];
  isProjectMember: Scalars["Boolean"]["output"];
  isVerified: Scalars["Boolean"]["output"];
  mobilePhone?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  nonJobContactRole?: Maybe<Scalars["String"]["output"]>;
  officePhone?: Maybe<Scalars["String"]["output"]>;
  title?: Maybe<Scalars["String"]["output"]>;
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy: Scalars["String"]["output"];
};

export type ContactListRelationFilter = {
  every?: InputMaybe<ContactWhereInput>;
  none?: InputMaybe<ContactWhereInput>;
  some?: InputMaybe<ContactWhereInput>;
};

export type ContactMaxAggregateOutputType = {
  PersonalTitle?: Maybe<PersonalTitleType>;
  address?: Maybe<Scalars["String"]["output"]>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  createdBy?: Maybe<Scalars["String"]["output"]>;
  crmMaterialLanguage?: Maybe<Language>;
  department?: Maybe<Scalars["String"]["output"]>;
  email?: Maybe<Scalars["String"]["output"]>;
  fileId?: Maybe<Scalars["String"]["output"]>;
  giftAddress?: Maybe<Scalars["String"]["output"]>;
  gifting?: Maybe<GiftingOptions>;
  id?: Maybe<Scalars["String"]["output"]>;
  isActive?: Maybe<Scalars["Boolean"]["output"]>;
  isCrmContact?: Maybe<Scalars["Boolean"]["output"]>;
  isProjectMember?: Maybe<Scalars["Boolean"]["output"]>;
  isVerified?: Maybe<Scalars["Boolean"]["output"]>;
  mobilePhone?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  nonJobContactRole?: Maybe<Scalars["String"]["output"]>;
  officePhone?: Maybe<Scalars["String"]["output"]>;
  title?: Maybe<Scalars["String"]["output"]>;
  updatedAt?: Maybe<Scalars["DateTime"]["output"]>;
  updatedBy?: Maybe<Scalars["String"]["output"]>;
};

export type ContactMaxOrderByAggregateInput = {
  PersonalTitle?: InputMaybe<SortOrder>;
  address?: InputMaybe<SortOrder>;
  chineseName?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  crmMaterialLanguage?: InputMaybe<SortOrder>;
  department?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  fileId?: InputMaybe<SortOrder>;
  giftAddress?: InputMaybe<SortOrder>;
  gifting?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  isActive?: InputMaybe<SortOrder>;
  isCrmContact?: InputMaybe<SortOrder>;
  isProjectMember?: InputMaybe<SortOrder>;
  isVerified?: InputMaybe<SortOrder>;
  mobilePhone?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  nonJobContactRole?: InputMaybe<SortOrder>;
  officePhone?: InputMaybe<SortOrder>;
  title?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
};

export type ContactMinAggregateOutputType = {
  PersonalTitle?: Maybe<PersonalTitleType>;
  address?: Maybe<Scalars["String"]["output"]>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  createdBy?: Maybe<Scalars["String"]["output"]>;
  crmMaterialLanguage?: Maybe<Language>;
  department?: Maybe<Scalars["String"]["output"]>;
  email?: Maybe<Scalars["String"]["output"]>;
  fileId?: Maybe<Scalars["String"]["output"]>;
  giftAddress?: Maybe<Scalars["String"]["output"]>;
  gifting?: Maybe<GiftingOptions>;
  id?: Maybe<Scalars["String"]["output"]>;
  isActive?: Maybe<Scalars["Boolean"]["output"]>;
  isCrmContact?: Maybe<Scalars["Boolean"]["output"]>;
  isProjectMember?: Maybe<Scalars["Boolean"]["output"]>;
  isVerified?: Maybe<Scalars["Boolean"]["output"]>;
  mobilePhone?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  nonJobContactRole?: Maybe<Scalars["String"]["output"]>;
  officePhone?: Maybe<Scalars["String"]["output"]>;
  title?: Maybe<Scalars["String"]["output"]>;
  updatedAt?: Maybe<Scalars["DateTime"]["output"]>;
  updatedBy?: Maybe<Scalars["String"]["output"]>;
};

export type ContactMinOrderByAggregateInput = {
  PersonalTitle?: InputMaybe<SortOrder>;
  address?: InputMaybe<SortOrder>;
  chineseName?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  crmMaterialLanguage?: InputMaybe<SortOrder>;
  department?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  fileId?: InputMaybe<SortOrder>;
  giftAddress?: InputMaybe<SortOrder>;
  gifting?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  isActive?: InputMaybe<SortOrder>;
  isCrmContact?: InputMaybe<SortOrder>;
  isProjectMember?: InputMaybe<SortOrder>;
  isVerified?: InputMaybe<SortOrder>;
  mobilePhone?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  nonJobContactRole?: InputMaybe<SortOrder>;
  officePhone?: InputMaybe<SortOrder>;
  title?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
};

export type ContactNullableScalarRelationFilter = {
  is?: InputMaybe<ContactWhereInput>;
  isNot?: InputMaybe<ContactWhereInput>;
};

export type ContactOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type ContactOrderByWithAggregationInput = {
  ContactPersonLocation?: InputMaybe<SortOrder>;
  PersonalTitle?: InputMaybe<SortOrderInput>;
  SeminarTargetAudience?: InputMaybe<SortOrder>;
  _count?: InputMaybe<ContactCountOrderByAggregateInput>;
  _max?: InputMaybe<ContactMaxOrderByAggregateInput>;
  _min?: InputMaybe<ContactMinOrderByAggregateInput>;
  address?: InputMaybe<SortOrderInput>;
  businessLocation?: InputMaybe<SortOrder>;
  chineseName?: InputMaybe<SortOrderInput>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  crmMaterialLanguage?: InputMaybe<SortOrderInput>;
  department?: InputMaybe<SortOrderInput>;
  email?: InputMaybe<SortOrderInput>;
  fileId?: InputMaybe<SortOrderInput>;
  giftAddress?: InputMaybe<SortOrderInput>;
  gifting?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  isActive?: InputMaybe<SortOrder>;
  isCrmContact?: InputMaybe<SortOrder>;
  isProjectMember?: InputMaybe<SortOrder>;
  isVerified?: InputMaybe<SortOrder>;
  mobilePhone?: InputMaybe<SortOrderInput>;
  name?: InputMaybe<SortOrderInput>;
  nonJobContactRole?: InputMaybe<SortOrderInput>;
  officePhone?: InputMaybe<SortOrderInput>;
  title?: InputMaybe<SortOrderInput>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
};

export type ContactOrderByWithRelationInput = {
  ContactOf?: InputMaybe<ClientOrderByRelationAggregateInput>;
  ContactPersonLocation?: InputMaybe<SortOrder>;
  InstantMessage?: InputMaybe<InstantMessageOrderByRelationAggregateInput>;
  NameCardImage?: InputMaybe<FileOrderByWithRelationInput>;
  PartnerOf?: InputMaybe<BusinessAssociateOrderByRelationAggregateInput>;
  PersonalTitle?: InputMaybe<SortOrderInput>;
  ProfessionalPartyOf?: InputMaybe<ClientOrderByRelationAggregateInput>;
  ReferrerOf?: InputMaybe<ClientOrderByRelationAggregateInput>;
  SeminarTargetAudience?: InputMaybe<SortOrder>;
  address?: InputMaybe<SortOrderInput>;
  businessLocation?: InputMaybe<SortOrder>;
  chineseName?: InputMaybe<SortOrderInput>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  crmMaterialLanguage?: InputMaybe<SortOrderInput>;
  department?: InputMaybe<SortOrderInput>;
  email?: InputMaybe<SortOrderInput>;
  fileId?: InputMaybe<SortOrderInput>;
  giftAddress?: InputMaybe<SortOrderInput>;
  gifting?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  isActive?: InputMaybe<SortOrder>;
  isCrmContact?: InputMaybe<SortOrder>;
  isProjectMember?: InputMaybe<SortOrder>;
  isVerified?: InputMaybe<SortOrder>;
  mobilePhone?: InputMaybe<SortOrderInput>;
  name?: InputMaybe<SortOrderInput>;
  nonJobContactRole?: InputMaybe<SortOrderInput>;
  officePhone?: InputMaybe<SortOrderInput>;
  title?: InputMaybe<SortOrderInput>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
};

export enum ContactScalarFieldEnum {
  ContactPersonLocation = "ContactPersonLocation",
  PersonalTitle = "PersonalTitle",
  SeminarTargetAudience = "SeminarTargetAudience",
  Address = "address",
  BusinessLocation = "businessLocation",
  ChineseName = "chineseName",
  CreatedAt = "createdAt",
  CreatedBy = "createdBy",
  CrmMaterialLanguage = "crmMaterialLanguage",
  Department = "department",
  Email = "email",
  FileId = "fileId",
  GiftAddress = "giftAddress",
  Gifting = "gifting",
  Id = "id",
  IsActive = "isActive",
  IsCrmContact = "isCrmContact",
  IsProjectMember = "isProjectMember",
  IsVerified = "isVerified",
  MobilePhone = "mobilePhone",
  Name = "name",
  NonJobContactRole = "nonJobContactRole",
  OfficePhone = "officePhone",
  Title = "title",
  UpdatedAt = "updatedAt",
  UpdatedBy = "updatedBy",
}

export type ContactScalarRelationFilter = {
  is?: InputMaybe<ContactWhereInput>;
  isNot?: InputMaybe<ContactWhereInput>;
};

export type ContactScalarWhereInput = {
  AND?: InputMaybe<Array<ContactScalarWhereInput>>;
  ContactPersonLocation?: InputMaybe<EnumLocationTypeNullableListFilter>;
  NOT?: InputMaybe<Array<ContactScalarWhereInput>>;
  OR?: InputMaybe<Array<ContactScalarWhereInput>>;
  PersonalTitle?: InputMaybe<EnumPersonalTitleTypeNullableFilter>;
  SeminarTargetAudience?: InputMaybe<EnumSeminarTargetAudienceTypeNullableListFilter>;
  address?: InputMaybe<StringNullableFilter>;
  businessLocation?: InputMaybe<StringNullableListFilter>;
  chineseName?: InputMaybe<StringNullableFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  createdBy?: InputMaybe<StringFilter>;
  crmMaterialLanguage?: InputMaybe<EnumLanguageNullableFilter>;
  department?: InputMaybe<StringNullableFilter>;
  email?: InputMaybe<StringNullableFilter>;
  fileId?: InputMaybe<StringNullableFilter>;
  giftAddress?: InputMaybe<StringNullableFilter>;
  gifting?: InputMaybe<EnumGiftingOptionsNullableFilter>;
  id?: InputMaybe<StringFilter>;
  isActive?: InputMaybe<BoolFilter>;
  isCrmContact?: InputMaybe<BoolFilter>;
  isProjectMember?: InputMaybe<BoolFilter>;
  isVerified?: InputMaybe<BoolFilter>;
  mobilePhone?: InputMaybe<StringNullableFilter>;
  name?: InputMaybe<StringNullableFilter>;
  nonJobContactRole?: InputMaybe<StringNullableFilter>;
  officePhone?: InputMaybe<StringNullableFilter>;
  title?: InputMaybe<StringNullableFilter>;
  updatedAt?: InputMaybe<DateTimeFilter>;
  updatedBy?: InputMaybe<StringFilter>;
};

export type ContactScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<ContactScalarWhereWithAggregatesInput>>;
  ContactPersonLocation?: InputMaybe<EnumLocationTypeNullableListFilter>;
  NOT?: InputMaybe<Array<ContactScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<ContactScalarWhereWithAggregatesInput>>;
  PersonalTitle?: InputMaybe<EnumPersonalTitleTypeNullableWithAggregatesFilter>;
  SeminarTargetAudience?: InputMaybe<EnumSeminarTargetAudienceTypeNullableListFilter>;
  address?: InputMaybe<StringNullableWithAggregatesFilter>;
  businessLocation?: InputMaybe<StringNullableListFilter>;
  chineseName?: InputMaybe<StringNullableWithAggregatesFilter>;
  createdAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  createdBy?: InputMaybe<StringWithAggregatesFilter>;
  crmMaterialLanguage?: InputMaybe<EnumLanguageNullableWithAggregatesFilter>;
  department?: InputMaybe<StringNullableWithAggregatesFilter>;
  email?: InputMaybe<StringNullableWithAggregatesFilter>;
  fileId?: InputMaybe<StringNullableWithAggregatesFilter>;
  giftAddress?: InputMaybe<StringNullableWithAggregatesFilter>;
  gifting?: InputMaybe<EnumGiftingOptionsNullableWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  isActive?: InputMaybe<BoolWithAggregatesFilter>;
  isCrmContact?: InputMaybe<BoolWithAggregatesFilter>;
  isProjectMember?: InputMaybe<BoolWithAggregatesFilter>;
  isVerified?: InputMaybe<BoolWithAggregatesFilter>;
  mobilePhone?: InputMaybe<StringNullableWithAggregatesFilter>;
  name?: InputMaybe<StringNullableWithAggregatesFilter>;
  nonJobContactRole?: InputMaybe<StringNullableWithAggregatesFilter>;
  officePhone?: InputMaybe<StringNullableWithAggregatesFilter>;
  title?: InputMaybe<StringNullableWithAggregatesFilter>;
  updatedAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  updatedBy?: InputMaybe<StringWithAggregatesFilter>;
};

export type ContactTableData = {
  ContactPersonLocation?: Maybe<Array<Maybe<LocationType>>>;
  chineseName: Scalars["String"]["output"];
  email: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  industryId: Scalars["String"]["output"];
  instantMessage: Array<Maybe<InstantMessage>>;
  isActive: Scalars["Boolean"]["output"];
  isCrmContact: Scalars["Boolean"]["output"];
  isVerified: Scalars["Boolean"]["output"];
  mobilePhone: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  officePhone: Scalars["String"]["output"];
  title: Scalars["String"]["output"];
};

export type ContactUncheckedCreateInput = {
  ContactOf?: InputMaybe<ClientUncheckedCreateNestedManyWithoutContactsInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageUncheckedCreateNestedManyWithoutContactInput>;
  PartnerOf?: InputMaybe<BusinessAssociateUncheckedCreateNestedManyWithoutPartnersInput>;
  PersonalTitle?: InputMaybe<PersonalTitleType>;
  ProfessionalPartyOf?: InputMaybe<ClientUncheckedCreateNestedManyWithoutProfessionalPartiesInput>;
  ReferrerOf?: InputMaybe<ClientUncheckedCreateNestedManyWithoutReferrersInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  crmMaterialLanguage?: InputMaybe<Language>;
  department?: InputMaybe<Scalars["String"]["input"]>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  fileId?: InputMaybe<Scalars["String"]["input"]>;
  giftAddress?: InputMaybe<Scalars["String"]["input"]>;
  gifting?: InputMaybe<GiftingOptions>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isCrmContact?: InputMaybe<Scalars["Boolean"]["input"]>;
  isProjectMember?: InputMaybe<Scalars["Boolean"]["input"]>;
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  mobilePhone?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  nonJobContactRole?: InputMaybe<Scalars["String"]["input"]>;
  officePhone?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type ContactUncheckedCreateNestedManyWithoutContactOfInput = {
  connect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ContactCreateOrConnectWithoutContactOfInput>>;
  create?: InputMaybe<Array<ContactCreateWithoutContactOfInput>>;
};

export type ContactUncheckedCreateNestedManyWithoutPartnerOfInput = {
  connect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ContactCreateOrConnectWithoutPartnerOfInput>>;
  create?: InputMaybe<Array<ContactCreateWithoutPartnerOfInput>>;
};

export type ContactUncheckedCreateNestedManyWithoutProfessionalPartyOfInput = {
  connect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ContactCreateOrConnectWithoutProfessionalPartyOfInput>>;
  create?: InputMaybe<Array<ContactCreateWithoutProfessionalPartyOfInput>>;
};

export type ContactUncheckedCreateNestedManyWithoutReferrerOfInput = {
  connect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ContactCreateOrConnectWithoutReferrerOfInput>>;
  create?: InputMaybe<Array<ContactCreateWithoutReferrerOfInput>>;
};

export type ContactUncheckedCreateNestedOneWithoutNameCardImageInput = {
  connect?: InputMaybe<ContactWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ContactCreateOrConnectWithoutNameCardImageInput>;
  create?: InputMaybe<ContactCreateWithoutNameCardImageInput>;
};

export type ContactUncheckedCreateWithoutContactOfInput = {
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageUncheckedCreateNestedManyWithoutContactInput>;
  PartnerOf?: InputMaybe<BusinessAssociateUncheckedCreateNestedManyWithoutPartnersInput>;
  PersonalTitle?: InputMaybe<PersonalTitleType>;
  ProfessionalPartyOf?: InputMaybe<ClientUncheckedCreateNestedManyWithoutProfessionalPartiesInput>;
  ReferrerOf?: InputMaybe<ClientUncheckedCreateNestedManyWithoutReferrersInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  crmMaterialLanguage?: InputMaybe<Language>;
  department?: InputMaybe<Scalars["String"]["input"]>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  fileId?: InputMaybe<Scalars["String"]["input"]>;
  giftAddress?: InputMaybe<Scalars["String"]["input"]>;
  gifting?: InputMaybe<GiftingOptions>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isCrmContact?: InputMaybe<Scalars["Boolean"]["input"]>;
  isProjectMember?: InputMaybe<Scalars["Boolean"]["input"]>;
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  mobilePhone?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  nonJobContactRole?: InputMaybe<Scalars["String"]["input"]>;
  officePhone?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type ContactUncheckedCreateWithoutInstantMessageInput = {
  ContactOf?: InputMaybe<ClientUncheckedCreateNestedManyWithoutContactsInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  PartnerOf?: InputMaybe<BusinessAssociateUncheckedCreateNestedManyWithoutPartnersInput>;
  PersonalTitle?: InputMaybe<PersonalTitleType>;
  ProfessionalPartyOf?: InputMaybe<ClientUncheckedCreateNestedManyWithoutProfessionalPartiesInput>;
  ReferrerOf?: InputMaybe<ClientUncheckedCreateNestedManyWithoutReferrersInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  crmMaterialLanguage?: InputMaybe<Language>;
  department?: InputMaybe<Scalars["String"]["input"]>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  fileId?: InputMaybe<Scalars["String"]["input"]>;
  giftAddress?: InputMaybe<Scalars["String"]["input"]>;
  gifting?: InputMaybe<GiftingOptions>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isCrmContact?: InputMaybe<Scalars["Boolean"]["input"]>;
  isProjectMember?: InputMaybe<Scalars["Boolean"]["input"]>;
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  mobilePhone?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  nonJobContactRole?: InputMaybe<Scalars["String"]["input"]>;
  officePhone?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type ContactUncheckedCreateWithoutNameCardImageInput = {
  ContactOf?: InputMaybe<ClientUncheckedCreateNestedManyWithoutContactsInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageUncheckedCreateNestedManyWithoutContactInput>;
  PartnerOf?: InputMaybe<BusinessAssociateUncheckedCreateNestedManyWithoutPartnersInput>;
  PersonalTitle?: InputMaybe<PersonalTitleType>;
  ProfessionalPartyOf?: InputMaybe<ClientUncheckedCreateNestedManyWithoutProfessionalPartiesInput>;
  ReferrerOf?: InputMaybe<ClientUncheckedCreateNestedManyWithoutReferrersInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  crmMaterialLanguage?: InputMaybe<Language>;
  department?: InputMaybe<Scalars["String"]["input"]>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  giftAddress?: InputMaybe<Scalars["String"]["input"]>;
  gifting?: InputMaybe<GiftingOptions>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isCrmContact?: InputMaybe<Scalars["Boolean"]["input"]>;
  isProjectMember?: InputMaybe<Scalars["Boolean"]["input"]>;
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  mobilePhone?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  nonJobContactRole?: InputMaybe<Scalars["String"]["input"]>;
  officePhone?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type ContactUncheckedCreateWithoutPartnerOfInput = {
  ContactOf?: InputMaybe<ClientUncheckedCreateNestedManyWithoutContactsInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageUncheckedCreateNestedManyWithoutContactInput>;
  PersonalTitle?: InputMaybe<PersonalTitleType>;
  ProfessionalPartyOf?: InputMaybe<ClientUncheckedCreateNestedManyWithoutProfessionalPartiesInput>;
  ReferrerOf?: InputMaybe<ClientUncheckedCreateNestedManyWithoutReferrersInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  crmMaterialLanguage?: InputMaybe<Language>;
  department?: InputMaybe<Scalars["String"]["input"]>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  fileId?: InputMaybe<Scalars["String"]["input"]>;
  giftAddress?: InputMaybe<Scalars["String"]["input"]>;
  gifting?: InputMaybe<GiftingOptions>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isCrmContact?: InputMaybe<Scalars["Boolean"]["input"]>;
  isProjectMember?: InputMaybe<Scalars["Boolean"]["input"]>;
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  mobilePhone?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  nonJobContactRole?: InputMaybe<Scalars["String"]["input"]>;
  officePhone?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type ContactUncheckedCreateWithoutProfessionalPartyOfInput = {
  ContactOf?: InputMaybe<ClientUncheckedCreateNestedManyWithoutContactsInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageUncheckedCreateNestedManyWithoutContactInput>;
  PartnerOf?: InputMaybe<BusinessAssociateUncheckedCreateNestedManyWithoutPartnersInput>;
  PersonalTitle?: InputMaybe<PersonalTitleType>;
  ReferrerOf?: InputMaybe<ClientUncheckedCreateNestedManyWithoutReferrersInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  crmMaterialLanguage?: InputMaybe<Language>;
  department?: InputMaybe<Scalars["String"]["input"]>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  fileId?: InputMaybe<Scalars["String"]["input"]>;
  giftAddress?: InputMaybe<Scalars["String"]["input"]>;
  gifting?: InputMaybe<GiftingOptions>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isCrmContact?: InputMaybe<Scalars["Boolean"]["input"]>;
  isProjectMember?: InputMaybe<Scalars["Boolean"]["input"]>;
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  mobilePhone?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  nonJobContactRole?: InputMaybe<Scalars["String"]["input"]>;
  officePhone?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type ContactUncheckedCreateWithoutReferrerOfInput = {
  ContactOf?: InputMaybe<ClientUncheckedCreateNestedManyWithoutContactsInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageUncheckedCreateNestedManyWithoutContactInput>;
  PartnerOf?: InputMaybe<BusinessAssociateUncheckedCreateNestedManyWithoutPartnersInput>;
  PersonalTitle?: InputMaybe<PersonalTitleType>;
  ProfessionalPartyOf?: InputMaybe<ClientUncheckedCreateNestedManyWithoutProfessionalPartiesInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  crmMaterialLanguage?: InputMaybe<Language>;
  department?: InputMaybe<Scalars["String"]["input"]>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  fileId?: InputMaybe<Scalars["String"]["input"]>;
  giftAddress?: InputMaybe<Scalars["String"]["input"]>;
  gifting?: InputMaybe<GiftingOptions>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  isCrmContact?: InputMaybe<Scalars["Boolean"]["input"]>;
  isProjectMember?: InputMaybe<Scalars["Boolean"]["input"]>;
  isVerified?: InputMaybe<Scalars["Boolean"]["input"]>;
  mobilePhone?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  nonJobContactRole?: InputMaybe<Scalars["String"]["input"]>;
  officePhone?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type ContactUncheckedUpdateInput = {
  ContactOf?: InputMaybe<ClientUncheckedUpdateManyWithoutContactsNestedInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageUncheckedUpdateManyWithoutContactNestedInput>;
  PartnerOf?: InputMaybe<BusinessAssociateUncheckedUpdateManyWithoutPartnersNestedInput>;
  PersonalTitle?: InputMaybe<NullableEnumPersonalTitleTypeFieldUpdateOperationsInput>;
  ProfessionalPartyOf?: InputMaybe<ClientUncheckedUpdateManyWithoutProfessionalPartiesNestedInput>;
  ReferrerOf?: InputMaybe<ClientUncheckedUpdateManyWithoutReferrersNestedInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  crmMaterialLanguage?: InputMaybe<NullableEnumLanguageFieldUpdateOperationsInput>;
  department?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  email?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  fileId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  giftAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  gifting?: InputMaybe<NullableEnumGiftingOptionsFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isCrmContact?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isProjectMember?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  mobilePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  nonJobContactRole?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  officePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  title?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ContactUncheckedUpdateManyInput = {
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  PersonalTitle?: InputMaybe<NullableEnumPersonalTitleTypeFieldUpdateOperationsInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  crmMaterialLanguage?: InputMaybe<NullableEnumLanguageFieldUpdateOperationsInput>;
  department?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  email?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  fileId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  giftAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  gifting?: InputMaybe<NullableEnumGiftingOptionsFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isCrmContact?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isProjectMember?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  mobilePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  nonJobContactRole?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  officePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  title?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ContactUncheckedUpdateManyWithoutContactOfInput = {
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  PersonalTitle?: InputMaybe<NullableEnumPersonalTitleTypeFieldUpdateOperationsInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  crmMaterialLanguage?: InputMaybe<NullableEnumLanguageFieldUpdateOperationsInput>;
  department?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  email?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  fileId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  giftAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  gifting?: InputMaybe<NullableEnumGiftingOptionsFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isCrmContact?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isProjectMember?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  mobilePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  nonJobContactRole?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  officePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  title?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ContactUncheckedUpdateManyWithoutContactOfNestedInput = {
  connect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ContactCreateOrConnectWithoutContactOfInput>>;
  create?: InputMaybe<Array<ContactCreateWithoutContactOfInput>>;
  delete?: InputMaybe<Array<ContactWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ContactScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  set?: InputMaybe<Array<ContactWhereUniqueInput>>;
  update?: InputMaybe<Array<ContactUpdateWithWhereUniqueWithoutContactOfInput>>;
  updateMany?: InputMaybe<Array<ContactUpdateManyWithWhereWithoutContactOfInput>>;
  upsert?: InputMaybe<Array<ContactUpsertWithWhereUniqueWithoutContactOfInput>>;
};

export type ContactUncheckedUpdateManyWithoutPartnerOfInput = {
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  PersonalTitle?: InputMaybe<NullableEnumPersonalTitleTypeFieldUpdateOperationsInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  crmMaterialLanguage?: InputMaybe<NullableEnumLanguageFieldUpdateOperationsInput>;
  department?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  email?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  fileId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  giftAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  gifting?: InputMaybe<NullableEnumGiftingOptionsFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isCrmContact?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isProjectMember?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  mobilePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  nonJobContactRole?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  officePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  title?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ContactUncheckedUpdateManyWithoutPartnerOfNestedInput = {
  connect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ContactCreateOrConnectWithoutPartnerOfInput>>;
  create?: InputMaybe<Array<ContactCreateWithoutPartnerOfInput>>;
  delete?: InputMaybe<Array<ContactWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ContactScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  set?: InputMaybe<Array<ContactWhereUniqueInput>>;
  update?: InputMaybe<Array<ContactUpdateWithWhereUniqueWithoutPartnerOfInput>>;
  updateMany?: InputMaybe<Array<ContactUpdateManyWithWhereWithoutPartnerOfInput>>;
  upsert?: InputMaybe<Array<ContactUpsertWithWhereUniqueWithoutPartnerOfInput>>;
};

export type ContactUncheckedUpdateManyWithoutProfessionalPartyOfInput = {
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  PersonalTitle?: InputMaybe<NullableEnumPersonalTitleTypeFieldUpdateOperationsInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  crmMaterialLanguage?: InputMaybe<NullableEnumLanguageFieldUpdateOperationsInput>;
  department?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  email?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  fileId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  giftAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  gifting?: InputMaybe<NullableEnumGiftingOptionsFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isCrmContact?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isProjectMember?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  mobilePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  nonJobContactRole?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  officePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  title?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ContactUncheckedUpdateManyWithoutProfessionalPartyOfNestedInput = {
  connect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ContactCreateOrConnectWithoutProfessionalPartyOfInput>>;
  create?: InputMaybe<Array<ContactCreateWithoutProfessionalPartyOfInput>>;
  delete?: InputMaybe<Array<ContactWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ContactScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  set?: InputMaybe<Array<ContactWhereUniqueInput>>;
  update?: InputMaybe<Array<ContactUpdateWithWhereUniqueWithoutProfessionalPartyOfInput>>;
  updateMany?: InputMaybe<Array<ContactUpdateManyWithWhereWithoutProfessionalPartyOfInput>>;
  upsert?: InputMaybe<Array<ContactUpsertWithWhereUniqueWithoutProfessionalPartyOfInput>>;
};

export type ContactUncheckedUpdateManyWithoutReferrerOfInput = {
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  PersonalTitle?: InputMaybe<NullableEnumPersonalTitleTypeFieldUpdateOperationsInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  crmMaterialLanguage?: InputMaybe<NullableEnumLanguageFieldUpdateOperationsInput>;
  department?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  email?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  fileId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  giftAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  gifting?: InputMaybe<NullableEnumGiftingOptionsFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isCrmContact?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isProjectMember?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  mobilePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  nonJobContactRole?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  officePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  title?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ContactUncheckedUpdateManyWithoutReferrerOfNestedInput = {
  connect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ContactCreateOrConnectWithoutReferrerOfInput>>;
  create?: InputMaybe<Array<ContactCreateWithoutReferrerOfInput>>;
  delete?: InputMaybe<Array<ContactWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ContactScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  set?: InputMaybe<Array<ContactWhereUniqueInput>>;
  update?: InputMaybe<Array<ContactUpdateWithWhereUniqueWithoutReferrerOfInput>>;
  updateMany?: InputMaybe<Array<ContactUpdateManyWithWhereWithoutReferrerOfInput>>;
  upsert?: InputMaybe<Array<ContactUpsertWithWhereUniqueWithoutReferrerOfInput>>;
};

export type ContactUncheckedUpdateOneWithoutNameCardImageNestedInput = {
  connect?: InputMaybe<ContactWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ContactCreateOrConnectWithoutNameCardImageInput>;
  create?: InputMaybe<ContactCreateWithoutNameCardImageInput>;
  delete?: InputMaybe<ContactWhereInput>;
  disconnect?: InputMaybe<ContactWhereInput>;
  update?: InputMaybe<ContactUpdateToOneWithWhereWithoutNameCardImageInput>;
  upsert?: InputMaybe<ContactUpsertWithoutNameCardImageInput>;
};

export type ContactUncheckedUpdateWithoutContactOfInput = {
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageUncheckedUpdateManyWithoutContactNestedInput>;
  PartnerOf?: InputMaybe<BusinessAssociateUncheckedUpdateManyWithoutPartnersNestedInput>;
  PersonalTitle?: InputMaybe<NullableEnumPersonalTitleTypeFieldUpdateOperationsInput>;
  ProfessionalPartyOf?: InputMaybe<ClientUncheckedUpdateManyWithoutProfessionalPartiesNestedInput>;
  ReferrerOf?: InputMaybe<ClientUncheckedUpdateManyWithoutReferrersNestedInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  crmMaterialLanguage?: InputMaybe<NullableEnumLanguageFieldUpdateOperationsInput>;
  department?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  email?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  fileId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  giftAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  gifting?: InputMaybe<NullableEnumGiftingOptionsFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isCrmContact?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isProjectMember?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  mobilePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  nonJobContactRole?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  officePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  title?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ContactUncheckedUpdateWithoutInstantMessageInput = {
  ContactOf?: InputMaybe<ClientUncheckedUpdateManyWithoutContactsNestedInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  PartnerOf?: InputMaybe<BusinessAssociateUncheckedUpdateManyWithoutPartnersNestedInput>;
  PersonalTitle?: InputMaybe<NullableEnumPersonalTitleTypeFieldUpdateOperationsInput>;
  ProfessionalPartyOf?: InputMaybe<ClientUncheckedUpdateManyWithoutProfessionalPartiesNestedInput>;
  ReferrerOf?: InputMaybe<ClientUncheckedUpdateManyWithoutReferrersNestedInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  crmMaterialLanguage?: InputMaybe<NullableEnumLanguageFieldUpdateOperationsInput>;
  department?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  email?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  fileId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  giftAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  gifting?: InputMaybe<NullableEnumGiftingOptionsFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isCrmContact?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isProjectMember?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  mobilePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  nonJobContactRole?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  officePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  title?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ContactUncheckedUpdateWithoutNameCardImageInput = {
  ContactOf?: InputMaybe<ClientUncheckedUpdateManyWithoutContactsNestedInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageUncheckedUpdateManyWithoutContactNestedInput>;
  PartnerOf?: InputMaybe<BusinessAssociateUncheckedUpdateManyWithoutPartnersNestedInput>;
  PersonalTitle?: InputMaybe<NullableEnumPersonalTitleTypeFieldUpdateOperationsInput>;
  ProfessionalPartyOf?: InputMaybe<ClientUncheckedUpdateManyWithoutProfessionalPartiesNestedInput>;
  ReferrerOf?: InputMaybe<ClientUncheckedUpdateManyWithoutReferrersNestedInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  crmMaterialLanguage?: InputMaybe<NullableEnumLanguageFieldUpdateOperationsInput>;
  department?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  email?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  giftAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  gifting?: InputMaybe<NullableEnumGiftingOptionsFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isCrmContact?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isProjectMember?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  mobilePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  nonJobContactRole?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  officePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  title?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ContactUncheckedUpdateWithoutPartnerOfInput = {
  ContactOf?: InputMaybe<ClientUncheckedUpdateManyWithoutContactsNestedInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageUncheckedUpdateManyWithoutContactNestedInput>;
  PersonalTitle?: InputMaybe<NullableEnumPersonalTitleTypeFieldUpdateOperationsInput>;
  ProfessionalPartyOf?: InputMaybe<ClientUncheckedUpdateManyWithoutProfessionalPartiesNestedInput>;
  ReferrerOf?: InputMaybe<ClientUncheckedUpdateManyWithoutReferrersNestedInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  crmMaterialLanguage?: InputMaybe<NullableEnumLanguageFieldUpdateOperationsInput>;
  department?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  email?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  fileId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  giftAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  gifting?: InputMaybe<NullableEnumGiftingOptionsFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isCrmContact?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isProjectMember?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  mobilePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  nonJobContactRole?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  officePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  title?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ContactUncheckedUpdateWithoutProfessionalPartyOfInput = {
  ContactOf?: InputMaybe<ClientUncheckedUpdateManyWithoutContactsNestedInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageUncheckedUpdateManyWithoutContactNestedInput>;
  PartnerOf?: InputMaybe<BusinessAssociateUncheckedUpdateManyWithoutPartnersNestedInput>;
  PersonalTitle?: InputMaybe<NullableEnumPersonalTitleTypeFieldUpdateOperationsInput>;
  ReferrerOf?: InputMaybe<ClientUncheckedUpdateManyWithoutReferrersNestedInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  crmMaterialLanguage?: InputMaybe<NullableEnumLanguageFieldUpdateOperationsInput>;
  department?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  email?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  fileId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  giftAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  gifting?: InputMaybe<NullableEnumGiftingOptionsFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isCrmContact?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isProjectMember?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  mobilePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  nonJobContactRole?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  officePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  title?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ContactUncheckedUpdateWithoutReferrerOfInput = {
  ContactOf?: InputMaybe<ClientUncheckedUpdateManyWithoutContactsNestedInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageUncheckedUpdateManyWithoutContactNestedInput>;
  PartnerOf?: InputMaybe<BusinessAssociateUncheckedUpdateManyWithoutPartnersNestedInput>;
  PersonalTitle?: InputMaybe<NullableEnumPersonalTitleTypeFieldUpdateOperationsInput>;
  ProfessionalPartyOf?: InputMaybe<ClientUncheckedUpdateManyWithoutProfessionalPartiesNestedInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  crmMaterialLanguage?: InputMaybe<NullableEnumLanguageFieldUpdateOperationsInput>;
  department?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  email?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  fileId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  giftAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  gifting?: InputMaybe<NullableEnumGiftingOptionsFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isCrmContact?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isProjectMember?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  mobilePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  nonJobContactRole?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  officePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  title?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ContactUpdateContactPersonLocationInput = {
  push?: InputMaybe<Array<LocationType>>;
  set?: InputMaybe<Array<LocationType>>;
};

export type ContactUpdateInput = {
  ContactOf?: InputMaybe<ClientUpdateManyWithoutContactsNestedInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageUpdateManyWithoutContactNestedInput>;
  NameCardImage?: InputMaybe<FileUpdateOneWithoutContactNestedInput>;
  PartnerOf?: InputMaybe<BusinessAssociateUpdateManyWithoutPartnersNestedInput>;
  PersonalTitle?: InputMaybe<NullableEnumPersonalTitleTypeFieldUpdateOperationsInput>;
  ProfessionalPartyOf?: InputMaybe<ClientUpdateManyWithoutProfessionalPartiesNestedInput>;
  ReferrerOf?: InputMaybe<ClientUpdateManyWithoutReferrersNestedInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  crmMaterialLanguage?: InputMaybe<NullableEnumLanguageFieldUpdateOperationsInput>;
  department?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  email?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  giftAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  gifting?: InputMaybe<NullableEnumGiftingOptionsFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isCrmContact?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isProjectMember?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  mobilePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  nonJobContactRole?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  officePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  title?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ContactUpdateManyMutationInput = {
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  PersonalTitle?: InputMaybe<NullableEnumPersonalTitleTypeFieldUpdateOperationsInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  crmMaterialLanguage?: InputMaybe<NullableEnumLanguageFieldUpdateOperationsInput>;
  department?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  email?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  giftAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  gifting?: InputMaybe<NullableEnumGiftingOptionsFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isCrmContact?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isProjectMember?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  mobilePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  nonJobContactRole?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  officePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  title?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ContactUpdateManyWithWhereWithoutContactOfInput = {
  data: ContactUpdateManyMutationInput;
  where: ContactScalarWhereInput;
};

export type ContactUpdateManyWithWhereWithoutPartnerOfInput = {
  data: ContactUpdateManyMutationInput;
  where: ContactScalarWhereInput;
};

export type ContactUpdateManyWithWhereWithoutProfessionalPartyOfInput = {
  data: ContactUpdateManyMutationInput;
  where: ContactScalarWhereInput;
};

export type ContactUpdateManyWithWhereWithoutReferrerOfInput = {
  data: ContactUpdateManyMutationInput;
  where: ContactScalarWhereInput;
};

export type ContactUpdateManyWithoutContactOfNestedInput = {
  connect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ContactCreateOrConnectWithoutContactOfInput>>;
  create?: InputMaybe<Array<ContactCreateWithoutContactOfInput>>;
  delete?: InputMaybe<Array<ContactWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ContactScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  set?: InputMaybe<Array<ContactWhereUniqueInput>>;
  update?: InputMaybe<Array<ContactUpdateWithWhereUniqueWithoutContactOfInput>>;
  updateMany?: InputMaybe<Array<ContactUpdateManyWithWhereWithoutContactOfInput>>;
  upsert?: InputMaybe<Array<ContactUpsertWithWhereUniqueWithoutContactOfInput>>;
};

export type ContactUpdateManyWithoutPartnerOfNestedInput = {
  connect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ContactCreateOrConnectWithoutPartnerOfInput>>;
  create?: InputMaybe<Array<ContactCreateWithoutPartnerOfInput>>;
  delete?: InputMaybe<Array<ContactWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ContactScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  set?: InputMaybe<Array<ContactWhereUniqueInput>>;
  update?: InputMaybe<Array<ContactUpdateWithWhereUniqueWithoutPartnerOfInput>>;
  updateMany?: InputMaybe<Array<ContactUpdateManyWithWhereWithoutPartnerOfInput>>;
  upsert?: InputMaybe<Array<ContactUpsertWithWhereUniqueWithoutPartnerOfInput>>;
};

export type ContactUpdateManyWithoutProfessionalPartyOfNestedInput = {
  connect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ContactCreateOrConnectWithoutProfessionalPartyOfInput>>;
  create?: InputMaybe<Array<ContactCreateWithoutProfessionalPartyOfInput>>;
  delete?: InputMaybe<Array<ContactWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ContactScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  set?: InputMaybe<Array<ContactWhereUniqueInput>>;
  update?: InputMaybe<Array<ContactUpdateWithWhereUniqueWithoutProfessionalPartyOfInput>>;
  updateMany?: InputMaybe<Array<ContactUpdateManyWithWhereWithoutProfessionalPartyOfInput>>;
  upsert?: InputMaybe<Array<ContactUpsertWithWhereUniqueWithoutProfessionalPartyOfInput>>;
};

export type ContactUpdateManyWithoutReferrerOfNestedInput = {
  connect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ContactCreateOrConnectWithoutReferrerOfInput>>;
  create?: InputMaybe<Array<ContactCreateWithoutReferrerOfInput>>;
  delete?: InputMaybe<Array<ContactWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ContactScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ContactWhereUniqueInput>>;
  set?: InputMaybe<Array<ContactWhereUniqueInput>>;
  update?: InputMaybe<Array<ContactUpdateWithWhereUniqueWithoutReferrerOfInput>>;
  updateMany?: InputMaybe<Array<ContactUpdateManyWithWhereWithoutReferrerOfInput>>;
  upsert?: InputMaybe<Array<ContactUpsertWithWhereUniqueWithoutReferrerOfInput>>;
};

export type ContactUpdateOneRequiredWithoutInstantMessageNestedInput = {
  connect?: InputMaybe<ContactWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ContactCreateOrConnectWithoutInstantMessageInput>;
  create?: InputMaybe<ContactCreateWithoutInstantMessageInput>;
  update?: InputMaybe<ContactUpdateToOneWithWhereWithoutInstantMessageInput>;
  upsert?: InputMaybe<ContactUpsertWithoutInstantMessageInput>;
};

export type ContactUpdateOneWithoutNameCardImageNestedInput = {
  connect?: InputMaybe<ContactWhereUniqueInput>;
  connectOrCreate?: InputMaybe<ContactCreateOrConnectWithoutNameCardImageInput>;
  create?: InputMaybe<ContactCreateWithoutNameCardImageInput>;
  delete?: InputMaybe<ContactWhereInput>;
  disconnect?: InputMaybe<ContactWhereInput>;
  update?: InputMaybe<ContactUpdateToOneWithWhereWithoutNameCardImageInput>;
  upsert?: InputMaybe<ContactUpsertWithoutNameCardImageInput>;
};

export type ContactUpdateSeminarTargetAudienceInput = {
  push?: InputMaybe<Array<SeminarTargetAudienceType>>;
  set?: InputMaybe<Array<SeminarTargetAudienceType>>;
};

export type ContactUpdateToOneWithWhereWithoutInstantMessageInput = {
  data: ContactUpdateWithoutInstantMessageInput;
  where?: InputMaybe<ContactWhereInput>;
};

export type ContactUpdateToOneWithWhereWithoutNameCardImageInput = {
  data: ContactUpdateWithoutNameCardImageInput;
  where?: InputMaybe<ContactWhereInput>;
};

export type ContactUpdateWithWhereUniqueWithoutContactOfInput = {
  data: ContactUpdateWithoutContactOfInput;
  where: ContactWhereUniqueInput;
};

export type ContactUpdateWithWhereUniqueWithoutPartnerOfInput = {
  data: ContactUpdateWithoutPartnerOfInput;
  where: ContactWhereUniqueInput;
};

export type ContactUpdateWithWhereUniqueWithoutProfessionalPartyOfInput = {
  data: ContactUpdateWithoutProfessionalPartyOfInput;
  where: ContactWhereUniqueInput;
};

export type ContactUpdateWithWhereUniqueWithoutReferrerOfInput = {
  data: ContactUpdateWithoutReferrerOfInput;
  where: ContactWhereUniqueInput;
};

export type ContactUpdateWithoutContactOfInput = {
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageUpdateManyWithoutContactNestedInput>;
  NameCardImage?: InputMaybe<FileUpdateOneWithoutContactNestedInput>;
  PartnerOf?: InputMaybe<BusinessAssociateUpdateManyWithoutPartnersNestedInput>;
  PersonalTitle?: InputMaybe<NullableEnumPersonalTitleTypeFieldUpdateOperationsInput>;
  ProfessionalPartyOf?: InputMaybe<ClientUpdateManyWithoutProfessionalPartiesNestedInput>;
  ReferrerOf?: InputMaybe<ClientUpdateManyWithoutReferrersNestedInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  crmMaterialLanguage?: InputMaybe<NullableEnumLanguageFieldUpdateOperationsInput>;
  department?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  email?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  giftAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  gifting?: InputMaybe<NullableEnumGiftingOptionsFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isCrmContact?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isProjectMember?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  mobilePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  nonJobContactRole?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  officePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  title?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ContactUpdateWithoutInstantMessageInput = {
  ContactOf?: InputMaybe<ClientUpdateManyWithoutContactsNestedInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  NameCardImage?: InputMaybe<FileUpdateOneWithoutContactNestedInput>;
  PartnerOf?: InputMaybe<BusinessAssociateUpdateManyWithoutPartnersNestedInput>;
  PersonalTitle?: InputMaybe<NullableEnumPersonalTitleTypeFieldUpdateOperationsInput>;
  ProfessionalPartyOf?: InputMaybe<ClientUpdateManyWithoutProfessionalPartiesNestedInput>;
  ReferrerOf?: InputMaybe<ClientUpdateManyWithoutReferrersNestedInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  crmMaterialLanguage?: InputMaybe<NullableEnumLanguageFieldUpdateOperationsInput>;
  department?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  email?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  giftAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  gifting?: InputMaybe<NullableEnumGiftingOptionsFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isCrmContact?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isProjectMember?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  mobilePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  nonJobContactRole?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  officePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  title?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ContactUpdateWithoutNameCardImageInput = {
  ContactOf?: InputMaybe<ClientUpdateManyWithoutContactsNestedInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageUpdateManyWithoutContactNestedInput>;
  PartnerOf?: InputMaybe<BusinessAssociateUpdateManyWithoutPartnersNestedInput>;
  PersonalTitle?: InputMaybe<NullableEnumPersonalTitleTypeFieldUpdateOperationsInput>;
  ProfessionalPartyOf?: InputMaybe<ClientUpdateManyWithoutProfessionalPartiesNestedInput>;
  ReferrerOf?: InputMaybe<ClientUpdateManyWithoutReferrersNestedInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  crmMaterialLanguage?: InputMaybe<NullableEnumLanguageFieldUpdateOperationsInput>;
  department?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  email?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  giftAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  gifting?: InputMaybe<NullableEnumGiftingOptionsFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isCrmContact?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isProjectMember?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  mobilePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  nonJobContactRole?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  officePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  title?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ContactUpdateWithoutPartnerOfInput = {
  ContactOf?: InputMaybe<ClientUpdateManyWithoutContactsNestedInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageUpdateManyWithoutContactNestedInput>;
  NameCardImage?: InputMaybe<FileUpdateOneWithoutContactNestedInput>;
  PersonalTitle?: InputMaybe<NullableEnumPersonalTitleTypeFieldUpdateOperationsInput>;
  ProfessionalPartyOf?: InputMaybe<ClientUpdateManyWithoutProfessionalPartiesNestedInput>;
  ReferrerOf?: InputMaybe<ClientUpdateManyWithoutReferrersNestedInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  crmMaterialLanguage?: InputMaybe<NullableEnumLanguageFieldUpdateOperationsInput>;
  department?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  email?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  giftAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  gifting?: InputMaybe<NullableEnumGiftingOptionsFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isCrmContact?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isProjectMember?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  mobilePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  nonJobContactRole?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  officePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  title?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ContactUpdateWithoutProfessionalPartyOfInput = {
  ContactOf?: InputMaybe<ClientUpdateManyWithoutContactsNestedInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageUpdateManyWithoutContactNestedInput>;
  NameCardImage?: InputMaybe<FileUpdateOneWithoutContactNestedInput>;
  PartnerOf?: InputMaybe<BusinessAssociateUpdateManyWithoutPartnersNestedInput>;
  PersonalTitle?: InputMaybe<NullableEnumPersonalTitleTypeFieldUpdateOperationsInput>;
  ReferrerOf?: InputMaybe<ClientUpdateManyWithoutReferrersNestedInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  crmMaterialLanguage?: InputMaybe<NullableEnumLanguageFieldUpdateOperationsInput>;
  department?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  email?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  giftAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  gifting?: InputMaybe<NullableEnumGiftingOptionsFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isCrmContact?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isProjectMember?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  mobilePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  nonJobContactRole?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  officePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  title?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ContactUpdateWithoutReferrerOfInput = {
  ContactOf?: InputMaybe<ClientUpdateManyWithoutContactsNestedInput>;
  ContactPersonLocation?: InputMaybe<Array<LocationType>>;
  InstantMessage?: InputMaybe<InstantMessageUpdateManyWithoutContactNestedInput>;
  NameCardImage?: InputMaybe<FileUpdateOneWithoutContactNestedInput>;
  PartnerOf?: InputMaybe<BusinessAssociateUpdateManyWithoutPartnersNestedInput>;
  PersonalTitle?: InputMaybe<NullableEnumPersonalTitleTypeFieldUpdateOperationsInput>;
  ProfessionalPartyOf?: InputMaybe<ClientUpdateManyWithoutProfessionalPartiesNestedInput>;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  businessLocation?: InputMaybe<Array<Scalars["String"]["input"]>>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  crmMaterialLanguage?: InputMaybe<NullableEnumLanguageFieldUpdateOperationsInput>;
  department?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  email?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  giftAddress?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  gifting?: InputMaybe<NullableEnumGiftingOptionsFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isActive?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isCrmContact?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isProjectMember?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isVerified?: InputMaybe<BoolFieldUpdateOperationsInput>;
  mobilePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  nonJobContactRole?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  officePhone?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  title?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ContactUpdatebusinessLocationInput = {
  push?: InputMaybe<Array<Scalars["String"]["input"]>>;
  set?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type ContactUpsertWithWhereUniqueWithoutContactOfInput = {
  create: ContactCreateWithoutContactOfInput;
  update: ContactUpdateWithoutContactOfInput;
  where: ContactWhereUniqueInput;
};

export type ContactUpsertWithWhereUniqueWithoutPartnerOfInput = {
  create: ContactCreateWithoutPartnerOfInput;
  update: ContactUpdateWithoutPartnerOfInput;
  where: ContactWhereUniqueInput;
};

export type ContactUpsertWithWhereUniqueWithoutProfessionalPartyOfInput = {
  create: ContactCreateWithoutProfessionalPartyOfInput;
  update: ContactUpdateWithoutProfessionalPartyOfInput;
  where: ContactWhereUniqueInput;
};

export type ContactUpsertWithWhereUniqueWithoutReferrerOfInput = {
  create: ContactCreateWithoutReferrerOfInput;
  update: ContactUpdateWithoutReferrerOfInput;
  where: ContactWhereUniqueInput;
};

export type ContactUpsertWithoutInstantMessageInput = {
  create: ContactCreateWithoutInstantMessageInput;
  update: ContactUpdateWithoutInstantMessageInput;
  where?: InputMaybe<ContactWhereInput>;
};

export type ContactUpsertWithoutNameCardImageInput = {
  create: ContactCreateWithoutNameCardImageInput;
  update: ContactUpdateWithoutNameCardImageInput;
  where?: InputMaybe<ContactWhereInput>;
};

export type ContactWhereInput = {
  AND?: InputMaybe<Array<ContactWhereInput>>;
  ContactOf?: InputMaybe<ClientListRelationFilter>;
  ContactPersonLocation?: InputMaybe<EnumLocationTypeNullableListFilter>;
  InstantMessage?: InputMaybe<InstantMessageListRelationFilter>;
  NOT?: InputMaybe<Array<ContactWhereInput>>;
  NameCardImage?: InputMaybe<FileNullableScalarRelationFilter>;
  OR?: InputMaybe<Array<ContactWhereInput>>;
  PartnerOf?: InputMaybe<BusinessAssociateListRelationFilter>;
  PersonalTitle?: InputMaybe<EnumPersonalTitleTypeNullableFilter>;
  ProfessionalPartyOf?: InputMaybe<ClientListRelationFilter>;
  ReferrerOf?: InputMaybe<ClientListRelationFilter>;
  SeminarTargetAudience?: InputMaybe<EnumSeminarTargetAudienceTypeNullableListFilter>;
  address?: InputMaybe<StringNullableFilter>;
  businessLocation?: InputMaybe<StringNullableListFilter>;
  chineseName?: InputMaybe<StringNullableFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  createdBy?: InputMaybe<StringFilter>;
  crmMaterialLanguage?: InputMaybe<EnumLanguageNullableFilter>;
  department?: InputMaybe<StringNullableFilter>;
  email?: InputMaybe<StringNullableFilter>;
  fileId?: InputMaybe<StringNullableFilter>;
  giftAddress?: InputMaybe<StringNullableFilter>;
  gifting?: InputMaybe<EnumGiftingOptionsNullableFilter>;
  id?: InputMaybe<StringFilter>;
  isActive?: InputMaybe<BoolFilter>;
  isCrmContact?: InputMaybe<BoolFilter>;
  isProjectMember?: InputMaybe<BoolFilter>;
  isVerified?: InputMaybe<BoolFilter>;
  mobilePhone?: InputMaybe<StringNullableFilter>;
  name?: InputMaybe<StringNullableFilter>;
  nonJobContactRole?: InputMaybe<StringNullableFilter>;
  officePhone?: InputMaybe<StringNullableFilter>;
  title?: InputMaybe<StringNullableFilter>;
  updatedAt?: InputMaybe<DateTimeFilter>;
  updatedBy?: InputMaybe<StringFilter>;
};

export type ContactWhereUniqueInput = {
  AND?: InputMaybe<Array<ContactWhereInput>>;
  ContactOf?: InputMaybe<ClientListRelationFilter>;
  ContactPersonLocation?: InputMaybe<EnumLocationTypeNullableListFilter>;
  InstantMessage?: InputMaybe<InstantMessageListRelationFilter>;
  NOT?: InputMaybe<Array<ContactWhereInput>>;
  NameCardImage?: InputMaybe<FileNullableScalarRelationFilter>;
  OR?: InputMaybe<Array<ContactWhereInput>>;
  PartnerOf?: InputMaybe<BusinessAssociateListRelationFilter>;
  PersonalTitle?: InputMaybe<EnumPersonalTitleTypeNullableFilter>;
  ProfessionalPartyOf?: InputMaybe<ClientListRelationFilter>;
  ReferrerOf?: InputMaybe<ClientListRelationFilter>;
  SeminarTargetAudience?: InputMaybe<EnumSeminarTargetAudienceTypeNullableListFilter>;
  address?: InputMaybe<StringNullableFilter>;
  businessLocation?: InputMaybe<StringNullableListFilter>;
  chineseName?: InputMaybe<StringNullableFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  createdBy?: InputMaybe<StringFilter>;
  crmMaterialLanguage?: InputMaybe<EnumLanguageNullableFilter>;
  department?: InputMaybe<StringNullableFilter>;
  email?: InputMaybe<StringNullableFilter>;
  fileId?: InputMaybe<Scalars["String"]["input"]>;
  giftAddress?: InputMaybe<StringNullableFilter>;
  gifting?: InputMaybe<EnumGiftingOptionsNullableFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<BoolFilter>;
  isCrmContact?: InputMaybe<BoolFilter>;
  isProjectMember?: InputMaybe<BoolFilter>;
  isVerified?: InputMaybe<BoolFilter>;
  mobilePhone?: InputMaybe<StringNullableFilter>;
  name?: InputMaybe<StringNullableFilter>;
  nonJobContactRole?: InputMaybe<StringNullableFilter>;
  officePhone?: InputMaybe<StringNullableFilter>;
  title?: InputMaybe<StringNullableFilter>;
  updatedAt?: InputMaybe<DateTimeFilter>;
  updatedBy?: InputMaybe<StringFilter>;
};

export type CreateManyBusinessAssociateAndReturnOutputType = {
  businessAssociateCode: Scalars["String"]["output"];
  businessLocation?: Maybe<Array<Scalars["String"]["output"]>>;
  businessType?: Maybe<Array<BusinessType>>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  chinesePostalAddress?: Maybe<Scalars["String"]["output"]>;
  chineseRegisteredAddress?: Maybe<Scalars["String"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  createdBy: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  isActive: Scalars["Boolean"]["output"];
  isVerified: Scalars["Boolean"]["output"];
  name?: Maybe<Scalars["String"]["output"]>;
  otherAddress?: Maybe<Array<Scalars["String"]["output"]>>;
  postalAddress?: Maybe<Scalars["String"]["output"]>;
  registeredAddress?: Maybe<Scalars["String"]["output"]>;
  serviceLine?: Maybe<Array<ServiceLine>>;
  shortName?: Maybe<Scalars["String"]["output"]>;
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy: Scalars["String"]["output"];
  website?: Maybe<Scalars["String"]["output"]>;
};

export type CreateManyClientAndReturnOutputType = {
  ClientIndustry?: Maybe<ClientIndustry>;
  Creator: User;
  HoldingCompany?: Maybe<HoldingCompany>;
  Industry?: Maybe<Industry>;
  auditor?: Maybe<Scalars["String"]["output"]>;
  background?: Maybe<Scalars["String"]["output"]>;
  businessLocation?: Maybe<Array<Scalars["String"]["output"]>>;
  chineseBackground?: Maybe<Scalars["String"]["output"]>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  chinesePostalAddress?: Maybe<Scalars["String"]["output"]>;
  chineseRegisteredAddress?: Maybe<Scalars["String"]["output"]>;
  clientIndustryId?: Maybe<Scalars["String"]["output"]>;
  conflictRemark?: Maybe<Scalars["String"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  createdBy: Scalars["String"]["output"];
  customerCode: Scalars["String"]["output"];
  financialReportingStandard: Scalars["String"]["output"];
  holdingCompanyId?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  industryId?: Maybe<Scalars["String"]["output"]>;
  isActive: Scalars["Boolean"]["output"];
  isConflict: Scalars["Boolean"]["output"];
  isRestricted: Scalars["Boolean"]["output"];
  isVerified: Scalars["Boolean"]["output"];
  name?: Maybe<Scalars["String"]["output"]>;
  otherAddress?: Maybe<Array<Scalars["String"]["output"]>>;
  postalAddress?: Maybe<Scalars["String"]["output"]>;
  registeredAddress?: Maybe<Scalars["String"]["output"]>;
  reportDate: Scalars["DateTime"]["output"];
  restrictedRemark?: Maybe<Scalars["String"]["output"]>;
  serviceLine?: Maybe<Array<ServiceLine>>;
  shortName?: Maybe<Scalars["String"]["output"]>;
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy: Scalars["String"]["output"];
  vatAddress: Scalars["String"]["output"];
  vatBankAccountNumber: Scalars["String"]["output"];
  vatBankName: Scalars["String"]["output"];
  vatBillNumber: Scalars["String"]["output"];
  vatPhoneNumber: Scalars["String"]["output"];
  vatValue: Scalars["Float"]["output"];
  website?: Maybe<Scalars["String"]["output"]>;
};

export type CreateManyClientCheckRecordAndReturnOutputType = {
  Checker: User;
  Client: Client;
  checkedAt: Scalars["DateTime"]["output"];
  checkedBy: Scalars["String"]["output"];
  clientId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
};

export type CreateManyClientIndustryAndReturnOutputType = {
  code: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
};

export type CreateManyClientListedInfoAndReturnOutputType = {
  ListedInfoOf?: Maybe<Client>;
  clientId?: Maybe<Scalars["String"]["output"]>;
  code: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  stockExchange: Scalars["String"]["output"];
};

export type CreateManyContactAndReturnOutputType = {
  ContactPersonLocation?: Maybe<Array<LocationType>>;
  NameCardImage?: Maybe<File>;
  PersonalTitle?: Maybe<PersonalTitleType>;
  SeminarTargetAudience?: Maybe<Array<SeminarTargetAudienceType>>;
  address?: Maybe<Scalars["String"]["output"]>;
  businessLocation?: Maybe<Array<Scalars["String"]["output"]>>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  createdBy: Scalars["String"]["output"];
  crmMaterialLanguage?: Maybe<Language>;
  department?: Maybe<Scalars["String"]["output"]>;
  email?: Maybe<Scalars["String"]["output"]>;
  fileId?: Maybe<Scalars["String"]["output"]>;
  giftAddress?: Maybe<Scalars["String"]["output"]>;
  gifting?: Maybe<GiftingOptions>;
  id: Scalars["String"]["output"];
  isActive: Scalars["Boolean"]["output"];
  isCrmContact: Scalars["Boolean"]["output"];
  isProjectMember: Scalars["Boolean"]["output"];
  isVerified: Scalars["Boolean"]["output"];
  mobilePhone?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  nonJobContactRole?: Maybe<Scalars["String"]["output"]>;
  officePhone?: Maybe<Scalars["String"]["output"]>;
  title?: Maybe<Scalars["String"]["output"]>;
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy: Scalars["String"]["output"];
};

export type CreateManyFileAndReturnOutputType = {
  filename: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  mimeType: Scalars["String"]["output"];
  path: Scalars["String"]["output"];
};

export type CreateManyFollowUpActionAndReturnOutputType = {
  FollowUpActionOf: Client;
  clientId: Scalars["String"]["output"];
  dateTime: Scalars["DateTime"]["output"];
  description: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  type: FollowUpType;
  userId: Scalars["String"]["output"];
};

export type CreateManyHoldingCompanyAndReturnOutputType = {
  Creator: User;
  HoldingCompanyIndustry?: Maybe<HoldingCompanyIndustry>;
  VipTier: HoldingCompanyVipTierType;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  code: Scalars["String"]["output"];
  conflictRemark?: Maybe<Scalars["String"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  createdBy: Scalars["String"]["output"];
  holdingCompanyIndustryId?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  isConflict: Scalars["Boolean"]["output"];
  isGovOwned: Scalars["Boolean"]["output"];
  isRestricted: Scalars["Boolean"]["output"];
  name?: Maybe<Scalars["String"]["output"]>;
  restrictedRemark?: Maybe<Scalars["String"]["output"]>;
  type: HoldingCompanyType;
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy: Scalars["String"]["output"];
};

export type CreateManyHoldingCompanyCheckRecordAndReturnOutputType = {
  Checker: User;
  HoldingCompany: HoldingCompany;
  checkedAt: Scalars["DateTime"]["output"];
  checkedBy: Scalars["String"]["output"];
  holdingCompanyId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
};

export type CreateManyHoldingCompanyIndustryAndReturnOutputType = {
  code: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
};

export type CreateManyHoldingCompanyListedInfoAndReturnOutputType = {
  HoldingListedInfoOf?: Maybe<HoldingCompany>;
  code: Scalars["String"]["output"];
  holdingCompanyId?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  stockExchange: Scalars["String"]["output"];
};

export type CreateManyIndustryAndReturnOutputType = {
  code: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
};

export type CreateManyInstantMessageAndReturnOutputType = {
  Contact: Contact;
  contactId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  number: Scalars["String"]["output"];
  type: Scalars["String"]["output"];
};

export type CreateManyLogAndReturnOutputType = {
  createdAt: Scalars["DateTime"]["output"];
  data?: Maybe<Scalars["String"]["output"]>;
  function?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  module?: Maybe<Module>;
  operation?: Maybe<Operation>;
  updatedBy?: Maybe<Scalars["String"]["output"]>;
  where?: Maybe<Scalars["String"]["output"]>;
};

export type CreateManyUserAndReturnOutputType = {
  email: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
};

export type CustomBusinessAssociateCreateData = {
  businessLocation?: InputMaybe<BusinessAssociateCreatebusinessLocationInput>;
  businessType?: InputMaybe<BusinessAssociateCreatebusinessTypeInput>;
  chineseName: Scalars["String"]["input"];
  chinesePostalAddress: Scalars["String"]["input"];
  chineseRegisteredAddress: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  otherAddress?: InputMaybe<BusinessAssociateCreateotherAddressInput>;
  postalAddress: Scalars["String"]["input"];
  registeredAddress: Scalars["String"]["input"];
  serviceLine?: InputMaybe<BusinessAssociateCreateserviceLineInput>;
  shortName: Scalars["String"]["input"];
  website: Scalars["String"]["input"];
};

export type CustomBusinessAssociateUpdateInput = {
  businessLocation?: InputMaybe<BusinessAssociateUpdatebusinessLocationInput>;
  businessType?: InputMaybe<BusinessAssociateUpdatebusinessTypeInput>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<BusinessAssociateUpdateotherAddressInput>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<BusinessAssociateUpdateserviceLineInput>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type CustomClientCheckRecordCreateData = {
  clientId: Scalars["ID"]["input"];
};

export type CustomClientCreateConnectData = {
  client: CustomClientCreateData;
  id: Scalars["String"]["input"];
  type: Scalars["String"]["input"];
};

export type CustomClientCreateData = {
  auditor: Scalars["String"]["input"];
  background: Scalars["String"]["input"];
  businessLocation?: InputMaybe<ClientCreatebusinessLocationInput>;
  chineseBackground: Scalars["String"]["input"];
  chineseName: Scalars["String"]["input"];
  chinesePostalAddress: Scalars["String"]["input"];
  chineseRegisteredAddress: Scalars["String"]["input"];
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  financialReportingStandard: Scalars["String"]["input"];
  holdingCompany?: InputMaybe<HoldingCompanyCreateNestedOneWithoutClientsInput>;
  industry: IndustryCreateNestedOneWithoutClientInput;
  isConflict: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  listedInfo?: InputMaybe<Array<ClientListedInfoCreateInput>>;
  name: Scalars["String"]["input"];
  otherAddress?: InputMaybe<ClientCreateotherAddressInput>;
  postalAddress: Scalars["String"]["input"];
  registeredAddress: Scalars["String"]["input"];
  reportDate: Scalars["String"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<ClientCreateserviceLineInput>;
  shortName: Scalars["String"]["input"];
  vatAddress: Scalars["String"]["input"];
  vatBankAccountNumber: Scalars["String"]["input"];
  vatBankName: Scalars["String"]["input"];
  vatBillNumber: Scalars["String"]["input"];
  vatPhoneNumber: Scalars["String"]["input"];
  vatValue: Scalars["Float"]["input"];
  website: Scalars["String"]["input"];
};

export type CustomClientUpdateInput = {
  auditor?: InputMaybe<Scalars["String"]["input"]>;
  background?: InputMaybe<Scalars["String"]["input"]>;
  businessLocation?: InputMaybe<ClientUpdatebusinessLocationInput>;
  chineseBackground?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  chinesePostalAddress?: InputMaybe<Scalars["String"]["input"]>;
  chineseRegisteredAddress?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  financialReportingStandard?: InputMaybe<Scalars["String"]["input"]>;
  industry?: InputMaybe<IndustryUpdateOneWithoutClientNestedInput>;
  isConflict?: InputMaybe<Scalars["Boolean"]["input"]>;
  isRestricted?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  otherAddress?: InputMaybe<ClientUpdateotherAddressInput>;
  postalAddress?: InputMaybe<Scalars["String"]["input"]>;
  registeredAddress?: InputMaybe<Scalars["String"]["input"]>;
  reportDate?: InputMaybe<Scalars["String"]["input"]>;
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  serviceLine?: InputMaybe<ClientUpdateserviceLineInput>;
  shortName?: InputMaybe<Scalars["String"]["input"]>;
  vatAddress?: InputMaybe<Scalars["String"]["input"]>;
  vatBankAccountNumber?: InputMaybe<Scalars["String"]["input"]>;
  vatBankName?: InputMaybe<Scalars["String"]["input"]>;
  vatBillNumber?: InputMaybe<Scalars["String"]["input"]>;
  vatPhoneNumber?: InputMaybe<Scalars["String"]["input"]>;
  vatValue?: InputMaybe<Scalars["Float"]["input"]>;
  website?: InputMaybe<Scalars["String"]["input"]>;
};

export type CustomContactCreateData = {
  ContactPersonLocation: Array<LocationType>;
  PersonalTitle: PersonalTitleType;
  SeminarTargetAudience?: InputMaybe<Array<SeminarTargetAudienceType>>;
  address: Scalars["String"]["input"];
  chineseName: Scalars["String"]["input"];
  department: Scalars["String"]["input"];
  email: Scalars["String"]["input"];
  gifting?: InputMaybe<GiftingOptions>;
  instantMessage?: InputMaybe<Array<InstantMessageCreateWithoutContactInput>>;
  isCrmContact: Scalars["Boolean"]["input"];
  isProjectMember: Scalars["Boolean"]["input"];
  mobilePhone: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  nonJobContactRole: Scalars["String"]["input"];
  officePhone: Scalars["String"]["input"];
  title: Scalars["String"]["input"];
};

export type CustomContactUpdateInput = {
  ContactPersonLocation?: InputMaybe<Array<InputMaybe<LocationType>>>;
  PersonalTitle?: InputMaybe<PersonalTitleType>;
  SeminarTargetAudience?: InputMaybe<Array<InputMaybe<SeminarTargetAudienceType>>>;
  address?: InputMaybe<Scalars["String"]["input"]>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  department?: InputMaybe<Scalars["String"]["input"]>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  gifting?: InputMaybe<GiftingOptions>;
  isCrmContact?: InputMaybe<Scalars["Boolean"]["input"]>;
  isProjectMember?: InputMaybe<Scalars["Boolean"]["input"]>;
  mobilePhone?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  nonJobContactRole?: InputMaybe<Scalars["String"]["input"]>;
  officePhone?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
};

export type CustomHoldingCompanyCheckRecordCreateData = {
  holdingCompanyId: Scalars["ID"]["input"];
};

export type CustomHoldingCompanyCreateData = {
  CrmMics?: InputMaybe<Array<UserWhereUniqueInput>>;
  VipTier?: InputMaybe<HoldingCompanyVipTierType>;
  chineseName: Scalars["String"]["input"];
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  holdingCompanyIndustry: HoldingCompanyIndustryCreateNestedOneWithoutHoldingCompanyInput;
  isConflict: Scalars["Boolean"]["input"];
  isGovOwned: Scalars["Boolean"]["input"];
  isRestricted: Scalars["Boolean"]["input"];
  listedInfo?: InputMaybe<Array<HoldingCompanyListedInfoCreateInput>>;
  name: Scalars["String"]["input"];
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  type: HoldingCompanyType;
};

export type CustomHoldingCompanyUpdateInput = {
  VipTier?: InputMaybe<HoldingCompanyVipTierType>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  crmMicEmail?: InputMaybe<Scalars["String"]["input"]>;
  holdingCompanyIndustry?: InputMaybe<HoldingCompanyIndustryCreateNestedOneWithoutHoldingCompanyInput>;
  isConflict?: InputMaybe<Scalars["Boolean"]["input"]>;
  isGovOwned?: InputMaybe<Scalars["Boolean"]["input"]>;
  isRestricted?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<HoldingCompanyType>;
};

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

export type EnumBusinessTypeNullableListFilter = {
  equals?: InputMaybe<Array<BusinessType>>;
  has?: InputMaybe<BusinessType>;
  hasEvery?: InputMaybe<Array<BusinessType>>;
  hasSome?: InputMaybe<Array<BusinessType>>;
  isEmpty?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type EnumFollowUpTypeFieldUpdateOperationsInput = {
  set?: InputMaybe<FollowUpType>;
};

export type EnumFollowUpTypeFilter = {
  equals?: InputMaybe<FollowUpType>;
  in?: InputMaybe<Array<FollowUpType>>;
  not?: InputMaybe<NestedEnumFollowUpTypeFilter>;
  notIn?: InputMaybe<Array<FollowUpType>>;
};

export type EnumFollowUpTypeWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumFollowUpTypeFilter>;
  _min?: InputMaybe<NestedEnumFollowUpTypeFilter>;
  equals?: InputMaybe<FollowUpType>;
  in?: InputMaybe<Array<FollowUpType>>;
  not?: InputMaybe<NestedEnumFollowUpTypeWithAggregatesFilter>;
  notIn?: InputMaybe<Array<FollowUpType>>;
};

export type EnumGiftingOptionsNullableFilter = {
  equals?: InputMaybe<GiftingOptions>;
  in?: InputMaybe<Array<GiftingOptions>>;
  not?: InputMaybe<NestedEnumGiftingOptionsNullableFilter>;
  notIn?: InputMaybe<Array<GiftingOptions>>;
};

export type EnumGiftingOptionsNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedEnumGiftingOptionsNullableFilter>;
  _min?: InputMaybe<NestedEnumGiftingOptionsNullableFilter>;
  equals?: InputMaybe<GiftingOptions>;
  in?: InputMaybe<Array<GiftingOptions>>;
  not?: InputMaybe<NestedEnumGiftingOptionsNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<GiftingOptions>>;
};

export type EnumHoldingCompanyTypeFieldUpdateOperationsInput = {
  set?: InputMaybe<HoldingCompanyType>;
};

export type EnumHoldingCompanyTypeFilter = {
  equals?: InputMaybe<HoldingCompanyType>;
  in?: InputMaybe<Array<HoldingCompanyType>>;
  not?: InputMaybe<NestedEnumHoldingCompanyTypeFilter>;
  notIn?: InputMaybe<Array<HoldingCompanyType>>;
};

export type EnumHoldingCompanyTypeWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumHoldingCompanyTypeFilter>;
  _min?: InputMaybe<NestedEnumHoldingCompanyTypeFilter>;
  equals?: InputMaybe<HoldingCompanyType>;
  in?: InputMaybe<Array<HoldingCompanyType>>;
  not?: InputMaybe<NestedEnumHoldingCompanyTypeWithAggregatesFilter>;
  notIn?: InputMaybe<Array<HoldingCompanyType>>;
};

export type EnumHoldingCompanyVipTierTypeFieldUpdateOperationsInput = {
  set?: InputMaybe<HoldingCompanyVipTierType>;
};

export type EnumHoldingCompanyVipTierTypeFilter = {
  equals?: InputMaybe<HoldingCompanyVipTierType>;
  in?: InputMaybe<Array<HoldingCompanyVipTierType>>;
  not?: InputMaybe<NestedEnumHoldingCompanyVipTierTypeFilter>;
  notIn?: InputMaybe<Array<HoldingCompanyVipTierType>>;
};

export type EnumHoldingCompanyVipTierTypeWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumHoldingCompanyVipTierTypeFilter>;
  _min?: InputMaybe<NestedEnumHoldingCompanyVipTierTypeFilter>;
  equals?: InputMaybe<HoldingCompanyVipTierType>;
  in?: InputMaybe<Array<HoldingCompanyVipTierType>>;
  not?: InputMaybe<NestedEnumHoldingCompanyVipTierTypeWithAggregatesFilter>;
  notIn?: InputMaybe<Array<HoldingCompanyVipTierType>>;
};

export type EnumLanguageNullableFilter = {
  equals?: InputMaybe<Language>;
  in?: InputMaybe<Array<Language>>;
  not?: InputMaybe<NestedEnumLanguageNullableFilter>;
  notIn?: InputMaybe<Array<Language>>;
};

export type EnumLanguageNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedEnumLanguageNullableFilter>;
  _min?: InputMaybe<NestedEnumLanguageNullableFilter>;
  equals?: InputMaybe<Language>;
  in?: InputMaybe<Array<Language>>;
  not?: InputMaybe<NestedEnumLanguageNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Language>>;
};

export type EnumLocationTypeNullableListFilter = {
  equals?: InputMaybe<Array<LocationType>>;
  has?: InputMaybe<LocationType>;
  hasEvery?: InputMaybe<Array<LocationType>>;
  hasSome?: InputMaybe<Array<LocationType>>;
  isEmpty?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type EnumModuleNullableFilter = {
  equals?: InputMaybe<Module>;
  in?: InputMaybe<Array<Module>>;
  not?: InputMaybe<NestedEnumModuleNullableFilter>;
  notIn?: InputMaybe<Array<Module>>;
};

export type EnumModuleNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedEnumModuleNullableFilter>;
  _min?: InputMaybe<NestedEnumModuleNullableFilter>;
  equals?: InputMaybe<Module>;
  in?: InputMaybe<Array<Module>>;
  not?: InputMaybe<NestedEnumModuleNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Module>>;
};

export type EnumOperationNullableFilter = {
  equals?: InputMaybe<Operation>;
  in?: InputMaybe<Array<Operation>>;
  not?: InputMaybe<NestedEnumOperationNullableFilter>;
  notIn?: InputMaybe<Array<Operation>>;
};

export type EnumOperationNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedEnumOperationNullableFilter>;
  _min?: InputMaybe<NestedEnumOperationNullableFilter>;
  equals?: InputMaybe<Operation>;
  in?: InputMaybe<Array<Operation>>;
  not?: InputMaybe<NestedEnumOperationNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Operation>>;
};

export type EnumPersonalTitleTypeNullableFilter = {
  equals?: InputMaybe<PersonalTitleType>;
  in?: InputMaybe<Array<PersonalTitleType>>;
  not?: InputMaybe<NestedEnumPersonalTitleTypeNullableFilter>;
  notIn?: InputMaybe<Array<PersonalTitleType>>;
};

export type EnumPersonalTitleTypeNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedEnumPersonalTitleTypeNullableFilter>;
  _min?: InputMaybe<NestedEnumPersonalTitleTypeNullableFilter>;
  equals?: InputMaybe<PersonalTitleType>;
  in?: InputMaybe<Array<PersonalTitleType>>;
  not?: InputMaybe<NestedEnumPersonalTitleTypeNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<PersonalTitleType>>;
};

export type EnumSeminarTargetAudienceTypeNullableListFilter = {
  equals?: InputMaybe<Array<SeminarTargetAudienceType>>;
  has?: InputMaybe<SeminarTargetAudienceType>;
  hasEvery?: InputMaybe<Array<SeminarTargetAudienceType>>;
  hasSome?: InputMaybe<Array<SeminarTargetAudienceType>>;
  isEmpty?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type EnumServiceLineNullableListFilter = {
  equals?: InputMaybe<Array<ServiceLine>>;
  has?: InputMaybe<ServiceLine>;
  hasEvery?: InputMaybe<Array<ServiceLine>>;
  hasSome?: InputMaybe<Array<ServiceLine>>;
  isEmpty?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type File = {
  Contact?: Maybe<Contact>;
  filename: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  mimeType: Scalars["String"]["output"];
  path: Scalars["String"]["output"];
};

export type FileContactArgs = {
  where?: InputMaybe<ContactWhereInput>;
};

export type FileCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  filename: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  mimeType: Scalars["Int"]["output"];
  path: Scalars["Int"]["output"];
};

export type FileCountOrderByAggregateInput = {
  filename?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  mimeType?: InputMaybe<SortOrder>;
  path?: InputMaybe<SortOrder>;
};

export type FileCreateInput = {
  Contact?: InputMaybe<ContactCreateNestedOneWithoutNameCardImageInput>;
  filename: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  mimeType: Scalars["String"]["input"];
  path: Scalars["String"]["input"];
};

export type FileCreateManyInput = {
  filename: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  mimeType: Scalars["String"]["input"];
  path: Scalars["String"]["input"];
};

export type FileCreateNestedOneWithoutContactInput = {
  connect?: InputMaybe<FileWhereUniqueInput>;
  connectOrCreate?: InputMaybe<FileCreateOrConnectWithoutContactInput>;
  create?: InputMaybe<FileCreateWithoutContactInput>;
};

export type FileCreateOrConnectWithoutContactInput = {
  create: FileCreateWithoutContactInput;
  where: FileWhereUniqueInput;
};

export type FileCreateWithoutContactInput = {
  filename: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  mimeType: Scalars["String"]["input"];
  path: Scalars["String"]["input"];
};

export type FileGroupByOutputType = {
  _count?: Maybe<FileCountAggregateOutputType>;
  _max?: Maybe<FileMaxAggregateOutputType>;
  _min?: Maybe<FileMinAggregateOutputType>;
  filename: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  mimeType: Scalars["String"]["output"];
  path: Scalars["String"]["output"];
};

export type FileInput = {
  filename: Scalars["String"]["input"];
  mimeType: Scalars["String"]["input"];
  path?: InputMaybe<Scalars["String"]["input"]>;
};

export type FileMaxAggregateOutputType = {
  filename?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  mimeType?: Maybe<Scalars["String"]["output"]>;
  path?: Maybe<Scalars["String"]["output"]>;
};

export type FileMaxOrderByAggregateInput = {
  filename?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  mimeType?: InputMaybe<SortOrder>;
  path?: InputMaybe<SortOrder>;
};

export type FileMinAggregateOutputType = {
  filename?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  mimeType?: Maybe<Scalars["String"]["output"]>;
  path?: Maybe<Scalars["String"]["output"]>;
};

export type FileMinOrderByAggregateInput = {
  filename?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  mimeType?: InputMaybe<SortOrder>;
  path?: InputMaybe<SortOrder>;
};

export type FileNullableScalarRelationFilter = {
  is?: InputMaybe<FileWhereInput>;
  isNot?: InputMaybe<FileWhereInput>;
};

export type FileOrderByWithAggregationInput = {
  _count?: InputMaybe<FileCountOrderByAggregateInput>;
  _max?: InputMaybe<FileMaxOrderByAggregateInput>;
  _min?: InputMaybe<FileMinOrderByAggregateInput>;
  filename?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  mimeType?: InputMaybe<SortOrder>;
  path?: InputMaybe<SortOrder>;
};

export type FileOrderByWithRelationInput = {
  Contact?: InputMaybe<ContactOrderByWithRelationInput>;
  filename?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  mimeType?: InputMaybe<SortOrder>;
  path?: InputMaybe<SortOrder>;
};

export enum FileScalarFieldEnum {
  Filename = "filename",
  Id = "id",
  MimeType = "mimeType",
  Path = "path",
}

export type FileScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<FileScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<FileScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<FileScalarWhereWithAggregatesInput>>;
  filename?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  mimeType?: InputMaybe<StringWithAggregatesFilter>;
  path?: InputMaybe<StringWithAggregatesFilter>;
};

export type FileUncheckedCreateInput = {
  Contact?: InputMaybe<ContactUncheckedCreateNestedOneWithoutNameCardImageInput>;
  filename: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  mimeType: Scalars["String"]["input"];
  path: Scalars["String"]["input"];
};

export type FileUncheckedCreateWithoutContactInput = {
  filename: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  mimeType: Scalars["String"]["input"];
  path: Scalars["String"]["input"];
};

export type FileUncheckedUpdateInput = {
  Contact?: InputMaybe<ContactUncheckedUpdateOneWithoutNameCardImageNestedInput>;
  filename?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  mimeType?: InputMaybe<StringFieldUpdateOperationsInput>;
  path?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type FileUncheckedUpdateManyInput = {
  filename?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  mimeType?: InputMaybe<StringFieldUpdateOperationsInput>;
  path?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type FileUncheckedUpdateWithoutContactInput = {
  filename?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  mimeType?: InputMaybe<StringFieldUpdateOperationsInput>;
  path?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type FileUpdateInput = {
  Contact?: InputMaybe<ContactUpdateOneWithoutNameCardImageNestedInput>;
  filename?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  mimeType?: InputMaybe<StringFieldUpdateOperationsInput>;
  path?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type FileUpdateManyMutationInput = {
  filename?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  mimeType?: InputMaybe<StringFieldUpdateOperationsInput>;
  path?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type FileUpdateOneWithoutContactNestedInput = {
  connect?: InputMaybe<FileWhereUniqueInput>;
  connectOrCreate?: InputMaybe<FileCreateOrConnectWithoutContactInput>;
  create?: InputMaybe<FileCreateWithoutContactInput>;
  delete?: InputMaybe<FileWhereInput>;
  disconnect?: InputMaybe<FileWhereInput>;
  update?: InputMaybe<FileUpdateToOneWithWhereWithoutContactInput>;
  upsert?: InputMaybe<FileUpsertWithoutContactInput>;
};

export type FileUpdateToOneWithWhereWithoutContactInput = {
  data: FileUpdateWithoutContactInput;
  where?: InputMaybe<FileWhereInput>;
};

export type FileUpdateWithoutContactInput = {
  filename?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  mimeType?: InputMaybe<StringFieldUpdateOperationsInput>;
  path?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type FileUpsertWithoutContactInput = {
  create: FileCreateWithoutContactInput;
  update: FileUpdateWithoutContactInput;
  where?: InputMaybe<FileWhereInput>;
};

export type FileWhereInput = {
  AND?: InputMaybe<Array<FileWhereInput>>;
  Contact?: InputMaybe<ContactNullableScalarRelationFilter>;
  NOT?: InputMaybe<Array<FileWhereInput>>;
  OR?: InputMaybe<Array<FileWhereInput>>;
  filename?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  mimeType?: InputMaybe<StringFilter>;
  path?: InputMaybe<StringFilter>;
};

export type FileWhereUniqueInput = {
  AND?: InputMaybe<Array<FileWhereInput>>;
  Contact?: InputMaybe<ContactNullableScalarRelationFilter>;
  NOT?: InputMaybe<Array<FileWhereInput>>;
  OR?: InputMaybe<Array<FileWhereInput>>;
  filename?: InputMaybe<StringFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  mimeType?: InputMaybe<StringFilter>;
  path?: InputMaybe<StringFilter>;
};

export type Filter = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  value?: InputMaybe<Scalars["String"]["input"]>;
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

export type FollowUpAction = {
  FollowUpActionOf: Client;
  clientId: Scalars["String"]["output"];
  dateTime: Scalars["DateTime"]["output"];
  description: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  type: FollowUpType;
  userId: Scalars["String"]["output"];
};

export type FollowUpActionCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  clientId: Scalars["Int"]["output"];
  dateTime: Scalars["Int"]["output"];
  description: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  name: Scalars["Int"]["output"];
  type: Scalars["Int"]["output"];
  userId: Scalars["Int"]["output"];
};

export type FollowUpActionCountOrderByAggregateInput = {
  clientId?: InputMaybe<SortOrder>;
  dateTime?: InputMaybe<SortOrder>;
  description?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type FollowUpActionCreateInput = {
  FollowUpActionOf: ClientCreateNestedOneWithoutFollowupActionsInput;
  dateTime: Scalars["DateTime"]["input"];
  description: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  type: FollowUpType;
  userId: Scalars["String"]["input"];
};

export type FollowUpActionCreateManyFollowUpActionOfInput = {
  dateTime: Scalars["DateTime"]["input"];
  description: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  type: FollowUpType;
  userId: Scalars["String"]["input"];
};

export type FollowUpActionCreateManyFollowUpActionOfInputEnvelope = {
  data: Array<FollowUpActionCreateManyFollowUpActionOfInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type FollowUpActionCreateManyInput = {
  clientId: Scalars["String"]["input"];
  dateTime: Scalars["DateTime"]["input"];
  description: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  type: FollowUpType;
  userId: Scalars["String"]["input"];
};

export type FollowUpActionCreateNestedManyWithoutFollowUpActionOfInput = {
  connect?: InputMaybe<Array<FollowUpActionWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<FollowUpActionCreateOrConnectWithoutFollowUpActionOfInput>>;
  create?: InputMaybe<Array<FollowUpActionCreateWithoutFollowUpActionOfInput>>;
  createMany?: InputMaybe<FollowUpActionCreateManyFollowUpActionOfInputEnvelope>;
};

export type FollowUpActionCreateOrConnectWithoutFollowUpActionOfInput = {
  create: FollowUpActionCreateWithoutFollowUpActionOfInput;
  where: FollowUpActionWhereUniqueInput;
};

export type FollowUpActionCreateWithoutFollowUpActionOfInput = {
  dateTime: Scalars["DateTime"]["input"];
  description: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  type: FollowUpType;
  userId: Scalars["String"]["input"];
};

export type FollowUpActionGroupByOutputType = {
  _count?: Maybe<FollowUpActionCountAggregateOutputType>;
  _max?: Maybe<FollowUpActionMaxAggregateOutputType>;
  _min?: Maybe<FollowUpActionMinAggregateOutputType>;
  clientId: Scalars["String"]["output"];
  dateTime: Scalars["DateTime"]["output"];
  description: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  type: FollowUpType;
  userId: Scalars["String"]["output"];
};

export type FollowUpActionListRelationFilter = {
  every?: InputMaybe<FollowUpActionWhereInput>;
  none?: InputMaybe<FollowUpActionWhereInput>;
  some?: InputMaybe<FollowUpActionWhereInput>;
};

export type FollowUpActionMaxAggregateOutputType = {
  clientId?: Maybe<Scalars["String"]["output"]>;
  dateTime?: Maybe<Scalars["DateTime"]["output"]>;
  description?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  type?: Maybe<FollowUpType>;
  userId?: Maybe<Scalars["String"]["output"]>;
};

export type FollowUpActionMaxOrderByAggregateInput = {
  clientId?: InputMaybe<SortOrder>;
  dateTime?: InputMaybe<SortOrder>;
  description?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type FollowUpActionMinAggregateOutputType = {
  clientId?: Maybe<Scalars["String"]["output"]>;
  dateTime?: Maybe<Scalars["DateTime"]["output"]>;
  description?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  type?: Maybe<FollowUpType>;
  userId?: Maybe<Scalars["String"]["output"]>;
};

export type FollowUpActionMinOrderByAggregateInput = {
  clientId?: InputMaybe<SortOrder>;
  dateTime?: InputMaybe<SortOrder>;
  description?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type FollowUpActionOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type FollowUpActionOrderByWithAggregationInput = {
  _count?: InputMaybe<FollowUpActionCountOrderByAggregateInput>;
  _max?: InputMaybe<FollowUpActionMaxOrderByAggregateInput>;
  _min?: InputMaybe<FollowUpActionMinOrderByAggregateInput>;
  clientId?: InputMaybe<SortOrder>;
  dateTime?: InputMaybe<SortOrder>;
  description?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type FollowUpActionOrderByWithRelationInput = {
  FollowUpActionOf?: InputMaybe<ClientOrderByWithRelationInput>;
  clientId?: InputMaybe<SortOrder>;
  dateTime?: InputMaybe<SortOrder>;
  description?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export enum FollowUpActionScalarFieldEnum {
  ClientId = "clientId",
  DateTime = "dateTime",
  Description = "description",
  Id = "id",
  Name = "name",
  Type = "type",
  UserId = "userId",
}

export type FollowUpActionScalarWhereInput = {
  AND?: InputMaybe<Array<FollowUpActionScalarWhereInput>>;
  NOT?: InputMaybe<Array<FollowUpActionScalarWhereInput>>;
  OR?: InputMaybe<Array<FollowUpActionScalarWhereInput>>;
  clientId?: InputMaybe<StringFilter>;
  dateTime?: InputMaybe<DateTimeFilter>;
  description?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  name?: InputMaybe<StringFilter>;
  type?: InputMaybe<EnumFollowUpTypeFilter>;
  userId?: InputMaybe<StringFilter>;
};

export type FollowUpActionScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<FollowUpActionScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<FollowUpActionScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<FollowUpActionScalarWhereWithAggregatesInput>>;
  clientId?: InputMaybe<StringWithAggregatesFilter>;
  dateTime?: InputMaybe<DateTimeWithAggregatesFilter>;
  description?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  name?: InputMaybe<StringWithAggregatesFilter>;
  type?: InputMaybe<EnumFollowUpTypeWithAggregatesFilter>;
  userId?: InputMaybe<StringWithAggregatesFilter>;
};

export type FollowUpActionUncheckedCreateInput = {
  clientId: Scalars["String"]["input"];
  dateTime: Scalars["DateTime"]["input"];
  description: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  type: FollowUpType;
  userId: Scalars["String"]["input"];
};

export type FollowUpActionUncheckedCreateNestedManyWithoutFollowUpActionOfInput = {
  connect?: InputMaybe<Array<FollowUpActionWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<FollowUpActionCreateOrConnectWithoutFollowUpActionOfInput>>;
  create?: InputMaybe<Array<FollowUpActionCreateWithoutFollowUpActionOfInput>>;
  createMany?: InputMaybe<FollowUpActionCreateManyFollowUpActionOfInputEnvelope>;
};

export type FollowUpActionUncheckedCreateWithoutFollowUpActionOfInput = {
  dateTime: Scalars["DateTime"]["input"];
  description: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  type: FollowUpType;
  userId: Scalars["String"]["input"];
};

export type FollowUpActionUncheckedUpdateInput = {
  clientId?: InputMaybe<StringFieldUpdateOperationsInput>;
  dateTime?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  description?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumFollowUpTypeFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type FollowUpActionUncheckedUpdateManyInput = {
  clientId?: InputMaybe<StringFieldUpdateOperationsInput>;
  dateTime?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  description?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumFollowUpTypeFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type FollowUpActionUncheckedUpdateManyWithoutFollowUpActionOfInput = {
  dateTime?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  description?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumFollowUpTypeFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type FollowUpActionUncheckedUpdateManyWithoutFollowUpActionOfNestedInput = {
  connect?: InputMaybe<Array<FollowUpActionWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<FollowUpActionCreateOrConnectWithoutFollowUpActionOfInput>>;
  create?: InputMaybe<Array<FollowUpActionCreateWithoutFollowUpActionOfInput>>;
  createMany?: InputMaybe<FollowUpActionCreateManyFollowUpActionOfInputEnvelope>;
  delete?: InputMaybe<Array<FollowUpActionWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<FollowUpActionScalarWhereInput>>;
  disconnect?: InputMaybe<Array<FollowUpActionWhereUniqueInput>>;
  set?: InputMaybe<Array<FollowUpActionWhereUniqueInput>>;
  update?: InputMaybe<Array<FollowUpActionUpdateWithWhereUniqueWithoutFollowUpActionOfInput>>;
  updateMany?: InputMaybe<Array<FollowUpActionUpdateManyWithWhereWithoutFollowUpActionOfInput>>;
  upsert?: InputMaybe<Array<FollowUpActionUpsertWithWhereUniqueWithoutFollowUpActionOfInput>>;
};

export type FollowUpActionUncheckedUpdateWithoutFollowUpActionOfInput = {
  dateTime?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  description?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumFollowUpTypeFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type FollowUpActionUpdateInput = {
  FollowUpActionOf?: InputMaybe<ClientUpdateOneRequiredWithoutFollowupActionsNestedInput>;
  dateTime?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  description?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumFollowUpTypeFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type FollowUpActionUpdateManyMutationInput = {
  dateTime?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  description?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumFollowUpTypeFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type FollowUpActionUpdateManyWithWhereWithoutFollowUpActionOfInput = {
  data: FollowUpActionUpdateManyMutationInput;
  where: FollowUpActionScalarWhereInput;
};

export type FollowUpActionUpdateManyWithoutFollowUpActionOfNestedInput = {
  connect?: InputMaybe<Array<FollowUpActionWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<FollowUpActionCreateOrConnectWithoutFollowUpActionOfInput>>;
  create?: InputMaybe<Array<FollowUpActionCreateWithoutFollowUpActionOfInput>>;
  createMany?: InputMaybe<FollowUpActionCreateManyFollowUpActionOfInputEnvelope>;
  delete?: InputMaybe<Array<FollowUpActionWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<FollowUpActionScalarWhereInput>>;
  disconnect?: InputMaybe<Array<FollowUpActionWhereUniqueInput>>;
  set?: InputMaybe<Array<FollowUpActionWhereUniqueInput>>;
  update?: InputMaybe<Array<FollowUpActionUpdateWithWhereUniqueWithoutFollowUpActionOfInput>>;
  updateMany?: InputMaybe<Array<FollowUpActionUpdateManyWithWhereWithoutFollowUpActionOfInput>>;
  upsert?: InputMaybe<Array<FollowUpActionUpsertWithWhereUniqueWithoutFollowUpActionOfInput>>;
};

export type FollowUpActionUpdateWithWhereUniqueWithoutFollowUpActionOfInput = {
  data: FollowUpActionUpdateWithoutFollowUpActionOfInput;
  where: FollowUpActionWhereUniqueInput;
};

export type FollowUpActionUpdateWithoutFollowUpActionOfInput = {
  dateTime?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  description?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumFollowUpTypeFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type FollowUpActionUpsertWithWhereUniqueWithoutFollowUpActionOfInput = {
  create: FollowUpActionCreateWithoutFollowUpActionOfInput;
  update: FollowUpActionUpdateWithoutFollowUpActionOfInput;
  where: FollowUpActionWhereUniqueInput;
};

export type FollowUpActionWhereInput = {
  AND?: InputMaybe<Array<FollowUpActionWhereInput>>;
  FollowUpActionOf?: InputMaybe<ClientScalarRelationFilter>;
  NOT?: InputMaybe<Array<FollowUpActionWhereInput>>;
  OR?: InputMaybe<Array<FollowUpActionWhereInput>>;
  clientId?: InputMaybe<StringFilter>;
  dateTime?: InputMaybe<DateTimeFilter>;
  description?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  name?: InputMaybe<StringFilter>;
  type?: InputMaybe<EnumFollowUpTypeFilter>;
  userId?: InputMaybe<StringFilter>;
};

export type FollowUpActionWhereUniqueInput = {
  AND?: InputMaybe<Array<FollowUpActionWhereInput>>;
  FollowUpActionOf?: InputMaybe<ClientScalarRelationFilter>;
  NOT?: InputMaybe<Array<FollowUpActionWhereInput>>;
  OR?: InputMaybe<Array<FollowUpActionWhereInput>>;
  clientId?: InputMaybe<StringFilter>;
  dateTime?: InputMaybe<DateTimeFilter>;
  description?: InputMaybe<StringFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<StringFilter>;
  type?: InputMaybe<EnumFollowUpTypeFilter>;
  userId?: InputMaybe<StringFilter>;
};

export enum FollowUpType {
  Doc = "Doc",
  Gift = "Gift",
  Meeting = "Meeting",
}

export type GetBusinessAssociatesResult = {
  data: Array<BusinessAssociate>;
  totalRecords: Scalars["Int"]["output"];
};

export type GetClientsResult = {
  data: Array<ClientTableData>;
  totalRecords: Scalars["Int"]["output"];
};

export type GetContactsResult = {
  data: Array<ContactTableData>;
  totalRecords: Scalars["Int"]["output"];
};

export type GetHoldingCompanyTableResult = {
  data: Array<HoldingCompanyTableRow>;
  total: Scalars["Int"]["output"];
};

export type GetTableArgs = {
  filters?: InputMaybe<Array<InputMaybe<Filter>>>;
  globalSearch?: InputMaybe<Scalars["String"]["input"]>;
  limit: Scalars["Int"]["input"];
  offset: Scalars["Int"]["input"];
  sortBy?: InputMaybe<Array<InputMaybe<SortBy>>>;
};

export enum GiftingOptions {
  NoGiftingPolicy = "NoGiftingPolicy",
  OtherReasons = "OtherReasons",
  Yes = "Yes",
}

export type HoldingCompany = {
  CheckRecords: Array<HoldingCompanyCheckRecord>;
  Clients: Array<Client>;
  Creator: User;
  CrmMics: Array<User>;
  HoldingCompanyIndustry?: Maybe<HoldingCompanyIndustry>;
  ListedInfo: Array<HoldingCompanyListedInfo>;
  VipTier: HoldingCompanyVipTierType;
  _count: HoldingCompanyCountOutputType;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  code: Scalars["String"]["output"];
  conflictRemark?: Maybe<Scalars["String"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  createdBy: Scalars["String"]["output"];
  holdingCompanyIndustryId?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  isConflict: Scalars["Boolean"]["output"];
  isGovOwned: Scalars["Boolean"]["output"];
  isRestricted: Scalars["Boolean"]["output"];
  name?: Maybe<Scalars["String"]["output"]>;
  restrictedRemark?: Maybe<Scalars["String"]["output"]>;
  type: HoldingCompanyType;
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy: Scalars["String"]["output"];
};

export type HoldingCompanyCheckRecordsArgs = {
  cursor?: InputMaybe<HoldingCompanyCheckRecordWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<HoldingCompanyCheckRecordScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyCheckRecordOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyCheckRecordWhereInput>;
};

export type HoldingCompanyClientsArgs = {
  cursor?: InputMaybe<ClientWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientWhereInput>;
};

export type HoldingCompanyCrmMicsArgs = {
  cursor?: InputMaybe<UserWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<UserScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<UserOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<UserWhereInput>;
};

export type HoldingCompanyHoldingCompanyIndustryArgs = {
  where?: InputMaybe<HoldingCompanyIndustryWhereInput>;
};

export type HoldingCompanyListedInfoArgs = {
  cursor?: InputMaybe<HoldingCompanyListedInfoWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<HoldingCompanyListedInfoScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyListedInfoOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyListedInfoWhereInput>;
};

export type HoldingCompanyCheckRecord = {
  Checker: User;
  HoldingCompany: HoldingCompany;
  checkedAt: Scalars["DateTime"]["output"];
  checkedBy: Scalars["String"]["output"];
  holdingCompanyId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
};

export type HoldingCompanyCheckRecordCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  checkedAt: Scalars["Int"]["output"];
  checkedBy: Scalars["Int"]["output"];
  holdingCompanyId: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
};

export type HoldingCompanyCheckRecordCountOrderByAggregateInput = {
  checkedAt?: InputMaybe<SortOrder>;
  checkedBy?: InputMaybe<SortOrder>;
  holdingCompanyId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export type HoldingCompanyCheckRecordCreateInput = {
  Checker: UserCreateNestedOneWithoutHoldingCompanyCheckRecordInput;
  HoldingCompany: HoldingCompanyCreateNestedOneWithoutCheckRecordsInput;
  checkedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type HoldingCompanyCheckRecordCreateManyCheckerInput = {
  checkedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  holdingCompanyId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type HoldingCompanyCheckRecordCreateManyCheckerInputEnvelope = {
  data: Array<HoldingCompanyCheckRecordCreateManyCheckerInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type HoldingCompanyCheckRecordCreateManyHoldingCompanyInput = {
  checkedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  checkedBy: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type HoldingCompanyCheckRecordCreateManyHoldingCompanyInputEnvelope = {
  data: Array<HoldingCompanyCheckRecordCreateManyHoldingCompanyInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type HoldingCompanyCheckRecordCreateManyInput = {
  checkedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  checkedBy: Scalars["String"]["input"];
  holdingCompanyId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type HoldingCompanyCheckRecordCreateNestedManyWithoutCheckerInput = {
  connect?: InputMaybe<Array<HoldingCompanyCheckRecordWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<HoldingCompanyCheckRecordCreateOrConnectWithoutCheckerInput>>;
  create?: InputMaybe<Array<HoldingCompanyCheckRecordCreateWithoutCheckerInput>>;
  createMany?: InputMaybe<HoldingCompanyCheckRecordCreateManyCheckerInputEnvelope>;
};

export type HoldingCompanyCheckRecordCreateNestedManyWithoutHoldingCompanyInput = {
  connect?: InputMaybe<Array<HoldingCompanyCheckRecordWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<
    Array<HoldingCompanyCheckRecordCreateOrConnectWithoutHoldingCompanyInput>
  >;
  create?: InputMaybe<Array<HoldingCompanyCheckRecordCreateWithoutHoldingCompanyInput>>;
  createMany?: InputMaybe<HoldingCompanyCheckRecordCreateManyHoldingCompanyInputEnvelope>;
};

export type HoldingCompanyCheckRecordCreateOrConnectWithoutCheckerInput = {
  create: HoldingCompanyCheckRecordCreateWithoutCheckerInput;
  where: HoldingCompanyCheckRecordWhereUniqueInput;
};

export type HoldingCompanyCheckRecordCreateOrConnectWithoutHoldingCompanyInput = {
  create: HoldingCompanyCheckRecordCreateWithoutHoldingCompanyInput;
  where: HoldingCompanyCheckRecordWhereUniqueInput;
};

export type HoldingCompanyCheckRecordCreateWithoutCheckerInput = {
  HoldingCompany: HoldingCompanyCreateNestedOneWithoutCheckRecordsInput;
  checkedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type HoldingCompanyCheckRecordCreateWithoutHoldingCompanyInput = {
  Checker: UserCreateNestedOneWithoutHoldingCompanyCheckRecordInput;
  checkedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type HoldingCompanyCheckRecordGroupByOutputType = {
  _count?: Maybe<HoldingCompanyCheckRecordCountAggregateOutputType>;
  _max?: Maybe<HoldingCompanyCheckRecordMaxAggregateOutputType>;
  _min?: Maybe<HoldingCompanyCheckRecordMinAggregateOutputType>;
  checkedAt: Scalars["DateTime"]["output"];
  checkedBy: Scalars["String"]["output"];
  holdingCompanyId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
};

export type HoldingCompanyCheckRecordListRelationFilter = {
  every?: InputMaybe<HoldingCompanyCheckRecordWhereInput>;
  none?: InputMaybe<HoldingCompanyCheckRecordWhereInput>;
  some?: InputMaybe<HoldingCompanyCheckRecordWhereInput>;
};

export type HoldingCompanyCheckRecordMaxAggregateOutputType = {
  checkedAt?: Maybe<Scalars["DateTime"]["output"]>;
  checkedBy?: Maybe<Scalars["String"]["output"]>;
  holdingCompanyId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
};

export type HoldingCompanyCheckRecordMaxOrderByAggregateInput = {
  checkedAt?: InputMaybe<SortOrder>;
  checkedBy?: InputMaybe<SortOrder>;
  holdingCompanyId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export type HoldingCompanyCheckRecordMinAggregateOutputType = {
  checkedAt?: Maybe<Scalars["DateTime"]["output"]>;
  checkedBy?: Maybe<Scalars["String"]["output"]>;
  holdingCompanyId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
};

export type HoldingCompanyCheckRecordMinOrderByAggregateInput = {
  checkedAt?: InputMaybe<SortOrder>;
  checkedBy?: InputMaybe<SortOrder>;
  holdingCompanyId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export type HoldingCompanyCheckRecordOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type HoldingCompanyCheckRecordOrderByWithAggregationInput = {
  _count?: InputMaybe<HoldingCompanyCheckRecordCountOrderByAggregateInput>;
  _max?: InputMaybe<HoldingCompanyCheckRecordMaxOrderByAggregateInput>;
  _min?: InputMaybe<HoldingCompanyCheckRecordMinOrderByAggregateInput>;
  checkedAt?: InputMaybe<SortOrder>;
  checkedBy?: InputMaybe<SortOrder>;
  holdingCompanyId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export type HoldingCompanyCheckRecordOrderByWithRelationInput = {
  Checker?: InputMaybe<UserOrderByWithRelationInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyOrderByWithRelationInput>;
  checkedAt?: InputMaybe<SortOrder>;
  checkedBy?: InputMaybe<SortOrder>;
  holdingCompanyId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export enum HoldingCompanyCheckRecordScalarFieldEnum {
  CheckedAt = "checkedAt",
  CheckedBy = "checkedBy",
  HoldingCompanyId = "holdingCompanyId",
  Id = "id",
}

export type HoldingCompanyCheckRecordScalarWhereInput = {
  AND?: InputMaybe<Array<HoldingCompanyCheckRecordScalarWhereInput>>;
  NOT?: InputMaybe<Array<HoldingCompanyCheckRecordScalarWhereInput>>;
  OR?: InputMaybe<Array<HoldingCompanyCheckRecordScalarWhereInput>>;
  checkedAt?: InputMaybe<DateTimeFilter>;
  checkedBy?: InputMaybe<StringFilter>;
  holdingCompanyId?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
};

export type HoldingCompanyCheckRecordScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<HoldingCompanyCheckRecordScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<HoldingCompanyCheckRecordScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<HoldingCompanyCheckRecordScalarWhereWithAggregatesInput>>;
  checkedAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  checkedBy?: InputMaybe<StringWithAggregatesFilter>;
  holdingCompanyId?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
};

export type HoldingCompanyCheckRecordUncheckedCreateInput = {
  checkedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  checkedBy: Scalars["String"]["input"];
  holdingCompanyId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type HoldingCompanyCheckRecordUncheckedCreateNestedManyWithoutCheckerInput = {
  connect?: InputMaybe<Array<HoldingCompanyCheckRecordWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<HoldingCompanyCheckRecordCreateOrConnectWithoutCheckerInput>>;
  create?: InputMaybe<Array<HoldingCompanyCheckRecordCreateWithoutCheckerInput>>;
  createMany?: InputMaybe<HoldingCompanyCheckRecordCreateManyCheckerInputEnvelope>;
};

export type HoldingCompanyCheckRecordUncheckedCreateNestedManyWithoutHoldingCompanyInput = {
  connect?: InputMaybe<Array<HoldingCompanyCheckRecordWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<
    Array<HoldingCompanyCheckRecordCreateOrConnectWithoutHoldingCompanyInput>
  >;
  create?: InputMaybe<Array<HoldingCompanyCheckRecordCreateWithoutHoldingCompanyInput>>;
  createMany?: InputMaybe<HoldingCompanyCheckRecordCreateManyHoldingCompanyInputEnvelope>;
};

export type HoldingCompanyCheckRecordUncheckedCreateWithoutCheckerInput = {
  checkedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  holdingCompanyId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type HoldingCompanyCheckRecordUncheckedCreateWithoutHoldingCompanyInput = {
  checkedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  checkedBy: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type HoldingCompanyCheckRecordUncheckedUpdateInput = {
  checkedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  checkedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyCheckRecordUncheckedUpdateManyInput = {
  checkedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  checkedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyCheckRecordUncheckedUpdateManyWithoutCheckerInput = {
  checkedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyCheckRecordUncheckedUpdateManyWithoutCheckerNestedInput = {
  connect?: InputMaybe<Array<HoldingCompanyCheckRecordWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<HoldingCompanyCheckRecordCreateOrConnectWithoutCheckerInput>>;
  create?: InputMaybe<Array<HoldingCompanyCheckRecordCreateWithoutCheckerInput>>;
  createMany?: InputMaybe<HoldingCompanyCheckRecordCreateManyCheckerInputEnvelope>;
  delete?: InputMaybe<Array<HoldingCompanyCheckRecordWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<HoldingCompanyCheckRecordScalarWhereInput>>;
  disconnect?: InputMaybe<Array<HoldingCompanyCheckRecordWhereUniqueInput>>;
  set?: InputMaybe<Array<HoldingCompanyCheckRecordWhereUniqueInput>>;
  update?: InputMaybe<Array<HoldingCompanyCheckRecordUpdateWithWhereUniqueWithoutCheckerInput>>;
  updateMany?: InputMaybe<Array<HoldingCompanyCheckRecordUpdateManyWithWhereWithoutCheckerInput>>;
  upsert?: InputMaybe<Array<HoldingCompanyCheckRecordUpsertWithWhereUniqueWithoutCheckerInput>>;
};

export type HoldingCompanyCheckRecordUncheckedUpdateManyWithoutHoldingCompanyInput = {
  checkedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  checkedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyCheckRecordUncheckedUpdateManyWithoutHoldingCompanyNestedInput = {
  connect?: InputMaybe<Array<HoldingCompanyCheckRecordWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<
    Array<HoldingCompanyCheckRecordCreateOrConnectWithoutHoldingCompanyInput>
  >;
  create?: InputMaybe<Array<HoldingCompanyCheckRecordCreateWithoutHoldingCompanyInput>>;
  createMany?: InputMaybe<HoldingCompanyCheckRecordCreateManyHoldingCompanyInputEnvelope>;
  delete?: InputMaybe<Array<HoldingCompanyCheckRecordWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<HoldingCompanyCheckRecordScalarWhereInput>>;
  disconnect?: InputMaybe<Array<HoldingCompanyCheckRecordWhereUniqueInput>>;
  set?: InputMaybe<Array<HoldingCompanyCheckRecordWhereUniqueInput>>;
  update?: InputMaybe<
    Array<HoldingCompanyCheckRecordUpdateWithWhereUniqueWithoutHoldingCompanyInput>
  >;
  updateMany?: InputMaybe<
    Array<HoldingCompanyCheckRecordUpdateManyWithWhereWithoutHoldingCompanyInput>
  >;
  upsert?: InputMaybe<
    Array<HoldingCompanyCheckRecordUpsertWithWhereUniqueWithoutHoldingCompanyInput>
  >;
};

export type HoldingCompanyCheckRecordUncheckedUpdateWithoutCheckerInput = {
  checkedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyCheckRecordUncheckedUpdateWithoutHoldingCompanyInput = {
  checkedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  checkedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyCheckRecordUpdateInput = {
  Checker?: InputMaybe<UserUpdateOneRequiredWithoutHoldingCompanyCheckRecordNestedInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUpdateOneRequiredWithoutCheckRecordsNestedInput>;
  checkedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyCheckRecordUpdateManyMutationInput = {
  checkedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyCheckRecordUpdateManyWithWhereWithoutCheckerInput = {
  data: HoldingCompanyCheckRecordUpdateManyMutationInput;
  where: HoldingCompanyCheckRecordScalarWhereInput;
};

export type HoldingCompanyCheckRecordUpdateManyWithWhereWithoutHoldingCompanyInput = {
  data: HoldingCompanyCheckRecordUpdateManyMutationInput;
  where: HoldingCompanyCheckRecordScalarWhereInput;
};

export type HoldingCompanyCheckRecordUpdateManyWithoutCheckerNestedInput = {
  connect?: InputMaybe<Array<HoldingCompanyCheckRecordWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<HoldingCompanyCheckRecordCreateOrConnectWithoutCheckerInput>>;
  create?: InputMaybe<Array<HoldingCompanyCheckRecordCreateWithoutCheckerInput>>;
  createMany?: InputMaybe<HoldingCompanyCheckRecordCreateManyCheckerInputEnvelope>;
  delete?: InputMaybe<Array<HoldingCompanyCheckRecordWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<HoldingCompanyCheckRecordScalarWhereInput>>;
  disconnect?: InputMaybe<Array<HoldingCompanyCheckRecordWhereUniqueInput>>;
  set?: InputMaybe<Array<HoldingCompanyCheckRecordWhereUniqueInput>>;
  update?: InputMaybe<Array<HoldingCompanyCheckRecordUpdateWithWhereUniqueWithoutCheckerInput>>;
  updateMany?: InputMaybe<Array<HoldingCompanyCheckRecordUpdateManyWithWhereWithoutCheckerInput>>;
  upsert?: InputMaybe<Array<HoldingCompanyCheckRecordUpsertWithWhereUniqueWithoutCheckerInput>>;
};

export type HoldingCompanyCheckRecordUpdateManyWithoutHoldingCompanyNestedInput = {
  connect?: InputMaybe<Array<HoldingCompanyCheckRecordWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<
    Array<HoldingCompanyCheckRecordCreateOrConnectWithoutHoldingCompanyInput>
  >;
  create?: InputMaybe<Array<HoldingCompanyCheckRecordCreateWithoutHoldingCompanyInput>>;
  createMany?: InputMaybe<HoldingCompanyCheckRecordCreateManyHoldingCompanyInputEnvelope>;
  delete?: InputMaybe<Array<HoldingCompanyCheckRecordWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<HoldingCompanyCheckRecordScalarWhereInput>>;
  disconnect?: InputMaybe<Array<HoldingCompanyCheckRecordWhereUniqueInput>>;
  set?: InputMaybe<Array<HoldingCompanyCheckRecordWhereUniqueInput>>;
  update?: InputMaybe<
    Array<HoldingCompanyCheckRecordUpdateWithWhereUniqueWithoutHoldingCompanyInput>
  >;
  updateMany?: InputMaybe<
    Array<HoldingCompanyCheckRecordUpdateManyWithWhereWithoutHoldingCompanyInput>
  >;
  upsert?: InputMaybe<
    Array<HoldingCompanyCheckRecordUpsertWithWhereUniqueWithoutHoldingCompanyInput>
  >;
};

export type HoldingCompanyCheckRecordUpdateWithWhereUniqueWithoutCheckerInput = {
  data: HoldingCompanyCheckRecordUpdateWithoutCheckerInput;
  where: HoldingCompanyCheckRecordWhereUniqueInput;
};

export type HoldingCompanyCheckRecordUpdateWithWhereUniqueWithoutHoldingCompanyInput = {
  data: HoldingCompanyCheckRecordUpdateWithoutHoldingCompanyInput;
  where: HoldingCompanyCheckRecordWhereUniqueInput;
};

export type HoldingCompanyCheckRecordUpdateWithoutCheckerInput = {
  HoldingCompany?: InputMaybe<HoldingCompanyUpdateOneRequiredWithoutCheckRecordsNestedInput>;
  checkedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyCheckRecordUpdateWithoutHoldingCompanyInput = {
  Checker?: InputMaybe<UserUpdateOneRequiredWithoutHoldingCompanyCheckRecordNestedInput>;
  checkedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyCheckRecordUpsertWithWhereUniqueWithoutCheckerInput = {
  create: HoldingCompanyCheckRecordCreateWithoutCheckerInput;
  update: HoldingCompanyCheckRecordUpdateWithoutCheckerInput;
  where: HoldingCompanyCheckRecordWhereUniqueInput;
};

export type HoldingCompanyCheckRecordUpsertWithWhereUniqueWithoutHoldingCompanyInput = {
  create: HoldingCompanyCheckRecordCreateWithoutHoldingCompanyInput;
  update: HoldingCompanyCheckRecordUpdateWithoutHoldingCompanyInput;
  where: HoldingCompanyCheckRecordWhereUniqueInput;
};

export type HoldingCompanyCheckRecordWhereInput = {
  AND?: InputMaybe<Array<HoldingCompanyCheckRecordWhereInput>>;
  Checker?: InputMaybe<UserScalarRelationFilter>;
  HoldingCompany?: InputMaybe<HoldingCompanyScalarRelationFilter>;
  NOT?: InputMaybe<Array<HoldingCompanyCheckRecordWhereInput>>;
  OR?: InputMaybe<Array<HoldingCompanyCheckRecordWhereInput>>;
  checkedAt?: InputMaybe<DateTimeFilter>;
  checkedBy?: InputMaybe<StringFilter>;
  holdingCompanyId?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
};

export type HoldingCompanyCheckRecordWhereUniqueInput = {
  AND?: InputMaybe<Array<HoldingCompanyCheckRecordWhereInput>>;
  Checker?: InputMaybe<UserScalarRelationFilter>;
  HoldingCompany?: InputMaybe<HoldingCompanyScalarRelationFilter>;
  NOT?: InputMaybe<Array<HoldingCompanyCheckRecordWhereInput>>;
  OR?: InputMaybe<Array<HoldingCompanyCheckRecordWhereInput>>;
  checkedAt?: InputMaybe<DateTimeFilter>;
  checkedBy?: InputMaybe<StringFilter>;
  holdingCompanyId?: InputMaybe<StringFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type HoldingCompanyCountAggregateOutputType = {
  VipTier: Scalars["Int"]["output"];
  _all: Scalars["Int"]["output"];
  chineseName: Scalars["Int"]["output"];
  code: Scalars["Int"]["output"];
  conflictRemark: Scalars["Int"]["output"];
  createdAt: Scalars["Int"]["output"];
  createdBy: Scalars["Int"]["output"];
  holdingCompanyIndustryId: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  isConflict: Scalars["Int"]["output"];
  isGovOwned: Scalars["Int"]["output"];
  isRestricted: Scalars["Int"]["output"];
  name: Scalars["Int"]["output"];
  restrictedRemark: Scalars["Int"]["output"];
  type: Scalars["Int"]["output"];
  updatedAt: Scalars["Int"]["output"];
  updatedBy: Scalars["Int"]["output"];
};

export type HoldingCompanyCountOrderByAggregateInput = {
  VipTier?: InputMaybe<SortOrder>;
  chineseName?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  conflictRemark?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  holdingCompanyIndustryId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  isConflict?: InputMaybe<SortOrder>;
  isGovOwned?: InputMaybe<SortOrder>;
  isRestricted?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  restrictedRemark?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
};

export type HoldingCompanyCountOutputType = {
  CheckRecords: Scalars["Int"]["output"];
  Clients: Scalars["Int"]["output"];
  CrmMics: Scalars["Int"]["output"];
  ListedInfo: Scalars["Int"]["output"];
};

export type HoldingCompanyCreateInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordCreateNestedManyWithoutHoldingCompanyInput>;
  Clients?: InputMaybe<ClientCreateNestedManyWithoutHoldingCompanyInput>;
  Creator: UserCreateNestedOneWithoutHoldingCompanyInput;
  CrmMics?: InputMaybe<UserCreateNestedManyWithoutCrmsHoldingCompanyInput>;
  HoldingCompanyIndustry?: InputMaybe<HoldingCompanyIndustryCreateNestedOneWithoutHoldingCompanyInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoCreateNestedManyWithoutHoldingListedInfoOfInput>;
  VipTier?: InputMaybe<HoldingCompanyVipTierType>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  code: Scalars["String"]["input"];
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isConflict?: InputMaybe<Scalars["Boolean"]["input"]>;
  isGovOwned?: InputMaybe<Scalars["Boolean"]["input"]>;
  isRestricted?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<HoldingCompanyType>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type HoldingCompanyCreateManyCreatorInput = {
  VipTier?: InputMaybe<HoldingCompanyVipTierType>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  code: Scalars["String"]["input"];
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  holdingCompanyIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isConflict?: InputMaybe<Scalars["Boolean"]["input"]>;
  isGovOwned?: InputMaybe<Scalars["Boolean"]["input"]>;
  isRestricted?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<HoldingCompanyType>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type HoldingCompanyCreateManyCreatorInputEnvelope = {
  data: Array<HoldingCompanyCreateManyCreatorInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type HoldingCompanyCreateManyHoldingCompanyIndustryInput = {
  VipTier?: InputMaybe<HoldingCompanyVipTierType>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  code: Scalars["String"]["input"];
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isConflict?: InputMaybe<Scalars["Boolean"]["input"]>;
  isGovOwned?: InputMaybe<Scalars["Boolean"]["input"]>;
  isRestricted?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<HoldingCompanyType>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type HoldingCompanyCreateManyHoldingCompanyIndustryInputEnvelope = {
  data: Array<HoldingCompanyCreateManyHoldingCompanyIndustryInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type HoldingCompanyCreateManyInput = {
  VipTier?: InputMaybe<HoldingCompanyVipTierType>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  code: Scalars["String"]["input"];
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  holdingCompanyIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isConflict?: InputMaybe<Scalars["Boolean"]["input"]>;
  isGovOwned?: InputMaybe<Scalars["Boolean"]["input"]>;
  isRestricted?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<HoldingCompanyType>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type HoldingCompanyCreateNestedManyWithoutCreatorInput = {
  connect?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<HoldingCompanyCreateOrConnectWithoutCreatorInput>>;
  create?: InputMaybe<Array<HoldingCompanyCreateWithoutCreatorInput>>;
  createMany?: InputMaybe<HoldingCompanyCreateManyCreatorInputEnvelope>;
};

export type HoldingCompanyCreateNestedManyWithoutCrmMicsInput = {
  connect?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<HoldingCompanyCreateOrConnectWithoutCrmMicsInput>>;
  create?: InputMaybe<Array<HoldingCompanyCreateWithoutCrmMicsInput>>;
};

export type HoldingCompanyCreateNestedManyWithoutHoldingCompanyIndustryInput = {
  connect?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<
    Array<HoldingCompanyCreateOrConnectWithoutHoldingCompanyIndustryInput>
  >;
  create?: InputMaybe<Array<HoldingCompanyCreateWithoutHoldingCompanyIndustryInput>>;
  createMany?: InputMaybe<HoldingCompanyCreateManyHoldingCompanyIndustryInputEnvelope>;
};

export type HoldingCompanyCreateNestedOneWithoutCheckRecordsInput = {
  connect?: InputMaybe<HoldingCompanyWhereUniqueInput>;
  connectOrCreate?: InputMaybe<HoldingCompanyCreateOrConnectWithoutCheckRecordsInput>;
  create?: InputMaybe<HoldingCompanyCreateWithoutCheckRecordsInput>;
};

export type HoldingCompanyCreateNestedOneWithoutClientsInput = {
  connect?: InputMaybe<HoldingCompanyWhereUniqueInput>;
  connectOrCreate?: InputMaybe<HoldingCompanyCreateOrConnectWithoutClientsInput>;
  create?: InputMaybe<HoldingCompanyCreateWithoutClientsInput>;
};

export type HoldingCompanyCreateNestedOneWithoutListedInfoInput = {
  connect?: InputMaybe<HoldingCompanyWhereUniqueInput>;
  connectOrCreate?: InputMaybe<HoldingCompanyCreateOrConnectWithoutListedInfoInput>;
  create?: InputMaybe<HoldingCompanyCreateWithoutListedInfoInput>;
};

export type HoldingCompanyCreateOrConnectWithoutCheckRecordsInput = {
  create: HoldingCompanyCreateWithoutCheckRecordsInput;
  where: HoldingCompanyWhereUniqueInput;
};

export type HoldingCompanyCreateOrConnectWithoutClientsInput = {
  create: HoldingCompanyCreateWithoutClientsInput;
  where: HoldingCompanyWhereUniqueInput;
};

export type HoldingCompanyCreateOrConnectWithoutCreatorInput = {
  create: HoldingCompanyCreateWithoutCreatorInput;
  where: HoldingCompanyWhereUniqueInput;
};

export type HoldingCompanyCreateOrConnectWithoutCrmMicsInput = {
  create: HoldingCompanyCreateWithoutCrmMicsInput;
  where: HoldingCompanyWhereUniqueInput;
};

export type HoldingCompanyCreateOrConnectWithoutHoldingCompanyIndustryInput = {
  create: HoldingCompanyCreateWithoutHoldingCompanyIndustryInput;
  where: HoldingCompanyWhereUniqueInput;
};

export type HoldingCompanyCreateOrConnectWithoutListedInfoInput = {
  create: HoldingCompanyCreateWithoutListedInfoInput;
  where: HoldingCompanyWhereUniqueInput;
};

export type HoldingCompanyCreateWithoutCheckRecordsInput = {
  Clients?: InputMaybe<ClientCreateNestedManyWithoutHoldingCompanyInput>;
  Creator: UserCreateNestedOneWithoutHoldingCompanyInput;
  CrmMics?: InputMaybe<UserCreateNestedManyWithoutCrmsHoldingCompanyInput>;
  HoldingCompanyIndustry?: InputMaybe<HoldingCompanyIndustryCreateNestedOneWithoutHoldingCompanyInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoCreateNestedManyWithoutHoldingListedInfoOfInput>;
  VipTier?: InputMaybe<HoldingCompanyVipTierType>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  code: Scalars["String"]["input"];
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isConflict?: InputMaybe<Scalars["Boolean"]["input"]>;
  isGovOwned?: InputMaybe<Scalars["Boolean"]["input"]>;
  isRestricted?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<HoldingCompanyType>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type HoldingCompanyCreateWithoutClientsInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordCreateNestedManyWithoutHoldingCompanyInput>;
  Creator: UserCreateNestedOneWithoutHoldingCompanyInput;
  CrmMics?: InputMaybe<UserCreateNestedManyWithoutCrmsHoldingCompanyInput>;
  HoldingCompanyIndustry?: InputMaybe<HoldingCompanyIndustryCreateNestedOneWithoutHoldingCompanyInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoCreateNestedManyWithoutHoldingListedInfoOfInput>;
  VipTier?: InputMaybe<HoldingCompanyVipTierType>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  code: Scalars["String"]["input"];
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isConflict?: InputMaybe<Scalars["Boolean"]["input"]>;
  isGovOwned?: InputMaybe<Scalars["Boolean"]["input"]>;
  isRestricted?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<HoldingCompanyType>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type HoldingCompanyCreateWithoutCreatorInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordCreateNestedManyWithoutHoldingCompanyInput>;
  Clients?: InputMaybe<ClientCreateNestedManyWithoutHoldingCompanyInput>;
  CrmMics?: InputMaybe<UserCreateNestedManyWithoutCrmsHoldingCompanyInput>;
  HoldingCompanyIndustry?: InputMaybe<HoldingCompanyIndustryCreateNestedOneWithoutHoldingCompanyInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoCreateNestedManyWithoutHoldingListedInfoOfInput>;
  VipTier?: InputMaybe<HoldingCompanyVipTierType>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  code: Scalars["String"]["input"];
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isConflict?: InputMaybe<Scalars["Boolean"]["input"]>;
  isGovOwned?: InputMaybe<Scalars["Boolean"]["input"]>;
  isRestricted?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<HoldingCompanyType>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type HoldingCompanyCreateWithoutCrmMicsInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordCreateNestedManyWithoutHoldingCompanyInput>;
  Clients?: InputMaybe<ClientCreateNestedManyWithoutHoldingCompanyInput>;
  Creator: UserCreateNestedOneWithoutHoldingCompanyInput;
  HoldingCompanyIndustry?: InputMaybe<HoldingCompanyIndustryCreateNestedOneWithoutHoldingCompanyInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoCreateNestedManyWithoutHoldingListedInfoOfInput>;
  VipTier?: InputMaybe<HoldingCompanyVipTierType>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  code: Scalars["String"]["input"];
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isConflict?: InputMaybe<Scalars["Boolean"]["input"]>;
  isGovOwned?: InputMaybe<Scalars["Boolean"]["input"]>;
  isRestricted?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<HoldingCompanyType>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type HoldingCompanyCreateWithoutHoldingCompanyIndustryInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordCreateNestedManyWithoutHoldingCompanyInput>;
  Clients?: InputMaybe<ClientCreateNestedManyWithoutHoldingCompanyInput>;
  Creator: UserCreateNestedOneWithoutHoldingCompanyInput;
  CrmMics?: InputMaybe<UserCreateNestedManyWithoutCrmsHoldingCompanyInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoCreateNestedManyWithoutHoldingListedInfoOfInput>;
  VipTier?: InputMaybe<HoldingCompanyVipTierType>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  code: Scalars["String"]["input"];
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isConflict?: InputMaybe<Scalars["Boolean"]["input"]>;
  isGovOwned?: InputMaybe<Scalars["Boolean"]["input"]>;
  isRestricted?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<HoldingCompanyType>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type HoldingCompanyCreateWithoutListedInfoInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordCreateNestedManyWithoutHoldingCompanyInput>;
  Clients?: InputMaybe<ClientCreateNestedManyWithoutHoldingCompanyInput>;
  Creator: UserCreateNestedOneWithoutHoldingCompanyInput;
  CrmMics?: InputMaybe<UserCreateNestedManyWithoutCrmsHoldingCompanyInput>;
  HoldingCompanyIndustry?: InputMaybe<HoldingCompanyIndustryCreateNestedOneWithoutHoldingCompanyInput>;
  VipTier?: InputMaybe<HoldingCompanyVipTierType>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  code: Scalars["String"]["input"];
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isConflict?: InputMaybe<Scalars["Boolean"]["input"]>;
  isGovOwned?: InputMaybe<Scalars["Boolean"]["input"]>;
  isRestricted?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<HoldingCompanyType>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type HoldingCompanyGroupByOutputType = {
  VipTier: HoldingCompanyVipTierType;
  _count?: Maybe<HoldingCompanyCountAggregateOutputType>;
  _max?: Maybe<HoldingCompanyMaxAggregateOutputType>;
  _min?: Maybe<HoldingCompanyMinAggregateOutputType>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  code: Scalars["String"]["output"];
  conflictRemark?: Maybe<Scalars["String"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  createdBy: Scalars["String"]["output"];
  holdingCompanyIndustryId?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  isConflict: Scalars["Boolean"]["output"];
  isGovOwned: Scalars["Boolean"]["output"];
  isRestricted: Scalars["Boolean"]["output"];
  name?: Maybe<Scalars["String"]["output"]>;
  restrictedRemark?: Maybe<Scalars["String"]["output"]>;
  type: HoldingCompanyType;
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy: Scalars["String"]["output"];
};

export type HoldingCompanyIndustry = {
  HoldingCompany: Array<HoldingCompany>;
  _count: HoldingCompanyIndustryCountOutputType;
  code: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
};

export type HoldingCompanyIndustryHoldingCompanyArgs = {
  cursor?: InputMaybe<HoldingCompanyWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<HoldingCompanyScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyWhereInput>;
};

export type HoldingCompanyIndustryCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  code: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  name: Scalars["Int"]["output"];
};

export type HoldingCompanyIndustryCountOrderByAggregateInput = {
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type HoldingCompanyIndustryCountOutputType = {
  HoldingCompany: Scalars["Int"]["output"];
};

export type HoldingCompanyIndustryCreateInput = {
  HoldingCompany?: InputMaybe<HoldingCompanyCreateNestedManyWithoutHoldingCompanyIndustryInput>;
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
};

export type HoldingCompanyIndustryCreateManyInput = {
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
};

export type HoldingCompanyIndustryCreateNestedOneWithoutHoldingCompanyInput = {
  connect?: InputMaybe<HoldingCompanyIndustryWhereUniqueInput>;
  connectOrCreate?: InputMaybe<HoldingCompanyIndustryCreateOrConnectWithoutHoldingCompanyInput>;
  create?: InputMaybe<HoldingCompanyIndustryCreateWithoutHoldingCompanyInput>;
};

export type HoldingCompanyIndustryCreateOrConnectWithoutHoldingCompanyInput = {
  create: HoldingCompanyIndustryCreateWithoutHoldingCompanyInput;
  where: HoldingCompanyIndustryWhereUniqueInput;
};

export type HoldingCompanyIndustryCreateWithoutHoldingCompanyInput = {
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
};

export type HoldingCompanyIndustryGroupByOutputType = {
  _count?: Maybe<HoldingCompanyIndustryCountAggregateOutputType>;
  _max?: Maybe<HoldingCompanyIndustryMaxAggregateOutputType>;
  _min?: Maybe<HoldingCompanyIndustryMinAggregateOutputType>;
  code: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
};

export type HoldingCompanyIndustryMaxAggregateOutputType = {
  code?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
};

export type HoldingCompanyIndustryMaxOrderByAggregateInput = {
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type HoldingCompanyIndustryMinAggregateOutputType = {
  code?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
};

export type HoldingCompanyIndustryMinOrderByAggregateInput = {
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type HoldingCompanyIndustryNullableScalarRelationFilter = {
  is?: InputMaybe<HoldingCompanyIndustryWhereInput>;
  isNot?: InputMaybe<HoldingCompanyIndustryWhereInput>;
};

export type HoldingCompanyIndustryOrderByWithAggregationInput = {
  _count?: InputMaybe<HoldingCompanyIndustryCountOrderByAggregateInput>;
  _max?: InputMaybe<HoldingCompanyIndustryMaxOrderByAggregateInput>;
  _min?: InputMaybe<HoldingCompanyIndustryMinOrderByAggregateInput>;
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type HoldingCompanyIndustryOrderByWithRelationInput = {
  HoldingCompany?: InputMaybe<HoldingCompanyOrderByRelationAggregateInput>;
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export enum HoldingCompanyIndustryScalarFieldEnum {
  Code = "code",
  Id = "id",
  Name = "name",
}

export type HoldingCompanyIndustryScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<HoldingCompanyIndustryScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<HoldingCompanyIndustryScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<HoldingCompanyIndustryScalarWhereWithAggregatesInput>>;
  code?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  name?: InputMaybe<StringWithAggregatesFilter>;
};

export type HoldingCompanyIndustryUncheckedCreateInput = {
  HoldingCompany?: InputMaybe<HoldingCompanyUncheckedCreateNestedManyWithoutHoldingCompanyIndustryInput>;
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
};

export type HoldingCompanyIndustryUncheckedCreateWithoutHoldingCompanyInput = {
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
};

export type HoldingCompanyIndustryUncheckedUpdateInput = {
  HoldingCompany?: InputMaybe<HoldingCompanyUncheckedUpdateManyWithoutHoldingCompanyIndustryNestedInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyIndustryUncheckedUpdateManyInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyIndustryUncheckedUpdateWithoutHoldingCompanyInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyIndustryUpdateInput = {
  HoldingCompany?: InputMaybe<HoldingCompanyUpdateManyWithoutHoldingCompanyIndustryNestedInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyIndustryUpdateManyMutationInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyIndustryUpdateOneWithoutHoldingCompanyNestedInput = {
  connect?: InputMaybe<HoldingCompanyIndustryWhereUniqueInput>;
  connectOrCreate?: InputMaybe<HoldingCompanyIndustryCreateOrConnectWithoutHoldingCompanyInput>;
  create?: InputMaybe<HoldingCompanyIndustryCreateWithoutHoldingCompanyInput>;
  delete?: InputMaybe<HoldingCompanyIndustryWhereInput>;
  disconnect?: InputMaybe<HoldingCompanyIndustryWhereInput>;
  update?: InputMaybe<HoldingCompanyIndustryUpdateToOneWithWhereWithoutHoldingCompanyInput>;
  upsert?: InputMaybe<HoldingCompanyIndustryUpsertWithoutHoldingCompanyInput>;
};

export type HoldingCompanyIndustryUpdateToOneWithWhereWithoutHoldingCompanyInput = {
  data: HoldingCompanyIndustryUpdateWithoutHoldingCompanyInput;
  where?: InputMaybe<HoldingCompanyIndustryWhereInput>;
};

export type HoldingCompanyIndustryUpdateWithoutHoldingCompanyInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyIndustryUpsertWithoutHoldingCompanyInput = {
  create: HoldingCompanyIndustryCreateWithoutHoldingCompanyInput;
  update: HoldingCompanyIndustryUpdateWithoutHoldingCompanyInput;
  where?: InputMaybe<HoldingCompanyIndustryWhereInput>;
};

export type HoldingCompanyIndustryWhereInput = {
  AND?: InputMaybe<Array<HoldingCompanyIndustryWhereInput>>;
  HoldingCompany?: InputMaybe<HoldingCompanyListRelationFilter>;
  NOT?: InputMaybe<Array<HoldingCompanyIndustryWhereInput>>;
  OR?: InputMaybe<Array<HoldingCompanyIndustryWhereInput>>;
  code?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  name?: InputMaybe<StringFilter>;
};

export type HoldingCompanyIndustryWhereUniqueInput = {
  AND?: InputMaybe<Array<HoldingCompanyIndustryWhereInput>>;
  HoldingCompany?: InputMaybe<HoldingCompanyListRelationFilter>;
  NOT?: InputMaybe<Array<HoldingCompanyIndustryWhereInput>>;
  OR?: InputMaybe<Array<HoldingCompanyIndustryWhereInput>>;
  code?: InputMaybe<StringFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<StringFilter>;
};

export type HoldingCompanyListRelationFilter = {
  every?: InputMaybe<HoldingCompanyWhereInput>;
  none?: InputMaybe<HoldingCompanyWhereInput>;
  some?: InputMaybe<HoldingCompanyWhereInput>;
};

export type HoldingCompanyListedInfo = {
  HoldingListedInfoOf?: Maybe<HoldingCompany>;
  code: Scalars["String"]["output"];
  holdingCompanyId?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  stockExchange: Scalars["String"]["output"];
};

export type HoldingCompanyListedInfoHoldingListedInfoOfArgs = {
  where?: InputMaybe<HoldingCompanyWhereInput>;
};

export type HoldingCompanyListedInfoCodeStockExchangeCompoundUniqueInput = {
  code: Scalars["String"]["input"];
  stockExchange: Scalars["String"]["input"];
};

export type HoldingCompanyListedInfoCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  code: Scalars["Int"]["output"];
  holdingCompanyId: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  stockExchange: Scalars["Int"]["output"];
};

export type HoldingCompanyListedInfoCountOrderByAggregateInput = {
  code?: InputMaybe<SortOrder>;
  holdingCompanyId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  stockExchange?: InputMaybe<SortOrder>;
};

export type HoldingCompanyListedInfoCreateInput = {
  HoldingListedInfoOf?: InputMaybe<HoldingCompanyCreateNestedOneWithoutListedInfoInput>;
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  stockExchange: Scalars["String"]["input"];
};

export type HoldingCompanyListedInfoCreateManyHoldingListedInfoOfInput = {
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  stockExchange: Scalars["String"]["input"];
};

export type HoldingCompanyListedInfoCreateManyHoldingListedInfoOfInputEnvelope = {
  data: Array<HoldingCompanyListedInfoCreateManyHoldingListedInfoOfInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type HoldingCompanyListedInfoCreateManyInput = {
  code: Scalars["String"]["input"];
  holdingCompanyId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  stockExchange: Scalars["String"]["input"];
};

export type HoldingCompanyListedInfoCreateNestedManyWithoutHoldingListedInfoOfInput = {
  connect?: InputMaybe<Array<HoldingCompanyListedInfoWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<
    Array<HoldingCompanyListedInfoCreateOrConnectWithoutHoldingListedInfoOfInput>
  >;
  create?: InputMaybe<Array<HoldingCompanyListedInfoCreateWithoutHoldingListedInfoOfInput>>;
  createMany?: InputMaybe<HoldingCompanyListedInfoCreateManyHoldingListedInfoOfInputEnvelope>;
};

export type HoldingCompanyListedInfoCreateOrConnectWithoutHoldingListedInfoOfInput = {
  create: HoldingCompanyListedInfoCreateWithoutHoldingListedInfoOfInput;
  where: HoldingCompanyListedInfoWhereUniqueInput;
};

export type HoldingCompanyListedInfoCreateWithoutHoldingListedInfoOfInput = {
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  stockExchange: Scalars["String"]["input"];
};

export type HoldingCompanyListedInfoGroupByOutputType = {
  _count?: Maybe<HoldingCompanyListedInfoCountAggregateOutputType>;
  _max?: Maybe<HoldingCompanyListedInfoMaxAggregateOutputType>;
  _min?: Maybe<HoldingCompanyListedInfoMinAggregateOutputType>;
  code: Scalars["String"]["output"];
  holdingCompanyId?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  stockExchange: Scalars["String"]["output"];
};

export type HoldingCompanyListedInfoListRelationFilter = {
  every?: InputMaybe<HoldingCompanyListedInfoWhereInput>;
  none?: InputMaybe<HoldingCompanyListedInfoWhereInput>;
  some?: InputMaybe<HoldingCompanyListedInfoWhereInput>;
};

export type HoldingCompanyListedInfoMaxAggregateOutputType = {
  code?: Maybe<Scalars["String"]["output"]>;
  holdingCompanyId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  stockExchange?: Maybe<Scalars["String"]["output"]>;
};

export type HoldingCompanyListedInfoMaxOrderByAggregateInput = {
  code?: InputMaybe<SortOrder>;
  holdingCompanyId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  stockExchange?: InputMaybe<SortOrder>;
};

export type HoldingCompanyListedInfoMinAggregateOutputType = {
  code?: Maybe<Scalars["String"]["output"]>;
  holdingCompanyId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  stockExchange?: Maybe<Scalars["String"]["output"]>;
};

export type HoldingCompanyListedInfoMinOrderByAggregateInput = {
  code?: InputMaybe<SortOrder>;
  holdingCompanyId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  stockExchange?: InputMaybe<SortOrder>;
};

export type HoldingCompanyListedInfoOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type HoldingCompanyListedInfoOrderByWithAggregationInput = {
  _count?: InputMaybe<HoldingCompanyListedInfoCountOrderByAggregateInput>;
  _max?: InputMaybe<HoldingCompanyListedInfoMaxOrderByAggregateInput>;
  _min?: InputMaybe<HoldingCompanyListedInfoMinOrderByAggregateInput>;
  code?: InputMaybe<SortOrder>;
  holdingCompanyId?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  stockExchange?: InputMaybe<SortOrder>;
};

export type HoldingCompanyListedInfoOrderByWithRelationInput = {
  HoldingListedInfoOf?: InputMaybe<HoldingCompanyOrderByWithRelationInput>;
  code?: InputMaybe<SortOrder>;
  holdingCompanyId?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  stockExchange?: InputMaybe<SortOrder>;
};

export enum HoldingCompanyListedInfoScalarFieldEnum {
  Code = "code",
  HoldingCompanyId = "holdingCompanyId",
  Id = "id",
  StockExchange = "stockExchange",
}

export type HoldingCompanyListedInfoScalarWhereInput = {
  AND?: InputMaybe<Array<HoldingCompanyListedInfoScalarWhereInput>>;
  NOT?: InputMaybe<Array<HoldingCompanyListedInfoScalarWhereInput>>;
  OR?: InputMaybe<Array<HoldingCompanyListedInfoScalarWhereInput>>;
  code?: InputMaybe<StringFilter>;
  holdingCompanyId?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<StringFilter>;
  stockExchange?: InputMaybe<StringFilter>;
};

export type HoldingCompanyListedInfoScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<HoldingCompanyListedInfoScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<HoldingCompanyListedInfoScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<HoldingCompanyListedInfoScalarWhereWithAggregatesInput>>;
  code?: InputMaybe<StringWithAggregatesFilter>;
  holdingCompanyId?: InputMaybe<StringNullableWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  stockExchange?: InputMaybe<StringWithAggregatesFilter>;
};

export type HoldingCompanyListedInfoUncheckedCreateInput = {
  code: Scalars["String"]["input"];
  holdingCompanyId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  stockExchange: Scalars["String"]["input"];
};

export type HoldingCompanyListedInfoUncheckedCreateNestedManyWithoutHoldingListedInfoOfInput = {
  connect?: InputMaybe<Array<HoldingCompanyListedInfoWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<
    Array<HoldingCompanyListedInfoCreateOrConnectWithoutHoldingListedInfoOfInput>
  >;
  create?: InputMaybe<Array<HoldingCompanyListedInfoCreateWithoutHoldingListedInfoOfInput>>;
  createMany?: InputMaybe<HoldingCompanyListedInfoCreateManyHoldingListedInfoOfInputEnvelope>;
};

export type HoldingCompanyListedInfoUncheckedCreateWithoutHoldingListedInfoOfInput = {
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  stockExchange: Scalars["String"]["input"];
};

export type HoldingCompanyListedInfoUncheckedUpdateInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  stockExchange?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyListedInfoUncheckedUpdateManyInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  stockExchange?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyListedInfoUncheckedUpdateManyWithoutHoldingListedInfoOfInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  stockExchange?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyListedInfoUncheckedUpdateManyWithoutHoldingListedInfoOfNestedInput = {
  connect?: InputMaybe<Array<HoldingCompanyListedInfoWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<
    Array<HoldingCompanyListedInfoCreateOrConnectWithoutHoldingListedInfoOfInput>
  >;
  create?: InputMaybe<Array<HoldingCompanyListedInfoCreateWithoutHoldingListedInfoOfInput>>;
  createMany?: InputMaybe<HoldingCompanyListedInfoCreateManyHoldingListedInfoOfInputEnvelope>;
  delete?: InputMaybe<Array<HoldingCompanyListedInfoWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<HoldingCompanyListedInfoScalarWhereInput>>;
  disconnect?: InputMaybe<Array<HoldingCompanyListedInfoWhereUniqueInput>>;
  set?: InputMaybe<Array<HoldingCompanyListedInfoWhereUniqueInput>>;
  update?: InputMaybe<
    Array<HoldingCompanyListedInfoUpdateWithWhereUniqueWithoutHoldingListedInfoOfInput>
  >;
  updateMany?: InputMaybe<
    Array<HoldingCompanyListedInfoUpdateManyWithWhereWithoutHoldingListedInfoOfInput>
  >;
  upsert?: InputMaybe<
    Array<HoldingCompanyListedInfoUpsertWithWhereUniqueWithoutHoldingListedInfoOfInput>
  >;
};

export type HoldingCompanyListedInfoUncheckedUpdateWithoutHoldingListedInfoOfInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  stockExchange?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyListedInfoUpdateInput = {
  HoldingListedInfoOf?: InputMaybe<HoldingCompanyUpdateOneWithoutListedInfoNestedInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  stockExchange?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyListedInfoUpdateManyMutationInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  stockExchange?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyListedInfoUpdateManyWithWhereWithoutHoldingListedInfoOfInput = {
  data: HoldingCompanyListedInfoUpdateManyMutationInput;
  where: HoldingCompanyListedInfoScalarWhereInput;
};

export type HoldingCompanyListedInfoUpdateManyWithoutHoldingListedInfoOfNestedInput = {
  connect?: InputMaybe<Array<HoldingCompanyListedInfoWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<
    Array<HoldingCompanyListedInfoCreateOrConnectWithoutHoldingListedInfoOfInput>
  >;
  create?: InputMaybe<Array<HoldingCompanyListedInfoCreateWithoutHoldingListedInfoOfInput>>;
  createMany?: InputMaybe<HoldingCompanyListedInfoCreateManyHoldingListedInfoOfInputEnvelope>;
  delete?: InputMaybe<Array<HoldingCompanyListedInfoWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<HoldingCompanyListedInfoScalarWhereInput>>;
  disconnect?: InputMaybe<Array<HoldingCompanyListedInfoWhereUniqueInput>>;
  set?: InputMaybe<Array<HoldingCompanyListedInfoWhereUniqueInput>>;
  update?: InputMaybe<
    Array<HoldingCompanyListedInfoUpdateWithWhereUniqueWithoutHoldingListedInfoOfInput>
  >;
  updateMany?: InputMaybe<
    Array<HoldingCompanyListedInfoUpdateManyWithWhereWithoutHoldingListedInfoOfInput>
  >;
  upsert?: InputMaybe<
    Array<HoldingCompanyListedInfoUpsertWithWhereUniqueWithoutHoldingListedInfoOfInput>
  >;
};

export type HoldingCompanyListedInfoUpdateWithWhereUniqueWithoutHoldingListedInfoOfInput = {
  data: HoldingCompanyListedInfoUpdateWithoutHoldingListedInfoOfInput;
  where: HoldingCompanyListedInfoWhereUniqueInput;
};

export type HoldingCompanyListedInfoUpdateWithoutHoldingListedInfoOfInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  stockExchange?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyListedInfoUpsertWithWhereUniqueWithoutHoldingListedInfoOfInput = {
  create: HoldingCompanyListedInfoCreateWithoutHoldingListedInfoOfInput;
  update: HoldingCompanyListedInfoUpdateWithoutHoldingListedInfoOfInput;
  where: HoldingCompanyListedInfoWhereUniqueInput;
};

export type HoldingCompanyListedInfoWhereInput = {
  AND?: InputMaybe<Array<HoldingCompanyListedInfoWhereInput>>;
  HoldingListedInfoOf?: InputMaybe<HoldingCompanyNullableScalarRelationFilter>;
  NOT?: InputMaybe<Array<HoldingCompanyListedInfoWhereInput>>;
  OR?: InputMaybe<Array<HoldingCompanyListedInfoWhereInput>>;
  code?: InputMaybe<StringFilter>;
  holdingCompanyId?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<StringFilter>;
  stockExchange?: InputMaybe<StringFilter>;
};

export type HoldingCompanyListedInfoWhereUniqueInput = {
  AND?: InputMaybe<Array<HoldingCompanyListedInfoWhereInput>>;
  HoldingListedInfoOf?: InputMaybe<HoldingCompanyNullableScalarRelationFilter>;
  NOT?: InputMaybe<Array<HoldingCompanyListedInfoWhereInput>>;
  OR?: InputMaybe<Array<HoldingCompanyListedInfoWhereInput>>;
  code?: InputMaybe<StringFilter>;
  code_stockExchange?: InputMaybe<HoldingCompanyListedInfoCodeStockExchangeCompoundUniqueInput>;
  holdingCompanyId?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  stockExchange?: InputMaybe<StringFilter>;
};

export type HoldingCompanyMaxAggregateOutputType = {
  VipTier?: Maybe<HoldingCompanyVipTierType>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  code?: Maybe<Scalars["String"]["output"]>;
  conflictRemark?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  createdBy?: Maybe<Scalars["String"]["output"]>;
  holdingCompanyIndustryId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  isConflict?: Maybe<Scalars["Boolean"]["output"]>;
  isGovOwned?: Maybe<Scalars["Boolean"]["output"]>;
  isRestricted?: Maybe<Scalars["Boolean"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  restrictedRemark?: Maybe<Scalars["String"]["output"]>;
  type?: Maybe<HoldingCompanyType>;
  updatedAt?: Maybe<Scalars["DateTime"]["output"]>;
  updatedBy?: Maybe<Scalars["String"]["output"]>;
};

export type HoldingCompanyMaxOrderByAggregateInput = {
  VipTier?: InputMaybe<SortOrder>;
  chineseName?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  conflictRemark?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  holdingCompanyIndustryId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  isConflict?: InputMaybe<SortOrder>;
  isGovOwned?: InputMaybe<SortOrder>;
  isRestricted?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  restrictedRemark?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
};

export type HoldingCompanyMinAggregateOutputType = {
  VipTier?: Maybe<HoldingCompanyVipTierType>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  code?: Maybe<Scalars["String"]["output"]>;
  conflictRemark?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  createdBy?: Maybe<Scalars["String"]["output"]>;
  holdingCompanyIndustryId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  isConflict?: Maybe<Scalars["Boolean"]["output"]>;
  isGovOwned?: Maybe<Scalars["Boolean"]["output"]>;
  isRestricted?: Maybe<Scalars["Boolean"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  restrictedRemark?: Maybe<Scalars["String"]["output"]>;
  type?: Maybe<HoldingCompanyType>;
  updatedAt?: Maybe<Scalars["DateTime"]["output"]>;
  updatedBy?: Maybe<Scalars["String"]["output"]>;
};

export type HoldingCompanyMinOrderByAggregateInput = {
  VipTier?: InputMaybe<SortOrder>;
  chineseName?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  conflictRemark?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  holdingCompanyIndustryId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  isConflict?: InputMaybe<SortOrder>;
  isGovOwned?: InputMaybe<SortOrder>;
  isRestricted?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  restrictedRemark?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
};

export type HoldingCompanyNullableScalarRelationFilter = {
  is?: InputMaybe<HoldingCompanyWhereInput>;
  isNot?: InputMaybe<HoldingCompanyWhereInput>;
};

export type HoldingCompanyOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type HoldingCompanyOrderByWithAggregationInput = {
  VipTier?: InputMaybe<SortOrder>;
  _count?: InputMaybe<HoldingCompanyCountOrderByAggregateInput>;
  _max?: InputMaybe<HoldingCompanyMaxOrderByAggregateInput>;
  _min?: InputMaybe<HoldingCompanyMinOrderByAggregateInput>;
  chineseName?: InputMaybe<SortOrderInput>;
  code?: InputMaybe<SortOrder>;
  conflictRemark?: InputMaybe<SortOrderInput>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  holdingCompanyIndustryId?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  isConflict?: InputMaybe<SortOrder>;
  isGovOwned?: InputMaybe<SortOrder>;
  isRestricted?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrderInput>;
  restrictedRemark?: InputMaybe<SortOrderInput>;
  type?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
};

export type HoldingCompanyOrderByWithRelationInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordOrderByRelationAggregateInput>;
  Clients?: InputMaybe<ClientOrderByRelationAggregateInput>;
  Creator?: InputMaybe<UserOrderByWithRelationInput>;
  CrmMics?: InputMaybe<UserOrderByRelationAggregateInput>;
  HoldingCompanyIndustry?: InputMaybe<HoldingCompanyIndustryOrderByWithRelationInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoOrderByRelationAggregateInput>;
  VipTier?: InputMaybe<SortOrder>;
  chineseName?: InputMaybe<SortOrderInput>;
  code?: InputMaybe<SortOrder>;
  conflictRemark?: InputMaybe<SortOrderInput>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<SortOrder>;
  holdingCompanyIndustryId?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  isConflict?: InputMaybe<SortOrder>;
  isGovOwned?: InputMaybe<SortOrder>;
  isRestricted?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrderInput>;
  restrictedRemark?: InputMaybe<SortOrderInput>;
  type?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
};

export enum HoldingCompanyScalarFieldEnum {
  VipTier = "VipTier",
  ChineseName = "chineseName",
  Code = "code",
  ConflictRemark = "conflictRemark",
  CreatedAt = "createdAt",
  CreatedBy = "createdBy",
  HoldingCompanyIndustryId = "holdingCompanyIndustryId",
  Id = "id",
  IsConflict = "isConflict",
  IsGovOwned = "isGovOwned",
  IsRestricted = "isRestricted",
  Name = "name",
  RestrictedRemark = "restrictedRemark",
  Type = "type",
  UpdatedAt = "updatedAt",
  UpdatedBy = "updatedBy",
}

export type HoldingCompanyScalarRelationFilter = {
  is?: InputMaybe<HoldingCompanyWhereInput>;
  isNot?: InputMaybe<HoldingCompanyWhereInput>;
};

export type HoldingCompanyScalarWhereInput = {
  AND?: InputMaybe<Array<HoldingCompanyScalarWhereInput>>;
  NOT?: InputMaybe<Array<HoldingCompanyScalarWhereInput>>;
  OR?: InputMaybe<Array<HoldingCompanyScalarWhereInput>>;
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFilter>;
  chineseName?: InputMaybe<StringNullableFilter>;
  code?: InputMaybe<StringFilter>;
  conflictRemark?: InputMaybe<StringNullableFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  createdBy?: InputMaybe<StringFilter>;
  holdingCompanyIndustryId?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<StringFilter>;
  isConflict?: InputMaybe<BoolFilter>;
  isGovOwned?: InputMaybe<BoolFilter>;
  isRestricted?: InputMaybe<BoolFilter>;
  name?: InputMaybe<StringNullableFilter>;
  restrictedRemark?: InputMaybe<StringNullableFilter>;
  type?: InputMaybe<EnumHoldingCompanyTypeFilter>;
  updatedAt?: InputMaybe<DateTimeFilter>;
  updatedBy?: InputMaybe<StringFilter>;
};

export type HoldingCompanyScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<HoldingCompanyScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<HoldingCompanyScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<HoldingCompanyScalarWhereWithAggregatesInput>>;
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeWithAggregatesFilter>;
  chineseName?: InputMaybe<StringNullableWithAggregatesFilter>;
  code?: InputMaybe<StringWithAggregatesFilter>;
  conflictRemark?: InputMaybe<StringNullableWithAggregatesFilter>;
  createdAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  createdBy?: InputMaybe<StringWithAggregatesFilter>;
  holdingCompanyIndustryId?: InputMaybe<StringNullableWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  isConflict?: InputMaybe<BoolWithAggregatesFilter>;
  isGovOwned?: InputMaybe<BoolWithAggregatesFilter>;
  isRestricted?: InputMaybe<BoolWithAggregatesFilter>;
  name?: InputMaybe<StringNullableWithAggregatesFilter>;
  restrictedRemark?: InputMaybe<StringNullableWithAggregatesFilter>;
  type?: InputMaybe<EnumHoldingCompanyTypeWithAggregatesFilter>;
  updatedAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  updatedBy?: InputMaybe<StringWithAggregatesFilter>;
};

export type HoldingCompanyTableRow = {
  VipTier?: Maybe<HoldingCompanyVipTierType>;
  businessLocation: Array<Scalars["String"]["output"]>;
  chineseName: Scalars["String"]["output"];
  clientCount: Scalars["Int"]["output"];
  code: Scalars["String"]["output"];
  crmMics: Array<Scalars["String"]["output"]>;
  holdingCompanyIndustryId?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  isClient: Scalars["Boolean"]["output"];
  name: Scalars["String"]["output"];
  serviceLine: Array<ServiceLine>;
  stockCode: Array<Scalars["String"]["output"]>;
  type?: Maybe<HoldingCompanyType>;
};

export enum HoldingCompanyType {
  Listed = "Listed",
  PreIpo = "Pre_IPO",
  Private = "Private",
}

export type HoldingCompanyUncheckedCreateInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordUncheckedCreateNestedManyWithoutHoldingCompanyInput>;
  Clients?: InputMaybe<ClientUncheckedCreateNestedManyWithoutHoldingCompanyInput>;
  CrmMics?: InputMaybe<UserUncheckedCreateNestedManyWithoutCrmsHoldingCompanyInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoUncheckedCreateNestedManyWithoutHoldingListedInfoOfInput>;
  VipTier?: InputMaybe<HoldingCompanyVipTierType>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  code: Scalars["String"]["input"];
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  holdingCompanyIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isConflict?: InputMaybe<Scalars["Boolean"]["input"]>;
  isGovOwned?: InputMaybe<Scalars["Boolean"]["input"]>;
  isRestricted?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<HoldingCompanyType>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type HoldingCompanyUncheckedCreateNestedManyWithoutCreatorInput = {
  connect?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<HoldingCompanyCreateOrConnectWithoutCreatorInput>>;
  create?: InputMaybe<Array<HoldingCompanyCreateWithoutCreatorInput>>;
  createMany?: InputMaybe<HoldingCompanyCreateManyCreatorInputEnvelope>;
};

export type HoldingCompanyUncheckedCreateNestedManyWithoutCrmMicsInput = {
  connect?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<HoldingCompanyCreateOrConnectWithoutCrmMicsInput>>;
  create?: InputMaybe<Array<HoldingCompanyCreateWithoutCrmMicsInput>>;
};

export type HoldingCompanyUncheckedCreateNestedManyWithoutHoldingCompanyIndustryInput = {
  connect?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<
    Array<HoldingCompanyCreateOrConnectWithoutHoldingCompanyIndustryInput>
  >;
  create?: InputMaybe<Array<HoldingCompanyCreateWithoutHoldingCompanyIndustryInput>>;
  createMany?: InputMaybe<HoldingCompanyCreateManyHoldingCompanyIndustryInputEnvelope>;
};

export type HoldingCompanyUncheckedCreateWithoutCheckRecordsInput = {
  Clients?: InputMaybe<ClientUncheckedCreateNestedManyWithoutHoldingCompanyInput>;
  CrmMics?: InputMaybe<UserUncheckedCreateNestedManyWithoutCrmsHoldingCompanyInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoUncheckedCreateNestedManyWithoutHoldingListedInfoOfInput>;
  VipTier?: InputMaybe<HoldingCompanyVipTierType>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  code: Scalars["String"]["input"];
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  holdingCompanyIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isConflict?: InputMaybe<Scalars["Boolean"]["input"]>;
  isGovOwned?: InputMaybe<Scalars["Boolean"]["input"]>;
  isRestricted?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<HoldingCompanyType>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type HoldingCompanyUncheckedCreateWithoutClientsInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordUncheckedCreateNestedManyWithoutHoldingCompanyInput>;
  CrmMics?: InputMaybe<UserUncheckedCreateNestedManyWithoutCrmsHoldingCompanyInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoUncheckedCreateNestedManyWithoutHoldingListedInfoOfInput>;
  VipTier?: InputMaybe<HoldingCompanyVipTierType>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  code: Scalars["String"]["input"];
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  holdingCompanyIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isConflict?: InputMaybe<Scalars["Boolean"]["input"]>;
  isGovOwned?: InputMaybe<Scalars["Boolean"]["input"]>;
  isRestricted?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<HoldingCompanyType>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type HoldingCompanyUncheckedCreateWithoutCreatorInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordUncheckedCreateNestedManyWithoutHoldingCompanyInput>;
  Clients?: InputMaybe<ClientUncheckedCreateNestedManyWithoutHoldingCompanyInput>;
  CrmMics?: InputMaybe<UserUncheckedCreateNestedManyWithoutCrmsHoldingCompanyInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoUncheckedCreateNestedManyWithoutHoldingListedInfoOfInput>;
  VipTier?: InputMaybe<HoldingCompanyVipTierType>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  code: Scalars["String"]["input"];
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  holdingCompanyIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isConflict?: InputMaybe<Scalars["Boolean"]["input"]>;
  isGovOwned?: InputMaybe<Scalars["Boolean"]["input"]>;
  isRestricted?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<HoldingCompanyType>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type HoldingCompanyUncheckedCreateWithoutCrmMicsInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordUncheckedCreateNestedManyWithoutHoldingCompanyInput>;
  Clients?: InputMaybe<ClientUncheckedCreateNestedManyWithoutHoldingCompanyInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoUncheckedCreateNestedManyWithoutHoldingListedInfoOfInput>;
  VipTier?: InputMaybe<HoldingCompanyVipTierType>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  code: Scalars["String"]["input"];
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  holdingCompanyIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isConflict?: InputMaybe<Scalars["Boolean"]["input"]>;
  isGovOwned?: InputMaybe<Scalars["Boolean"]["input"]>;
  isRestricted?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<HoldingCompanyType>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type HoldingCompanyUncheckedCreateWithoutHoldingCompanyIndustryInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordUncheckedCreateNestedManyWithoutHoldingCompanyInput>;
  Clients?: InputMaybe<ClientUncheckedCreateNestedManyWithoutHoldingCompanyInput>;
  CrmMics?: InputMaybe<UserUncheckedCreateNestedManyWithoutCrmsHoldingCompanyInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoUncheckedCreateNestedManyWithoutHoldingListedInfoOfInput>;
  VipTier?: InputMaybe<HoldingCompanyVipTierType>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  code: Scalars["String"]["input"];
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  isConflict?: InputMaybe<Scalars["Boolean"]["input"]>;
  isGovOwned?: InputMaybe<Scalars["Boolean"]["input"]>;
  isRestricted?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<HoldingCompanyType>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type HoldingCompanyUncheckedCreateWithoutListedInfoInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordUncheckedCreateNestedManyWithoutHoldingCompanyInput>;
  Clients?: InputMaybe<ClientUncheckedCreateNestedManyWithoutHoldingCompanyInput>;
  CrmMics?: InputMaybe<UserUncheckedCreateNestedManyWithoutCrmsHoldingCompanyInput>;
  VipTier?: InputMaybe<HoldingCompanyVipTierType>;
  chineseName?: InputMaybe<Scalars["String"]["input"]>;
  code: Scalars["String"]["input"];
  conflictRemark?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: Scalars["String"]["input"];
  holdingCompanyIndustryId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isConflict?: InputMaybe<Scalars["Boolean"]["input"]>;
  isGovOwned?: InputMaybe<Scalars["Boolean"]["input"]>;
  isRestricted?: InputMaybe<Scalars["Boolean"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  restrictedRemark?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<HoldingCompanyType>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  updatedBy: Scalars["String"]["input"];
};

export type HoldingCompanyUncheckedUpdateInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordUncheckedUpdateManyWithoutHoldingCompanyNestedInput>;
  Clients?: InputMaybe<ClientUncheckedUpdateManyWithoutHoldingCompanyNestedInput>;
  CrmMics?: InputMaybe<UserUncheckedUpdateManyWithoutCrmsHoldingCompanyNestedInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoUncheckedUpdateManyWithoutHoldingListedInfoOfNestedInput>;
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isGovOwned?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumHoldingCompanyTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyUncheckedUpdateManyInput = {
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isGovOwned?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumHoldingCompanyTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyUncheckedUpdateManyWithoutCreatorInput = {
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  holdingCompanyIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isGovOwned?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumHoldingCompanyTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyUncheckedUpdateManyWithoutCreatorNestedInput = {
  connect?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<HoldingCompanyCreateOrConnectWithoutCreatorInput>>;
  create?: InputMaybe<Array<HoldingCompanyCreateWithoutCreatorInput>>;
  createMany?: InputMaybe<HoldingCompanyCreateManyCreatorInputEnvelope>;
  delete?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<HoldingCompanyScalarWhereInput>>;
  disconnect?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  set?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  update?: InputMaybe<Array<HoldingCompanyUpdateWithWhereUniqueWithoutCreatorInput>>;
  updateMany?: InputMaybe<Array<HoldingCompanyUpdateManyWithWhereWithoutCreatorInput>>;
  upsert?: InputMaybe<Array<HoldingCompanyUpsertWithWhereUniqueWithoutCreatorInput>>;
};

export type HoldingCompanyUncheckedUpdateManyWithoutCrmMicsInput = {
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isGovOwned?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumHoldingCompanyTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyUncheckedUpdateManyWithoutCrmMicsNestedInput = {
  connect?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<HoldingCompanyCreateOrConnectWithoutCrmMicsInput>>;
  create?: InputMaybe<Array<HoldingCompanyCreateWithoutCrmMicsInput>>;
  delete?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<HoldingCompanyScalarWhereInput>>;
  disconnect?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  set?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  update?: InputMaybe<Array<HoldingCompanyUpdateWithWhereUniqueWithoutCrmMicsInput>>;
  updateMany?: InputMaybe<Array<HoldingCompanyUpdateManyWithWhereWithoutCrmMicsInput>>;
  upsert?: InputMaybe<Array<HoldingCompanyUpsertWithWhereUniqueWithoutCrmMicsInput>>;
};

export type HoldingCompanyUncheckedUpdateManyWithoutHoldingCompanyIndustryInput = {
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isGovOwned?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumHoldingCompanyTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyUncheckedUpdateManyWithoutHoldingCompanyIndustryNestedInput = {
  connect?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<
    Array<HoldingCompanyCreateOrConnectWithoutHoldingCompanyIndustryInput>
  >;
  create?: InputMaybe<Array<HoldingCompanyCreateWithoutHoldingCompanyIndustryInput>>;
  createMany?: InputMaybe<HoldingCompanyCreateManyHoldingCompanyIndustryInputEnvelope>;
  delete?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<HoldingCompanyScalarWhereInput>>;
  disconnect?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  set?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  update?: InputMaybe<Array<HoldingCompanyUpdateWithWhereUniqueWithoutHoldingCompanyIndustryInput>>;
  updateMany?: InputMaybe<
    Array<HoldingCompanyUpdateManyWithWhereWithoutHoldingCompanyIndustryInput>
  >;
  upsert?: InputMaybe<Array<HoldingCompanyUpsertWithWhereUniqueWithoutHoldingCompanyIndustryInput>>;
};

export type HoldingCompanyUncheckedUpdateWithoutCheckRecordsInput = {
  Clients?: InputMaybe<ClientUncheckedUpdateManyWithoutHoldingCompanyNestedInput>;
  CrmMics?: InputMaybe<UserUncheckedUpdateManyWithoutCrmsHoldingCompanyNestedInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoUncheckedUpdateManyWithoutHoldingListedInfoOfNestedInput>;
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isGovOwned?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumHoldingCompanyTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyUncheckedUpdateWithoutClientsInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordUncheckedUpdateManyWithoutHoldingCompanyNestedInput>;
  CrmMics?: InputMaybe<UserUncheckedUpdateManyWithoutCrmsHoldingCompanyNestedInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoUncheckedUpdateManyWithoutHoldingListedInfoOfNestedInput>;
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isGovOwned?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumHoldingCompanyTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyUncheckedUpdateWithoutCreatorInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordUncheckedUpdateManyWithoutHoldingCompanyNestedInput>;
  Clients?: InputMaybe<ClientUncheckedUpdateManyWithoutHoldingCompanyNestedInput>;
  CrmMics?: InputMaybe<UserUncheckedUpdateManyWithoutCrmsHoldingCompanyNestedInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoUncheckedUpdateManyWithoutHoldingListedInfoOfNestedInput>;
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  holdingCompanyIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isGovOwned?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumHoldingCompanyTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyUncheckedUpdateWithoutCrmMicsInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordUncheckedUpdateManyWithoutHoldingCompanyNestedInput>;
  Clients?: InputMaybe<ClientUncheckedUpdateManyWithoutHoldingCompanyNestedInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoUncheckedUpdateManyWithoutHoldingListedInfoOfNestedInput>;
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isGovOwned?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumHoldingCompanyTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyUncheckedUpdateWithoutHoldingCompanyIndustryInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordUncheckedUpdateManyWithoutHoldingCompanyNestedInput>;
  Clients?: InputMaybe<ClientUncheckedUpdateManyWithoutHoldingCompanyNestedInput>;
  CrmMics?: InputMaybe<UserUncheckedUpdateManyWithoutCrmsHoldingCompanyNestedInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoUncheckedUpdateManyWithoutHoldingListedInfoOfNestedInput>;
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isGovOwned?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumHoldingCompanyTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyUncheckedUpdateWithoutListedInfoInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordUncheckedUpdateManyWithoutHoldingCompanyNestedInput>;
  Clients?: InputMaybe<ClientUncheckedUpdateManyWithoutHoldingCompanyNestedInput>;
  CrmMics?: InputMaybe<UserUncheckedUpdateManyWithoutCrmsHoldingCompanyNestedInput>;
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<StringFieldUpdateOperationsInput>;
  holdingCompanyIndustryId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isGovOwned?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumHoldingCompanyTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyUpdateInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordUpdateManyWithoutHoldingCompanyNestedInput>;
  Clients?: InputMaybe<ClientUpdateManyWithoutHoldingCompanyNestedInput>;
  Creator?: InputMaybe<UserUpdateOneRequiredWithoutHoldingCompanyNestedInput>;
  CrmMics?: InputMaybe<UserUpdateManyWithoutCrmsHoldingCompanyNestedInput>;
  HoldingCompanyIndustry?: InputMaybe<HoldingCompanyIndustryUpdateOneWithoutHoldingCompanyNestedInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoUpdateManyWithoutHoldingListedInfoOfNestedInput>;
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isGovOwned?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumHoldingCompanyTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyUpdateManyMutationInput = {
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isGovOwned?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumHoldingCompanyTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyUpdateManyWithWhereWithoutCreatorInput = {
  data: HoldingCompanyUpdateManyMutationInput;
  where: HoldingCompanyScalarWhereInput;
};

export type HoldingCompanyUpdateManyWithWhereWithoutCrmMicsInput = {
  data: HoldingCompanyUpdateManyMutationInput;
  where: HoldingCompanyScalarWhereInput;
};

export type HoldingCompanyUpdateManyWithWhereWithoutHoldingCompanyIndustryInput = {
  data: HoldingCompanyUpdateManyMutationInput;
  where: HoldingCompanyScalarWhereInput;
};

export type HoldingCompanyUpdateManyWithoutCreatorNestedInput = {
  connect?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<HoldingCompanyCreateOrConnectWithoutCreatorInput>>;
  create?: InputMaybe<Array<HoldingCompanyCreateWithoutCreatorInput>>;
  createMany?: InputMaybe<HoldingCompanyCreateManyCreatorInputEnvelope>;
  delete?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<HoldingCompanyScalarWhereInput>>;
  disconnect?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  set?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  update?: InputMaybe<Array<HoldingCompanyUpdateWithWhereUniqueWithoutCreatorInput>>;
  updateMany?: InputMaybe<Array<HoldingCompanyUpdateManyWithWhereWithoutCreatorInput>>;
  upsert?: InputMaybe<Array<HoldingCompanyUpsertWithWhereUniqueWithoutCreatorInput>>;
};

export type HoldingCompanyUpdateManyWithoutCrmMicsNestedInput = {
  connect?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<HoldingCompanyCreateOrConnectWithoutCrmMicsInput>>;
  create?: InputMaybe<Array<HoldingCompanyCreateWithoutCrmMicsInput>>;
  delete?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<HoldingCompanyScalarWhereInput>>;
  disconnect?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  set?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  update?: InputMaybe<Array<HoldingCompanyUpdateWithWhereUniqueWithoutCrmMicsInput>>;
  updateMany?: InputMaybe<Array<HoldingCompanyUpdateManyWithWhereWithoutCrmMicsInput>>;
  upsert?: InputMaybe<Array<HoldingCompanyUpsertWithWhereUniqueWithoutCrmMicsInput>>;
};

export type HoldingCompanyUpdateManyWithoutHoldingCompanyIndustryNestedInput = {
  connect?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<
    Array<HoldingCompanyCreateOrConnectWithoutHoldingCompanyIndustryInput>
  >;
  create?: InputMaybe<Array<HoldingCompanyCreateWithoutHoldingCompanyIndustryInput>>;
  createMany?: InputMaybe<HoldingCompanyCreateManyHoldingCompanyIndustryInputEnvelope>;
  delete?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<HoldingCompanyScalarWhereInput>>;
  disconnect?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  set?: InputMaybe<Array<HoldingCompanyWhereUniqueInput>>;
  update?: InputMaybe<Array<HoldingCompanyUpdateWithWhereUniqueWithoutHoldingCompanyIndustryInput>>;
  updateMany?: InputMaybe<
    Array<HoldingCompanyUpdateManyWithWhereWithoutHoldingCompanyIndustryInput>
  >;
  upsert?: InputMaybe<Array<HoldingCompanyUpsertWithWhereUniqueWithoutHoldingCompanyIndustryInput>>;
};

export type HoldingCompanyUpdateOneRequiredWithoutCheckRecordsNestedInput = {
  connect?: InputMaybe<HoldingCompanyWhereUniqueInput>;
  connectOrCreate?: InputMaybe<HoldingCompanyCreateOrConnectWithoutCheckRecordsInput>;
  create?: InputMaybe<HoldingCompanyCreateWithoutCheckRecordsInput>;
  update?: InputMaybe<HoldingCompanyUpdateToOneWithWhereWithoutCheckRecordsInput>;
  upsert?: InputMaybe<HoldingCompanyUpsertWithoutCheckRecordsInput>;
};

export type HoldingCompanyUpdateOneWithoutClientsNestedInput = {
  connect?: InputMaybe<HoldingCompanyWhereUniqueInput>;
  connectOrCreate?: InputMaybe<HoldingCompanyCreateOrConnectWithoutClientsInput>;
  create?: InputMaybe<HoldingCompanyCreateWithoutClientsInput>;
  delete?: InputMaybe<HoldingCompanyWhereInput>;
  disconnect?: InputMaybe<HoldingCompanyWhereInput>;
  update?: InputMaybe<HoldingCompanyUpdateToOneWithWhereWithoutClientsInput>;
  upsert?: InputMaybe<HoldingCompanyUpsertWithoutClientsInput>;
};

export type HoldingCompanyUpdateOneWithoutListedInfoNestedInput = {
  connect?: InputMaybe<HoldingCompanyWhereUniqueInput>;
  connectOrCreate?: InputMaybe<HoldingCompanyCreateOrConnectWithoutListedInfoInput>;
  create?: InputMaybe<HoldingCompanyCreateWithoutListedInfoInput>;
  delete?: InputMaybe<HoldingCompanyWhereInput>;
  disconnect?: InputMaybe<HoldingCompanyWhereInput>;
  update?: InputMaybe<HoldingCompanyUpdateToOneWithWhereWithoutListedInfoInput>;
  upsert?: InputMaybe<HoldingCompanyUpsertWithoutListedInfoInput>;
};

export type HoldingCompanyUpdateToOneWithWhereWithoutCheckRecordsInput = {
  data: HoldingCompanyUpdateWithoutCheckRecordsInput;
  where?: InputMaybe<HoldingCompanyWhereInput>;
};

export type HoldingCompanyUpdateToOneWithWhereWithoutClientsInput = {
  data: HoldingCompanyUpdateWithoutClientsInput;
  where?: InputMaybe<HoldingCompanyWhereInput>;
};

export type HoldingCompanyUpdateToOneWithWhereWithoutListedInfoInput = {
  data: HoldingCompanyUpdateWithoutListedInfoInput;
  where?: InputMaybe<HoldingCompanyWhereInput>;
};

export type HoldingCompanyUpdateWithWhereUniqueWithoutCreatorInput = {
  data: HoldingCompanyUpdateWithoutCreatorInput;
  where: HoldingCompanyWhereUniqueInput;
};

export type HoldingCompanyUpdateWithWhereUniqueWithoutCrmMicsInput = {
  data: HoldingCompanyUpdateWithoutCrmMicsInput;
  where: HoldingCompanyWhereUniqueInput;
};

export type HoldingCompanyUpdateWithWhereUniqueWithoutHoldingCompanyIndustryInput = {
  data: HoldingCompanyUpdateWithoutHoldingCompanyIndustryInput;
  where: HoldingCompanyWhereUniqueInput;
};

export type HoldingCompanyUpdateWithoutCheckRecordsInput = {
  Clients?: InputMaybe<ClientUpdateManyWithoutHoldingCompanyNestedInput>;
  Creator?: InputMaybe<UserUpdateOneRequiredWithoutHoldingCompanyNestedInput>;
  CrmMics?: InputMaybe<UserUpdateManyWithoutCrmsHoldingCompanyNestedInput>;
  HoldingCompanyIndustry?: InputMaybe<HoldingCompanyIndustryUpdateOneWithoutHoldingCompanyNestedInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoUpdateManyWithoutHoldingListedInfoOfNestedInput>;
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isGovOwned?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumHoldingCompanyTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyUpdateWithoutClientsInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordUpdateManyWithoutHoldingCompanyNestedInput>;
  Creator?: InputMaybe<UserUpdateOneRequiredWithoutHoldingCompanyNestedInput>;
  CrmMics?: InputMaybe<UserUpdateManyWithoutCrmsHoldingCompanyNestedInput>;
  HoldingCompanyIndustry?: InputMaybe<HoldingCompanyIndustryUpdateOneWithoutHoldingCompanyNestedInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoUpdateManyWithoutHoldingListedInfoOfNestedInput>;
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isGovOwned?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumHoldingCompanyTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyUpdateWithoutCreatorInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordUpdateManyWithoutHoldingCompanyNestedInput>;
  Clients?: InputMaybe<ClientUpdateManyWithoutHoldingCompanyNestedInput>;
  CrmMics?: InputMaybe<UserUpdateManyWithoutCrmsHoldingCompanyNestedInput>;
  HoldingCompanyIndustry?: InputMaybe<HoldingCompanyIndustryUpdateOneWithoutHoldingCompanyNestedInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoUpdateManyWithoutHoldingListedInfoOfNestedInput>;
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isGovOwned?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumHoldingCompanyTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyUpdateWithoutCrmMicsInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordUpdateManyWithoutHoldingCompanyNestedInput>;
  Clients?: InputMaybe<ClientUpdateManyWithoutHoldingCompanyNestedInput>;
  Creator?: InputMaybe<UserUpdateOneRequiredWithoutHoldingCompanyNestedInput>;
  HoldingCompanyIndustry?: InputMaybe<HoldingCompanyIndustryUpdateOneWithoutHoldingCompanyNestedInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoUpdateManyWithoutHoldingListedInfoOfNestedInput>;
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isGovOwned?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumHoldingCompanyTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyUpdateWithoutHoldingCompanyIndustryInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordUpdateManyWithoutHoldingCompanyNestedInput>;
  Clients?: InputMaybe<ClientUpdateManyWithoutHoldingCompanyNestedInput>;
  Creator?: InputMaybe<UserUpdateOneRequiredWithoutHoldingCompanyNestedInput>;
  CrmMics?: InputMaybe<UserUpdateManyWithoutCrmsHoldingCompanyNestedInput>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoUpdateManyWithoutHoldingListedInfoOfNestedInput>;
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isGovOwned?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumHoldingCompanyTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyUpdateWithoutListedInfoInput = {
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordUpdateManyWithoutHoldingCompanyNestedInput>;
  Clients?: InputMaybe<ClientUpdateManyWithoutHoldingCompanyNestedInput>;
  Creator?: InputMaybe<UserUpdateOneRequiredWithoutHoldingCompanyNestedInput>;
  CrmMics?: InputMaybe<UserUpdateManyWithoutCrmsHoldingCompanyNestedInput>;
  HoldingCompanyIndustry?: InputMaybe<HoldingCompanyIndustryUpdateOneWithoutHoldingCompanyNestedInput>;
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFieldUpdateOperationsInput>;
  chineseName?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  conflictRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  isConflict?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isGovOwned?: InputMaybe<BoolFieldUpdateOperationsInput>;
  isRestricted?: InputMaybe<BoolFieldUpdateOperationsInput>;
  name?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  restrictedRemark?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumHoldingCompanyTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type HoldingCompanyUpsertWithWhereUniqueWithoutCreatorInput = {
  create: HoldingCompanyCreateWithoutCreatorInput;
  update: HoldingCompanyUpdateWithoutCreatorInput;
  where: HoldingCompanyWhereUniqueInput;
};

export type HoldingCompanyUpsertWithWhereUniqueWithoutCrmMicsInput = {
  create: HoldingCompanyCreateWithoutCrmMicsInput;
  update: HoldingCompanyUpdateWithoutCrmMicsInput;
  where: HoldingCompanyWhereUniqueInput;
};

export type HoldingCompanyUpsertWithWhereUniqueWithoutHoldingCompanyIndustryInput = {
  create: HoldingCompanyCreateWithoutHoldingCompanyIndustryInput;
  update: HoldingCompanyUpdateWithoutHoldingCompanyIndustryInput;
  where: HoldingCompanyWhereUniqueInput;
};

export type HoldingCompanyUpsertWithoutCheckRecordsInput = {
  create: HoldingCompanyCreateWithoutCheckRecordsInput;
  update: HoldingCompanyUpdateWithoutCheckRecordsInput;
  where?: InputMaybe<HoldingCompanyWhereInput>;
};

export type HoldingCompanyUpsertWithoutClientsInput = {
  create: HoldingCompanyCreateWithoutClientsInput;
  update: HoldingCompanyUpdateWithoutClientsInput;
  where?: InputMaybe<HoldingCompanyWhereInput>;
};

export type HoldingCompanyUpsertWithoutListedInfoInput = {
  create: HoldingCompanyCreateWithoutListedInfoInput;
  update: HoldingCompanyUpdateWithoutListedInfoInput;
  where?: InputMaybe<HoldingCompanyWhereInput>;
};

export enum HoldingCompanyVipTierType {
  NonClient = "Non_Client",
  NormalClient = "Normal_Client",
  Vip = "VIP",
}

export type HoldingCompanyWhereInput = {
  AND?: InputMaybe<Array<HoldingCompanyWhereInput>>;
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordListRelationFilter>;
  Clients?: InputMaybe<ClientListRelationFilter>;
  Creator?: InputMaybe<UserScalarRelationFilter>;
  CrmMics?: InputMaybe<UserListRelationFilter>;
  HoldingCompanyIndustry?: InputMaybe<HoldingCompanyIndustryNullableScalarRelationFilter>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoListRelationFilter>;
  NOT?: InputMaybe<Array<HoldingCompanyWhereInput>>;
  OR?: InputMaybe<Array<HoldingCompanyWhereInput>>;
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFilter>;
  chineseName?: InputMaybe<StringNullableFilter>;
  code?: InputMaybe<StringFilter>;
  conflictRemark?: InputMaybe<StringNullableFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  createdBy?: InputMaybe<StringFilter>;
  holdingCompanyIndustryId?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<StringFilter>;
  isConflict?: InputMaybe<BoolFilter>;
  isGovOwned?: InputMaybe<BoolFilter>;
  isRestricted?: InputMaybe<BoolFilter>;
  name?: InputMaybe<StringNullableFilter>;
  restrictedRemark?: InputMaybe<StringNullableFilter>;
  type?: InputMaybe<EnumHoldingCompanyTypeFilter>;
  updatedAt?: InputMaybe<DateTimeFilter>;
  updatedBy?: InputMaybe<StringFilter>;
};

export type HoldingCompanyWhereUniqueInput = {
  AND?: InputMaybe<Array<HoldingCompanyWhereInput>>;
  CheckRecords?: InputMaybe<HoldingCompanyCheckRecordListRelationFilter>;
  Clients?: InputMaybe<ClientListRelationFilter>;
  Creator?: InputMaybe<UserScalarRelationFilter>;
  CrmMics?: InputMaybe<UserListRelationFilter>;
  HoldingCompanyIndustry?: InputMaybe<HoldingCompanyIndustryNullableScalarRelationFilter>;
  ListedInfo?: InputMaybe<HoldingCompanyListedInfoListRelationFilter>;
  NOT?: InputMaybe<Array<HoldingCompanyWhereInput>>;
  OR?: InputMaybe<Array<HoldingCompanyWhereInput>>;
  VipTier?: InputMaybe<EnumHoldingCompanyVipTierTypeFilter>;
  chineseName?: InputMaybe<StringNullableFilter>;
  code?: InputMaybe<Scalars["String"]["input"]>;
  conflictRemark?: InputMaybe<StringNullableFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  createdBy?: InputMaybe<StringFilter>;
  holdingCompanyIndustryId?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  isConflict?: InputMaybe<BoolFilter>;
  isGovOwned?: InputMaybe<BoolFilter>;
  isRestricted?: InputMaybe<BoolFilter>;
  name?: InputMaybe<StringNullableFilter>;
  restrictedRemark?: InputMaybe<StringNullableFilter>;
  type?: InputMaybe<EnumHoldingCompanyTypeFilter>;
  updatedAt?: InputMaybe<DateTimeFilter>;
  updatedBy?: InputMaybe<StringFilter>;
};

export type Industry = {
  Client: Array<Client>;
  _count: IndustryCountOutputType;
  code: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
};

export type IndustryClientArgs = {
  cursor?: InputMaybe<ClientWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientWhereInput>;
};

export type IndustryCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  code: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  name: Scalars["Int"]["output"];
};

export type IndustryCountOrderByAggregateInput = {
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type IndustryCountOutputType = {
  Client: Scalars["Int"]["output"];
};

export type IndustryCreateInput = {
  Client?: InputMaybe<ClientCreateNestedManyWithoutIndustryInput>;
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
};

export type IndustryCreateManyInput = {
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
};

export type IndustryCreateNestedOneWithoutClientInput = {
  connect?: InputMaybe<IndustryWhereUniqueInput>;
  connectOrCreate?: InputMaybe<IndustryCreateOrConnectWithoutClientInput>;
  create?: InputMaybe<IndustryCreateWithoutClientInput>;
};

export type IndustryCreateOrConnectWithoutClientInput = {
  create: IndustryCreateWithoutClientInput;
  where: IndustryWhereUniqueInput;
};

export type IndustryCreateWithoutClientInput = {
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
};

export type IndustryGroupByOutputType = {
  _count?: Maybe<IndustryCountAggregateOutputType>;
  _max?: Maybe<IndustryMaxAggregateOutputType>;
  _min?: Maybe<IndustryMinAggregateOutputType>;
  code: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
};

export type IndustryMaxAggregateOutputType = {
  code?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
};

export type IndustryMaxOrderByAggregateInput = {
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type IndustryMinAggregateOutputType = {
  code?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
};

export type IndustryMinOrderByAggregateInput = {
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type IndustryNullableScalarRelationFilter = {
  is?: InputMaybe<IndustryWhereInput>;
  isNot?: InputMaybe<IndustryWhereInput>;
};

export type IndustryOrderByWithAggregationInput = {
  _count?: InputMaybe<IndustryCountOrderByAggregateInput>;
  _max?: InputMaybe<IndustryMaxOrderByAggregateInput>;
  _min?: InputMaybe<IndustryMinOrderByAggregateInput>;
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type IndustryOrderByWithRelationInput = {
  Client?: InputMaybe<ClientOrderByRelationAggregateInput>;
  code?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export enum IndustryScalarFieldEnum {
  Code = "code",
  Id = "id",
  Name = "name",
}

export type IndustryScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<IndustryScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<IndustryScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<IndustryScalarWhereWithAggregatesInput>>;
  code?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  name?: InputMaybe<StringWithAggregatesFilter>;
};

export type IndustryUncheckedCreateInput = {
  Client?: InputMaybe<ClientUncheckedCreateNestedManyWithoutIndustryInput>;
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
};

export type IndustryUncheckedCreateWithoutClientInput = {
  code: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
};

export type IndustryUncheckedUpdateInput = {
  Client?: InputMaybe<ClientUncheckedUpdateManyWithoutIndustryNestedInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type IndustryUncheckedUpdateManyInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type IndustryUncheckedUpdateWithoutClientInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type IndustryUpdateInput = {
  Client?: InputMaybe<ClientUpdateManyWithoutIndustryNestedInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type IndustryUpdateManyMutationInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type IndustryUpdateOneWithoutClientNestedInput = {
  connect?: InputMaybe<IndustryWhereUniqueInput>;
  connectOrCreate?: InputMaybe<IndustryCreateOrConnectWithoutClientInput>;
  create?: InputMaybe<IndustryCreateWithoutClientInput>;
  delete?: InputMaybe<IndustryWhereInput>;
  disconnect?: InputMaybe<IndustryWhereInput>;
  update?: InputMaybe<IndustryUpdateToOneWithWhereWithoutClientInput>;
  upsert?: InputMaybe<IndustryUpsertWithoutClientInput>;
};

export type IndustryUpdateToOneWithWhereWithoutClientInput = {
  data: IndustryUpdateWithoutClientInput;
  where?: InputMaybe<IndustryWhereInput>;
};

export type IndustryUpdateWithoutClientInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type IndustryUpsertWithoutClientInput = {
  create: IndustryCreateWithoutClientInput;
  update: IndustryUpdateWithoutClientInput;
  where?: InputMaybe<IndustryWhereInput>;
};

export type IndustryWhereInput = {
  AND?: InputMaybe<Array<IndustryWhereInput>>;
  Client?: InputMaybe<ClientListRelationFilter>;
  NOT?: InputMaybe<Array<IndustryWhereInput>>;
  OR?: InputMaybe<Array<IndustryWhereInput>>;
  code?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  name?: InputMaybe<StringFilter>;
};

export type IndustryWhereUniqueInput = {
  AND?: InputMaybe<Array<IndustryWhereInput>>;
  Client?: InputMaybe<ClientListRelationFilter>;
  NOT?: InputMaybe<Array<IndustryWhereInput>>;
  OR?: InputMaybe<Array<IndustryWhereInput>>;
  code?: InputMaybe<StringFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<StringFilter>;
};

export type InstantMessage = {
  Contact: Contact;
  contactId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  number: Scalars["String"]["output"];
  type: Scalars["String"]["output"];
};

export type InstantMessageCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  contactId: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  number: Scalars["Int"]["output"];
  type: Scalars["Int"]["output"];
};

export type InstantMessageCountOrderByAggregateInput = {
  contactId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  number?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
};

export type InstantMessageCreateInput = {
  Contact: ContactCreateNestedOneWithoutInstantMessageInput;
  id?: InputMaybe<Scalars["String"]["input"]>;
  number: Scalars["String"]["input"];
  type: Scalars["String"]["input"];
};

export type InstantMessageCreateManyContactInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  number: Scalars["String"]["input"];
  type: Scalars["String"]["input"];
};

export type InstantMessageCreateManyContactInputEnvelope = {
  data: Array<InstantMessageCreateManyContactInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type InstantMessageCreateManyInput = {
  contactId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  number: Scalars["String"]["input"];
  type: Scalars["String"]["input"];
};

export type InstantMessageCreateNestedManyWithoutContactInput = {
  connect?: InputMaybe<Array<InstantMessageWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<InstantMessageCreateOrConnectWithoutContactInput>>;
  create?: InputMaybe<Array<InstantMessageCreateWithoutContactInput>>;
  createMany?: InputMaybe<InstantMessageCreateManyContactInputEnvelope>;
};

export type InstantMessageCreateOrConnectWithoutContactInput = {
  create: InstantMessageCreateWithoutContactInput;
  where: InstantMessageWhereUniqueInput;
};

export type InstantMessageCreateWithoutContactInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  number: Scalars["String"]["input"];
  type: Scalars["String"]["input"];
};

export type InstantMessageGroupByOutputType = {
  _count?: Maybe<InstantMessageCountAggregateOutputType>;
  _max?: Maybe<InstantMessageMaxAggregateOutputType>;
  _min?: Maybe<InstantMessageMinAggregateOutputType>;
  contactId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  number: Scalars["String"]["output"];
  type: Scalars["String"]["output"];
};

export type InstantMessageListRelationFilter = {
  every?: InputMaybe<InstantMessageWhereInput>;
  none?: InputMaybe<InstantMessageWhereInput>;
  some?: InputMaybe<InstantMessageWhereInput>;
};

export type InstantMessageMaxAggregateOutputType = {
  contactId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  number?: Maybe<Scalars["String"]["output"]>;
  type?: Maybe<Scalars["String"]["output"]>;
};

export type InstantMessageMaxOrderByAggregateInput = {
  contactId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  number?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
};

export type InstantMessageMinAggregateOutputType = {
  contactId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  number?: Maybe<Scalars["String"]["output"]>;
  type?: Maybe<Scalars["String"]["output"]>;
};

export type InstantMessageMinOrderByAggregateInput = {
  contactId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  number?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
};

export type InstantMessageOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type InstantMessageOrderByWithAggregationInput = {
  _count?: InputMaybe<InstantMessageCountOrderByAggregateInput>;
  _max?: InputMaybe<InstantMessageMaxOrderByAggregateInput>;
  _min?: InputMaybe<InstantMessageMinOrderByAggregateInput>;
  contactId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  number?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
};

export type InstantMessageOrderByWithRelationInput = {
  Contact?: InputMaybe<ContactOrderByWithRelationInput>;
  contactId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  number?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
};

export enum InstantMessageScalarFieldEnum {
  ContactId = "contactId",
  Id = "id",
  Number = "number",
  Type = "type",
}

export type InstantMessageScalarWhereInput = {
  AND?: InputMaybe<Array<InstantMessageScalarWhereInput>>;
  NOT?: InputMaybe<Array<InstantMessageScalarWhereInput>>;
  OR?: InputMaybe<Array<InstantMessageScalarWhereInput>>;
  contactId?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  number?: InputMaybe<StringFilter>;
  type?: InputMaybe<StringFilter>;
};

export type InstantMessageScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<InstantMessageScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<InstantMessageScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<InstantMessageScalarWhereWithAggregatesInput>>;
  contactId?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  number?: InputMaybe<StringWithAggregatesFilter>;
  type?: InputMaybe<StringWithAggregatesFilter>;
};

export type InstantMessageTypeNumberCompoundUniqueInput = {
  number: Scalars["String"]["input"];
  type: Scalars["String"]["input"];
};

export type InstantMessageUncheckedCreateInput = {
  contactId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  number: Scalars["String"]["input"];
  type: Scalars["String"]["input"];
};

export type InstantMessageUncheckedCreateNestedManyWithoutContactInput = {
  connect?: InputMaybe<Array<InstantMessageWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<InstantMessageCreateOrConnectWithoutContactInput>>;
  create?: InputMaybe<Array<InstantMessageCreateWithoutContactInput>>;
  createMany?: InputMaybe<InstantMessageCreateManyContactInputEnvelope>;
};

export type InstantMessageUncheckedCreateWithoutContactInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  number: Scalars["String"]["input"];
  type: Scalars["String"]["input"];
};

export type InstantMessageUncheckedUpdateInput = {
  contactId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  number?: InputMaybe<StringFieldUpdateOperationsInput>;
  type?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InstantMessageUncheckedUpdateManyInput = {
  contactId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  number?: InputMaybe<StringFieldUpdateOperationsInput>;
  type?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InstantMessageUncheckedUpdateManyWithoutContactInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  number?: InputMaybe<StringFieldUpdateOperationsInput>;
  type?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InstantMessageUncheckedUpdateManyWithoutContactNestedInput = {
  connect?: InputMaybe<Array<InstantMessageWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<InstantMessageCreateOrConnectWithoutContactInput>>;
  create?: InputMaybe<Array<InstantMessageCreateWithoutContactInput>>;
  createMany?: InputMaybe<InstantMessageCreateManyContactInputEnvelope>;
  delete?: InputMaybe<Array<InstantMessageWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<InstantMessageScalarWhereInput>>;
  disconnect?: InputMaybe<Array<InstantMessageWhereUniqueInput>>;
  set?: InputMaybe<Array<InstantMessageWhereUniqueInput>>;
  update?: InputMaybe<Array<InstantMessageUpdateWithWhereUniqueWithoutContactInput>>;
  updateMany?: InputMaybe<Array<InstantMessageUpdateManyWithWhereWithoutContactInput>>;
  upsert?: InputMaybe<Array<InstantMessageUpsertWithWhereUniqueWithoutContactInput>>;
};

export type InstantMessageUncheckedUpdateWithoutContactInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  number?: InputMaybe<StringFieldUpdateOperationsInput>;
  type?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InstantMessageUpdateInput = {
  Contact?: InputMaybe<ContactUpdateOneRequiredWithoutInstantMessageNestedInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  number?: InputMaybe<StringFieldUpdateOperationsInput>;
  type?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InstantMessageUpdateManyMutationInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  number?: InputMaybe<StringFieldUpdateOperationsInput>;
  type?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InstantMessageUpdateManyWithWhereWithoutContactInput = {
  data: InstantMessageUpdateManyMutationInput;
  where: InstantMessageScalarWhereInput;
};

export type InstantMessageUpdateManyWithoutContactNestedInput = {
  connect?: InputMaybe<Array<InstantMessageWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<InstantMessageCreateOrConnectWithoutContactInput>>;
  create?: InputMaybe<Array<InstantMessageCreateWithoutContactInput>>;
  createMany?: InputMaybe<InstantMessageCreateManyContactInputEnvelope>;
  delete?: InputMaybe<Array<InstantMessageWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<InstantMessageScalarWhereInput>>;
  disconnect?: InputMaybe<Array<InstantMessageWhereUniqueInput>>;
  set?: InputMaybe<Array<InstantMessageWhereUniqueInput>>;
  update?: InputMaybe<Array<InstantMessageUpdateWithWhereUniqueWithoutContactInput>>;
  updateMany?: InputMaybe<Array<InstantMessageUpdateManyWithWhereWithoutContactInput>>;
  upsert?: InputMaybe<Array<InstantMessageUpsertWithWhereUniqueWithoutContactInput>>;
};

export type InstantMessageUpdateWithWhereUniqueWithoutContactInput = {
  data: InstantMessageUpdateWithoutContactInput;
  where: InstantMessageWhereUniqueInput;
};

export type InstantMessageUpdateWithoutContactInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  number?: InputMaybe<StringFieldUpdateOperationsInput>;
  type?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InstantMessageUpsertWithWhereUniqueWithoutContactInput = {
  create: InstantMessageCreateWithoutContactInput;
  update: InstantMessageUpdateWithoutContactInput;
  where: InstantMessageWhereUniqueInput;
};

export type InstantMessageWhereInput = {
  AND?: InputMaybe<Array<InstantMessageWhereInput>>;
  Contact?: InputMaybe<ContactScalarRelationFilter>;
  NOT?: InputMaybe<Array<InstantMessageWhereInput>>;
  OR?: InputMaybe<Array<InstantMessageWhereInput>>;
  contactId?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  number?: InputMaybe<StringFilter>;
  type?: InputMaybe<StringFilter>;
};

export type InstantMessageWhereUniqueInput = {
  AND?: InputMaybe<Array<InstantMessageWhereInput>>;
  Contact?: InputMaybe<ContactScalarRelationFilter>;
  NOT?: InputMaybe<Array<InstantMessageWhereInput>>;
  OR?: InputMaybe<Array<InstantMessageWhereInput>>;
  contactId?: InputMaybe<StringFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  number?: InputMaybe<StringFilter>;
  type?: InputMaybe<StringFilter>;
  type_number?: InputMaybe<InstantMessageTypeNumberCompoundUniqueInput>;
};

export enum Language {
  En = "EN",
  ZhCn = "ZH_CN",
  ZhHk = "ZH_HK",
}

export enum LocationType {
  Hk = "HK",
  Overseas = "Overseas",
  Prc = "PRC",
}

export type Log = {
  createdAt: Scalars["DateTime"]["output"];
  data?: Maybe<Scalars["String"]["output"]>;
  function?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  module?: Maybe<Module>;
  operation?: Maybe<Operation>;
  updatedBy?: Maybe<Scalars["String"]["output"]>;
  where?: Maybe<Scalars["String"]["output"]>;
};

export type LogCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  createdAt: Scalars["Int"]["output"];
  data: Scalars["Int"]["output"];
  function: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  module: Scalars["Int"]["output"];
  operation: Scalars["Int"]["output"];
  updatedBy: Scalars["Int"]["output"];
  where: Scalars["Int"]["output"];
};

export type LogCountOrderByAggregateInput = {
  createdAt?: InputMaybe<SortOrder>;
  data?: InputMaybe<SortOrder>;
  function?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  module?: InputMaybe<SortOrder>;
  operation?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
  where?: InputMaybe<SortOrder>;
};

export type LogCreateInput = {
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  data?: InputMaybe<Scalars["String"]["input"]>;
  function?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  module?: InputMaybe<Module>;
  operation?: InputMaybe<Operation>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  where?: InputMaybe<Scalars["String"]["input"]>;
};

export type LogCreateManyInput = {
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  data?: InputMaybe<Scalars["String"]["input"]>;
  function?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  module?: InputMaybe<Module>;
  operation?: InputMaybe<Operation>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  where?: InputMaybe<Scalars["String"]["input"]>;
};

export type LogGroupByOutputType = {
  _count?: Maybe<LogCountAggregateOutputType>;
  _max?: Maybe<LogMaxAggregateOutputType>;
  _min?: Maybe<LogMinAggregateOutputType>;
  createdAt: Scalars["DateTime"]["output"];
  data?: Maybe<Scalars["String"]["output"]>;
  function?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  module?: Maybe<Module>;
  operation?: Maybe<Operation>;
  updatedBy?: Maybe<Scalars["String"]["output"]>;
  where?: Maybe<Scalars["String"]["output"]>;
};

export type LogMaxAggregateOutputType = {
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  data?: Maybe<Scalars["String"]["output"]>;
  function?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  module?: Maybe<Module>;
  operation?: Maybe<Operation>;
  updatedBy?: Maybe<Scalars["String"]["output"]>;
  where?: Maybe<Scalars["String"]["output"]>;
};

export type LogMaxOrderByAggregateInput = {
  createdAt?: InputMaybe<SortOrder>;
  data?: InputMaybe<SortOrder>;
  function?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  module?: InputMaybe<SortOrder>;
  operation?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
  where?: InputMaybe<SortOrder>;
};

export type LogMinAggregateOutputType = {
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  data?: Maybe<Scalars["String"]["output"]>;
  function?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  module?: Maybe<Module>;
  operation?: Maybe<Operation>;
  updatedBy?: Maybe<Scalars["String"]["output"]>;
  where?: Maybe<Scalars["String"]["output"]>;
};

export type LogMinOrderByAggregateInput = {
  createdAt?: InputMaybe<SortOrder>;
  data?: InputMaybe<SortOrder>;
  function?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  module?: InputMaybe<SortOrder>;
  operation?: InputMaybe<SortOrder>;
  updatedBy?: InputMaybe<SortOrder>;
  where?: InputMaybe<SortOrder>;
};

export type LogOrderByWithAggregationInput = {
  _count?: InputMaybe<LogCountOrderByAggregateInput>;
  _max?: InputMaybe<LogMaxOrderByAggregateInput>;
  _min?: InputMaybe<LogMinOrderByAggregateInput>;
  createdAt?: InputMaybe<SortOrder>;
  data?: InputMaybe<SortOrderInput>;
  function?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  module?: InputMaybe<SortOrderInput>;
  operation?: InputMaybe<SortOrderInput>;
  updatedBy?: InputMaybe<SortOrderInput>;
  where?: InputMaybe<SortOrderInput>;
};

export type LogOrderByWithRelationInput = {
  createdAt?: InputMaybe<SortOrder>;
  data?: InputMaybe<SortOrderInput>;
  function?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  module?: InputMaybe<SortOrderInput>;
  operation?: InputMaybe<SortOrderInput>;
  updatedBy?: InputMaybe<SortOrderInput>;
  where?: InputMaybe<SortOrderInput>;
};

export enum LogScalarFieldEnum {
  CreatedAt = "createdAt",
  Data = "data",
  Function = "function",
  Id = "id",
  Module = "module",
  Operation = "operation",
  UpdatedBy = "updatedBy",
  Where = "where",
}

export type LogScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<LogScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<LogScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<LogScalarWhereWithAggregatesInput>>;
  createdAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  data?: InputMaybe<StringNullableWithAggregatesFilter>;
  function?: InputMaybe<StringNullableWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  module?: InputMaybe<EnumModuleNullableWithAggregatesFilter>;
  operation?: InputMaybe<EnumOperationNullableWithAggregatesFilter>;
  updatedBy?: InputMaybe<StringNullableWithAggregatesFilter>;
  where?: InputMaybe<StringNullableWithAggregatesFilter>;
};

export type LogUncheckedCreateInput = {
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  data?: InputMaybe<Scalars["String"]["input"]>;
  function?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  module?: InputMaybe<Module>;
  operation?: InputMaybe<Operation>;
  updatedBy?: InputMaybe<Scalars["String"]["input"]>;
  where?: InputMaybe<Scalars["String"]["input"]>;
};

export type LogUncheckedUpdateInput = {
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  data?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  function?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  module?: InputMaybe<NullableEnumModuleFieldUpdateOperationsInput>;
  operation?: InputMaybe<NullableEnumOperationFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  where?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type LogUncheckedUpdateManyInput = {
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  data?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  function?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  module?: InputMaybe<NullableEnumModuleFieldUpdateOperationsInput>;
  operation?: InputMaybe<NullableEnumOperationFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  where?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type LogUpdateInput = {
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  data?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  function?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  module?: InputMaybe<NullableEnumModuleFieldUpdateOperationsInput>;
  operation?: InputMaybe<NullableEnumOperationFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  where?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type LogUpdateManyMutationInput = {
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  data?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  function?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  module?: InputMaybe<NullableEnumModuleFieldUpdateOperationsInput>;
  operation?: InputMaybe<NullableEnumOperationFieldUpdateOperationsInput>;
  updatedBy?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  where?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
};

export type LogWhereInput = {
  AND?: InputMaybe<Array<LogWhereInput>>;
  NOT?: InputMaybe<Array<LogWhereInput>>;
  OR?: InputMaybe<Array<LogWhereInput>>;
  createdAt?: InputMaybe<DateTimeFilter>;
  data?: InputMaybe<StringNullableFilter>;
  function?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<StringFilter>;
  module?: InputMaybe<EnumModuleNullableFilter>;
  operation?: InputMaybe<EnumOperationNullableFilter>;
  updatedBy?: InputMaybe<StringNullableFilter>;
  where?: InputMaybe<StringNullableFilter>;
};

export type LogWhereUniqueInput = {
  AND?: InputMaybe<Array<LogWhereInput>>;
  NOT?: InputMaybe<Array<LogWhereInput>>;
  OR?: InputMaybe<Array<LogWhereInput>>;
  createdAt?: InputMaybe<DateTimeFilter>;
  data?: InputMaybe<StringNullableFilter>;
  function?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  module?: InputMaybe<EnumModuleNullableFilter>;
  operation?: InputMaybe<EnumOperationNullableFilter>;
  updatedBy?: InputMaybe<StringNullableFilter>;
  where?: InputMaybe<StringNullableFilter>;
};

export enum Module {
  BusinessAssociate = "BusinessAssociate",
  Client = "Client",
  Contact = "Contact",
  HoldingCompany = "HoldingCompany",
}

export type Mutation = {
  addExistingContactToClient: Client;
  addExistingProfessionalPartyToClient: Client;
  createBusinessAssociate: BusinessAssociate;
  createClient: Client;
  createClientCheckRecord: ClientCheckRecord;
  createConnectClient: Client;
  createConnectHoldingCompany: Client;
  createContact: Contact;
  createContactConnectBusinessAssociate: Contact;
  createContactConnectClient: Client;
  createHoldingCompany: HoldingCompany;
  createHoldingCompanyCheckRecord: HoldingCompanyCheckRecord;
  createOneBusinessAssociate: BusinessAssociate;
  createOneClient: Client;
  createOneClientCheckRecord: ClientCheckRecord;
  createOneClientIndustry: ClientIndustry;
  createOneClientListedInfo: ClientListedInfo;
  createOneContact: Contact;
  createOneFile: File;
  createOneFollowUpAction: FollowUpAction;
  createOneHoldingCompany: HoldingCompany;
  createOneHoldingCompanyCheckRecord: HoldingCompanyCheckRecord;
  createOneHoldingCompanyIndustry: HoldingCompanyIndustry;
  createOneHoldingCompanyListedInfo: HoldingCompanyListedInfo;
  createOneIndustry: Industry;
  createOneInstantMessage: InstantMessage;
  createOneLog: Log;
  createOneUser: User;
  deleteBusinessAssociate: BusinessAssociate;
  deleteClient: Client;
  deleteContact: Contact;
  deleteHoldingCompany: HoldingCompany;
  deleteManyBusinessAssociate?: Maybe<BatchPayload>;
  deleteManyClient?: Maybe<BatchPayload>;
  deleteManyClientCheckRecord?: Maybe<BatchPayload>;
  deleteManyClientIndustry?: Maybe<BatchPayload>;
  deleteManyClientListedInfo?: Maybe<BatchPayload>;
  deleteManyContact?: Maybe<BatchPayload>;
  deleteManyFile?: Maybe<BatchPayload>;
  deleteManyFollowUpAction?: Maybe<BatchPayload>;
  deleteManyHoldingCompany?: Maybe<BatchPayload>;
  deleteManyHoldingCompanyCheckRecord?: Maybe<BatchPayload>;
  deleteManyHoldingCompanyIndustry?: Maybe<BatchPayload>;
  deleteManyHoldingCompanyListedInfo?: Maybe<BatchPayload>;
  deleteManyIndustry?: Maybe<BatchPayload>;
  deleteManyInstantMessage?: Maybe<BatchPayload>;
  deleteManyLog?: Maybe<BatchPayload>;
  deleteManyUser?: Maybe<BatchPayload>;
  deleteOneBusinessAssociate?: Maybe<BusinessAssociate>;
  deleteOneClient?: Maybe<Client>;
  deleteOneClientCheckRecord?: Maybe<ClientCheckRecord>;
  deleteOneClientIndustry?: Maybe<ClientIndustry>;
  deleteOneClientListedInfo?: Maybe<ClientListedInfo>;
  deleteOneContact?: Maybe<Contact>;
  deleteOneFile?: Maybe<File>;
  deleteOneFollowUpAction?: Maybe<FollowUpAction>;
  deleteOneHoldingCompany?: Maybe<HoldingCompany>;
  deleteOneHoldingCompanyCheckRecord?: Maybe<HoldingCompanyCheckRecord>;
  deleteOneHoldingCompanyIndustry?: Maybe<HoldingCompanyIndustry>;
  deleteOneHoldingCompanyListedInfo?: Maybe<HoldingCompanyListedInfo>;
  deleteOneIndustry?: Maybe<Industry>;
  deleteOneInstantMessage?: Maybe<InstantMessage>;
  deleteOneLog?: Maybe<Log>;
  deleteOneUser?: Maybe<User>;
  updateBusinessAssociate: BusinessAssociate;
  updateClient: Client;
  updateContact: Contact;
  updateHoldingCompany: HoldingCompany;
  updateManyBusinessAssociate?: Maybe<BatchPayload>;
  updateManyClient?: Maybe<BatchPayload>;
  updateManyClientCheckRecord?: Maybe<BatchPayload>;
  updateManyClientIndustry?: Maybe<BatchPayload>;
  updateManyClientListedInfo?: Maybe<BatchPayload>;
  updateManyContact?: Maybe<BatchPayload>;
  updateManyFile?: Maybe<BatchPayload>;
  updateManyFollowUpAction?: Maybe<BatchPayload>;
  updateManyHoldingCompany?: Maybe<BatchPayload>;
  updateManyHoldingCompanyCheckRecord?: Maybe<BatchPayload>;
  updateManyHoldingCompanyIndustry?: Maybe<BatchPayload>;
  updateManyHoldingCompanyListedInfo?: Maybe<BatchPayload>;
  updateManyIndustry?: Maybe<BatchPayload>;
  updateManyInstantMessage?: Maybe<BatchPayload>;
  updateManyLog?: Maybe<BatchPayload>;
  updateManyUser?: Maybe<BatchPayload>;
  updateOneBusinessAssociate: BusinessAssociate;
  updateOneClient: Client;
  updateOneClientCheckRecord: ClientCheckRecord;
  updateOneClientIndustry: ClientIndustry;
  updateOneClientListedInfo: ClientListedInfo;
  updateOneContact: Contact;
  updateOneFile: File;
  updateOneFollowUpAction: FollowUpAction;
  updateOneHoldingCompany: HoldingCompany;
  updateOneHoldingCompanyCheckRecord: HoldingCompanyCheckRecord;
  updateOneHoldingCompanyIndustry: HoldingCompanyIndustry;
  updateOneHoldingCompanyListedInfo: HoldingCompanyListedInfo;
  updateOneIndustry: Industry;
  updateOneInstantMessage: InstantMessage;
  updateOneLog: Log;
  updateOneUser: User;
  upsertOneBusinessAssociate?: Maybe<BusinessAssociate>;
  upsertOneClient?: Maybe<Client>;
  upsertOneClientCheckRecord?: Maybe<ClientCheckRecord>;
  upsertOneClientIndustry?: Maybe<ClientIndustry>;
  upsertOneClientListedInfo?: Maybe<ClientListedInfo>;
  upsertOneContact?: Maybe<Contact>;
  upsertOneFile?: Maybe<File>;
  upsertOneFollowUpAction?: Maybe<FollowUpAction>;
  upsertOneHoldingCompany?: Maybe<HoldingCompany>;
  upsertOneHoldingCompanyCheckRecord?: Maybe<HoldingCompanyCheckRecord>;
  upsertOneHoldingCompanyIndustry?: Maybe<HoldingCompanyIndustry>;
  upsertOneHoldingCompanyListedInfo?: Maybe<HoldingCompanyListedInfo>;
  upsertOneIndustry?: Maybe<Industry>;
  upsertOneInstantMessage?: Maybe<InstantMessage>;
  upsertOneLog?: Maybe<Log>;
  upsertOneUser?: Maybe<User>;
};

export type MutationAddExistingContactToClientArgs = {
  clientId: Scalars["String"]["input"];
  contactId: Scalars["String"]["input"];
};

export type MutationAddExistingProfessionalPartyToClientArgs = {
  clientId: Scalars["String"]["input"];
  contactId: Scalars["String"]["input"];
};

export type MutationCreateBusinessAssociateArgs = {
  data: CustomBusinessAssociateCreateData;
};

export type MutationCreateClientArgs = {
  data: CustomClientCreateData;
};

export type MutationCreateClientCheckRecordArgs = {
  data: CustomClientCheckRecordCreateData;
};

export type MutationCreateConnectClientArgs = {
  data: CustomClientCreateConnectData;
};

export type MutationCreateConnectHoldingCompanyArgs = {
  data: HoldingCompanyUpdateOneWithoutClientsNestedInput;
  where: ClientWhereUniqueInput;
};

export type MutationCreateContactArgs = {
  data: CustomContactCreateData;
  file?: InputMaybe<Scalars["Upload"]["input"]>;
  nameCardImage?: InputMaybe<FileInput>;
};

export type MutationCreateContactConnectBusinessAssociateArgs = {
  data?: InputMaybe<CustomContactCreateData>;
  file?: InputMaybe<Scalars["Upload"]["input"]>;
  nameCardImage?: InputMaybe<FileInput>;
  where: BusinessAssociateWhereUniqueInput;
};

export type MutationCreateContactConnectClientArgs = {
  data?: InputMaybe<CustomContactCreateData>;
  file?: InputMaybe<Scalars["Upload"]["input"]>;
  nameCardImage?: InputMaybe<FileInput>;
  type: Scalars["String"]["input"];
  where: ClientWhereUniqueInput;
};

export type MutationCreateHoldingCompanyArgs = {
  data: CustomHoldingCompanyCreateData;
};

export type MutationCreateHoldingCompanyCheckRecordArgs = {
  data: CustomHoldingCompanyCheckRecordCreateData;
};

export type MutationCreateOneBusinessAssociateArgs = {
  data: BusinessAssociateCreateInput;
};

export type MutationCreateOneClientArgs = {
  data: ClientCreateInput;
};

export type MutationCreateOneClientCheckRecordArgs = {
  data: ClientCheckRecordCreateInput;
};

export type MutationCreateOneClientIndustryArgs = {
  data: ClientIndustryCreateInput;
};

export type MutationCreateOneClientListedInfoArgs = {
  data: ClientListedInfoCreateInput;
};

export type MutationCreateOneContactArgs = {
  data: ContactCreateInput;
};

export type MutationCreateOneFileArgs = {
  data: FileCreateInput;
};

export type MutationCreateOneFollowUpActionArgs = {
  data: FollowUpActionCreateInput;
};

export type MutationCreateOneHoldingCompanyArgs = {
  data: HoldingCompanyCreateInput;
};

export type MutationCreateOneHoldingCompanyCheckRecordArgs = {
  data: HoldingCompanyCheckRecordCreateInput;
};

export type MutationCreateOneHoldingCompanyIndustryArgs = {
  data: HoldingCompanyIndustryCreateInput;
};

export type MutationCreateOneHoldingCompanyListedInfoArgs = {
  data: HoldingCompanyListedInfoCreateInput;
};

export type MutationCreateOneIndustryArgs = {
  data: IndustryCreateInput;
};

export type MutationCreateOneInstantMessageArgs = {
  data: InstantMessageCreateInput;
};

export type MutationCreateOneLogArgs = {
  data?: InputMaybe<LogCreateInput>;
};

export type MutationCreateOneUserArgs = {
  data: UserCreateInput;
};

export type MutationDeleteBusinessAssociateArgs = {
  id: Scalars["String"]["input"];
};

export type MutationDeleteClientArgs = {
  id: Scalars["String"]["input"];
};

export type MutationDeleteContactArgs = {
  id: Scalars["String"]["input"];
};

export type MutationDeleteHoldingCompanyArgs = {
  id: Scalars["String"]["input"];
};

export type MutationDeleteManyBusinessAssociateArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<BusinessAssociateWhereInput>;
};

export type MutationDeleteManyClientArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientWhereInput>;
};

export type MutationDeleteManyClientCheckRecordArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientCheckRecordWhereInput>;
};

export type MutationDeleteManyClientIndustryArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientIndustryWhereInput>;
};

export type MutationDeleteManyClientListedInfoArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientListedInfoWhereInput>;
};

export type MutationDeleteManyContactArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ContactWhereInput>;
};

export type MutationDeleteManyFileArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<FileWhereInput>;
};

export type MutationDeleteManyFollowUpActionArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<FollowUpActionWhereInput>;
};

export type MutationDeleteManyHoldingCompanyArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyWhereInput>;
};

export type MutationDeleteManyHoldingCompanyCheckRecordArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyCheckRecordWhereInput>;
};

export type MutationDeleteManyHoldingCompanyIndustryArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyIndustryWhereInput>;
};

export type MutationDeleteManyHoldingCompanyListedInfoArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyListedInfoWhereInput>;
};

export type MutationDeleteManyIndustryArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<IndustryWhereInput>;
};

export type MutationDeleteManyInstantMessageArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<InstantMessageWhereInput>;
};

export type MutationDeleteManyLogArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<LogWhereInput>;
};

export type MutationDeleteManyUserArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<UserWhereInput>;
};

export type MutationDeleteOneBusinessAssociateArgs = {
  where: BusinessAssociateWhereUniqueInput;
};

export type MutationDeleteOneClientArgs = {
  where: ClientWhereUniqueInput;
};

export type MutationDeleteOneClientCheckRecordArgs = {
  where: ClientCheckRecordWhereUniqueInput;
};

export type MutationDeleteOneClientIndustryArgs = {
  where: ClientIndustryWhereUniqueInput;
};

export type MutationDeleteOneClientListedInfoArgs = {
  where: ClientListedInfoWhereUniqueInput;
};

export type MutationDeleteOneContactArgs = {
  where: ContactWhereUniqueInput;
};

export type MutationDeleteOneFileArgs = {
  where: FileWhereUniqueInput;
};

export type MutationDeleteOneFollowUpActionArgs = {
  where: FollowUpActionWhereUniqueInput;
};

export type MutationDeleteOneHoldingCompanyArgs = {
  where: HoldingCompanyWhereUniqueInput;
};

export type MutationDeleteOneHoldingCompanyCheckRecordArgs = {
  where: HoldingCompanyCheckRecordWhereUniqueInput;
};

export type MutationDeleteOneHoldingCompanyIndustryArgs = {
  where: HoldingCompanyIndustryWhereUniqueInput;
};

export type MutationDeleteOneHoldingCompanyListedInfoArgs = {
  where: HoldingCompanyListedInfoWhereUniqueInput;
};

export type MutationDeleteOneIndustryArgs = {
  where: IndustryWhereUniqueInput;
};

export type MutationDeleteOneInstantMessageArgs = {
  where: InstantMessageWhereUniqueInput;
};

export type MutationDeleteOneLogArgs = {
  where: LogWhereUniqueInput;
};

export type MutationDeleteOneUserArgs = {
  where: UserWhereUniqueInput;
};

export type MutationUpdateBusinessAssociateArgs = {
  data: CustomBusinessAssociateUpdateInput;
  where: BusinessAssociateWhereUniqueInput;
};

export type MutationUpdateClientArgs = {
  data: CustomClientUpdateInput;
  disconnectListedInfo?: InputMaybe<Array<ClientListedInfoCodeStockExchangeCompoundUniqueInput>>;
  listedInfo?: InputMaybe<Array<ClientListedInfoCreateInput>>;
  where: ClientWhereUniqueInput;
};

export type MutationUpdateContactArgs = {
  data: CustomContactUpdateInput;
  disconnectInstantMessage?: InputMaybe<Array<InstantMessageTypeNumberCompoundUniqueInput>>;
  file?: InputMaybe<Scalars["Upload"]["input"]>;
  instantMessage?: InputMaybe<Array<InstantMessageCreateWithoutContactInput>>;
  nameCardImage?: InputMaybe<FileInput>;
  where: ContactWhereUniqueInput;
};

export type MutationUpdateHoldingCompanyArgs = {
  CrmMics?: InputMaybe<Array<UserWhereUniqueInput>>;
  data: CustomHoldingCompanyUpdateInput;
  disconnectCrmMics?: InputMaybe<Array<UserWhereUniqueInput>>;
  disconnectListedInfo?: InputMaybe<Array<ClientListedInfoCodeStockExchangeCompoundUniqueInput>>;
  listedInfo?: InputMaybe<Array<HoldingCompanyListedInfoCreateInput>>;
  where: HoldingCompanyWhereUniqueInput;
};

export type MutationUpdateManyBusinessAssociateArgs = {
  data: BusinessAssociateUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<BusinessAssociateWhereInput>;
};

export type MutationUpdateManyClientArgs = {
  data: ClientUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientWhereInput>;
};

export type MutationUpdateManyClientCheckRecordArgs = {
  data: ClientCheckRecordUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientCheckRecordWhereInput>;
};

export type MutationUpdateManyClientIndustryArgs = {
  data: ClientIndustryUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientIndustryWhereInput>;
};

export type MutationUpdateManyClientListedInfoArgs = {
  data: ClientListedInfoUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientListedInfoWhereInput>;
};

export type MutationUpdateManyContactArgs = {
  data: ContactUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ContactWhereInput>;
};

export type MutationUpdateManyFileArgs = {
  data: FileUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<FileWhereInput>;
};

export type MutationUpdateManyFollowUpActionArgs = {
  data: FollowUpActionUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<FollowUpActionWhereInput>;
};

export type MutationUpdateManyHoldingCompanyArgs = {
  data: HoldingCompanyUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyWhereInput>;
};

export type MutationUpdateManyHoldingCompanyCheckRecordArgs = {
  data: HoldingCompanyCheckRecordUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyCheckRecordWhereInput>;
};

export type MutationUpdateManyHoldingCompanyIndustryArgs = {
  data: HoldingCompanyIndustryUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyIndustryWhereInput>;
};

export type MutationUpdateManyHoldingCompanyListedInfoArgs = {
  data: HoldingCompanyListedInfoUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyListedInfoWhereInput>;
};

export type MutationUpdateManyIndustryArgs = {
  data: IndustryUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<IndustryWhereInput>;
};

export type MutationUpdateManyInstantMessageArgs = {
  data: InstantMessageUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<InstantMessageWhereInput>;
};

export type MutationUpdateManyLogArgs = {
  data: LogUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<LogWhereInput>;
};

export type MutationUpdateManyUserArgs = {
  data: UserUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<UserWhereInput>;
};

export type MutationUpdateOneBusinessAssociateArgs = {
  data: BusinessAssociateUpdateInput;
  where: BusinessAssociateWhereUniqueInput;
};

export type MutationUpdateOneClientArgs = {
  data: ClientUpdateInput;
  where: ClientWhereUniqueInput;
};

export type MutationUpdateOneClientCheckRecordArgs = {
  data: ClientCheckRecordUpdateInput;
  where: ClientCheckRecordWhereUniqueInput;
};

export type MutationUpdateOneClientIndustryArgs = {
  data: ClientIndustryUpdateInput;
  where: ClientIndustryWhereUniqueInput;
};

export type MutationUpdateOneClientListedInfoArgs = {
  data: ClientListedInfoUpdateInput;
  where: ClientListedInfoWhereUniqueInput;
};

export type MutationUpdateOneContactArgs = {
  data: ContactUpdateInput;
  where: ContactWhereUniqueInput;
};

export type MutationUpdateOneFileArgs = {
  data: FileUpdateInput;
  where: FileWhereUniqueInput;
};

export type MutationUpdateOneFollowUpActionArgs = {
  data: FollowUpActionUpdateInput;
  where: FollowUpActionWhereUniqueInput;
};

export type MutationUpdateOneHoldingCompanyArgs = {
  data: HoldingCompanyUpdateInput;
  where: HoldingCompanyWhereUniqueInput;
};

export type MutationUpdateOneHoldingCompanyCheckRecordArgs = {
  data: HoldingCompanyCheckRecordUpdateInput;
  where: HoldingCompanyCheckRecordWhereUniqueInput;
};

export type MutationUpdateOneHoldingCompanyIndustryArgs = {
  data: HoldingCompanyIndustryUpdateInput;
  where: HoldingCompanyIndustryWhereUniqueInput;
};

export type MutationUpdateOneHoldingCompanyListedInfoArgs = {
  data: HoldingCompanyListedInfoUpdateInput;
  where: HoldingCompanyListedInfoWhereUniqueInput;
};

export type MutationUpdateOneIndustryArgs = {
  data: IndustryUpdateInput;
  where: IndustryWhereUniqueInput;
};

export type MutationUpdateOneInstantMessageArgs = {
  data: InstantMessageUpdateInput;
  where: InstantMessageWhereUniqueInput;
};

export type MutationUpdateOneLogArgs = {
  data: LogUpdateInput;
  where: LogWhereUniqueInput;
};

export type MutationUpdateOneUserArgs = {
  data: UserUpdateInput;
  where: UserWhereUniqueInput;
};

export type MutationUpsertOneBusinessAssociateArgs = {
  create: BusinessAssociateCreateInput;
  update: BusinessAssociateUpdateInput;
  where: BusinessAssociateWhereUniqueInput;
};

export type MutationUpsertOneClientArgs = {
  create: ClientCreateInput;
  update: ClientUpdateInput;
  where: ClientWhereUniqueInput;
};

export type MutationUpsertOneClientCheckRecordArgs = {
  create: ClientCheckRecordCreateInput;
  update: ClientCheckRecordUpdateInput;
  where: ClientCheckRecordWhereUniqueInput;
};

export type MutationUpsertOneClientIndustryArgs = {
  create: ClientIndustryCreateInput;
  update: ClientIndustryUpdateInput;
  where: ClientIndustryWhereUniqueInput;
};

export type MutationUpsertOneClientListedInfoArgs = {
  create: ClientListedInfoCreateInput;
  update: ClientListedInfoUpdateInput;
  where: ClientListedInfoWhereUniqueInput;
};

export type MutationUpsertOneContactArgs = {
  create: ContactCreateInput;
  update: ContactUpdateInput;
  where: ContactWhereUniqueInput;
};

export type MutationUpsertOneFileArgs = {
  create: FileCreateInput;
  update: FileUpdateInput;
  where: FileWhereUniqueInput;
};

export type MutationUpsertOneFollowUpActionArgs = {
  create: FollowUpActionCreateInput;
  update: FollowUpActionUpdateInput;
  where: FollowUpActionWhereUniqueInput;
};

export type MutationUpsertOneHoldingCompanyArgs = {
  create: HoldingCompanyCreateInput;
  update: HoldingCompanyUpdateInput;
  where: HoldingCompanyWhereUniqueInput;
};

export type MutationUpsertOneHoldingCompanyCheckRecordArgs = {
  create: HoldingCompanyCheckRecordCreateInput;
  update: HoldingCompanyCheckRecordUpdateInput;
  where: HoldingCompanyCheckRecordWhereUniqueInput;
};

export type MutationUpsertOneHoldingCompanyIndustryArgs = {
  create: HoldingCompanyIndustryCreateInput;
  update: HoldingCompanyIndustryUpdateInput;
  where: HoldingCompanyIndustryWhereUniqueInput;
};

export type MutationUpsertOneHoldingCompanyListedInfoArgs = {
  create: HoldingCompanyListedInfoCreateInput;
  update: HoldingCompanyListedInfoUpdateInput;
  where: HoldingCompanyListedInfoWhereUniqueInput;
};

export type MutationUpsertOneIndustryArgs = {
  create: IndustryCreateInput;
  update: IndustryUpdateInput;
  where: IndustryWhereUniqueInput;
};

export type MutationUpsertOneInstantMessageArgs = {
  create: InstantMessageCreateInput;
  update: InstantMessageUpdateInput;
  where: InstantMessageWhereUniqueInput;
};

export type MutationUpsertOneLogArgs = {
  create: LogCreateInput;
  update: LogUpdateInput;
  where: LogWhereUniqueInput;
};

export type MutationUpsertOneUserArgs = {
  create: UserCreateInput;
  update: UserUpdateInput;
  where: UserWhereUniqueInput;
};

export type NestedBoolFilter = {
  equals?: InputMaybe<Scalars["Boolean"]["input"]>;
  not?: InputMaybe<NestedBoolFilter>;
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

export type NestedEnumFollowUpTypeFilter = {
  equals?: InputMaybe<FollowUpType>;
  in?: InputMaybe<Array<FollowUpType>>;
  not?: InputMaybe<NestedEnumFollowUpTypeFilter>;
  notIn?: InputMaybe<Array<FollowUpType>>;
};

export type NestedEnumFollowUpTypeWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumFollowUpTypeFilter>;
  _min?: InputMaybe<NestedEnumFollowUpTypeFilter>;
  equals?: InputMaybe<FollowUpType>;
  in?: InputMaybe<Array<FollowUpType>>;
  not?: InputMaybe<NestedEnumFollowUpTypeWithAggregatesFilter>;
  notIn?: InputMaybe<Array<FollowUpType>>;
};

export type NestedEnumGiftingOptionsNullableFilter = {
  equals?: InputMaybe<GiftingOptions>;
  in?: InputMaybe<Array<GiftingOptions>>;
  not?: InputMaybe<NestedEnumGiftingOptionsNullableFilter>;
  notIn?: InputMaybe<Array<GiftingOptions>>;
};

export type NestedEnumGiftingOptionsNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedEnumGiftingOptionsNullableFilter>;
  _min?: InputMaybe<NestedEnumGiftingOptionsNullableFilter>;
  equals?: InputMaybe<GiftingOptions>;
  in?: InputMaybe<Array<GiftingOptions>>;
  not?: InputMaybe<NestedEnumGiftingOptionsNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<GiftingOptions>>;
};

export type NestedEnumHoldingCompanyTypeFilter = {
  equals?: InputMaybe<HoldingCompanyType>;
  in?: InputMaybe<Array<HoldingCompanyType>>;
  not?: InputMaybe<NestedEnumHoldingCompanyTypeFilter>;
  notIn?: InputMaybe<Array<HoldingCompanyType>>;
};

export type NestedEnumHoldingCompanyTypeWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumHoldingCompanyTypeFilter>;
  _min?: InputMaybe<NestedEnumHoldingCompanyTypeFilter>;
  equals?: InputMaybe<HoldingCompanyType>;
  in?: InputMaybe<Array<HoldingCompanyType>>;
  not?: InputMaybe<NestedEnumHoldingCompanyTypeWithAggregatesFilter>;
  notIn?: InputMaybe<Array<HoldingCompanyType>>;
};

export type NestedEnumHoldingCompanyVipTierTypeFilter = {
  equals?: InputMaybe<HoldingCompanyVipTierType>;
  in?: InputMaybe<Array<HoldingCompanyVipTierType>>;
  not?: InputMaybe<NestedEnumHoldingCompanyVipTierTypeFilter>;
  notIn?: InputMaybe<Array<HoldingCompanyVipTierType>>;
};

export type NestedEnumHoldingCompanyVipTierTypeWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumHoldingCompanyVipTierTypeFilter>;
  _min?: InputMaybe<NestedEnumHoldingCompanyVipTierTypeFilter>;
  equals?: InputMaybe<HoldingCompanyVipTierType>;
  in?: InputMaybe<Array<HoldingCompanyVipTierType>>;
  not?: InputMaybe<NestedEnumHoldingCompanyVipTierTypeWithAggregatesFilter>;
  notIn?: InputMaybe<Array<HoldingCompanyVipTierType>>;
};

export type NestedEnumLanguageNullableFilter = {
  equals?: InputMaybe<Language>;
  in?: InputMaybe<Array<Language>>;
  not?: InputMaybe<NestedEnumLanguageNullableFilter>;
  notIn?: InputMaybe<Array<Language>>;
};

export type NestedEnumLanguageNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedEnumLanguageNullableFilter>;
  _min?: InputMaybe<NestedEnumLanguageNullableFilter>;
  equals?: InputMaybe<Language>;
  in?: InputMaybe<Array<Language>>;
  not?: InputMaybe<NestedEnumLanguageNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Language>>;
};

export type NestedEnumModuleNullableFilter = {
  equals?: InputMaybe<Module>;
  in?: InputMaybe<Array<Module>>;
  not?: InputMaybe<NestedEnumModuleNullableFilter>;
  notIn?: InputMaybe<Array<Module>>;
};

export type NestedEnumModuleNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedEnumModuleNullableFilter>;
  _min?: InputMaybe<NestedEnumModuleNullableFilter>;
  equals?: InputMaybe<Module>;
  in?: InputMaybe<Array<Module>>;
  not?: InputMaybe<NestedEnumModuleNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Module>>;
};

export type NestedEnumOperationNullableFilter = {
  equals?: InputMaybe<Operation>;
  in?: InputMaybe<Array<Operation>>;
  not?: InputMaybe<NestedEnumOperationNullableFilter>;
  notIn?: InputMaybe<Array<Operation>>;
};

export type NestedEnumOperationNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedEnumOperationNullableFilter>;
  _min?: InputMaybe<NestedEnumOperationNullableFilter>;
  equals?: InputMaybe<Operation>;
  in?: InputMaybe<Array<Operation>>;
  not?: InputMaybe<NestedEnumOperationNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Operation>>;
};

export type NestedEnumPersonalTitleTypeNullableFilter = {
  equals?: InputMaybe<PersonalTitleType>;
  in?: InputMaybe<Array<PersonalTitleType>>;
  not?: InputMaybe<NestedEnumPersonalTitleTypeNullableFilter>;
  notIn?: InputMaybe<Array<PersonalTitleType>>;
};

export type NestedEnumPersonalTitleTypeNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedEnumPersonalTitleTypeNullableFilter>;
  _min?: InputMaybe<NestedEnumPersonalTitleTypeNullableFilter>;
  equals?: InputMaybe<PersonalTitleType>;
  in?: InputMaybe<Array<PersonalTitleType>>;
  not?: InputMaybe<NestedEnumPersonalTitleTypeNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<PersonalTitleType>>;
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

export type NullableEnumGiftingOptionsFieldUpdateOperationsInput = {
  set?: InputMaybe<GiftingOptions>;
};

export type NullableEnumLanguageFieldUpdateOperationsInput = {
  set?: InputMaybe<Language>;
};

export type NullableEnumModuleFieldUpdateOperationsInput = {
  set?: InputMaybe<Module>;
};

export type NullableEnumOperationFieldUpdateOperationsInput = {
  set?: InputMaybe<Operation>;
};

export type NullableEnumPersonalTitleTypeFieldUpdateOperationsInput = {
  set?: InputMaybe<PersonalTitleType>;
};

export type NullableStringFieldUpdateOperationsInput = {
  set?: InputMaybe<Scalars["String"]["input"]>;
};

export enum NullsOrder {
  First = "first",
  Last = "last",
}

export enum Operation {
  Create = "Create",
  Delete = "Delete",
  Update = "Update",
}

export enum PersonalTitleType {
  Mr = "Mr",
  Ms = "Ms",
}

export enum ProfileType {
  Contacts = "Contacts",
  ProfessionalParties = "ProfessionalParties",
  Referrers = "Referrers",
}

export type Query = {
  aggregateBusinessAssociate?: Maybe<AggregateBusinessAssociate>;
  aggregateClient?: Maybe<AggregateClient>;
  aggregateClientCheckRecord?: Maybe<AggregateClientCheckRecord>;
  aggregateClientIndustry?: Maybe<AggregateClientIndustry>;
  aggregateClientListedInfo?: Maybe<AggregateClientListedInfo>;
  aggregateContact?: Maybe<AggregateContact>;
  aggregateFile?: Maybe<AggregateFile>;
  aggregateFollowUpAction?: Maybe<AggregateFollowUpAction>;
  aggregateHoldingCompany?: Maybe<AggregateHoldingCompany>;
  aggregateHoldingCompanyCheckRecord?: Maybe<AggregateHoldingCompanyCheckRecord>;
  aggregateHoldingCompanyIndustry?: Maybe<AggregateHoldingCompanyIndustry>;
  aggregateHoldingCompanyListedInfo?: Maybe<AggregateHoldingCompanyListedInfo>;
  aggregateIndustry?: Maybe<AggregateIndustry>;
  aggregateInstantMessage?: Maybe<AggregateInstantMessage>;
  aggregateLog?: Maybe<AggregateLog>;
  aggregateUser?: Maybe<AggregateUser>;
  findFirstBusinessAssociate?: Maybe<BusinessAssociate>;
  findFirstClient?: Maybe<Client>;
  findFirstClientCheckRecord?: Maybe<ClientCheckRecord>;
  findFirstClientIndustry?: Maybe<ClientIndustry>;
  findFirstClientListedInfo?: Maybe<ClientListedInfo>;
  findFirstContact?: Maybe<Contact>;
  findFirstFile?: Maybe<File>;
  findFirstFollowUpAction?: Maybe<FollowUpAction>;
  findFirstHoldingCompany?: Maybe<HoldingCompany>;
  findFirstHoldingCompanyCheckRecord?: Maybe<HoldingCompanyCheckRecord>;
  findFirstHoldingCompanyIndustry?: Maybe<HoldingCompanyIndustry>;
  findFirstHoldingCompanyListedInfo?: Maybe<HoldingCompanyListedInfo>;
  findFirstIndustry?: Maybe<Industry>;
  findFirstInstantMessage?: Maybe<InstantMessage>;
  findFirstLog?: Maybe<Log>;
  findFirstUser?: Maybe<User>;
  findManyBusinessAssociate: Array<BusinessAssociate>;
  findManyBusinessAssociateCount: Scalars["Int"]["output"];
  findManyClient: Array<Client>;
  findManyClientCheckRecord: Array<ClientCheckRecord>;
  findManyClientCheckRecordCount: Scalars["Int"]["output"];
  findManyClientCount: Scalars["Int"]["output"];
  findManyClientIndustry: Array<ClientIndustry>;
  findManyClientIndustryCount: Scalars["Int"]["output"];
  findManyClientListedInfo: Array<ClientListedInfo>;
  findManyClientListedInfoCount: Scalars["Int"]["output"];
  findManyContact: Array<Contact>;
  findManyContactCount: Scalars["Int"]["output"];
  findManyFile: Array<File>;
  findManyFileCount: Scalars["Int"]["output"];
  findManyFollowUpAction: Array<FollowUpAction>;
  findManyFollowUpActionCount: Scalars["Int"]["output"];
  findManyHoldingCompany: Array<HoldingCompany>;
  findManyHoldingCompanyCheckRecord: Array<HoldingCompanyCheckRecord>;
  findManyHoldingCompanyCheckRecordCount: Scalars["Int"]["output"];
  findManyHoldingCompanyCount: Scalars["Int"]["output"];
  findManyHoldingCompanyIndustry: Array<HoldingCompanyIndustry>;
  findManyHoldingCompanyIndustryCount: Scalars["Int"]["output"];
  findManyHoldingCompanyListedInfo: Array<HoldingCompanyListedInfo>;
  findManyHoldingCompanyListedInfoCount: Scalars["Int"]["output"];
  findManyIndustry: Array<Industry>;
  findManyIndustryCount: Scalars["Int"]["output"];
  findManyInstantMessage: Array<InstantMessage>;
  findManyInstantMessageCount: Scalars["Int"]["output"];
  findManyLog: Array<Log>;
  findManyLogCount: Scalars["Int"]["output"];
  findManyUser: Array<User>;
  findManyUserCount: Scalars["Int"]["output"];
  findUniqueBusinessAssociate?: Maybe<BusinessAssociate>;
  findUniqueClient?: Maybe<Client>;
  findUniqueClientCheckRecord?: Maybe<ClientCheckRecord>;
  findUniqueClientIndustry?: Maybe<ClientIndustry>;
  findUniqueClientListedInfo?: Maybe<ClientListedInfo>;
  findUniqueContact?: Maybe<Contact>;
  findUniqueFile?: Maybe<File>;
  findUniqueFollowUpAction?: Maybe<FollowUpAction>;
  findUniqueHoldingCompany?: Maybe<HoldingCompany>;
  findUniqueHoldingCompanyCheckRecord?: Maybe<HoldingCompanyCheckRecord>;
  findUniqueHoldingCompanyIndustry?: Maybe<HoldingCompanyIndustry>;
  findUniqueHoldingCompanyListedInfo?: Maybe<HoldingCompanyListedInfo>;
  findUniqueIndustry?: Maybe<Industry>;
  findUniqueInstantMessage?: Maybe<InstantMessage>;
  findUniqueLog?: Maybe<Log>;
  findUniqueUser?: Maybe<User>;
  getAddresses: Addresses;
  getAllContactsByClientId?: Maybe<Array<Contact>>;
  getAllProfessionalPartiesByClientId?: Maybe<Array<Contact>>;
  getBusinessAssociates: GetBusinessAssociatesResult;
  getClients: GetClientsResult;
  getContacts: GetContactsResult;
  getHoldingCompanyTable: GetHoldingCompanyTableResult;
  searchBusinessAssociates: Array<BusinessAssociate>;
  searchClients: Array<Client>;
  searchContacts: Array<Contact>;
  searchContactsFromBusinessAssociate: Array<Contact>;
  searchHoldings: Array<HoldingCompany>;
  updateAllEngagementPartyServiceLine?: Maybe<Scalars["Boolean"]["output"]>;
};

export type QueryAggregateBusinessAssociateArgs = {
  cursor?: InputMaybe<BusinessAssociateWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<BusinessAssociateOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<BusinessAssociateWhereInput>;
};

export type QueryAggregateClientArgs = {
  cursor?: InputMaybe<ClientWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientWhereInput>;
};

export type QueryAggregateClientCheckRecordArgs = {
  cursor?: InputMaybe<ClientCheckRecordWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientCheckRecordOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientCheckRecordWhereInput>;
};

export type QueryAggregateClientIndustryArgs = {
  cursor?: InputMaybe<ClientIndustryWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientIndustryOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientIndustryWhereInput>;
};

export type QueryAggregateClientListedInfoArgs = {
  cursor?: InputMaybe<ClientListedInfoWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientListedInfoOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientListedInfoWhereInput>;
};

export type QueryAggregateContactArgs = {
  cursor?: InputMaybe<ContactWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<ContactOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ContactWhereInput>;
};

export type QueryAggregateFileArgs = {
  cursor?: InputMaybe<FileWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<FileOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<FileWhereInput>;
};

export type QueryAggregateFollowUpActionArgs = {
  cursor?: InputMaybe<FollowUpActionWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<FollowUpActionOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<FollowUpActionWhereInput>;
};

export type QueryAggregateHoldingCompanyArgs = {
  cursor?: InputMaybe<HoldingCompanyWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyWhereInput>;
};

export type QueryAggregateHoldingCompanyCheckRecordArgs = {
  cursor?: InputMaybe<HoldingCompanyCheckRecordWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyCheckRecordOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyCheckRecordWhereInput>;
};

export type QueryAggregateHoldingCompanyIndustryArgs = {
  cursor?: InputMaybe<HoldingCompanyIndustryWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyIndustryOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyIndustryWhereInput>;
};

export type QueryAggregateHoldingCompanyListedInfoArgs = {
  cursor?: InputMaybe<HoldingCompanyListedInfoWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyListedInfoOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyListedInfoWhereInput>;
};

export type QueryAggregateIndustryArgs = {
  cursor?: InputMaybe<IndustryWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<IndustryOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<IndustryWhereInput>;
};

export type QueryAggregateInstantMessageArgs = {
  cursor?: InputMaybe<InstantMessageWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<InstantMessageOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<InstantMessageWhereInput>;
};

export type QueryAggregateLogArgs = {
  cursor?: InputMaybe<LogWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<LogOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<LogWhereInput>;
};

export type QueryAggregateUserArgs = {
  cursor?: InputMaybe<UserWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<UserOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<UserWhereInput>;
};

export type QueryFindFirstBusinessAssociateArgs = {
  cursor?: InputMaybe<BusinessAssociateWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<BusinessAssociateScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<BusinessAssociateOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<BusinessAssociateWhereInput>;
};

export type QueryFindFirstClientArgs = {
  cursor?: InputMaybe<ClientWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientWhereInput>;
};

export type QueryFindFirstClientCheckRecordArgs = {
  cursor?: InputMaybe<ClientCheckRecordWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientCheckRecordScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientCheckRecordOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientCheckRecordWhereInput>;
};

export type QueryFindFirstClientIndustryArgs = {
  cursor?: InputMaybe<ClientIndustryWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientIndustryScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientIndustryOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientIndustryWhereInput>;
};

export type QueryFindFirstClientListedInfoArgs = {
  cursor?: InputMaybe<ClientListedInfoWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientListedInfoScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientListedInfoOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientListedInfoWhereInput>;
};

export type QueryFindFirstContactArgs = {
  cursor?: InputMaybe<ContactWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ContactScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ContactOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ContactWhereInput>;
};

export type QueryFindFirstFileArgs = {
  cursor?: InputMaybe<FileWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<FileScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<FileOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<FileWhereInput>;
};

export type QueryFindFirstFollowUpActionArgs = {
  cursor?: InputMaybe<FollowUpActionWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<FollowUpActionScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<FollowUpActionOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<FollowUpActionWhereInput>;
};

export type QueryFindFirstHoldingCompanyArgs = {
  cursor?: InputMaybe<HoldingCompanyWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<HoldingCompanyScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyWhereInput>;
};

export type QueryFindFirstHoldingCompanyCheckRecordArgs = {
  cursor?: InputMaybe<HoldingCompanyCheckRecordWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<HoldingCompanyCheckRecordScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyCheckRecordOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyCheckRecordWhereInput>;
};

export type QueryFindFirstHoldingCompanyIndustryArgs = {
  cursor?: InputMaybe<HoldingCompanyIndustryWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<HoldingCompanyIndustryScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyIndustryOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyIndustryWhereInput>;
};

export type QueryFindFirstHoldingCompanyListedInfoArgs = {
  cursor?: InputMaybe<HoldingCompanyListedInfoWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<HoldingCompanyListedInfoScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyListedInfoOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyListedInfoWhereInput>;
};

export type QueryFindFirstIndustryArgs = {
  cursor?: InputMaybe<IndustryWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<IndustryScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<IndustryOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<IndustryWhereInput>;
};

export type QueryFindFirstInstantMessageArgs = {
  cursor?: InputMaybe<InstantMessageWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<InstantMessageScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<InstantMessageOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<InstantMessageWhereInput>;
};

export type QueryFindFirstLogArgs = {
  cursor?: InputMaybe<LogWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<LogScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<LogOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<LogWhereInput>;
};

export type QueryFindFirstUserArgs = {
  cursor?: InputMaybe<UserWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<UserScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<UserOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<UserWhereInput>;
};

export type QueryFindManyBusinessAssociateArgs = {
  cursor?: InputMaybe<BusinessAssociateWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<BusinessAssociateScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<BusinessAssociateOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<BusinessAssociateWhereInput>;
};

export type QueryFindManyBusinessAssociateCountArgs = {
  cursor?: InputMaybe<BusinessAssociateWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<BusinessAssociateScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<BusinessAssociateOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<BusinessAssociateWhereInput>;
};

export type QueryFindManyClientArgs = {
  cursor?: InputMaybe<ClientWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientWhereInput>;
};

export type QueryFindManyClientCheckRecordArgs = {
  cursor?: InputMaybe<ClientCheckRecordWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientCheckRecordScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientCheckRecordOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientCheckRecordWhereInput>;
};

export type QueryFindManyClientCheckRecordCountArgs = {
  cursor?: InputMaybe<ClientCheckRecordWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientCheckRecordScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientCheckRecordOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientCheckRecordWhereInput>;
};

export type QueryFindManyClientCountArgs = {
  cursor?: InputMaybe<ClientWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientWhereInput>;
};

export type QueryFindManyClientIndustryArgs = {
  cursor?: InputMaybe<ClientIndustryWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientIndustryScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientIndustryOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientIndustryWhereInput>;
};

export type QueryFindManyClientIndustryCountArgs = {
  cursor?: InputMaybe<ClientIndustryWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientIndustryScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientIndustryOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientIndustryWhereInput>;
};

export type QueryFindManyClientListedInfoArgs = {
  cursor?: InputMaybe<ClientListedInfoWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientListedInfoScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientListedInfoOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientListedInfoWhereInput>;
};

export type QueryFindManyClientListedInfoCountArgs = {
  cursor?: InputMaybe<ClientListedInfoWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientListedInfoScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientListedInfoOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientListedInfoWhereInput>;
};

export type QueryFindManyContactArgs = {
  cursor?: InputMaybe<ContactWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ContactScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ContactOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ContactWhereInput>;
};

export type QueryFindManyContactCountArgs = {
  cursor?: InputMaybe<ContactWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ContactScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ContactOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ContactWhereInput>;
};

export type QueryFindManyFileArgs = {
  cursor?: InputMaybe<FileWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<FileScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<FileOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<FileWhereInput>;
};

export type QueryFindManyFileCountArgs = {
  cursor?: InputMaybe<FileWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<FileScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<FileOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<FileWhereInput>;
};

export type QueryFindManyFollowUpActionArgs = {
  cursor?: InputMaybe<FollowUpActionWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<FollowUpActionScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<FollowUpActionOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<FollowUpActionWhereInput>;
};

export type QueryFindManyFollowUpActionCountArgs = {
  cursor?: InputMaybe<FollowUpActionWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<FollowUpActionScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<FollowUpActionOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<FollowUpActionWhereInput>;
};

export type QueryFindManyHoldingCompanyArgs = {
  cursor?: InputMaybe<HoldingCompanyWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<HoldingCompanyScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyWhereInput>;
};

export type QueryFindManyHoldingCompanyCheckRecordArgs = {
  cursor?: InputMaybe<HoldingCompanyCheckRecordWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<HoldingCompanyCheckRecordScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyCheckRecordOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyCheckRecordWhereInput>;
};

export type QueryFindManyHoldingCompanyCheckRecordCountArgs = {
  cursor?: InputMaybe<HoldingCompanyCheckRecordWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<HoldingCompanyCheckRecordScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyCheckRecordOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyCheckRecordWhereInput>;
};

export type QueryFindManyHoldingCompanyCountArgs = {
  cursor?: InputMaybe<HoldingCompanyWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<HoldingCompanyScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyWhereInput>;
};

export type QueryFindManyHoldingCompanyIndustryArgs = {
  cursor?: InputMaybe<HoldingCompanyIndustryWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<HoldingCompanyIndustryScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyIndustryOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyIndustryWhereInput>;
};

export type QueryFindManyHoldingCompanyIndustryCountArgs = {
  cursor?: InputMaybe<HoldingCompanyIndustryWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<HoldingCompanyIndustryScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyIndustryOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyIndustryWhereInput>;
};

export type QueryFindManyHoldingCompanyListedInfoArgs = {
  cursor?: InputMaybe<HoldingCompanyListedInfoWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<HoldingCompanyListedInfoScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyListedInfoOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyListedInfoWhereInput>;
};

export type QueryFindManyHoldingCompanyListedInfoCountArgs = {
  cursor?: InputMaybe<HoldingCompanyListedInfoWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<HoldingCompanyListedInfoScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyListedInfoOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyListedInfoWhereInput>;
};

export type QueryFindManyIndustryArgs = {
  cursor?: InputMaybe<IndustryWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<IndustryScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<IndustryOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<IndustryWhereInput>;
};

export type QueryFindManyIndustryCountArgs = {
  cursor?: InputMaybe<IndustryWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<IndustryScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<IndustryOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<IndustryWhereInput>;
};

export type QueryFindManyInstantMessageArgs = {
  cursor?: InputMaybe<InstantMessageWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<InstantMessageScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<InstantMessageOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<InstantMessageWhereInput>;
};

export type QueryFindManyInstantMessageCountArgs = {
  cursor?: InputMaybe<InstantMessageWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<InstantMessageScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<InstantMessageOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<InstantMessageWhereInput>;
};

export type QueryFindManyLogArgs = {
  cursor?: InputMaybe<LogWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<LogScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<LogOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<LogWhereInput>;
};

export type QueryFindManyLogCountArgs = {
  cursor?: InputMaybe<LogWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<LogScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<LogOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<LogWhereInput>;
};

export type QueryFindManyUserArgs = {
  cursor?: InputMaybe<UserWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<UserScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<UserOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<UserWhereInput>;
};

export type QueryFindManyUserCountArgs = {
  cursor?: InputMaybe<UserWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<UserScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<UserOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<UserWhereInput>;
};

export type QueryFindUniqueBusinessAssociateArgs = {
  where: BusinessAssociateWhereUniqueInput;
};

export type QueryFindUniqueClientArgs = {
  where: ClientWhereUniqueInput;
};

export type QueryFindUniqueClientCheckRecordArgs = {
  where: ClientCheckRecordWhereUniqueInput;
};

export type QueryFindUniqueClientIndustryArgs = {
  where: ClientIndustryWhereUniqueInput;
};

export type QueryFindUniqueClientListedInfoArgs = {
  where: ClientListedInfoWhereUniqueInput;
};

export type QueryFindUniqueContactArgs = {
  where: ContactWhereUniqueInput;
};

export type QueryFindUniqueFileArgs = {
  where: FileWhereUniqueInput;
};

export type QueryFindUniqueFollowUpActionArgs = {
  where: FollowUpActionWhereUniqueInput;
};

export type QueryFindUniqueHoldingCompanyArgs = {
  where: HoldingCompanyWhereUniqueInput;
};

export type QueryFindUniqueHoldingCompanyCheckRecordArgs = {
  where: HoldingCompanyCheckRecordWhereUniqueInput;
};

export type QueryFindUniqueHoldingCompanyIndustryArgs = {
  where: HoldingCompanyIndustryWhereUniqueInput;
};

export type QueryFindUniqueHoldingCompanyListedInfoArgs = {
  where: HoldingCompanyListedInfoWhereUniqueInput;
};

export type QueryFindUniqueIndustryArgs = {
  where: IndustryWhereUniqueInput;
};

export type QueryFindUniqueInstantMessageArgs = {
  where: InstantMessageWhereUniqueInput;
};

export type QueryFindUniqueLogArgs = {
  where: LogWhereUniqueInput;
};

export type QueryFindUniqueUserArgs = {
  where: UserWhereUniqueInput;
};

export type QueryGetAddressesArgs = {
  where: ClientWhereUniqueInput;
};

export type QueryGetAllContactsByClientIdArgs = {
  clientId: Scalars["String"]["input"];
};

export type QueryGetAllProfessionalPartiesByClientIdArgs = {
  clientId: Scalars["String"]["input"];
};

export type QueryGetBusinessAssociatesArgs = {
  data: GetTableArgs;
};

export type QueryGetClientsArgs = {
  data: GetTableArgs;
};

export type QueryGetContactsArgs = {
  data: GetTableArgs;
};

export type QueryGetHoldingCompanyTableArgs = {
  data: GetTableArgs;
};

export type QuerySearchBusinessAssociatesArgs = {
  data: SearchBusinessAssociatesData;
};

export type QuerySearchClientsArgs = {
  data: SearchClientsData;
};

export type QuerySearchContactsArgs = {
  data: SearchContactsData;
};

export type QuerySearchContactsFromBusinessAssociateArgs = {
  data: SearchContactsFromBusinessAssociateData;
};

export type QuerySearchHoldingsArgs = {
  data: SearchHoldingsData;
};

export enum QueryMode {
  Default = "default",
  Insensitive = "insensitive",
}

export type SearchBusinessAssociatesData = {
  name: Scalars["String"]["input"];
};

export type SearchClientsData = {
  name: Scalars["String"]["input"];
};

export type SearchContactsData = {
  businessAssociateName?: InputMaybe<Scalars["String"]["input"]>;
  clientId?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<ProfileType>;
};

export type SearchContactsFromBusinessAssociateData = {
  businessAssociateId: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
};

export type SearchHoldingsData = {
  name: Scalars["String"]["input"];
};

export enum SeminarTargetAudienceType {
  Cantonese = "Cantonese",
  English = "English",
  Mandarin = "Mandarin",
  No = "No",
}

export enum ServiceLine {
  BjAes = "BJ_AES",
  BjBv = "BJ_BV",
  BjFa = "BJ_FA",
  BjGf = "BJ_GF",
  BjVs = "BJ_VS",
  HkBv = "HK_BV",
  HkCp = "HK_CP",
  HkEsg = "HK_ESG",
  HkFa = "HK_FA",
  HkIc = "HK_IC",
  ShBv = "SH_BV",
  ShFa = "SH_FA",
  SzBv = "SZ_BV",
  SzEsg = "SZ_ESG",
  SzFa = "SZ_FA",
  SzIc = "SZ_IC",
}

export type SortBy = {
  desc?: InputMaybe<Scalars["Boolean"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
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

export enum TransactionIsolationLevel {
  ReadCommitted = "ReadCommitted",
  ReadUncommitted = "ReadUncommitted",
  RepeatableRead = "RepeatableRead",
  Serializable = "Serializable",
}

export type UpdateManyBusinessAssociateAndReturnOutputType = {
  businessAssociateCode: Scalars["String"]["output"];
  businessLocation?: Maybe<Array<Scalars["String"]["output"]>>;
  businessType?: Maybe<Array<BusinessType>>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  chinesePostalAddress?: Maybe<Scalars["String"]["output"]>;
  chineseRegisteredAddress?: Maybe<Scalars["String"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  createdBy: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  isActive: Scalars["Boolean"]["output"];
  isVerified: Scalars["Boolean"]["output"];
  name?: Maybe<Scalars["String"]["output"]>;
  otherAddress?: Maybe<Array<Scalars["String"]["output"]>>;
  postalAddress?: Maybe<Scalars["String"]["output"]>;
  registeredAddress?: Maybe<Scalars["String"]["output"]>;
  serviceLine?: Maybe<Array<ServiceLine>>;
  shortName?: Maybe<Scalars["String"]["output"]>;
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy: Scalars["String"]["output"];
  website?: Maybe<Scalars["String"]["output"]>;
};

export type UpdateManyClientAndReturnOutputType = {
  ClientIndustry?: Maybe<ClientIndustry>;
  Creator: User;
  HoldingCompany?: Maybe<HoldingCompany>;
  Industry?: Maybe<Industry>;
  auditor?: Maybe<Scalars["String"]["output"]>;
  background?: Maybe<Scalars["String"]["output"]>;
  businessLocation?: Maybe<Array<Scalars["String"]["output"]>>;
  chineseBackground?: Maybe<Scalars["String"]["output"]>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  chinesePostalAddress?: Maybe<Scalars["String"]["output"]>;
  chineseRegisteredAddress?: Maybe<Scalars["String"]["output"]>;
  clientIndustryId?: Maybe<Scalars["String"]["output"]>;
  conflictRemark?: Maybe<Scalars["String"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  createdBy: Scalars["String"]["output"];
  customerCode: Scalars["String"]["output"];
  financialReportingStandard: Scalars["String"]["output"];
  holdingCompanyId?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  industryId?: Maybe<Scalars["String"]["output"]>;
  isActive: Scalars["Boolean"]["output"];
  isConflict: Scalars["Boolean"]["output"];
  isRestricted: Scalars["Boolean"]["output"];
  isVerified: Scalars["Boolean"]["output"];
  name?: Maybe<Scalars["String"]["output"]>;
  otherAddress?: Maybe<Array<Scalars["String"]["output"]>>;
  postalAddress?: Maybe<Scalars["String"]["output"]>;
  registeredAddress?: Maybe<Scalars["String"]["output"]>;
  reportDate: Scalars["DateTime"]["output"];
  restrictedRemark?: Maybe<Scalars["String"]["output"]>;
  serviceLine?: Maybe<Array<ServiceLine>>;
  shortName?: Maybe<Scalars["String"]["output"]>;
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy: Scalars["String"]["output"];
  vatAddress: Scalars["String"]["output"];
  vatBankAccountNumber: Scalars["String"]["output"];
  vatBankName: Scalars["String"]["output"];
  vatBillNumber: Scalars["String"]["output"];
  vatPhoneNumber: Scalars["String"]["output"];
  vatValue: Scalars["Float"]["output"];
  website?: Maybe<Scalars["String"]["output"]>;
};

export type UpdateManyClientCheckRecordAndReturnOutputType = {
  Checker: User;
  Client: Client;
  checkedAt: Scalars["DateTime"]["output"];
  checkedBy: Scalars["String"]["output"];
  clientId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
};

export type UpdateManyClientIndustryAndReturnOutputType = {
  code: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
};

export type UpdateManyClientListedInfoAndReturnOutputType = {
  ListedInfoOf?: Maybe<Client>;
  clientId?: Maybe<Scalars["String"]["output"]>;
  code: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  stockExchange: Scalars["String"]["output"];
};

export type UpdateManyContactAndReturnOutputType = {
  ContactPersonLocation?: Maybe<Array<LocationType>>;
  NameCardImage?: Maybe<File>;
  PersonalTitle?: Maybe<PersonalTitleType>;
  SeminarTargetAudience?: Maybe<Array<SeminarTargetAudienceType>>;
  address?: Maybe<Scalars["String"]["output"]>;
  businessLocation?: Maybe<Array<Scalars["String"]["output"]>>;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  createdBy: Scalars["String"]["output"];
  crmMaterialLanguage?: Maybe<Language>;
  department?: Maybe<Scalars["String"]["output"]>;
  email?: Maybe<Scalars["String"]["output"]>;
  fileId?: Maybe<Scalars["String"]["output"]>;
  giftAddress?: Maybe<Scalars["String"]["output"]>;
  gifting?: Maybe<GiftingOptions>;
  id: Scalars["String"]["output"];
  isActive: Scalars["Boolean"]["output"];
  isCrmContact: Scalars["Boolean"]["output"];
  isProjectMember: Scalars["Boolean"]["output"];
  isVerified: Scalars["Boolean"]["output"];
  mobilePhone?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  nonJobContactRole?: Maybe<Scalars["String"]["output"]>;
  officePhone?: Maybe<Scalars["String"]["output"]>;
  title?: Maybe<Scalars["String"]["output"]>;
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy: Scalars["String"]["output"];
};

export type UpdateManyFileAndReturnOutputType = {
  filename: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  mimeType: Scalars["String"]["output"];
  path: Scalars["String"]["output"];
};

export type UpdateManyFollowUpActionAndReturnOutputType = {
  FollowUpActionOf: Client;
  clientId: Scalars["String"]["output"];
  dateTime: Scalars["DateTime"]["output"];
  description: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  type: FollowUpType;
  userId: Scalars["String"]["output"];
};

export type UpdateManyHoldingCompanyAndReturnOutputType = {
  Creator: User;
  HoldingCompanyIndustry?: Maybe<HoldingCompanyIndustry>;
  VipTier: HoldingCompanyVipTierType;
  chineseName?: Maybe<Scalars["String"]["output"]>;
  code: Scalars["String"]["output"];
  conflictRemark?: Maybe<Scalars["String"]["output"]>;
  createdAt: Scalars["DateTime"]["output"];
  createdBy: Scalars["String"]["output"];
  holdingCompanyIndustryId?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  isConflict: Scalars["Boolean"]["output"];
  isGovOwned: Scalars["Boolean"]["output"];
  isRestricted: Scalars["Boolean"]["output"];
  name?: Maybe<Scalars["String"]["output"]>;
  restrictedRemark?: Maybe<Scalars["String"]["output"]>;
  type: HoldingCompanyType;
  updatedAt: Scalars["DateTime"]["output"];
  updatedBy: Scalars["String"]["output"];
};

export type UpdateManyHoldingCompanyCheckRecordAndReturnOutputType = {
  Checker: User;
  HoldingCompany: HoldingCompany;
  checkedAt: Scalars["DateTime"]["output"];
  checkedBy: Scalars["String"]["output"];
  holdingCompanyId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
};

export type UpdateManyHoldingCompanyIndustryAndReturnOutputType = {
  code: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
};

export type UpdateManyHoldingCompanyListedInfoAndReturnOutputType = {
  HoldingListedInfoOf?: Maybe<HoldingCompany>;
  code: Scalars["String"]["output"];
  holdingCompanyId?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  stockExchange: Scalars["String"]["output"];
};

export type UpdateManyIndustryAndReturnOutputType = {
  code: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
};

export type UpdateManyInstantMessageAndReturnOutputType = {
  Contact: Contact;
  contactId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  number: Scalars["String"]["output"];
  type: Scalars["String"]["output"];
};

export type UpdateManyLogAndReturnOutputType = {
  createdAt: Scalars["DateTime"]["output"];
  data?: Maybe<Scalars["String"]["output"]>;
  function?: Maybe<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  module?: Maybe<Module>;
  operation?: Maybe<Operation>;
  updatedBy?: Maybe<Scalars["String"]["output"]>;
  where?: Maybe<Scalars["String"]["output"]>;
};

export type UpdateManyUserAndReturnOutputType = {
  email: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
};

export type User = {
  Client: Array<Client>;
  ClientCheckRecord: Array<ClientCheckRecord>;
  CrmsHoldingCompany: Array<HoldingCompany>;
  HoldingCompany: Array<HoldingCompany>;
  HoldingCompanyCheckRecord: Array<HoldingCompanyCheckRecord>;
  _count: UserCountOutputType;
  email: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
};

export type UserClientArgs = {
  cursor?: InputMaybe<ClientWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientWhereInput>;
};

export type UserClientCheckRecordArgs = {
  cursor?: InputMaybe<ClientCheckRecordWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ClientCheckRecordScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ClientCheckRecordOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ClientCheckRecordWhereInput>;
};

export type UserCrmsHoldingCompanyArgs = {
  cursor?: InputMaybe<HoldingCompanyWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<HoldingCompanyScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyWhereInput>;
};

export type UserHoldingCompanyArgs = {
  cursor?: InputMaybe<HoldingCompanyWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<HoldingCompanyScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyWhereInput>;
};

export type UserHoldingCompanyCheckRecordArgs = {
  cursor?: InputMaybe<HoldingCompanyCheckRecordWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<HoldingCompanyCheckRecordScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<HoldingCompanyCheckRecordOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HoldingCompanyCheckRecordWhereInput>;
};

export type UserCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  email: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  name: Scalars["Int"]["output"];
};

export type UserCountOrderByAggregateInput = {
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type UserCountOutputType = {
  Client: Scalars["Int"]["output"];
  ClientCheckRecord: Scalars["Int"]["output"];
  CrmsHoldingCompany: Scalars["Int"]["output"];
  HoldingCompany: Scalars["Int"]["output"];
  HoldingCompanyCheckRecord: Scalars["Int"]["output"];
};

export type UserCreateInput = {
  Client?: InputMaybe<ClientCreateNestedManyWithoutCreatorInput>;
  ClientCheckRecord?: InputMaybe<ClientCheckRecordCreateNestedManyWithoutCheckerInput>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyCreateNestedManyWithoutCrmMicsInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyCreateNestedManyWithoutCreatorInput>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordCreateNestedManyWithoutCheckerInput>;
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
};

export type UserCreateManyInput = {
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
};

export type UserCreateNestedManyWithoutCrmsHoldingCompanyInput = {
  connect?: InputMaybe<Array<UserWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<UserCreateOrConnectWithoutCrmsHoldingCompanyInput>>;
  create?: InputMaybe<Array<UserCreateWithoutCrmsHoldingCompanyInput>>;
};

export type UserCreateNestedOneWithoutClientCheckRecordInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutClientCheckRecordInput>;
  create?: InputMaybe<UserCreateWithoutClientCheckRecordInput>;
};

export type UserCreateNestedOneWithoutClientInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutClientInput>;
  create?: InputMaybe<UserCreateWithoutClientInput>;
};

export type UserCreateNestedOneWithoutHoldingCompanyCheckRecordInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutHoldingCompanyCheckRecordInput>;
  create?: InputMaybe<UserCreateWithoutHoldingCompanyCheckRecordInput>;
};

export type UserCreateNestedOneWithoutHoldingCompanyInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutHoldingCompanyInput>;
  create?: InputMaybe<UserCreateWithoutHoldingCompanyInput>;
};

export type UserCreateOrConnectWithoutClientCheckRecordInput = {
  create: UserCreateWithoutClientCheckRecordInput;
  where: UserWhereUniqueInput;
};

export type UserCreateOrConnectWithoutClientInput = {
  create: UserCreateWithoutClientInput;
  where: UserWhereUniqueInput;
};

export type UserCreateOrConnectWithoutCrmsHoldingCompanyInput = {
  create: UserCreateWithoutCrmsHoldingCompanyInput;
  where: UserWhereUniqueInput;
};

export type UserCreateOrConnectWithoutHoldingCompanyCheckRecordInput = {
  create: UserCreateWithoutHoldingCompanyCheckRecordInput;
  where: UserWhereUniqueInput;
};

export type UserCreateOrConnectWithoutHoldingCompanyInput = {
  create: UserCreateWithoutHoldingCompanyInput;
  where: UserWhereUniqueInput;
};

export type UserCreateWithoutClientCheckRecordInput = {
  Client?: InputMaybe<ClientCreateNestedManyWithoutCreatorInput>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyCreateNestedManyWithoutCrmMicsInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyCreateNestedManyWithoutCreatorInput>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordCreateNestedManyWithoutCheckerInput>;
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
};

export type UserCreateWithoutClientInput = {
  ClientCheckRecord?: InputMaybe<ClientCheckRecordCreateNestedManyWithoutCheckerInput>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyCreateNestedManyWithoutCrmMicsInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyCreateNestedManyWithoutCreatorInput>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordCreateNestedManyWithoutCheckerInput>;
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
};

export type UserCreateWithoutCrmsHoldingCompanyInput = {
  Client?: InputMaybe<ClientCreateNestedManyWithoutCreatorInput>;
  ClientCheckRecord?: InputMaybe<ClientCheckRecordCreateNestedManyWithoutCheckerInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyCreateNestedManyWithoutCreatorInput>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordCreateNestedManyWithoutCheckerInput>;
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
};

export type UserCreateWithoutHoldingCompanyCheckRecordInput = {
  Client?: InputMaybe<ClientCreateNestedManyWithoutCreatorInput>;
  ClientCheckRecord?: InputMaybe<ClientCheckRecordCreateNestedManyWithoutCheckerInput>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyCreateNestedManyWithoutCrmMicsInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyCreateNestedManyWithoutCreatorInput>;
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
};

export type UserCreateWithoutHoldingCompanyInput = {
  Client?: InputMaybe<ClientCreateNestedManyWithoutCreatorInput>;
  ClientCheckRecord?: InputMaybe<ClientCheckRecordCreateNestedManyWithoutCheckerInput>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyCreateNestedManyWithoutCrmMicsInput>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordCreateNestedManyWithoutCheckerInput>;
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
};

export type UserGroupByOutputType = {
  _count?: Maybe<UserCountAggregateOutputType>;
  _max?: Maybe<UserMaxAggregateOutputType>;
  _min?: Maybe<UserMinAggregateOutputType>;
  email: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
};

export type UserListRelationFilter = {
  every?: InputMaybe<UserWhereInput>;
  none?: InputMaybe<UserWhereInput>;
  some?: InputMaybe<UserWhereInput>;
};

export type UserMaxAggregateOutputType = {
  email?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
};

export type UserMaxOrderByAggregateInput = {
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type UserMinAggregateOutputType = {
  email?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
};

export type UserMinOrderByAggregateInput = {
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type UserOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type UserOrderByWithAggregationInput = {
  _count?: InputMaybe<UserCountOrderByAggregateInput>;
  _max?: InputMaybe<UserMaxOrderByAggregateInput>;
  _min?: InputMaybe<UserMinOrderByAggregateInput>;
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type UserOrderByWithRelationInput = {
  Client?: InputMaybe<ClientOrderByRelationAggregateInput>;
  ClientCheckRecord?: InputMaybe<ClientCheckRecordOrderByRelationAggregateInput>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyOrderByRelationAggregateInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyOrderByRelationAggregateInput>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordOrderByRelationAggregateInput>;
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export enum UserScalarFieldEnum {
  Email = "email",
  Id = "id",
  Name = "name",
}

export type UserScalarRelationFilter = {
  is?: InputMaybe<UserWhereInput>;
  isNot?: InputMaybe<UserWhereInput>;
};

export type UserScalarWhereInput = {
  AND?: InputMaybe<Array<UserScalarWhereInput>>;
  NOT?: InputMaybe<Array<UserScalarWhereInput>>;
  OR?: InputMaybe<Array<UserScalarWhereInput>>;
  email?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  name?: InputMaybe<StringFilter>;
};

export type UserScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<UserScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<UserScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<UserScalarWhereWithAggregatesInput>>;
  email?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  name?: InputMaybe<StringWithAggregatesFilter>;
};

export type UserUncheckedCreateInput = {
  Client?: InputMaybe<ClientUncheckedCreateNestedManyWithoutCreatorInput>;
  ClientCheckRecord?: InputMaybe<ClientCheckRecordUncheckedCreateNestedManyWithoutCheckerInput>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyUncheckedCreateNestedManyWithoutCrmMicsInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUncheckedCreateNestedManyWithoutCreatorInput>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordUncheckedCreateNestedManyWithoutCheckerInput>;
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
};

export type UserUncheckedCreateNestedManyWithoutCrmsHoldingCompanyInput = {
  connect?: InputMaybe<Array<UserWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<UserCreateOrConnectWithoutCrmsHoldingCompanyInput>>;
  create?: InputMaybe<Array<UserCreateWithoutCrmsHoldingCompanyInput>>;
};

export type UserUncheckedCreateWithoutClientCheckRecordInput = {
  Client?: InputMaybe<ClientUncheckedCreateNestedManyWithoutCreatorInput>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyUncheckedCreateNestedManyWithoutCrmMicsInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUncheckedCreateNestedManyWithoutCreatorInput>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordUncheckedCreateNestedManyWithoutCheckerInput>;
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
};

export type UserUncheckedCreateWithoutClientInput = {
  ClientCheckRecord?: InputMaybe<ClientCheckRecordUncheckedCreateNestedManyWithoutCheckerInput>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyUncheckedCreateNestedManyWithoutCrmMicsInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUncheckedCreateNestedManyWithoutCreatorInput>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordUncheckedCreateNestedManyWithoutCheckerInput>;
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
};

export type UserUncheckedCreateWithoutCrmsHoldingCompanyInput = {
  Client?: InputMaybe<ClientUncheckedCreateNestedManyWithoutCreatorInput>;
  ClientCheckRecord?: InputMaybe<ClientCheckRecordUncheckedCreateNestedManyWithoutCheckerInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUncheckedCreateNestedManyWithoutCreatorInput>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordUncheckedCreateNestedManyWithoutCheckerInput>;
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
};

export type UserUncheckedCreateWithoutHoldingCompanyCheckRecordInput = {
  Client?: InputMaybe<ClientUncheckedCreateNestedManyWithoutCreatorInput>;
  ClientCheckRecord?: InputMaybe<ClientCheckRecordUncheckedCreateNestedManyWithoutCheckerInput>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyUncheckedCreateNestedManyWithoutCrmMicsInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUncheckedCreateNestedManyWithoutCreatorInput>;
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
};

export type UserUncheckedCreateWithoutHoldingCompanyInput = {
  Client?: InputMaybe<ClientUncheckedCreateNestedManyWithoutCreatorInput>;
  ClientCheckRecord?: InputMaybe<ClientCheckRecordUncheckedCreateNestedManyWithoutCheckerInput>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyUncheckedCreateNestedManyWithoutCrmMicsInput>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordUncheckedCreateNestedManyWithoutCheckerInput>;
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
};

export type UserUncheckedUpdateInput = {
  Client?: InputMaybe<ClientUncheckedUpdateManyWithoutCreatorNestedInput>;
  ClientCheckRecord?: InputMaybe<ClientCheckRecordUncheckedUpdateManyWithoutCheckerNestedInput>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyUncheckedUpdateManyWithoutCrmMicsNestedInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUncheckedUpdateManyWithoutCreatorNestedInput>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordUncheckedUpdateManyWithoutCheckerNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUncheckedUpdateManyInput = {
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUncheckedUpdateManyWithoutCrmsHoldingCompanyInput = {
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUncheckedUpdateManyWithoutCrmsHoldingCompanyNestedInput = {
  connect?: InputMaybe<Array<UserWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<UserCreateOrConnectWithoutCrmsHoldingCompanyInput>>;
  create?: InputMaybe<Array<UserCreateWithoutCrmsHoldingCompanyInput>>;
  delete?: InputMaybe<Array<UserWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<UserScalarWhereInput>>;
  disconnect?: InputMaybe<Array<UserWhereUniqueInput>>;
  set?: InputMaybe<Array<UserWhereUniqueInput>>;
  update?: InputMaybe<Array<UserUpdateWithWhereUniqueWithoutCrmsHoldingCompanyInput>>;
  updateMany?: InputMaybe<Array<UserUpdateManyWithWhereWithoutCrmsHoldingCompanyInput>>;
  upsert?: InputMaybe<Array<UserUpsertWithWhereUniqueWithoutCrmsHoldingCompanyInput>>;
};

export type UserUncheckedUpdateWithoutClientCheckRecordInput = {
  Client?: InputMaybe<ClientUncheckedUpdateManyWithoutCreatorNestedInput>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyUncheckedUpdateManyWithoutCrmMicsNestedInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUncheckedUpdateManyWithoutCreatorNestedInput>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordUncheckedUpdateManyWithoutCheckerNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUncheckedUpdateWithoutClientInput = {
  ClientCheckRecord?: InputMaybe<ClientCheckRecordUncheckedUpdateManyWithoutCheckerNestedInput>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyUncheckedUpdateManyWithoutCrmMicsNestedInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUncheckedUpdateManyWithoutCreatorNestedInput>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordUncheckedUpdateManyWithoutCheckerNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUncheckedUpdateWithoutCrmsHoldingCompanyInput = {
  Client?: InputMaybe<ClientUncheckedUpdateManyWithoutCreatorNestedInput>;
  ClientCheckRecord?: InputMaybe<ClientCheckRecordUncheckedUpdateManyWithoutCheckerNestedInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUncheckedUpdateManyWithoutCreatorNestedInput>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordUncheckedUpdateManyWithoutCheckerNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUncheckedUpdateWithoutHoldingCompanyCheckRecordInput = {
  Client?: InputMaybe<ClientUncheckedUpdateManyWithoutCreatorNestedInput>;
  ClientCheckRecord?: InputMaybe<ClientCheckRecordUncheckedUpdateManyWithoutCheckerNestedInput>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyUncheckedUpdateManyWithoutCrmMicsNestedInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUncheckedUpdateManyWithoutCreatorNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUncheckedUpdateWithoutHoldingCompanyInput = {
  Client?: InputMaybe<ClientUncheckedUpdateManyWithoutCreatorNestedInput>;
  ClientCheckRecord?: InputMaybe<ClientCheckRecordUncheckedUpdateManyWithoutCheckerNestedInput>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyUncheckedUpdateManyWithoutCrmMicsNestedInput>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordUncheckedUpdateManyWithoutCheckerNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUpdateInput = {
  Client?: InputMaybe<ClientUpdateManyWithoutCreatorNestedInput>;
  ClientCheckRecord?: InputMaybe<ClientCheckRecordUpdateManyWithoutCheckerNestedInput>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyUpdateManyWithoutCrmMicsNestedInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUpdateManyWithoutCreatorNestedInput>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordUpdateManyWithoutCheckerNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUpdateManyMutationInput = {
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUpdateManyWithWhereWithoutCrmsHoldingCompanyInput = {
  data: UserUpdateManyMutationInput;
  where: UserScalarWhereInput;
};

export type UserUpdateManyWithoutCrmsHoldingCompanyNestedInput = {
  connect?: InputMaybe<Array<UserWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<UserCreateOrConnectWithoutCrmsHoldingCompanyInput>>;
  create?: InputMaybe<Array<UserCreateWithoutCrmsHoldingCompanyInput>>;
  delete?: InputMaybe<Array<UserWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<UserScalarWhereInput>>;
  disconnect?: InputMaybe<Array<UserWhereUniqueInput>>;
  set?: InputMaybe<Array<UserWhereUniqueInput>>;
  update?: InputMaybe<Array<UserUpdateWithWhereUniqueWithoutCrmsHoldingCompanyInput>>;
  updateMany?: InputMaybe<Array<UserUpdateManyWithWhereWithoutCrmsHoldingCompanyInput>>;
  upsert?: InputMaybe<Array<UserUpsertWithWhereUniqueWithoutCrmsHoldingCompanyInput>>;
};

export type UserUpdateOneRequiredWithoutClientCheckRecordNestedInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutClientCheckRecordInput>;
  create?: InputMaybe<UserCreateWithoutClientCheckRecordInput>;
  update?: InputMaybe<UserUpdateToOneWithWhereWithoutClientCheckRecordInput>;
  upsert?: InputMaybe<UserUpsertWithoutClientCheckRecordInput>;
};

export type UserUpdateOneRequiredWithoutClientNestedInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutClientInput>;
  create?: InputMaybe<UserCreateWithoutClientInput>;
  update?: InputMaybe<UserUpdateToOneWithWhereWithoutClientInput>;
  upsert?: InputMaybe<UserUpsertWithoutClientInput>;
};

export type UserUpdateOneRequiredWithoutHoldingCompanyCheckRecordNestedInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutHoldingCompanyCheckRecordInput>;
  create?: InputMaybe<UserCreateWithoutHoldingCompanyCheckRecordInput>;
  update?: InputMaybe<UserUpdateToOneWithWhereWithoutHoldingCompanyCheckRecordInput>;
  upsert?: InputMaybe<UserUpsertWithoutHoldingCompanyCheckRecordInput>;
};

export type UserUpdateOneRequiredWithoutHoldingCompanyNestedInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutHoldingCompanyInput>;
  create?: InputMaybe<UserCreateWithoutHoldingCompanyInput>;
  update?: InputMaybe<UserUpdateToOneWithWhereWithoutHoldingCompanyInput>;
  upsert?: InputMaybe<UserUpsertWithoutHoldingCompanyInput>;
};

export type UserUpdateToOneWithWhereWithoutClientCheckRecordInput = {
  data: UserUpdateWithoutClientCheckRecordInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserUpdateToOneWithWhereWithoutClientInput = {
  data: UserUpdateWithoutClientInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserUpdateToOneWithWhereWithoutHoldingCompanyCheckRecordInput = {
  data: UserUpdateWithoutHoldingCompanyCheckRecordInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserUpdateToOneWithWhereWithoutHoldingCompanyInput = {
  data: UserUpdateWithoutHoldingCompanyInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserUpdateWithWhereUniqueWithoutCrmsHoldingCompanyInput = {
  data: UserUpdateWithoutCrmsHoldingCompanyInput;
  where: UserWhereUniqueInput;
};

export type UserUpdateWithoutClientCheckRecordInput = {
  Client?: InputMaybe<ClientUpdateManyWithoutCreatorNestedInput>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyUpdateManyWithoutCrmMicsNestedInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUpdateManyWithoutCreatorNestedInput>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordUpdateManyWithoutCheckerNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUpdateWithoutClientInput = {
  ClientCheckRecord?: InputMaybe<ClientCheckRecordUpdateManyWithoutCheckerNestedInput>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyUpdateManyWithoutCrmMicsNestedInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUpdateManyWithoutCreatorNestedInput>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordUpdateManyWithoutCheckerNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUpdateWithoutCrmsHoldingCompanyInput = {
  Client?: InputMaybe<ClientUpdateManyWithoutCreatorNestedInput>;
  ClientCheckRecord?: InputMaybe<ClientCheckRecordUpdateManyWithoutCheckerNestedInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUpdateManyWithoutCreatorNestedInput>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordUpdateManyWithoutCheckerNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUpdateWithoutHoldingCompanyCheckRecordInput = {
  Client?: InputMaybe<ClientUpdateManyWithoutCreatorNestedInput>;
  ClientCheckRecord?: InputMaybe<ClientCheckRecordUpdateManyWithoutCheckerNestedInput>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyUpdateManyWithoutCrmMicsNestedInput>;
  HoldingCompany?: InputMaybe<HoldingCompanyUpdateManyWithoutCreatorNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUpdateWithoutHoldingCompanyInput = {
  Client?: InputMaybe<ClientUpdateManyWithoutCreatorNestedInput>;
  ClientCheckRecord?: InputMaybe<ClientCheckRecordUpdateManyWithoutCheckerNestedInput>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyUpdateManyWithoutCrmMicsNestedInput>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordUpdateManyWithoutCheckerNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUpsertWithWhereUniqueWithoutCrmsHoldingCompanyInput = {
  create: UserCreateWithoutCrmsHoldingCompanyInput;
  update: UserUpdateWithoutCrmsHoldingCompanyInput;
  where: UserWhereUniqueInput;
};

export type UserUpsertWithoutClientCheckRecordInput = {
  create: UserCreateWithoutClientCheckRecordInput;
  update: UserUpdateWithoutClientCheckRecordInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserUpsertWithoutClientInput = {
  create: UserCreateWithoutClientInput;
  update: UserUpdateWithoutClientInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserUpsertWithoutHoldingCompanyCheckRecordInput = {
  create: UserCreateWithoutHoldingCompanyCheckRecordInput;
  update: UserUpdateWithoutHoldingCompanyCheckRecordInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserUpsertWithoutHoldingCompanyInput = {
  create: UserCreateWithoutHoldingCompanyInput;
  update: UserUpdateWithoutHoldingCompanyInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserWhereInput = {
  AND?: InputMaybe<Array<UserWhereInput>>;
  Client?: InputMaybe<ClientListRelationFilter>;
  ClientCheckRecord?: InputMaybe<ClientCheckRecordListRelationFilter>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyListRelationFilter>;
  HoldingCompany?: InputMaybe<HoldingCompanyListRelationFilter>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordListRelationFilter>;
  NOT?: InputMaybe<Array<UserWhereInput>>;
  OR?: InputMaybe<Array<UserWhereInput>>;
  email?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  name?: InputMaybe<StringFilter>;
};

export type UserWhereUniqueInput = {
  AND?: InputMaybe<Array<UserWhereInput>>;
  Client?: InputMaybe<ClientListRelationFilter>;
  ClientCheckRecord?: InputMaybe<ClientCheckRecordListRelationFilter>;
  CrmsHoldingCompany?: InputMaybe<HoldingCompanyListRelationFilter>;
  HoldingCompany?: InputMaybe<HoldingCompanyListRelationFilter>;
  HoldingCompanyCheckRecord?: InputMaybe<HoldingCompanyCheckRecordListRelationFilter>;
  NOT?: InputMaybe<Array<UserWhereInput>>;
  OR?: InputMaybe<Array<UserWhereInput>>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<StringFilter>;
};

export type CompanyNameQueryVariables = Exact<{
  where: ClientWhereUniqueInput;
}>;

export type CompanyNameQuery = {
  findUniqueClient?: { name?: string | null; chineseName?: string | null } | null;
};

export type ClientsQueryVariables = Exact<{ [key: string]: never }>;

export type ClientsQuery = {
  findManyClient: Array<{
    auditor?: string | null;
    customerCode: string;
    chineseName?: string | null;
    name?: string | null;
    createdAt: string;
    createdBy: string;
    serviceLine: Array<ServiceLine>;
    postalAddress?: string | null;
    registeredAddress?: string | null;
    chinesePostalAddress?: string | null;
    chineseRegisteredAddress?: string | null;
    ClientIndustry?: { name: string; code: string } | null;
    ListedInfo: Array<{ code: string; stockExchange: string }>;
    HoldingCompany?: {
      code: string;
      chineseName?: string | null;
      type: HoldingCompanyType;
      name?: string | null;
      VipTier: HoldingCompanyVipTierType;
      createdAt: string;
      CrmMics: Array<{ email: string; name: string }>;
      ListedInfo: Array<{ code: string; stockExchange: string }>;
      HoldingCompanyIndustry?: { code: string; name: string } | null;
    } | null;
  }>;
};

export type ClientsForJobExportQueryVariables = Exact<{
  where?: InputMaybe<ClientWhereInput>;
}>;

export type ClientsForJobExportQuery = {
  findManyClient: Array<{
    id: string;
    customerCode: string;
    ClientIndustry?: { code: string } | null;
    HoldingCompany?: {
      code: string;
      chineseName?: string | null;
      name?: string | null;
      VipTier: HoldingCompanyVipTierType;
    } | null;
  }>;
};

export type IndustriesQueryVariables = Exact<{ [key: string]: never }>;

export type IndustriesQuery = { findManyIndustry: Array<{ code: string; name: string }> };

export type ContactsForCrmExportQueryVariables = Exact<{
  where?: InputMaybe<ContactWhereInput>;
}>;

export type ContactsForCrmExportQuery = {
  findManyContact: Array<{
    id: string;
    name?: string | null;
    chineseName?: string | null;
    title?: string | null;
    mobilePhone?: string | null;
    officePhone?: string | null;
    PersonalTitle?: PersonalTitleType | null;
    ContactPersonLocation: Array<LocationType>;
    gifting?: GiftingOptions | null;
    SeminarTargetAudience: Array<SeminarTargetAudienceType>;
    email?: string | null;
    ContactOf: Array<{
      id: string;
      customerCode: string;
      chineseName?: string | null;
      name?: string | null;
      HoldingCompany?: {
        id: string;
        code: string;
        chineseName?: string | null;
        name?: string | null;
        VipTier: HoldingCompanyVipTierType;
        HoldingCompanyIndustry?: { code: string; name: string } | null;
        CrmMics: Array<{ id: string; email: string; name: string }>;
      } | null;
    }>;
  }>;
};

export const CompanyNameDocument = gql`
  query CompanyName($where: ClientWhereUniqueInput!) {
    findUniqueClient(where: $where) {
      name
      chineseName
    }
  }
`;
export const ClientsDocument = gql`
  query Clients {
    findManyClient {
      auditor
      customerCode
      chineseName
      name
      createdAt
      createdBy
      serviceLine
      postalAddress
      registeredAddress
      chinesePostalAddress
      chineseRegisteredAddress
      ClientIndustry {
        name
        code
      }
      ListedInfo {
        code
        stockExchange
      }
      HoldingCompany {
        code
        chineseName
        type
        name
        VipTier
        createdAt
        CrmMics {
          email
          name
        }
        ListedInfo {
          code
          stockExchange
        }
        HoldingCompanyIndustry {
          code
          name
        }
      }
    }
  }
`;
export const ClientsForJobExportDocument = gql`
  query ClientsForJobExport($where: ClientWhereInput) {
    findManyClient(where: $where) {
      id
      customerCode
      ClientIndustry {
        code
      }
      HoldingCompany {
        code
        chineseName
        name
        VipTier
      }
    }
  }
`;
export const IndustriesDocument = gql`
  query Industries {
    findManyIndustry {
      code
      name
    }
  }
`;
export const ContactsForCrmExportDocument = gql`
  query ContactsForCrmExport($where: ContactWhereInput) {
    findManyContact(where: $where) {
      id
      name
      chineseName
      title
      mobilePhone
      officePhone
      PersonalTitle
      ContactPersonLocation
      gifting
      SeminarTargetAudience
      email
      ContactOf {
        id
        customerCode
        chineseName
        name
        HoldingCompany {
          id
          code
          chineseName
          name
          VipTier
          HoldingCompanyIndustry {
            code
            name
          }
          CrmMics {
            id
            email
            name
          }
        }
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
    CompanyName(
      variables: CompanyNameQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<CompanyNameQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<CompanyNameQuery>(CompanyNameDocument, variables, {
            ...requestHeaders,
            ...wrappedRequestHeaders,
          }),
        "CompanyName",
        "query",
        variables,
      );
    },
    Clients(
      variables?: ClientsQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<ClientsQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<ClientsQuery>(ClientsDocument, variables, {
            ...requestHeaders,
            ...wrappedRequestHeaders,
          }),
        "Clients",
        "query",
        variables,
      );
    },
    ClientsForJobExport(
      variables?: ClientsForJobExportQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<ClientsForJobExportQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<ClientsForJobExportQuery>(ClientsForJobExportDocument, variables, {
            ...requestHeaders,
            ...wrappedRequestHeaders,
          }),
        "ClientsForJobExport",
        "query",
        variables,
      );
    },
    Industries(
      variables?: IndustriesQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<IndustriesQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<IndustriesQuery>(IndustriesDocument, variables, {
            ...requestHeaders,
            ...wrappedRequestHeaders,
          }),
        "Industries",
        "query",
        variables,
      );
    },
    ContactsForCrmExport(
      variables?: ContactsForCrmExportQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<ContactsForCrmExportQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<ContactsForCrmExportQuery>(ContactsForCrmExportDocument, variables, {
            ...requestHeaders,
            ...wrappedRequestHeaders,
          }),
        "ContactsForCrmExport",
        "query",
        variables,
      );
    },
  };
}
export type Sdk = ReturnType<typeof getSdk>;
