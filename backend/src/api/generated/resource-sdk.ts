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
};

export type AggregateAvistaIndustry = {
  _avg?: Maybe<AvistaIndustryAvgAggregateOutputType>;
  _count?: Maybe<AvistaIndustryCountAggregateOutputType>;
  _max?: Maybe<AvistaIndustryMaxAggregateOutputType>;
  _min?: Maybe<AvistaIndustryMinAggregateOutputType>;
  _sum?: Maybe<AvistaIndustrySumAggregateOutputType>;
};

export type AggregateCompany = {
  _count?: Maybe<CompanyCountAggregateOutputType>;
  _max?: Maybe<CompanyMaxAggregateOutputType>;
  _min?: Maybe<CompanyMinAggregateOutputType>;
};

export type AggregateExchangeRate = {
  _avg?: Maybe<ExchangeRateAvgAggregateOutputType>;
  _count?: Maybe<ExchangeRateCountAggregateOutputType>;
  _max?: Maybe<ExchangeRateMaxAggregateOutputType>;
  _min?: Maybe<ExchangeRateMinAggregateOutputType>;
  _sum?: Maybe<ExchangeRateSumAggregateOutputType>;
};

export type AggregateNotification = {
  _count?: Maybe<NotificationCountAggregateOutputType>;
  _max?: Maybe<NotificationMaxAggregateOutputType>;
  _min?: Maybe<NotificationMinAggregateOutputType>;
};

export type AggregatePosition = {
  _avg?: Maybe<PositionAvgAggregateOutputType>;
  _count?: Maybe<PositionCountAggregateOutputType>;
  _max?: Maybe<PositionMaxAggregateOutputType>;
  _min?: Maybe<PositionMinAggregateOutputType>;
  _sum?: Maybe<PositionSumAggregateOutputType>;
};

export type AggregatePromotionHistory = {
  _count?: Maybe<PromotionHistoryCountAggregateOutputType>;
  _max?: Maybe<PromotionHistoryMaxAggregateOutputType>;
  _min?: Maybe<PromotionHistoryMinAggregateOutputType>;
};

export type AggregateScheduleNotification = {
  _count?: Maybe<ScheduleNotificationCountAggregateOutputType>;
  _max?: Maybe<ScheduleNotificationMaxAggregateOutputType>;
  _min?: Maybe<ScheduleNotificationMinAggregateOutputType>;
};

export type AggregateUser = {
  _avg?: Maybe<UserAvgAggregateOutputType>;
  _count?: Maybe<UserCountAggregateOutputType>;
  _max?: Maybe<UserMaxAggregateOutputType>;
  _min?: Maybe<UserMinAggregateOutputType>;
  _sum?: Maybe<UserSumAggregateOutputType>;
};

export type AvistaIndustry = {
  id: Scalars["String"]["output"];
  index: Scalars["Int"]["output"];
  name: Scalars["String"]["output"];
};

export type AvistaIndustryAvgAggregateOutputType = {
  index?: Maybe<Scalars["Float"]["output"]>;
};

export type AvistaIndustryAvgOrderByAggregateInput = {
  index?: InputMaybe<SortOrder>;
};

export type AvistaIndustryCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  index: Scalars["Int"]["output"];
  name: Scalars["Int"]["output"];
};

export type AvistaIndustryCountOrderByAggregateInput = {
  id?: InputMaybe<SortOrder>;
  index?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type AvistaIndustryCreateInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  index?: InputMaybe<Scalars["Int"]["input"]>;
  name: Scalars["String"]["input"];
};

export type AvistaIndustryCreateManyInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  index?: InputMaybe<Scalars["Int"]["input"]>;
  name: Scalars["String"]["input"];
};

export type AvistaIndustryGroupByOutputType = {
  _avg?: Maybe<AvistaIndustryAvgAggregateOutputType>;
  _count?: Maybe<AvistaIndustryCountAggregateOutputType>;
  _max?: Maybe<AvistaIndustryMaxAggregateOutputType>;
  _min?: Maybe<AvistaIndustryMinAggregateOutputType>;
  _sum?: Maybe<AvistaIndustrySumAggregateOutputType>;
  id: Scalars["String"]["output"];
  index: Scalars["Int"]["output"];
  name: Scalars["String"]["output"];
};

export type AvistaIndustryMaxAggregateOutputType = {
  id?: Maybe<Scalars["String"]["output"]>;
  index?: Maybe<Scalars["Int"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
};

export type AvistaIndustryMaxOrderByAggregateInput = {
  id?: InputMaybe<SortOrder>;
  index?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type AvistaIndustryMinAggregateOutputType = {
  id?: Maybe<Scalars["String"]["output"]>;
  index?: Maybe<Scalars["Int"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
};

export type AvistaIndustryMinOrderByAggregateInput = {
  id?: InputMaybe<SortOrder>;
  index?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type AvistaIndustryOrderByWithAggregationInput = {
  _avg?: InputMaybe<AvistaIndustryAvgOrderByAggregateInput>;
  _count?: InputMaybe<AvistaIndustryCountOrderByAggregateInput>;
  _max?: InputMaybe<AvistaIndustryMaxOrderByAggregateInput>;
  _min?: InputMaybe<AvistaIndustryMinOrderByAggregateInput>;
  _sum?: InputMaybe<AvistaIndustrySumOrderByAggregateInput>;
  id?: InputMaybe<SortOrder>;
  index?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type AvistaIndustryOrderByWithRelationInput = {
  id?: InputMaybe<SortOrder>;
  index?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export enum AvistaIndustryScalarFieldEnum {
  Id = "id",
  Index = "index",
  Name = "name",
}

export type AvistaIndustryScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<AvistaIndustryScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<AvistaIndustryScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<AvistaIndustryScalarWhereWithAggregatesInput>>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  index?: InputMaybe<IntWithAggregatesFilter>;
  name?: InputMaybe<StringWithAggregatesFilter>;
};

export type AvistaIndustrySumAggregateOutputType = {
  index?: Maybe<Scalars["Int"]["output"]>;
};

export type AvistaIndustrySumOrderByAggregateInput = {
  index?: InputMaybe<SortOrder>;
};

export type AvistaIndustryUncheckedCreateInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  index?: InputMaybe<Scalars["Int"]["input"]>;
  name: Scalars["String"]["input"];
};

export type AvistaIndustryUncheckedUpdateInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  index?: InputMaybe<IntFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type AvistaIndustryUncheckedUpdateManyInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  index?: InputMaybe<IntFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type AvistaIndustryUpdateInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  index?: InputMaybe<IntFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type AvistaIndustryUpdateManyMutationInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  index?: InputMaybe<IntFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type AvistaIndustryWhereInput = {
  AND?: InputMaybe<Array<AvistaIndustryWhereInput>>;
  NOT?: InputMaybe<Array<AvistaIndustryWhereInput>>;
  OR?: InputMaybe<Array<AvistaIndustryWhereInput>>;
  id?: InputMaybe<StringFilter>;
  index?: InputMaybe<IntFilter>;
  name?: InputMaybe<StringFilter>;
};

export type AvistaIndustryWhereUniqueInput = {
  AND?: InputMaybe<Array<AvistaIndustryWhereInput>>;
  NOT?: InputMaybe<Array<AvistaIndustryWhereInput>>;
  OR?: InputMaybe<Array<AvistaIndustryWhereInput>>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  index?: InputMaybe<IntFilter>;
  name?: InputMaybe<Scalars["String"]["input"]>;
};

export type BatchPayload = {
  count: Scalars["Int"]["output"];
};

export type Company = {
  Positions: Array<Position>;
  id: Scalars["String"]["output"];
  location: CompanyLocation;
  name: CompanyName;
  users: Array<User>;
};

export type CompanyPositionsArgs = {
  cursor?: InputMaybe<PositionWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<PositionScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<PositionOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<PositionWhereInput>;
};

export type CompanyUsersArgs = {
  cursor?: InputMaybe<UserWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<UserScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<UserOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<UserWhereInput>;
};

export type CompanyCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  location: Scalars["Int"]["output"];
  name: Scalars["Int"]["output"];
};

export type CompanyCountOrderByAggregateInput = {
  id?: InputMaybe<SortOrder>;
  location?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type CompanyCountOutputType = {
  Positions: Scalars["Int"]["output"];
  users: Scalars["Int"]["output"];
};

export type CompanyCreateInput = {
  Positions?: InputMaybe<PositionCreateNestedManyWithoutCompanyInput>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  location: CompanyLocation;
  name: CompanyName;
  users?: InputMaybe<UserCreateNestedManyWithoutCompanyInput>;
};

export type CompanyCreateManyInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  location: CompanyLocation;
  name: CompanyName;
};

export type CompanyCreateNestedOneWithoutPositionsInput = {
  connect?: InputMaybe<CompanyWhereUniqueInput>;
  connectOrCreate?: InputMaybe<CompanyCreateOrConnectWithoutPositionsInput>;
  create?: InputMaybe<CompanyCreateWithoutPositionsInput>;
};

export type CompanyCreateNestedOneWithoutUsersInput = {
  connect?: InputMaybe<CompanyWhereUniqueInput>;
  connectOrCreate?: InputMaybe<CompanyCreateOrConnectWithoutUsersInput>;
  create?: InputMaybe<CompanyCreateWithoutUsersInput>;
};

export type CompanyCreateOrConnectWithoutPositionsInput = {
  create: CompanyCreateWithoutPositionsInput;
  where: CompanyWhereUniqueInput;
};

export type CompanyCreateOrConnectWithoutUsersInput = {
  create: CompanyCreateWithoutUsersInput;
  where: CompanyWhereUniqueInput;
};

export type CompanyCreateWithoutPositionsInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  location: CompanyLocation;
  name: CompanyName;
  users?: InputMaybe<UserCreateNestedManyWithoutCompanyInput>;
};

export type CompanyCreateWithoutUsersInput = {
  Positions?: InputMaybe<PositionCreateNestedManyWithoutCompanyInput>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  location: CompanyLocation;
  name: CompanyName;
};

export type CompanyGroupByOutputType = {
  _count?: Maybe<CompanyCountAggregateOutputType>;
  _max?: Maybe<CompanyMaxAggregateOutputType>;
  _min?: Maybe<CompanyMinAggregateOutputType>;
  id: Scalars["String"]["output"];
  location: CompanyLocation;
  name: CompanyName;
};

export enum CompanyLocation {
  Beijing = "Beijing",
  Hangzhou = "Hangzhou",
  HongKong = "Hong_Kong",
  Shanghai = "Shanghai",
  Shenzhen = "Shenzhen",
}

export type CompanyMaxAggregateOutputType = {
  id?: Maybe<Scalars["String"]["output"]>;
  location?: Maybe<CompanyLocation>;
  name?: Maybe<CompanyName>;
};

export type CompanyMaxOrderByAggregateInput = {
  id?: InputMaybe<SortOrder>;
  location?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type CompanyMinAggregateOutputType = {
  id?: Maybe<Scalars["String"]["output"]>;
  location?: Maybe<CompanyLocation>;
  name?: Maybe<CompanyName>;
};

export type CompanyMinOrderByAggregateInput = {
  id?: InputMaybe<SortOrder>;
  location?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export enum CompanyName {
  AvaIntelligentPartnersLtd = "Ava_Intelligent_Partners_Ltd",
  AvistaAssetValuationBeijingCoLtd = "Avista_Asset_Valuation_Beijing_Co_Ltd",
  AvistaBusinessConsultingBeijingCoLtd = "Avista_Business_Consulting_Beijing_Co_Ltd",
  AvistaBusinessConsultingHangzhouCoLtd = "Avista_Business_Consulting_Hangzhou_Co_Ltd",
  AvistaBusinessConsultingShanghaiCoLtd = "Avista_Business_Consulting_Shanghai_Co_Ltd",
  AvistaBusinessConsultingShenzhenCoLtd = "Avista_Business_Consulting_Shenzhen_Co_Ltd",
  AvistaRiskAdvisoryLtd = "Avista_Risk_Advisory_Ltd",
  AvistaValuationAdvisoryLtd = "Avista_Valuation_Advisory_Ltd",
}

export type CompanyOrderByWithAggregationInput = {
  _count?: InputMaybe<CompanyCountOrderByAggregateInput>;
  _max?: InputMaybe<CompanyMaxOrderByAggregateInput>;
  _min?: InputMaybe<CompanyMinOrderByAggregateInput>;
  id?: InputMaybe<SortOrder>;
  location?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type CompanyOrderByWithRelationInput = {
  Positions?: InputMaybe<PositionOrderByRelationAggregateInput>;
  id?: InputMaybe<SortOrder>;
  location?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  users?: InputMaybe<UserOrderByRelationAggregateInput>;
};

export type CompanyRelationFilter = {
  is?: InputMaybe<CompanyWhereInput>;
  isNot?: InputMaybe<CompanyWhereInput>;
};

export enum CompanyScalarFieldEnum {
  Id = "id",
  Location = "location",
  Name = "name",
}

export type CompanyScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<CompanyScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<CompanyScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<CompanyScalarWhereWithAggregatesInput>>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  location?: InputMaybe<EnumCompanyLocationWithAggregatesFilter>;
  name?: InputMaybe<EnumCompanyNameWithAggregatesFilter>;
};

export type CompanyUncheckedCreateInput = {
  Positions?: InputMaybe<PositionUncheckedCreateNestedManyWithoutCompanyInput>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  location: CompanyLocation;
  name: CompanyName;
  users?: InputMaybe<UserUncheckedCreateNestedManyWithoutCompanyInput>;
};

export type CompanyUncheckedCreateWithoutPositionsInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  location: CompanyLocation;
  name: CompanyName;
  users?: InputMaybe<UserUncheckedCreateNestedManyWithoutCompanyInput>;
};

export type CompanyUncheckedCreateWithoutUsersInput = {
  Positions?: InputMaybe<PositionUncheckedCreateNestedManyWithoutCompanyInput>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  location: CompanyLocation;
  name: CompanyName;
};

export type CompanyUncheckedUpdateInput = {
  Positions?: InputMaybe<PositionUncheckedUpdateManyWithoutCompanyNestedInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  location?: InputMaybe<EnumCompanyLocationFieldUpdateOperationsInput>;
  name?: InputMaybe<EnumCompanyNameFieldUpdateOperationsInput>;
  users?: InputMaybe<UserUncheckedUpdateManyWithoutCompanyNestedInput>;
};

export type CompanyUncheckedUpdateManyInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  location?: InputMaybe<EnumCompanyLocationFieldUpdateOperationsInput>;
  name?: InputMaybe<EnumCompanyNameFieldUpdateOperationsInput>;
};

export type CompanyUncheckedUpdateWithoutPositionsInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  location?: InputMaybe<EnumCompanyLocationFieldUpdateOperationsInput>;
  name?: InputMaybe<EnumCompanyNameFieldUpdateOperationsInput>;
  users?: InputMaybe<UserUncheckedUpdateManyWithoutCompanyNestedInput>;
};

export type CompanyUncheckedUpdateWithoutUsersInput = {
  Positions?: InputMaybe<PositionUncheckedUpdateManyWithoutCompanyNestedInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  location?: InputMaybe<EnumCompanyLocationFieldUpdateOperationsInput>;
  name?: InputMaybe<EnumCompanyNameFieldUpdateOperationsInput>;
};

export type CompanyUpdateInput = {
  Positions?: InputMaybe<PositionUpdateManyWithoutCompanyNestedInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  location?: InputMaybe<EnumCompanyLocationFieldUpdateOperationsInput>;
  name?: InputMaybe<EnumCompanyNameFieldUpdateOperationsInput>;
  users?: InputMaybe<UserUpdateManyWithoutCompanyNestedInput>;
};

export type CompanyUpdateManyMutationInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  location?: InputMaybe<EnumCompanyLocationFieldUpdateOperationsInput>;
  name?: InputMaybe<EnumCompanyNameFieldUpdateOperationsInput>;
};

export type CompanyUpdateOneRequiredWithoutPositionsNestedInput = {
  connect?: InputMaybe<CompanyWhereUniqueInput>;
  connectOrCreate?: InputMaybe<CompanyCreateOrConnectWithoutPositionsInput>;
  create?: InputMaybe<CompanyCreateWithoutPositionsInput>;
  update?: InputMaybe<CompanyUpdateToOneWithWhereWithoutPositionsInput>;
  upsert?: InputMaybe<CompanyUpsertWithoutPositionsInput>;
};

export type CompanyUpdateOneRequiredWithoutUsersNestedInput = {
  connect?: InputMaybe<CompanyWhereUniqueInput>;
  connectOrCreate?: InputMaybe<CompanyCreateOrConnectWithoutUsersInput>;
  create?: InputMaybe<CompanyCreateWithoutUsersInput>;
  update?: InputMaybe<CompanyUpdateToOneWithWhereWithoutUsersInput>;
  upsert?: InputMaybe<CompanyUpsertWithoutUsersInput>;
};

export type CompanyUpdateToOneWithWhereWithoutPositionsInput = {
  data: CompanyUpdateWithoutPositionsInput;
  where?: InputMaybe<CompanyWhereInput>;
};

export type CompanyUpdateToOneWithWhereWithoutUsersInput = {
  data: CompanyUpdateWithoutUsersInput;
  where?: InputMaybe<CompanyWhereInput>;
};

export type CompanyUpdateWithoutPositionsInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  location?: InputMaybe<EnumCompanyLocationFieldUpdateOperationsInput>;
  name?: InputMaybe<EnumCompanyNameFieldUpdateOperationsInput>;
  users?: InputMaybe<UserUpdateManyWithoutCompanyNestedInput>;
};

export type CompanyUpdateWithoutUsersInput = {
  Positions?: InputMaybe<PositionUpdateManyWithoutCompanyNestedInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  location?: InputMaybe<EnumCompanyLocationFieldUpdateOperationsInput>;
  name?: InputMaybe<EnumCompanyNameFieldUpdateOperationsInput>;
};

export type CompanyUpsertWithoutPositionsInput = {
  create: CompanyCreateWithoutPositionsInput;
  update: CompanyUpdateWithoutPositionsInput;
  where?: InputMaybe<CompanyWhereInput>;
};

export type CompanyUpsertWithoutUsersInput = {
  create: CompanyCreateWithoutUsersInput;
  update: CompanyUpdateWithoutUsersInput;
  where?: InputMaybe<CompanyWhereInput>;
};

export type CompanyWhereInput = {
  AND?: InputMaybe<Array<CompanyWhereInput>>;
  NOT?: InputMaybe<Array<CompanyWhereInput>>;
  OR?: InputMaybe<Array<CompanyWhereInput>>;
  Positions?: InputMaybe<PositionListRelationFilter>;
  id?: InputMaybe<StringFilter>;
  location?: InputMaybe<EnumCompanyLocationFilter>;
  name?: InputMaybe<EnumCompanyNameFilter>;
  users?: InputMaybe<UserListRelationFilter>;
};

export type CompanyWhereUniqueInput = {
  AND?: InputMaybe<Array<CompanyWhereInput>>;
  NOT?: InputMaybe<Array<CompanyWhereInput>>;
  OR?: InputMaybe<Array<CompanyWhereInput>>;
  Positions?: InputMaybe<PositionListRelationFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  location?: InputMaybe<EnumCompanyLocationFilter>;
  name?: InputMaybe<CompanyName>;
  users?: InputMaybe<UserListRelationFilter>;
};

export enum ContractType {
  Contract = "Contract",
  Contractor = "Contractor",
  FixedTerm = "Fixed_Term",
  NonFixedTerm = "Non_Fixed_Term",
  PartTime = "Part_Time",
  Permanent = "Permanent",
}

export type CreateManyAvistaIndustryAndReturnOutputType = {
  id: Scalars["String"]["output"];
  index: Scalars["Int"]["output"];
  name: Scalars["String"]["output"];
};

export type CreateManyCompanyAndReturnOutputType = {
  id: Scalars["String"]["output"];
  location: CompanyLocation;
  name: CompanyName;
};

export type CreateManyExchangeRateAndReturnOutputType = {
  date: Scalars["DateTime"]["output"];
  foreignCurrency: Currency;
  id: Scalars["String"]["output"];
  localCurrency: Currency;
  rate: Scalars["Float"]["output"];
};

export type CreateManyNotificationAndReturnOutputType = {
  content: Scalars["String"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  email: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  status: NotificationStatus;
  title: Scalars["String"]["output"];
  type: NotificationType;
  updatedAt: Scalars["DateTime"]["output"];
};

export type CreateManyPositionAndReturnOutputType = {
  Company: Company;
  companyId: Scalars["String"]["output"];
  department: Department;
  entitledAnnualLeave: Scalars["Float"]["output"];
  hourlyRate: Scalars["Int"]["output"];
  id: Scalars["String"]["output"];
  jobFunction: Scalars["String"]["output"];
  level: Scalars["Int"]["output"];
  name: Scalars["String"]["output"];
};

export type CreateManyPromotionHistoryAndReturnOutputType = {
  User: User;
  id: Scalars["String"]["output"];
  newPosition: Scalars["String"]["output"];
  oldPosition: Scalars["String"]["output"];
  promotionDate: Scalars["DateTime"]["output"];
  userId: Scalars["String"]["output"];
};

export type CreateManyScheduleNotificationAndReturnOutputType = {
  content: Scalars["String"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  emails?: Maybe<Array<Scalars["String"]["output"]>>;
  id: Scalars["String"]["output"];
  refId: Scalars["String"]["output"];
  scheduleDate: Scalars["DateTime"]["output"];
  title: Scalars["String"]["output"];
};

export type CreateManyUserAndReturnOutputType = {
  Company: Company;
  annualLeaveAdjustment: Scalars["Float"]["output"];
  code: Scalars["String"]["output"];
  commencementDate: Scalars["DateTime"]["output"];
  companyId: Scalars["String"]["output"];
  contractType: ContractType;
  departments?: Maybe<Array<Department>>;
  email: Scalars["String"]["output"];
  employmentStatus: EmploymentStatus;
  id: Scalars["String"]["output"];
  lastEmploymentDate?: Maybe<Scalars["DateTime"]["output"]>;
  name: Scalars["String"]["output"];
  workingLocation: WorkingLocation;
};

export type CreateNotificationArgs = {
  content: Scalars["String"]["input"];
  emails: Array<Scalars["String"]["input"]>;
  status?: InputMaybe<NotificationStatus>;
  title: Scalars["String"]["input"];
  type: NotificationType;
};

export type CreateNotificationByRolesArgs = {
  content: Scalars["String"]["input"];
  leaderRoles?: InputMaybe<Array<LeaderRole>>;
  status?: InputMaybe<NotificationStatus>;
  teamRoles?: InputMaybe<Array<TeamRole>>;
  title: Scalars["String"]["input"];
  type: NotificationType;
};

export enum Currency {
  Aud = "AUD",
  Cad = "CAD",
  Chf = "CHF",
  Cny = "CNY",
  Eur = "EUR",
  Gbp = "GBP",
  Hkd = "HKD",
  Idr = "IDR",
  Inr = "INR",
  Jpy = "JPY",
  Krw = "KRW",
  Nzd = "NZD",
  Rub = "RUB",
  Sek = "SEK",
  Sgd = "SGD",
  Thb = "THB",
  Twd = "TWD",
  Usd = "USD",
  Zwl = "ZWL",
}

export type CustomCreateUserInput = {
  annualLeaveAdjustment: Scalars["Float"]["input"];
  code: Scalars["String"]["input"];
  commencementDate: Scalars["DateTime"]["input"];
  company: CompanyWhereUniqueInput;
  contractType: ContractType;
  departments: Array<Department>;
  email: Scalars["String"]["input"];
  employmentStatus: EmploymentStatus;
  leaderRoles: Array<LeaderRole>;
  name: Scalars["String"]["input"];
  positions: Array<PositionWhereUniqueInput>;
  teamRoles: Array<TeamRole>;
  workingLocation: WorkingLocation;
};

export type CustomUpdateUserInput = {
  annualLeaveAdjustment?: InputMaybe<Scalars["Float"]["input"]>;
  code?: InputMaybe<Scalars["String"]["input"]>;
  commencementDate?: InputMaybe<Scalars["DateTime"]["input"]>;
  company?: InputMaybe<CompanyWhereUniqueInput>;
  contractType?: InputMaybe<ContractType>;
  departmentAndPosition?: InputMaybe<Array<DepartmentAndPosition>>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  employmentStatus?: InputMaybe<EmploymentStatus>;
  lastEmploymentDate?: InputMaybe<Scalars["DateTime"]["input"]>;
  leaderRoles?: InputMaybe<Array<LeaderRole>>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  teamRoles?: InputMaybe<Array<TeamRole>>;
  workingLocation?: InputMaybe<WorkingLocation>;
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

export enum Department {
  Accounting = "Accounting",
  Administration = "Administration",
  BusinessValuation = "Business_Valuation",
  CertifiedPublicValuer = "Certified_Public_Valuer",
  FixedAsset = "Fixed_Asset",
  HumanResources = "Human_Resources",
  InformationTechnology = "Information_Technology",
  ManagingDirector = "Managing_Director",
  Marketing = "Marketing",
  Research = "Research",
  RiskAdvisory = "Risk_Advisory",
  RiskAdvisoryEnvironmental = "Risk_Advisory_Environmental",
}

export type DepartmentAndPosition = {
  department: Department;
  position: PositionWhereUniqueInput;
};

export enum EmploymentStatus {
  Active = "Active",
  Terminated = "Terminated",
  UnderProbation = "Under_Probation",
}

export type EnumCompanyLocationFieldUpdateOperationsInput = {
  set?: InputMaybe<CompanyLocation>;
};

export type EnumCompanyLocationFilter = {
  equals?: InputMaybe<CompanyLocation>;
  in?: InputMaybe<Array<CompanyLocation>>;
  not?: InputMaybe<NestedEnumCompanyLocationFilter>;
  notIn?: InputMaybe<Array<CompanyLocation>>;
};

export type EnumCompanyLocationWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumCompanyLocationFilter>;
  _min?: InputMaybe<NestedEnumCompanyLocationFilter>;
  equals?: InputMaybe<CompanyLocation>;
  in?: InputMaybe<Array<CompanyLocation>>;
  not?: InputMaybe<NestedEnumCompanyLocationWithAggregatesFilter>;
  notIn?: InputMaybe<Array<CompanyLocation>>;
};

export type EnumCompanyNameFieldUpdateOperationsInput = {
  set?: InputMaybe<CompanyName>;
};

export type EnumCompanyNameFilter = {
  equals?: InputMaybe<CompanyName>;
  in?: InputMaybe<Array<CompanyName>>;
  not?: InputMaybe<NestedEnumCompanyNameFilter>;
  notIn?: InputMaybe<Array<CompanyName>>;
};

export type EnumCompanyNameWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumCompanyNameFilter>;
  _min?: InputMaybe<NestedEnumCompanyNameFilter>;
  equals?: InputMaybe<CompanyName>;
  in?: InputMaybe<Array<CompanyName>>;
  not?: InputMaybe<NestedEnumCompanyNameWithAggregatesFilter>;
  notIn?: InputMaybe<Array<CompanyName>>;
};

export type EnumContractTypeFieldUpdateOperationsInput = {
  set?: InputMaybe<ContractType>;
};

export type EnumContractTypeFilter = {
  equals?: InputMaybe<ContractType>;
  in?: InputMaybe<Array<ContractType>>;
  not?: InputMaybe<NestedEnumContractTypeFilter>;
  notIn?: InputMaybe<Array<ContractType>>;
};

export type EnumContractTypeWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumContractTypeFilter>;
  _min?: InputMaybe<NestedEnumContractTypeFilter>;
  equals?: InputMaybe<ContractType>;
  in?: InputMaybe<Array<ContractType>>;
  not?: InputMaybe<NestedEnumContractTypeWithAggregatesFilter>;
  notIn?: InputMaybe<Array<ContractType>>;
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

export type EnumDepartmentFieldUpdateOperationsInput = {
  set?: InputMaybe<Department>;
};

export type EnumDepartmentFilter = {
  equals?: InputMaybe<Department>;
  in?: InputMaybe<Array<Department>>;
  not?: InputMaybe<NestedEnumDepartmentFilter>;
  notIn?: InputMaybe<Array<Department>>;
};

export type EnumDepartmentNullableListFilter = {
  equals?: InputMaybe<Array<Department>>;
  has?: InputMaybe<Department>;
  hasEvery?: InputMaybe<Array<Department>>;
  hasSome?: InputMaybe<Array<Department>>;
  isEmpty?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type EnumDepartmentWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumDepartmentFilter>;
  _min?: InputMaybe<NestedEnumDepartmentFilter>;
  equals?: InputMaybe<Department>;
  in?: InputMaybe<Array<Department>>;
  not?: InputMaybe<NestedEnumDepartmentWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Department>>;
};

export type EnumEmploymentStatusFieldUpdateOperationsInput = {
  set?: InputMaybe<EmploymentStatus>;
};

export type EnumEmploymentStatusFilter = {
  equals?: InputMaybe<EmploymentStatus>;
  in?: InputMaybe<Array<EmploymentStatus>>;
  not?: InputMaybe<NestedEnumEmploymentStatusFilter>;
  notIn?: InputMaybe<Array<EmploymentStatus>>;
};

export type EnumEmploymentStatusWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumEmploymentStatusFilter>;
  _min?: InputMaybe<NestedEnumEmploymentStatusFilter>;
  equals?: InputMaybe<EmploymentStatus>;
  in?: InputMaybe<Array<EmploymentStatus>>;
  not?: InputMaybe<NestedEnumEmploymentStatusWithAggregatesFilter>;
  notIn?: InputMaybe<Array<EmploymentStatus>>;
};

export type EnumNotificationStatusFieldUpdateOperationsInput = {
  set?: InputMaybe<NotificationStatus>;
};

export type EnumNotificationStatusFilter = {
  equals?: InputMaybe<NotificationStatus>;
  in?: InputMaybe<Array<NotificationStatus>>;
  not?: InputMaybe<NestedEnumNotificationStatusFilter>;
  notIn?: InputMaybe<Array<NotificationStatus>>;
};

export type EnumNotificationStatusWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumNotificationStatusFilter>;
  _min?: InputMaybe<NestedEnumNotificationStatusFilter>;
  equals?: InputMaybe<NotificationStatus>;
  in?: InputMaybe<Array<NotificationStatus>>;
  not?: InputMaybe<NestedEnumNotificationStatusWithAggregatesFilter>;
  notIn?: InputMaybe<Array<NotificationStatus>>;
};

export type EnumNotificationTypeFieldUpdateOperationsInput = {
  set?: InputMaybe<NotificationType>;
};

export type EnumNotificationTypeFilter = {
  equals?: InputMaybe<NotificationType>;
  in?: InputMaybe<Array<NotificationType>>;
  not?: InputMaybe<NestedEnumNotificationTypeFilter>;
  notIn?: InputMaybe<Array<NotificationType>>;
};

export type EnumNotificationTypeWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumNotificationTypeFilter>;
  _min?: InputMaybe<NestedEnumNotificationTypeFilter>;
  equals?: InputMaybe<NotificationType>;
  in?: InputMaybe<Array<NotificationType>>;
  not?: InputMaybe<NestedEnumNotificationTypeWithAggregatesFilter>;
  notIn?: InputMaybe<Array<NotificationType>>;
};

export type EnumWorkingLocationFieldUpdateOperationsInput = {
  set?: InputMaybe<WorkingLocation>;
};

export type EnumWorkingLocationFilter = {
  equals?: InputMaybe<WorkingLocation>;
  in?: InputMaybe<Array<WorkingLocation>>;
  not?: InputMaybe<NestedEnumWorkingLocationFilter>;
  notIn?: InputMaybe<Array<WorkingLocation>>;
};

export type EnumWorkingLocationWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumWorkingLocationFilter>;
  _min?: InputMaybe<NestedEnumWorkingLocationFilter>;
  equals?: InputMaybe<WorkingLocation>;
  in?: InputMaybe<Array<WorkingLocation>>;
  not?: InputMaybe<NestedEnumWorkingLocationWithAggregatesFilter>;
  notIn?: InputMaybe<Array<WorkingLocation>>;
};

export type ExchangeRate = {
  date: Scalars["DateTime"]["output"];
  foreignCurrency: Currency;
  id: Scalars["String"]["output"];
  localCurrency: Currency;
  rate: Scalars["Float"]["output"];
};

export type ExchangeRateAvgAggregateOutputType = {
  rate?: Maybe<Scalars["Float"]["output"]>;
};

export type ExchangeRateAvgOrderByAggregateInput = {
  rate?: InputMaybe<SortOrder>;
};

export type ExchangeRateCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  date: Scalars["Int"]["output"];
  foreignCurrency: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  localCurrency: Scalars["Int"]["output"];
  rate: Scalars["Int"]["output"];
};

export type ExchangeRateCountOrderByAggregateInput = {
  date?: InputMaybe<SortOrder>;
  foreignCurrency?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  localCurrency?: InputMaybe<SortOrder>;
  rate?: InputMaybe<SortOrder>;
};

export type ExchangeRateCreateInput = {
  date: Scalars["DateTime"]["input"];
  foreignCurrency: Currency;
  id?: InputMaybe<Scalars["String"]["input"]>;
  localCurrency: Currency;
  rate: Scalars["Float"]["input"];
};

export type ExchangeRateCreateManyInput = {
  date: Scalars["DateTime"]["input"];
  foreignCurrency: Currency;
  id?: InputMaybe<Scalars["String"]["input"]>;
  localCurrency: Currency;
  rate: Scalars["Float"]["input"];
};

export type ExchangeRateGroupByOutputType = {
  _avg?: Maybe<ExchangeRateAvgAggregateOutputType>;
  _count?: Maybe<ExchangeRateCountAggregateOutputType>;
  _max?: Maybe<ExchangeRateMaxAggregateOutputType>;
  _min?: Maybe<ExchangeRateMinAggregateOutputType>;
  _sum?: Maybe<ExchangeRateSumAggregateOutputType>;
  date: Scalars["DateTime"]["output"];
  foreignCurrency: Currency;
  id: Scalars["String"]["output"];
  localCurrency: Currency;
  rate: Scalars["Float"]["output"];
};

export type ExchangeRateMaxAggregateOutputType = {
  date?: Maybe<Scalars["DateTime"]["output"]>;
  foreignCurrency?: Maybe<Currency>;
  id?: Maybe<Scalars["String"]["output"]>;
  localCurrency?: Maybe<Currency>;
  rate?: Maybe<Scalars["Float"]["output"]>;
};

export type ExchangeRateMaxOrderByAggregateInput = {
  date?: InputMaybe<SortOrder>;
  foreignCurrency?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  localCurrency?: InputMaybe<SortOrder>;
  rate?: InputMaybe<SortOrder>;
};

export type ExchangeRateMinAggregateOutputType = {
  date?: Maybe<Scalars["DateTime"]["output"]>;
  foreignCurrency?: Maybe<Currency>;
  id?: Maybe<Scalars["String"]["output"]>;
  localCurrency?: Maybe<Currency>;
  rate?: Maybe<Scalars["Float"]["output"]>;
};

export type ExchangeRateMinOrderByAggregateInput = {
  date?: InputMaybe<SortOrder>;
  foreignCurrency?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  localCurrency?: InputMaybe<SortOrder>;
  rate?: InputMaybe<SortOrder>;
};

export type ExchangeRateOrderByWithAggregationInput = {
  _avg?: InputMaybe<ExchangeRateAvgOrderByAggregateInput>;
  _count?: InputMaybe<ExchangeRateCountOrderByAggregateInput>;
  _max?: InputMaybe<ExchangeRateMaxOrderByAggregateInput>;
  _min?: InputMaybe<ExchangeRateMinOrderByAggregateInput>;
  _sum?: InputMaybe<ExchangeRateSumOrderByAggregateInput>;
  date?: InputMaybe<SortOrder>;
  foreignCurrency?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  localCurrency?: InputMaybe<SortOrder>;
  rate?: InputMaybe<SortOrder>;
};

export type ExchangeRateOrderByWithRelationInput = {
  date?: InputMaybe<SortOrder>;
  foreignCurrency?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  localCurrency?: InputMaybe<SortOrder>;
  rate?: InputMaybe<SortOrder>;
};

export enum ExchangeRateScalarFieldEnum {
  Date = "date",
  ForeignCurrency = "foreignCurrency",
  Id = "id",
  LocalCurrency = "localCurrency",
  Rate = "rate",
}

export type ExchangeRateScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<ExchangeRateScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<ExchangeRateScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<ExchangeRateScalarWhereWithAggregatesInput>>;
  date?: InputMaybe<DateTimeWithAggregatesFilter>;
  foreignCurrency?: InputMaybe<EnumCurrencyWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  localCurrency?: InputMaybe<EnumCurrencyWithAggregatesFilter>;
  rate?: InputMaybe<FloatWithAggregatesFilter>;
};

export type ExchangeRateSumAggregateOutputType = {
  rate?: Maybe<Scalars["Float"]["output"]>;
};

export type ExchangeRateSumOrderByAggregateInput = {
  rate?: InputMaybe<SortOrder>;
};

export type ExchangeRateUncheckedCreateInput = {
  date: Scalars["DateTime"]["input"];
  foreignCurrency: Currency;
  id?: InputMaybe<Scalars["String"]["input"]>;
  localCurrency: Currency;
  rate: Scalars["Float"]["input"];
};

export type ExchangeRateUncheckedUpdateInput = {
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  foreignCurrency?: InputMaybe<EnumCurrencyFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  localCurrency?: InputMaybe<EnumCurrencyFieldUpdateOperationsInput>;
  rate?: InputMaybe<FloatFieldUpdateOperationsInput>;
};

export type ExchangeRateUncheckedUpdateManyInput = {
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  foreignCurrency?: InputMaybe<EnumCurrencyFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  localCurrency?: InputMaybe<EnumCurrencyFieldUpdateOperationsInput>;
  rate?: InputMaybe<FloatFieldUpdateOperationsInput>;
};

export type ExchangeRateUpdateInput = {
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  foreignCurrency?: InputMaybe<EnumCurrencyFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  localCurrency?: InputMaybe<EnumCurrencyFieldUpdateOperationsInput>;
  rate?: InputMaybe<FloatFieldUpdateOperationsInput>;
};

export type ExchangeRateUpdateManyMutationInput = {
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  foreignCurrency?: InputMaybe<EnumCurrencyFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  localCurrency?: InputMaybe<EnumCurrencyFieldUpdateOperationsInput>;
  rate?: InputMaybe<FloatFieldUpdateOperationsInput>;
};

export type ExchangeRateWhereInput = {
  AND?: InputMaybe<Array<ExchangeRateWhereInput>>;
  NOT?: InputMaybe<Array<ExchangeRateWhereInput>>;
  OR?: InputMaybe<Array<ExchangeRateWhereInput>>;
  date?: InputMaybe<DateTimeFilter>;
  foreignCurrency?: InputMaybe<EnumCurrencyFilter>;
  id?: InputMaybe<StringFilter>;
  localCurrency?: InputMaybe<EnumCurrencyFilter>;
  rate?: InputMaybe<FloatFilter>;
};

export type ExchangeRateWhereUniqueInput = {
  AND?: InputMaybe<Array<ExchangeRateWhereInput>>;
  NOT?: InputMaybe<Array<ExchangeRateWhereInput>>;
  OR?: InputMaybe<Array<ExchangeRateWhereInput>>;
  date?: InputMaybe<DateTimeFilter>;
  foreignCurrency?: InputMaybe<EnumCurrencyFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  localCurrency?: InputMaybe<EnumCurrencyFilter>;
  rate?: InputMaybe<FloatFilter>;
};

export type FilterInput = {
  id: Scalars["String"]["input"];
  value: Array<InputMaybe<Scalars["String"]["input"]>>;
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

export enum GroupRole {
  Accounting = "Accounting",
  Administration = "Administration",
  BeijingOffice = "Beijing_Office",
  BusinessValuation = "Business_Valuation",
  CertifiedPublicValuer = "Certified_Public_Valuer",
  FixedAsset = "Fixed_Asset",
  HangzhouOffice = "Hangzhou_Office",
  HongKongOffice = "Hong_Kong_Office",
  HumanResources = "Human_Resources",
  InformationTechnology = "Information_Technology",
  Marketing = "Marketing",
  Research = "Research",
  RiskAdvisory = "Risk_Advisory",
  ShanghaiOffice = "Shanghai_Office",
  ShenzhenOffice = "Shenzhen_Office",
}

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

export enum LeaderRole {
  AccountingLeader = "Accounting_Leader",
  AdministrationLeader = "Administration_Leader",
  BeijingAccountingLeader = "Beijing_Accounting_Leader",
  BeijingAdministrationLeader = "Beijing_Administration_Leader",
  BeijingBusinessValuationLeader = "Beijing_Business_Valuation_Leader",
  BeijingCertifiedPublicValuerLeader = "Beijing_Certified_Public_Valuer_Leader",
  BeijingFixedAssetLeader = "Beijing_Fixed_Asset_Leader",
  BeijingHumanResourcesLeader = "Beijing_Human_Resources_Leader",
  BeijingInformationTechnologyLeader = "Beijing_Information_Technology_Leader",
  BeijingMarketingLeader = "Beijing_Marketing_Leader",
  BeijingResearchLeader = "Beijing_Research_Leader",
  BeijingRiskAdvisoryLeader = "Beijing_Risk_Advisory_Leader",
  BusinessValuationLeader = "Business_Valuation_Leader",
  CertifiedPublicValuerLeader = "Certified_Public_Valuer_Leader",
  FixedAssetLeader = "Fixed_Asset_Leader",
  HangzhouAccountingLeader = "Hangzhou_Accounting_Leader",
  HangzhouAdministrationLeader = "Hangzhou_Administration_Leader",
  HangzhouBusinessValuationLeader = "Hangzhou_Business_Valuation_Leader",
  HangzhouCertifiedPublicValuerLeader = "Hangzhou_Certified_Public_Valuer_Leader",
  HangzhouFixedAssetLeader = "Hangzhou_Fixed_Asset_Leader",
  HangzhouHumanResourcesLeader = "Hangzhou_Human_Resources_Leader",
  HangzhouInformationTechnologyLeader = "Hangzhou_Information_Technology_Leader",
  HangzhouMarketingLeader = "Hangzhou_Marketing_Leader",
  HangzhouResearchLeader = "Hangzhou_Research_Leader",
  HangzhouRiskAdvisoryLeader = "Hangzhou_Risk_Advisory_Leader",
  HongKongAccountingLeader = "Hong_Kong_Accounting_Leader",
  HongKongAdministrationLeader = "Hong_Kong_Administration_Leader",
  HongKongBusinessValuationLeader = "Hong_Kong_Business_Valuation_Leader",
  HongKongCertifiedPublicValuerLeader = "Hong_Kong_Certified_Public_Valuer_Leader",
  HongKongFixedAssetLeader = "Hong_Kong_Fixed_Asset_Leader",
  HongKongHumanResourcesLeader = "Hong_Kong_Human_Resources_Leader",
  HongKongInformationTechnologyLeader = "Hong_Kong_Information_Technology_Leader",
  HongKongMarketingLeader = "Hong_Kong_Marketing_Leader",
  HongKongResearchLeader = "Hong_Kong_Research_Leader",
  HongKongRiskAdvisoryLeader = "Hong_Kong_Risk_Advisory_Leader",
  HumanResourcesLeader = "Human_Resources_Leader",
  InformationTechnologyLeader = "Information_Technology_Leader",
  ManagingDirectorLeader = "Managing_Director_Leader",
  MarketingLeader = "Marketing_Leader",
  ResearchLeader = "Research_Leader",
  RiskAdvisoryLeader = "Risk_Advisory_Leader",
  ShanghaiAccountingLeader = "Shanghai_Accounting_Leader",
  ShanghaiAdministrationLeader = "Shanghai_Administration_Leader",
  ShanghaiBusinessValuationLeader = "Shanghai_Business_Valuation_Leader",
  ShanghaiCertifiedPublicValuerLeader = "Shanghai_Certified_Public_Valuer_Leader",
  ShanghaiFixedAssetLeader = "Shanghai_Fixed_Asset_Leader",
  ShanghaiHumanResourcesLeader = "Shanghai_Human_Resources_Leader",
  ShanghaiInformationTechnologyLeader = "Shanghai_Information_Technology_Leader",
  ShanghaiMarketingLeader = "Shanghai_Marketing_Leader",
  ShanghaiResearchLeader = "Shanghai_Research_Leader",
  ShanghaiRiskAdvisoryLeader = "Shanghai_Risk_Advisory_Leader",
  ShenzhenAccountingLeader = "Shenzhen_Accounting_Leader",
  ShenzhenAdministrationLeader = "Shenzhen_Administration_Leader",
  ShenzhenBusinessValuationLeader = "Shenzhen_Business_Valuation_Leader",
  ShenzhenCertifiedPublicValuerLeader = "Shenzhen_Certified_Public_Valuer_Leader",
  ShenzhenFixedAssetLeader = "Shenzhen_Fixed_Asset_Leader",
  ShenzhenHumanResourcesLeader = "Shenzhen_Human_Resources_Leader",
  ShenzhenInformationTechnologyLeader = "Shenzhen_Information_Technology_Leader",
  ShenzhenMarketingLeader = "Shenzhen_Marketing_Leader",
  ShenzhenResearchLeader = "Shenzhen_Research_Leader",
  ShenzhenRiskAdvisoryLeader = "Shenzhen_Risk_Advisory_Leader",
}

export type LeaderUserEntity = {
  leaderRole?: Maybe<LeaderRole>;
  leaderUsers: Array<User>;
  teamRole: TeamRole;
};

export type Mutation = {
  addUserLeaderRoles?: Maybe<Scalars["Boolean"]["output"]>;
  addUserTeamRoles?: Maybe<Scalars["Boolean"]["output"]>;
  changeNotificationStatus?: Maybe<BatchPayload>;
  clearNotification?: Maybe<BatchPayload>;
  createNotification?: Maybe<Scalars["Boolean"]["output"]>;
  createNotificationAndReturnResult?: Maybe<Array<Maybe<Notification>>>;
  createNotificationByRoles?: Maybe<Array<Maybe<Notification>>>;
  createOneAvistaIndustry: AvistaIndustry;
  createOneCompany: Company;
  createOneExchangeRate: ExchangeRate;
  createOneNotification: Notification;
  createOnePosition: Position;
  createOnePromotionHistory: PromotionHistory;
  createOneScheduleNotification: ScheduleNotification;
  createOneUser: User;
  customCreateOneUser?: Maybe<User>;
  customUpdateOneUser?: Maybe<User>;
  deleteManyAvistaIndustry?: Maybe<BatchPayload>;
  deleteManyCompany?: Maybe<BatchPayload>;
  deleteManyExchangeRate?: Maybe<BatchPayload>;
  deleteManyNotification?: Maybe<BatchPayload>;
  deleteManyPosition?: Maybe<BatchPayload>;
  deleteManyPromotionHistory?: Maybe<BatchPayload>;
  deleteManyScheduleNotification?: Maybe<BatchPayload>;
  deleteManyUser?: Maybe<BatchPayload>;
  deleteOneAvistaIndustry?: Maybe<AvistaIndustry>;
  deleteOneCompany?: Maybe<Company>;
  deleteOneExchangeRate?: Maybe<ExchangeRate>;
  deleteOneNotification?: Maybe<Notification>;
  deleteOnePosition?: Maybe<Position>;
  deleteOnePromotionHistory?: Maybe<PromotionHistory>;
  deleteOneScheduleNotification?: Maybe<ScheduleNotification>;
  deleteOneUser?: Maybe<User>;
  removeUser?: Maybe<Scalars["Boolean"]["output"]>;
  removeUserLeaderRoles?: Maybe<Scalars["Boolean"]["output"]>;
  removeUserTeamRoles?: Maybe<Scalars["Boolean"]["output"]>;
  updateManyAvistaIndustry?: Maybe<BatchPayload>;
  updateManyCompany?: Maybe<BatchPayload>;
  updateManyExchangeRate?: Maybe<BatchPayload>;
  updateManyNotification?: Maybe<BatchPayload>;
  updateManyPosition?: Maybe<BatchPayload>;
  updateManyPromotionHistory?: Maybe<BatchPayload>;
  updateManyScheduleNotification?: Maybe<BatchPayload>;
  updateManyUser?: Maybe<BatchPayload>;
  updateOneAvistaIndustry: AvistaIndustry;
  updateOneCompany: Company;
  updateOneExchangeRate: ExchangeRate;
  updateOneNotification: Notification;
  updateOnePosition: Position;
  updateOnePromotionHistory: PromotionHistory;
  updateOneScheduleNotification: ScheduleNotification;
  updateOneUser: User;
  upsertOneAvistaIndustry?: Maybe<AvistaIndustry>;
  upsertOneCompany?: Maybe<Company>;
  upsertOneExchangeRate?: Maybe<ExchangeRate>;
  upsertOneNotification?: Maybe<Notification>;
  upsertOnePosition?: Maybe<Position>;
  upsertOnePromotionHistory?: Maybe<PromotionHistory>;
  upsertOneScheduleNotification?: Maybe<ScheduleNotification>;
  upsertOneUser?: Maybe<User>;
};

export type MutationAddUserLeaderRolesArgs = {
  email: Scalars["String"]["input"];
  roles?: InputMaybe<Array<LeaderRole>>;
};

export type MutationAddUserTeamRolesArgs = {
  email: Scalars["String"]["input"];
  roles?: InputMaybe<Array<TeamRole>>;
};

export type MutationChangeNotificationStatusArgs = {
  ids: Array<InputMaybe<Scalars["String"]["input"]>>;
  status: NotificationStatus;
};

export type MutationClearNotificationArgs = {
  id: Array<InputMaybe<Scalars["String"]["input"]>>;
};

export type MutationCreateNotificationArgs = {
  createNotificationArgs: CreateNotificationArgs;
};

export type MutationCreateNotificationAndReturnResultArgs = {
  createNotificationArgs: CreateNotificationArgs;
};

export type MutationCreateNotificationByRolesArgs = {
  createNotificationByRolesArgs: CreateNotificationByRolesArgs;
};

export type MutationCreateOneAvistaIndustryArgs = {
  data: AvistaIndustryCreateInput;
};

export type MutationCreateOneCompanyArgs = {
  data: CompanyCreateInput;
};

export type MutationCreateOneExchangeRateArgs = {
  data: ExchangeRateCreateInput;
};

export type MutationCreateOneNotificationArgs = {
  data: NotificationCreateInput;
};

export type MutationCreateOnePositionArgs = {
  data: PositionCreateInput;
};

export type MutationCreateOnePromotionHistoryArgs = {
  data: PromotionHistoryCreateInput;
};

export type MutationCreateOneScheduleNotificationArgs = {
  data: ScheduleNotificationCreateInput;
};

export type MutationCreateOneUserArgs = {
  data: UserCreateInput;
};

export type MutationCustomCreateOneUserArgs = {
  input: CustomCreateUserInput;
};

export type MutationCustomUpdateOneUserArgs = {
  input: CustomUpdateUserInput;
  where?: InputMaybe<UserWhereUniqueInput>;
};

export type MutationDeleteManyAvistaIndustryArgs = {
  where?: InputMaybe<AvistaIndustryWhereInput>;
};

export type MutationDeleteManyCompanyArgs = {
  where?: InputMaybe<CompanyWhereInput>;
};

export type MutationDeleteManyExchangeRateArgs = {
  where?: InputMaybe<ExchangeRateWhereInput>;
};

export type MutationDeleteManyNotificationArgs = {
  where?: InputMaybe<NotificationWhereInput>;
};

export type MutationDeleteManyPositionArgs = {
  where?: InputMaybe<PositionWhereInput>;
};

export type MutationDeleteManyPromotionHistoryArgs = {
  where?: InputMaybe<PromotionHistoryWhereInput>;
};

export type MutationDeleteManyScheduleNotificationArgs = {
  where?: InputMaybe<ScheduleNotificationWhereInput>;
};

export type MutationDeleteManyUserArgs = {
  where?: InputMaybe<UserWhereInput>;
};

export type MutationDeleteOneAvistaIndustryArgs = {
  where: AvistaIndustryWhereUniqueInput;
};

export type MutationDeleteOneCompanyArgs = {
  where: CompanyWhereUniqueInput;
};

export type MutationDeleteOneExchangeRateArgs = {
  where: ExchangeRateWhereUniqueInput;
};

export type MutationDeleteOneNotificationArgs = {
  where: NotificationWhereUniqueInput;
};

export type MutationDeleteOnePositionArgs = {
  where: PositionWhereUniqueInput;
};

export type MutationDeleteOnePromotionHistoryArgs = {
  where: PromotionHistoryWhereUniqueInput;
};

export type MutationDeleteOneScheduleNotificationArgs = {
  where: ScheduleNotificationWhereUniqueInput;
};

export type MutationDeleteOneUserArgs = {
  where: UserWhereUniqueInput;
};

export type MutationRemoveUserArgs = {
  email: Scalars["String"]["input"];
};

export type MutationRemoveUserLeaderRolesArgs = {
  email: Scalars["String"]["input"];
  roles?: InputMaybe<Array<LeaderRole>>;
};

export type MutationRemoveUserTeamRolesArgs = {
  email: Scalars["String"]["input"];
  roles?: InputMaybe<Array<TeamRole>>;
};

export type MutationUpdateManyAvistaIndustryArgs = {
  data: AvistaIndustryUpdateManyMutationInput;
  where?: InputMaybe<AvistaIndustryWhereInput>;
};

export type MutationUpdateManyCompanyArgs = {
  data: CompanyUpdateManyMutationInput;
  where?: InputMaybe<CompanyWhereInput>;
};

export type MutationUpdateManyExchangeRateArgs = {
  data: ExchangeRateUpdateManyMutationInput;
  where?: InputMaybe<ExchangeRateWhereInput>;
};

export type MutationUpdateManyNotificationArgs = {
  data: NotificationUpdateManyMutationInput;
  where?: InputMaybe<NotificationWhereInput>;
};

export type MutationUpdateManyPositionArgs = {
  data: PositionUpdateManyMutationInput;
  where?: InputMaybe<PositionWhereInput>;
};

export type MutationUpdateManyPromotionHistoryArgs = {
  data: PromotionHistoryUpdateManyMutationInput;
  where?: InputMaybe<PromotionHistoryWhereInput>;
};

export type MutationUpdateManyScheduleNotificationArgs = {
  data: ScheduleNotificationUpdateManyMutationInput;
  where?: InputMaybe<ScheduleNotificationWhereInput>;
};

export type MutationUpdateManyUserArgs = {
  data: UserUpdateManyMutationInput;
  where?: InputMaybe<UserWhereInput>;
};

export type MutationUpdateOneAvistaIndustryArgs = {
  data: AvistaIndustryUpdateInput;
  where: AvistaIndustryWhereUniqueInput;
};

export type MutationUpdateOneCompanyArgs = {
  data: CompanyUpdateInput;
  where: CompanyWhereUniqueInput;
};

export type MutationUpdateOneExchangeRateArgs = {
  data: ExchangeRateUpdateInput;
  where: ExchangeRateWhereUniqueInput;
};

export type MutationUpdateOneNotificationArgs = {
  data: NotificationUpdateInput;
  where: NotificationWhereUniqueInput;
};

export type MutationUpdateOnePositionArgs = {
  data: PositionUpdateInput;
  where: PositionWhereUniqueInput;
};

export type MutationUpdateOnePromotionHistoryArgs = {
  data: PromotionHistoryUpdateInput;
  where: PromotionHistoryWhereUniqueInput;
};

export type MutationUpdateOneScheduleNotificationArgs = {
  data: ScheduleNotificationUpdateInput;
  where: ScheduleNotificationWhereUniqueInput;
};

export type MutationUpdateOneUserArgs = {
  data: UserUpdateInput;
  where: UserWhereUniqueInput;
};

export type MutationUpsertOneAvistaIndustryArgs = {
  create: AvistaIndustryCreateInput;
  update: AvistaIndustryUpdateInput;
  where: AvistaIndustryWhereUniqueInput;
};

export type MutationUpsertOneCompanyArgs = {
  create: CompanyCreateInput;
  update: CompanyUpdateInput;
  where: CompanyWhereUniqueInput;
};

export type MutationUpsertOneExchangeRateArgs = {
  create: ExchangeRateCreateInput;
  update: ExchangeRateUpdateInput;
  where: ExchangeRateWhereUniqueInput;
};

export type MutationUpsertOneNotificationArgs = {
  create: NotificationCreateInput;
  update: NotificationUpdateInput;
  where: NotificationWhereUniqueInput;
};

export type MutationUpsertOnePositionArgs = {
  create: PositionCreateInput;
  update: PositionUpdateInput;
  where: PositionWhereUniqueInput;
};

export type MutationUpsertOnePromotionHistoryArgs = {
  create: PromotionHistoryCreateInput;
  update: PromotionHistoryUpdateInput;
  where: PromotionHistoryWhereUniqueInput;
};

export type MutationUpsertOneScheduleNotificationArgs = {
  create: ScheduleNotificationCreateInput;
  update: ScheduleNotificationUpdateInput;
  where: ScheduleNotificationWhereUniqueInput;
};

export type MutationUpsertOneUserArgs = {
  create: UserCreateInput;
  update: UserUpdateInput;
  where: UserWhereUniqueInput;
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

export type NestedEnumCompanyLocationFilter = {
  equals?: InputMaybe<CompanyLocation>;
  in?: InputMaybe<Array<CompanyLocation>>;
  not?: InputMaybe<NestedEnumCompanyLocationFilter>;
  notIn?: InputMaybe<Array<CompanyLocation>>;
};

export type NestedEnumCompanyLocationWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumCompanyLocationFilter>;
  _min?: InputMaybe<NestedEnumCompanyLocationFilter>;
  equals?: InputMaybe<CompanyLocation>;
  in?: InputMaybe<Array<CompanyLocation>>;
  not?: InputMaybe<NestedEnumCompanyLocationWithAggregatesFilter>;
  notIn?: InputMaybe<Array<CompanyLocation>>;
};

export type NestedEnumCompanyNameFilter = {
  equals?: InputMaybe<CompanyName>;
  in?: InputMaybe<Array<CompanyName>>;
  not?: InputMaybe<NestedEnumCompanyNameFilter>;
  notIn?: InputMaybe<Array<CompanyName>>;
};

export type NestedEnumCompanyNameWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumCompanyNameFilter>;
  _min?: InputMaybe<NestedEnumCompanyNameFilter>;
  equals?: InputMaybe<CompanyName>;
  in?: InputMaybe<Array<CompanyName>>;
  not?: InputMaybe<NestedEnumCompanyNameWithAggregatesFilter>;
  notIn?: InputMaybe<Array<CompanyName>>;
};

export type NestedEnumContractTypeFilter = {
  equals?: InputMaybe<ContractType>;
  in?: InputMaybe<Array<ContractType>>;
  not?: InputMaybe<NestedEnumContractTypeFilter>;
  notIn?: InputMaybe<Array<ContractType>>;
};

export type NestedEnumContractTypeWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumContractTypeFilter>;
  _min?: InputMaybe<NestedEnumContractTypeFilter>;
  equals?: InputMaybe<ContractType>;
  in?: InputMaybe<Array<ContractType>>;
  not?: InputMaybe<NestedEnumContractTypeWithAggregatesFilter>;
  notIn?: InputMaybe<Array<ContractType>>;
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

export type NestedEnumDepartmentFilter = {
  equals?: InputMaybe<Department>;
  in?: InputMaybe<Array<Department>>;
  not?: InputMaybe<NestedEnumDepartmentFilter>;
  notIn?: InputMaybe<Array<Department>>;
};

export type NestedEnumDepartmentWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumDepartmentFilter>;
  _min?: InputMaybe<NestedEnumDepartmentFilter>;
  equals?: InputMaybe<Department>;
  in?: InputMaybe<Array<Department>>;
  not?: InputMaybe<NestedEnumDepartmentWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Department>>;
};

export type NestedEnumEmploymentStatusFilter = {
  equals?: InputMaybe<EmploymentStatus>;
  in?: InputMaybe<Array<EmploymentStatus>>;
  not?: InputMaybe<NestedEnumEmploymentStatusFilter>;
  notIn?: InputMaybe<Array<EmploymentStatus>>;
};

export type NestedEnumEmploymentStatusWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumEmploymentStatusFilter>;
  _min?: InputMaybe<NestedEnumEmploymentStatusFilter>;
  equals?: InputMaybe<EmploymentStatus>;
  in?: InputMaybe<Array<EmploymentStatus>>;
  not?: InputMaybe<NestedEnumEmploymentStatusWithAggregatesFilter>;
  notIn?: InputMaybe<Array<EmploymentStatus>>;
};

export type NestedEnumNotificationStatusFilter = {
  equals?: InputMaybe<NotificationStatus>;
  in?: InputMaybe<Array<NotificationStatus>>;
  not?: InputMaybe<NestedEnumNotificationStatusFilter>;
  notIn?: InputMaybe<Array<NotificationStatus>>;
};

export type NestedEnumNotificationStatusWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumNotificationStatusFilter>;
  _min?: InputMaybe<NestedEnumNotificationStatusFilter>;
  equals?: InputMaybe<NotificationStatus>;
  in?: InputMaybe<Array<NotificationStatus>>;
  not?: InputMaybe<NestedEnumNotificationStatusWithAggregatesFilter>;
  notIn?: InputMaybe<Array<NotificationStatus>>;
};

export type NestedEnumNotificationTypeFilter = {
  equals?: InputMaybe<NotificationType>;
  in?: InputMaybe<Array<NotificationType>>;
  not?: InputMaybe<NestedEnumNotificationTypeFilter>;
  notIn?: InputMaybe<Array<NotificationType>>;
};

export type NestedEnumNotificationTypeWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumNotificationTypeFilter>;
  _min?: InputMaybe<NestedEnumNotificationTypeFilter>;
  equals?: InputMaybe<NotificationType>;
  in?: InputMaybe<Array<NotificationType>>;
  not?: InputMaybe<NestedEnumNotificationTypeWithAggregatesFilter>;
  notIn?: InputMaybe<Array<NotificationType>>;
};

export type NestedEnumWorkingLocationFilter = {
  equals?: InputMaybe<WorkingLocation>;
  in?: InputMaybe<Array<WorkingLocation>>;
  not?: InputMaybe<NestedEnumWorkingLocationFilter>;
  notIn?: InputMaybe<Array<WorkingLocation>>;
};

export type NestedEnumWorkingLocationWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumWorkingLocationFilter>;
  _min?: InputMaybe<NestedEnumWorkingLocationFilter>;
  equals?: InputMaybe<WorkingLocation>;
  in?: InputMaybe<Array<WorkingLocation>>;
  not?: InputMaybe<NestedEnumWorkingLocationWithAggregatesFilter>;
  notIn?: InputMaybe<Array<WorkingLocation>>;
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

export type Notification = {
  content: Scalars["String"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  email: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  status: NotificationStatus;
  title: Scalars["String"]["output"];
  type: NotificationType;
  updatedAt: Scalars["DateTime"]["output"];
};

export type NotificationComponentNotifications = {
  count: Scalars["Int"]["output"];
  notifications?: Maybe<Array<Maybe<Notification>>>;
};

export type NotificationConnection = {
  /** https://facebook.github.io/relay/graphql/connections.htm#sec-Edge-Types */
  edges?: Maybe<Array<Maybe<NotificationEdge>>>;
  /** Flattened list of Notification type */
  nodes: Array<Notification>;
  /** https://facebook.github.io/relay/graphql/connections.htm#sec-undefined.PageInfo */
  pageInfo: PageInfo;
  totalCount: Scalars["Int"]["output"];
};

export type NotificationCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  content: Scalars["Int"]["output"];
  createdAt: Scalars["Int"]["output"];
  email: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  status: Scalars["Int"]["output"];
  title: Scalars["Int"]["output"];
  type: Scalars["Int"]["output"];
  updatedAt: Scalars["Int"]["output"];
};

export type NotificationCountOrderByAggregateInput = {
  content?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  status?: InputMaybe<SortOrder>;
  title?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
};

export type NotificationCreateInput = {
  content: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  email: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  status?: InputMaybe<NotificationStatus>;
  title: Scalars["String"]["input"];
  type?: InputMaybe<NotificationType>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type NotificationCreateManyInput = {
  content: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  email: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  status?: InputMaybe<NotificationStatus>;
  title: Scalars["String"]["input"];
  type?: InputMaybe<NotificationType>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type NotificationEdge = {
  /** https://facebook.github.io/relay/graphql/connections.htm#sec-Cursor */
  cursor: Scalars["String"]["output"];
  /** https://facebook.github.io/relay/graphql/connections.htm#sec-Node */
  node: Notification;
};

export type NotificationGroupByOutputType = {
  _count?: Maybe<NotificationCountAggregateOutputType>;
  _max?: Maybe<NotificationMaxAggregateOutputType>;
  _min?: Maybe<NotificationMinAggregateOutputType>;
  content: Scalars["String"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  email: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  status: NotificationStatus;
  title: Scalars["String"]["output"];
  type: NotificationType;
  updatedAt: Scalars["DateTime"]["output"];
};

export type NotificationMaxAggregateOutputType = {
  content?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  email?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  status?: Maybe<NotificationStatus>;
  title?: Maybe<Scalars["String"]["output"]>;
  type?: Maybe<NotificationType>;
  updatedAt?: Maybe<Scalars["DateTime"]["output"]>;
};

export type NotificationMaxOrderByAggregateInput = {
  content?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  status?: InputMaybe<SortOrder>;
  title?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
};

export type NotificationMinAggregateOutputType = {
  content?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  email?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  status?: Maybe<NotificationStatus>;
  title?: Maybe<Scalars["String"]["output"]>;
  type?: Maybe<NotificationType>;
  updatedAt?: Maybe<Scalars["DateTime"]["output"]>;
};

export type NotificationMinOrderByAggregateInput = {
  content?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  status?: InputMaybe<SortOrder>;
  title?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
};

export type NotificationOrderByWithAggregationInput = {
  _count?: InputMaybe<NotificationCountOrderByAggregateInput>;
  _max?: InputMaybe<NotificationMaxOrderByAggregateInput>;
  _min?: InputMaybe<NotificationMinOrderByAggregateInput>;
  content?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  status?: InputMaybe<SortOrder>;
  title?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
};

export type NotificationOrderByWithRelationInput = {
  content?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  status?: InputMaybe<SortOrder>;
  title?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
  updatedAt?: InputMaybe<SortOrder>;
};

export enum NotificationScalarFieldEnum {
  Content = "content",
  CreatedAt = "createdAt",
  Email = "email",
  Id = "id",
  Status = "status",
  Title = "title",
  Type = "type",
  UpdatedAt = "updatedAt",
}

export type NotificationScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<NotificationScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<NotificationScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<NotificationScalarWhereWithAggregatesInput>>;
  content?: InputMaybe<StringWithAggregatesFilter>;
  createdAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  email?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  status?: InputMaybe<EnumNotificationStatusWithAggregatesFilter>;
  title?: InputMaybe<StringWithAggregatesFilter>;
  type?: InputMaybe<EnumNotificationTypeWithAggregatesFilter>;
  updatedAt?: InputMaybe<DateTimeWithAggregatesFilter>;
};

export enum NotificationStatus {
  Cleared = "CLEARED",
  Init = "INIT",
  Pinned = "PINNED",
}

export enum NotificationType {
  AlertMessage = "ALERT_MESSAGE",
  PopUp = "POP_UP",
}

export type NotificationUncheckedCreateInput = {
  content: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  email: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  status?: InputMaybe<NotificationStatus>;
  title: Scalars["String"]["input"];
  type?: InputMaybe<NotificationType>;
  updatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type NotificationUncheckedUpdateInput = {
  content?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumNotificationStatusFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumNotificationTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
};

export type NotificationUncheckedUpdateManyInput = {
  content?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumNotificationStatusFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumNotificationTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
};

export type NotificationUpdateInput = {
  content?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumNotificationStatusFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumNotificationTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
};

export type NotificationUpdateManyMutationInput = {
  content?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumNotificationStatusFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumNotificationTypeFieldUpdateOperationsInput>;
  updatedAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
};

export type NotificationWhereInput = {
  AND?: InputMaybe<Array<NotificationWhereInput>>;
  NOT?: InputMaybe<Array<NotificationWhereInput>>;
  OR?: InputMaybe<Array<NotificationWhereInput>>;
  content?: InputMaybe<StringFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  email?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  status?: InputMaybe<EnumNotificationStatusFilter>;
  title?: InputMaybe<StringFilter>;
  type?: InputMaybe<EnumNotificationTypeFilter>;
  updatedAt?: InputMaybe<DateTimeFilter>;
};

export type NotificationWhereUniqueInput = {
  AND?: InputMaybe<Array<NotificationWhereInput>>;
  NOT?: InputMaybe<Array<NotificationWhereInput>>;
  OR?: InputMaybe<Array<NotificationWhereInput>>;
  content?: InputMaybe<StringFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  email?: InputMaybe<StringFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  status?: InputMaybe<EnumNotificationStatusFilter>;
  title?: InputMaybe<StringFilter>;
  type?: InputMaybe<EnumNotificationTypeFilter>;
  updatedAt?: InputMaybe<DateTimeFilter>;
};

export type Notifications = {
  data: Array<Maybe<Notification>>;
  total: Scalars["Int"]["output"];
};

export type NullableDateTimeFieldUpdateOperationsInput = {
  set?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export enum NullsOrder {
  First = "first",
  Last = "last",
}

/** PageInfo cursor, as defined in https://facebook.github.io/relay/graphql/connections.htm#sec-undefined.PageInfo */
export type PageInfo = {
  /** The cursor corresponding to the last nodes in edges. Null if the connection is empty. */
  endCursor?: Maybe<Scalars["String"]["output"]>;
  /** Used to indicate whether more edges exist following the set defined by the clients arguments. */
  hasNextPage: Scalars["Boolean"]["output"];
  /** Used to indicate whether more edges exist prior to the set defined by the clients arguments. */
  hasPreviousPage: Scalars["Boolean"]["output"];
  /** The cursor corresponding to the first nodes in edges. Null if the connection is empty. */
  startCursor?: Maybe<Scalars["String"]["output"]>;
};

export type PaginationInput = {
  limit: Scalars["Float"]["input"];
  offset: Scalars["Float"]["input"];
};

export type Position = {
  Company: Company;
  User: Array<User>;
  companyId: Scalars["String"]["output"];
  department: Department;
  entitledAnnualLeave: Scalars["Float"]["output"];
  hourlyRate: Scalars["Int"]["output"];
  id: Scalars["String"]["output"];
  jobFunction: Scalars["String"]["output"];
  level: Scalars["Int"]["output"];
  name: Scalars["String"]["output"];
};

export type PositionUserArgs = {
  cursor?: InputMaybe<UserWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<UserScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<UserOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<UserWhereInput>;
};

export type PositionAvgAggregateOutputType = {
  entitledAnnualLeave?: Maybe<Scalars["Float"]["output"]>;
  hourlyRate?: Maybe<Scalars["Float"]["output"]>;
  level?: Maybe<Scalars["Float"]["output"]>;
};

export type PositionAvgOrderByAggregateInput = {
  entitledAnnualLeave?: InputMaybe<SortOrder>;
  hourlyRate?: InputMaybe<SortOrder>;
  level?: InputMaybe<SortOrder>;
};

export type PositionCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  companyId: Scalars["Int"]["output"];
  department: Scalars["Int"]["output"];
  entitledAnnualLeave: Scalars["Int"]["output"];
  hourlyRate: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  jobFunction: Scalars["Int"]["output"];
  level: Scalars["Int"]["output"];
  name: Scalars["Int"]["output"];
};

export type PositionCountOrderByAggregateInput = {
  companyId?: InputMaybe<SortOrder>;
  department?: InputMaybe<SortOrder>;
  entitledAnnualLeave?: InputMaybe<SortOrder>;
  hourlyRate?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobFunction?: InputMaybe<SortOrder>;
  level?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type PositionCountOutputType = {
  User: Scalars["Int"]["output"];
};

export type PositionCreateInput = {
  Company: CompanyCreateNestedOneWithoutPositionsInput;
  User?: InputMaybe<UserCreateNestedManyWithoutPositionsInput>;
  department: Department;
  entitledAnnualLeave: Scalars["Float"]["input"];
  hourlyRate: Scalars["Int"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobFunction: Scalars["String"]["input"];
  level: Scalars["Int"]["input"];
  name: Scalars["String"]["input"];
};

export type PositionCreateManyCompanyInput = {
  department: Department;
  entitledAnnualLeave: Scalars["Float"]["input"];
  hourlyRate: Scalars["Int"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobFunction: Scalars["String"]["input"];
  level: Scalars["Int"]["input"];
  name: Scalars["String"]["input"];
};

export type PositionCreateManyCompanyInputEnvelope = {
  data: Array<PositionCreateManyCompanyInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type PositionCreateManyInput = {
  companyId: Scalars["String"]["input"];
  department: Department;
  entitledAnnualLeave: Scalars["Float"]["input"];
  hourlyRate: Scalars["Int"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobFunction: Scalars["String"]["input"];
  level: Scalars["Int"]["input"];
  name: Scalars["String"]["input"];
};

export type PositionCreateNestedManyWithoutCompanyInput = {
  connect?: InputMaybe<Array<PositionWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<PositionCreateOrConnectWithoutCompanyInput>>;
  create?: InputMaybe<Array<PositionCreateWithoutCompanyInput>>;
  createMany?: InputMaybe<PositionCreateManyCompanyInputEnvelope>;
};

export type PositionCreateNestedManyWithoutUserInput = {
  connect?: InputMaybe<Array<PositionWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<PositionCreateOrConnectWithoutUserInput>>;
  create?: InputMaybe<Array<PositionCreateWithoutUserInput>>;
};

export type PositionCreateOrConnectWithoutCompanyInput = {
  create: PositionCreateWithoutCompanyInput;
  where: PositionWhereUniqueInput;
};

export type PositionCreateOrConnectWithoutUserInput = {
  create: PositionCreateWithoutUserInput;
  where: PositionWhereUniqueInput;
};

export type PositionCreateWithoutCompanyInput = {
  User?: InputMaybe<UserCreateNestedManyWithoutPositionsInput>;
  department: Department;
  entitledAnnualLeave: Scalars["Float"]["input"];
  hourlyRate: Scalars["Int"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobFunction: Scalars["String"]["input"];
  level: Scalars["Int"]["input"];
  name: Scalars["String"]["input"];
};

export type PositionCreateWithoutUserInput = {
  Company: CompanyCreateNestedOneWithoutPositionsInput;
  department: Department;
  entitledAnnualLeave: Scalars["Float"]["input"];
  hourlyRate: Scalars["Int"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobFunction: Scalars["String"]["input"];
  level: Scalars["Int"]["input"];
  name: Scalars["String"]["input"];
};

export type PositionGroupByOutputType = {
  _avg?: Maybe<PositionAvgAggregateOutputType>;
  _count?: Maybe<PositionCountAggregateOutputType>;
  _max?: Maybe<PositionMaxAggregateOutputType>;
  _min?: Maybe<PositionMinAggregateOutputType>;
  _sum?: Maybe<PositionSumAggregateOutputType>;
  companyId: Scalars["String"]["output"];
  department: Department;
  entitledAnnualLeave: Scalars["Float"]["output"];
  hourlyRate: Scalars["Int"]["output"];
  id: Scalars["String"]["output"];
  jobFunction: Scalars["String"]["output"];
  level: Scalars["Int"]["output"];
  name: Scalars["String"]["output"];
};

export type PositionListRelationFilter = {
  every?: InputMaybe<PositionWhereInput>;
  none?: InputMaybe<PositionWhereInput>;
  some?: InputMaybe<PositionWhereInput>;
};

export type PositionMaxAggregateOutputType = {
  companyId?: Maybe<Scalars["String"]["output"]>;
  department?: Maybe<Department>;
  entitledAnnualLeave?: Maybe<Scalars["Float"]["output"]>;
  hourlyRate?: Maybe<Scalars["Int"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  jobFunction?: Maybe<Scalars["String"]["output"]>;
  level?: Maybe<Scalars["Int"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
};

export type PositionMaxOrderByAggregateInput = {
  companyId?: InputMaybe<SortOrder>;
  department?: InputMaybe<SortOrder>;
  entitledAnnualLeave?: InputMaybe<SortOrder>;
  hourlyRate?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobFunction?: InputMaybe<SortOrder>;
  level?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type PositionMinAggregateOutputType = {
  companyId?: Maybe<Scalars["String"]["output"]>;
  department?: Maybe<Department>;
  entitledAnnualLeave?: Maybe<Scalars["Float"]["output"]>;
  hourlyRate?: Maybe<Scalars["Int"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  jobFunction?: Maybe<Scalars["String"]["output"]>;
  level?: Maybe<Scalars["Int"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
};

export type PositionMinOrderByAggregateInput = {
  companyId?: InputMaybe<SortOrder>;
  department?: InputMaybe<SortOrder>;
  entitledAnnualLeave?: InputMaybe<SortOrder>;
  hourlyRate?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobFunction?: InputMaybe<SortOrder>;
  level?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type PositionOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type PositionOrderByWithAggregationInput = {
  _avg?: InputMaybe<PositionAvgOrderByAggregateInput>;
  _count?: InputMaybe<PositionCountOrderByAggregateInput>;
  _max?: InputMaybe<PositionMaxOrderByAggregateInput>;
  _min?: InputMaybe<PositionMinOrderByAggregateInput>;
  _sum?: InputMaybe<PositionSumOrderByAggregateInput>;
  companyId?: InputMaybe<SortOrder>;
  department?: InputMaybe<SortOrder>;
  entitledAnnualLeave?: InputMaybe<SortOrder>;
  hourlyRate?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobFunction?: InputMaybe<SortOrder>;
  level?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type PositionOrderByWithRelationInput = {
  Company?: InputMaybe<CompanyOrderByWithRelationInput>;
  User?: InputMaybe<UserOrderByRelationAggregateInput>;
  companyId?: InputMaybe<SortOrder>;
  department?: InputMaybe<SortOrder>;
  entitledAnnualLeave?: InputMaybe<SortOrder>;
  hourlyRate?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobFunction?: InputMaybe<SortOrder>;
  level?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export enum PositionScalarFieldEnum {
  CompanyId = "companyId",
  Department = "department",
  EntitledAnnualLeave = "entitledAnnualLeave",
  HourlyRate = "hourlyRate",
  Id = "id",
  JobFunction = "jobFunction",
  Level = "level",
  Name = "name",
}

export type PositionScalarWhereInput = {
  AND?: InputMaybe<Array<PositionScalarWhereInput>>;
  NOT?: InputMaybe<Array<PositionScalarWhereInput>>;
  OR?: InputMaybe<Array<PositionScalarWhereInput>>;
  companyId?: InputMaybe<StringFilter>;
  department?: InputMaybe<EnumDepartmentFilter>;
  entitledAnnualLeave?: InputMaybe<FloatFilter>;
  hourlyRate?: InputMaybe<IntFilter>;
  id?: InputMaybe<StringFilter>;
  jobFunction?: InputMaybe<StringFilter>;
  level?: InputMaybe<IntFilter>;
  name?: InputMaybe<StringFilter>;
};

export type PositionScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<PositionScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<PositionScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<PositionScalarWhereWithAggregatesInput>>;
  companyId?: InputMaybe<StringWithAggregatesFilter>;
  department?: InputMaybe<EnumDepartmentWithAggregatesFilter>;
  entitledAnnualLeave?: InputMaybe<FloatWithAggregatesFilter>;
  hourlyRate?: InputMaybe<IntWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  jobFunction?: InputMaybe<StringWithAggregatesFilter>;
  level?: InputMaybe<IntWithAggregatesFilter>;
  name?: InputMaybe<StringWithAggregatesFilter>;
};

export type PositionSumAggregateOutputType = {
  entitledAnnualLeave?: Maybe<Scalars["Float"]["output"]>;
  hourlyRate?: Maybe<Scalars["Int"]["output"]>;
  level?: Maybe<Scalars["Int"]["output"]>;
};

export type PositionSumOrderByAggregateInput = {
  entitledAnnualLeave?: InputMaybe<SortOrder>;
  hourlyRate?: InputMaybe<SortOrder>;
  level?: InputMaybe<SortOrder>;
};

export type PositionUncheckedCreateInput = {
  User?: InputMaybe<UserUncheckedCreateNestedManyWithoutPositionsInput>;
  companyId: Scalars["String"]["input"];
  department: Department;
  entitledAnnualLeave: Scalars["Float"]["input"];
  hourlyRate: Scalars["Int"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobFunction: Scalars["String"]["input"];
  level: Scalars["Int"]["input"];
  name: Scalars["String"]["input"];
};

export type PositionUncheckedCreateNestedManyWithoutCompanyInput = {
  connect?: InputMaybe<Array<PositionWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<PositionCreateOrConnectWithoutCompanyInput>>;
  create?: InputMaybe<Array<PositionCreateWithoutCompanyInput>>;
  createMany?: InputMaybe<PositionCreateManyCompanyInputEnvelope>;
};

export type PositionUncheckedCreateNestedManyWithoutUserInput = {
  connect?: InputMaybe<Array<PositionWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<PositionCreateOrConnectWithoutUserInput>>;
  create?: InputMaybe<Array<PositionCreateWithoutUserInput>>;
};

export type PositionUncheckedCreateWithoutCompanyInput = {
  User?: InputMaybe<UserUncheckedCreateNestedManyWithoutPositionsInput>;
  department: Department;
  entitledAnnualLeave: Scalars["Float"]["input"];
  hourlyRate: Scalars["Int"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobFunction: Scalars["String"]["input"];
  level: Scalars["Int"]["input"];
  name: Scalars["String"]["input"];
};

export type PositionUncheckedCreateWithoutUserInput = {
  companyId: Scalars["String"]["input"];
  department: Department;
  entitledAnnualLeave: Scalars["Float"]["input"];
  hourlyRate: Scalars["Int"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobFunction: Scalars["String"]["input"];
  level: Scalars["Int"]["input"];
  name: Scalars["String"]["input"];
};

export type PositionUncheckedUpdateInput = {
  User?: InputMaybe<UserUncheckedUpdateManyWithoutPositionsNestedInput>;
  companyId?: InputMaybe<StringFieldUpdateOperationsInput>;
  department?: InputMaybe<EnumDepartmentFieldUpdateOperationsInput>;
  entitledAnnualLeave?: InputMaybe<FloatFieldUpdateOperationsInput>;
  hourlyRate?: InputMaybe<IntFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobFunction?: InputMaybe<StringFieldUpdateOperationsInput>;
  level?: InputMaybe<IntFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type PositionUncheckedUpdateManyInput = {
  companyId?: InputMaybe<StringFieldUpdateOperationsInput>;
  department?: InputMaybe<EnumDepartmentFieldUpdateOperationsInput>;
  entitledAnnualLeave?: InputMaybe<FloatFieldUpdateOperationsInput>;
  hourlyRate?: InputMaybe<IntFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobFunction?: InputMaybe<StringFieldUpdateOperationsInput>;
  level?: InputMaybe<IntFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type PositionUncheckedUpdateManyWithoutCompanyInput = {
  department?: InputMaybe<EnumDepartmentFieldUpdateOperationsInput>;
  entitledAnnualLeave?: InputMaybe<FloatFieldUpdateOperationsInput>;
  hourlyRate?: InputMaybe<IntFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobFunction?: InputMaybe<StringFieldUpdateOperationsInput>;
  level?: InputMaybe<IntFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type PositionUncheckedUpdateManyWithoutCompanyNestedInput = {
  connect?: InputMaybe<Array<PositionWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<PositionCreateOrConnectWithoutCompanyInput>>;
  create?: InputMaybe<Array<PositionCreateWithoutCompanyInput>>;
  createMany?: InputMaybe<PositionCreateManyCompanyInputEnvelope>;
  delete?: InputMaybe<Array<PositionWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<PositionScalarWhereInput>>;
  disconnect?: InputMaybe<Array<PositionWhereUniqueInput>>;
  set?: InputMaybe<Array<PositionWhereUniqueInput>>;
  update?: InputMaybe<Array<PositionUpdateWithWhereUniqueWithoutCompanyInput>>;
  updateMany?: InputMaybe<Array<PositionUpdateManyWithWhereWithoutCompanyInput>>;
  upsert?: InputMaybe<Array<PositionUpsertWithWhereUniqueWithoutCompanyInput>>;
};

export type PositionUncheckedUpdateManyWithoutUserInput = {
  companyId?: InputMaybe<StringFieldUpdateOperationsInput>;
  department?: InputMaybe<EnumDepartmentFieldUpdateOperationsInput>;
  entitledAnnualLeave?: InputMaybe<FloatFieldUpdateOperationsInput>;
  hourlyRate?: InputMaybe<IntFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobFunction?: InputMaybe<StringFieldUpdateOperationsInput>;
  level?: InputMaybe<IntFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type PositionUncheckedUpdateManyWithoutUserNestedInput = {
  connect?: InputMaybe<Array<PositionWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<PositionCreateOrConnectWithoutUserInput>>;
  create?: InputMaybe<Array<PositionCreateWithoutUserInput>>;
  delete?: InputMaybe<Array<PositionWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<PositionScalarWhereInput>>;
  disconnect?: InputMaybe<Array<PositionWhereUniqueInput>>;
  set?: InputMaybe<Array<PositionWhereUniqueInput>>;
  update?: InputMaybe<Array<PositionUpdateWithWhereUniqueWithoutUserInput>>;
  updateMany?: InputMaybe<Array<PositionUpdateManyWithWhereWithoutUserInput>>;
  upsert?: InputMaybe<Array<PositionUpsertWithWhereUniqueWithoutUserInput>>;
};

export type PositionUncheckedUpdateWithoutCompanyInput = {
  User?: InputMaybe<UserUncheckedUpdateManyWithoutPositionsNestedInput>;
  department?: InputMaybe<EnumDepartmentFieldUpdateOperationsInput>;
  entitledAnnualLeave?: InputMaybe<FloatFieldUpdateOperationsInput>;
  hourlyRate?: InputMaybe<IntFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobFunction?: InputMaybe<StringFieldUpdateOperationsInput>;
  level?: InputMaybe<IntFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type PositionUncheckedUpdateWithoutUserInput = {
  companyId?: InputMaybe<StringFieldUpdateOperationsInput>;
  department?: InputMaybe<EnumDepartmentFieldUpdateOperationsInput>;
  entitledAnnualLeave?: InputMaybe<FloatFieldUpdateOperationsInput>;
  hourlyRate?: InputMaybe<IntFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobFunction?: InputMaybe<StringFieldUpdateOperationsInput>;
  level?: InputMaybe<IntFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type PositionUpdateInput = {
  Company?: InputMaybe<CompanyUpdateOneRequiredWithoutPositionsNestedInput>;
  User?: InputMaybe<UserUpdateManyWithoutPositionsNestedInput>;
  department?: InputMaybe<EnumDepartmentFieldUpdateOperationsInput>;
  entitledAnnualLeave?: InputMaybe<FloatFieldUpdateOperationsInput>;
  hourlyRate?: InputMaybe<IntFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobFunction?: InputMaybe<StringFieldUpdateOperationsInput>;
  level?: InputMaybe<IntFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type PositionUpdateManyMutationInput = {
  department?: InputMaybe<EnumDepartmentFieldUpdateOperationsInput>;
  entitledAnnualLeave?: InputMaybe<FloatFieldUpdateOperationsInput>;
  hourlyRate?: InputMaybe<IntFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobFunction?: InputMaybe<StringFieldUpdateOperationsInput>;
  level?: InputMaybe<IntFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type PositionUpdateManyWithWhereWithoutCompanyInput = {
  data: PositionUpdateManyMutationInput;
  where: PositionScalarWhereInput;
};

export type PositionUpdateManyWithWhereWithoutUserInput = {
  data: PositionUpdateManyMutationInput;
  where: PositionScalarWhereInput;
};

export type PositionUpdateManyWithoutCompanyNestedInput = {
  connect?: InputMaybe<Array<PositionWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<PositionCreateOrConnectWithoutCompanyInput>>;
  create?: InputMaybe<Array<PositionCreateWithoutCompanyInput>>;
  createMany?: InputMaybe<PositionCreateManyCompanyInputEnvelope>;
  delete?: InputMaybe<Array<PositionWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<PositionScalarWhereInput>>;
  disconnect?: InputMaybe<Array<PositionWhereUniqueInput>>;
  set?: InputMaybe<Array<PositionWhereUniqueInput>>;
  update?: InputMaybe<Array<PositionUpdateWithWhereUniqueWithoutCompanyInput>>;
  updateMany?: InputMaybe<Array<PositionUpdateManyWithWhereWithoutCompanyInput>>;
  upsert?: InputMaybe<Array<PositionUpsertWithWhereUniqueWithoutCompanyInput>>;
};

export type PositionUpdateManyWithoutUserNestedInput = {
  connect?: InputMaybe<Array<PositionWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<PositionCreateOrConnectWithoutUserInput>>;
  create?: InputMaybe<Array<PositionCreateWithoutUserInput>>;
  delete?: InputMaybe<Array<PositionWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<PositionScalarWhereInput>>;
  disconnect?: InputMaybe<Array<PositionWhereUniqueInput>>;
  set?: InputMaybe<Array<PositionWhereUniqueInput>>;
  update?: InputMaybe<Array<PositionUpdateWithWhereUniqueWithoutUserInput>>;
  updateMany?: InputMaybe<Array<PositionUpdateManyWithWhereWithoutUserInput>>;
  upsert?: InputMaybe<Array<PositionUpsertWithWhereUniqueWithoutUserInput>>;
};

export type PositionUpdateWithWhereUniqueWithoutCompanyInput = {
  data: PositionUpdateWithoutCompanyInput;
  where: PositionWhereUniqueInput;
};

export type PositionUpdateWithWhereUniqueWithoutUserInput = {
  data: PositionUpdateWithoutUserInput;
  where: PositionWhereUniqueInput;
};

export type PositionUpdateWithoutCompanyInput = {
  User?: InputMaybe<UserUpdateManyWithoutPositionsNestedInput>;
  department?: InputMaybe<EnumDepartmentFieldUpdateOperationsInput>;
  entitledAnnualLeave?: InputMaybe<FloatFieldUpdateOperationsInput>;
  hourlyRate?: InputMaybe<IntFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobFunction?: InputMaybe<StringFieldUpdateOperationsInput>;
  level?: InputMaybe<IntFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type PositionUpdateWithoutUserInput = {
  Company?: InputMaybe<CompanyUpdateOneRequiredWithoutPositionsNestedInput>;
  department?: InputMaybe<EnumDepartmentFieldUpdateOperationsInput>;
  entitledAnnualLeave?: InputMaybe<FloatFieldUpdateOperationsInput>;
  hourlyRate?: InputMaybe<IntFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobFunction?: InputMaybe<StringFieldUpdateOperationsInput>;
  level?: InputMaybe<IntFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type PositionUpsertWithWhereUniqueWithoutCompanyInput = {
  create: PositionCreateWithoutCompanyInput;
  update: PositionUpdateWithoutCompanyInput;
  where: PositionWhereUniqueInput;
};

export type PositionUpsertWithWhereUniqueWithoutUserInput = {
  create: PositionCreateWithoutUserInput;
  update: PositionUpdateWithoutUserInput;
  where: PositionWhereUniqueInput;
};

export type PositionWhereInput = {
  AND?: InputMaybe<Array<PositionWhereInput>>;
  Company?: InputMaybe<CompanyRelationFilter>;
  NOT?: InputMaybe<Array<PositionWhereInput>>;
  OR?: InputMaybe<Array<PositionWhereInput>>;
  User?: InputMaybe<UserListRelationFilter>;
  companyId?: InputMaybe<StringFilter>;
  department?: InputMaybe<EnumDepartmentFilter>;
  entitledAnnualLeave?: InputMaybe<FloatFilter>;
  hourlyRate?: InputMaybe<IntFilter>;
  id?: InputMaybe<StringFilter>;
  jobFunction?: InputMaybe<StringFilter>;
  level?: InputMaybe<IntFilter>;
  name?: InputMaybe<StringFilter>;
};

export type PositionWhereUniqueInput = {
  AND?: InputMaybe<Array<PositionWhereInput>>;
  Company?: InputMaybe<CompanyRelationFilter>;
  NOT?: InputMaybe<Array<PositionWhereInput>>;
  OR?: InputMaybe<Array<PositionWhereInput>>;
  User?: InputMaybe<UserListRelationFilter>;
  companyId?: InputMaybe<StringFilter>;
  department?: InputMaybe<EnumDepartmentFilter>;
  entitledAnnualLeave?: InputMaybe<FloatFilter>;
  hourlyRate?: InputMaybe<IntFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobFunction?: InputMaybe<StringFilter>;
  level?: InputMaybe<IntFilter>;
  name?: InputMaybe<StringFilter>;
};

export type PromotionHistory = {
  User: User;
  id: Scalars["String"]["output"];
  newPosition: Scalars["String"]["output"];
  oldPosition: Scalars["String"]["output"];
  promotionDate: Scalars["DateTime"]["output"];
  userId: Scalars["String"]["output"];
};

export type PromotionHistoryCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  newPosition: Scalars["Int"]["output"];
  oldPosition: Scalars["Int"]["output"];
  promotionDate: Scalars["Int"]["output"];
  userId: Scalars["Int"]["output"];
};

export type PromotionHistoryCountOrderByAggregateInput = {
  id?: InputMaybe<SortOrder>;
  newPosition?: InputMaybe<SortOrder>;
  oldPosition?: InputMaybe<SortOrder>;
  promotionDate?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type PromotionHistoryCreateInput = {
  User: UserCreateNestedOneWithoutPromotionHistoriesInput;
  id?: InputMaybe<Scalars["String"]["input"]>;
  newPosition: Scalars["String"]["input"];
  oldPosition: Scalars["String"]["input"];
  promotionDate: Scalars["DateTime"]["input"];
};

export type PromotionHistoryCreateManyInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  newPosition: Scalars["String"]["input"];
  oldPosition: Scalars["String"]["input"];
  promotionDate: Scalars["DateTime"]["input"];
  userId: Scalars["String"]["input"];
};

export type PromotionHistoryCreateManyUserInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  newPosition: Scalars["String"]["input"];
  oldPosition: Scalars["String"]["input"];
  promotionDate: Scalars["DateTime"]["input"];
};

export type PromotionHistoryCreateManyUserInputEnvelope = {
  data: Array<PromotionHistoryCreateManyUserInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type PromotionHistoryCreateNestedManyWithoutUserInput = {
  connect?: InputMaybe<Array<PromotionHistoryWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<PromotionHistoryCreateOrConnectWithoutUserInput>>;
  create?: InputMaybe<Array<PromotionHistoryCreateWithoutUserInput>>;
  createMany?: InputMaybe<PromotionHistoryCreateManyUserInputEnvelope>;
};

export type PromotionHistoryCreateOrConnectWithoutUserInput = {
  create: PromotionHistoryCreateWithoutUserInput;
  where: PromotionHistoryWhereUniqueInput;
};

export type PromotionHistoryCreateWithoutUserInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  newPosition: Scalars["String"]["input"];
  oldPosition: Scalars["String"]["input"];
  promotionDate: Scalars["DateTime"]["input"];
};

export type PromotionHistoryGroupByOutputType = {
  _count?: Maybe<PromotionHistoryCountAggregateOutputType>;
  _max?: Maybe<PromotionHistoryMaxAggregateOutputType>;
  _min?: Maybe<PromotionHistoryMinAggregateOutputType>;
  id: Scalars["String"]["output"];
  newPosition: Scalars["String"]["output"];
  oldPosition: Scalars["String"]["output"];
  promotionDate: Scalars["DateTime"]["output"];
  userId: Scalars["String"]["output"];
};

export type PromotionHistoryListRelationFilter = {
  every?: InputMaybe<PromotionHistoryWhereInput>;
  none?: InputMaybe<PromotionHistoryWhereInput>;
  some?: InputMaybe<PromotionHistoryWhereInput>;
};

export type PromotionHistoryMaxAggregateOutputType = {
  id?: Maybe<Scalars["String"]["output"]>;
  newPosition?: Maybe<Scalars["String"]["output"]>;
  oldPosition?: Maybe<Scalars["String"]["output"]>;
  promotionDate?: Maybe<Scalars["DateTime"]["output"]>;
  userId?: Maybe<Scalars["String"]["output"]>;
};

export type PromotionHistoryMaxOrderByAggregateInput = {
  id?: InputMaybe<SortOrder>;
  newPosition?: InputMaybe<SortOrder>;
  oldPosition?: InputMaybe<SortOrder>;
  promotionDate?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type PromotionHistoryMinAggregateOutputType = {
  id?: Maybe<Scalars["String"]["output"]>;
  newPosition?: Maybe<Scalars["String"]["output"]>;
  oldPosition?: Maybe<Scalars["String"]["output"]>;
  promotionDate?: Maybe<Scalars["DateTime"]["output"]>;
  userId?: Maybe<Scalars["String"]["output"]>;
};

export type PromotionHistoryMinOrderByAggregateInput = {
  id?: InputMaybe<SortOrder>;
  newPosition?: InputMaybe<SortOrder>;
  oldPosition?: InputMaybe<SortOrder>;
  promotionDate?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type PromotionHistoryOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type PromotionHistoryOrderByWithAggregationInput = {
  _count?: InputMaybe<PromotionHistoryCountOrderByAggregateInput>;
  _max?: InputMaybe<PromotionHistoryMaxOrderByAggregateInput>;
  _min?: InputMaybe<PromotionHistoryMinOrderByAggregateInput>;
  id?: InputMaybe<SortOrder>;
  newPosition?: InputMaybe<SortOrder>;
  oldPosition?: InputMaybe<SortOrder>;
  promotionDate?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type PromotionHistoryOrderByWithRelationInput = {
  User?: InputMaybe<UserOrderByWithRelationInput>;
  id?: InputMaybe<SortOrder>;
  newPosition?: InputMaybe<SortOrder>;
  oldPosition?: InputMaybe<SortOrder>;
  promotionDate?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export enum PromotionHistoryScalarFieldEnum {
  Id = "id",
  NewPosition = "newPosition",
  OldPosition = "oldPosition",
  PromotionDate = "promotionDate",
  UserId = "userId",
}

export type PromotionHistoryScalarWhereInput = {
  AND?: InputMaybe<Array<PromotionHistoryScalarWhereInput>>;
  NOT?: InputMaybe<Array<PromotionHistoryScalarWhereInput>>;
  OR?: InputMaybe<Array<PromotionHistoryScalarWhereInput>>;
  id?: InputMaybe<StringFilter>;
  newPosition?: InputMaybe<StringFilter>;
  oldPosition?: InputMaybe<StringFilter>;
  promotionDate?: InputMaybe<DateTimeFilter>;
  userId?: InputMaybe<StringFilter>;
};

export type PromotionHistoryScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<PromotionHistoryScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<PromotionHistoryScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<PromotionHistoryScalarWhereWithAggregatesInput>>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  newPosition?: InputMaybe<StringWithAggregatesFilter>;
  oldPosition?: InputMaybe<StringWithAggregatesFilter>;
  promotionDate?: InputMaybe<DateTimeWithAggregatesFilter>;
  userId?: InputMaybe<StringWithAggregatesFilter>;
};

export type PromotionHistoryUncheckedCreateInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  newPosition: Scalars["String"]["input"];
  oldPosition: Scalars["String"]["input"];
  promotionDate: Scalars["DateTime"]["input"];
  userId: Scalars["String"]["input"];
};

export type PromotionHistoryUncheckedCreateNestedManyWithoutUserInput = {
  connect?: InputMaybe<Array<PromotionHistoryWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<PromotionHistoryCreateOrConnectWithoutUserInput>>;
  create?: InputMaybe<Array<PromotionHistoryCreateWithoutUserInput>>;
  createMany?: InputMaybe<PromotionHistoryCreateManyUserInputEnvelope>;
};

export type PromotionHistoryUncheckedCreateWithoutUserInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  newPosition: Scalars["String"]["input"];
  oldPosition: Scalars["String"]["input"];
  promotionDate: Scalars["DateTime"]["input"];
};

export type PromotionHistoryUncheckedUpdateInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  newPosition?: InputMaybe<StringFieldUpdateOperationsInput>;
  oldPosition?: InputMaybe<StringFieldUpdateOperationsInput>;
  promotionDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type PromotionHistoryUncheckedUpdateManyInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  newPosition?: InputMaybe<StringFieldUpdateOperationsInput>;
  oldPosition?: InputMaybe<StringFieldUpdateOperationsInput>;
  promotionDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type PromotionHistoryUncheckedUpdateManyWithoutUserInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  newPosition?: InputMaybe<StringFieldUpdateOperationsInput>;
  oldPosition?: InputMaybe<StringFieldUpdateOperationsInput>;
  promotionDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
};

export type PromotionHistoryUncheckedUpdateManyWithoutUserNestedInput = {
  connect?: InputMaybe<Array<PromotionHistoryWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<PromotionHistoryCreateOrConnectWithoutUserInput>>;
  create?: InputMaybe<Array<PromotionHistoryCreateWithoutUserInput>>;
  createMany?: InputMaybe<PromotionHistoryCreateManyUserInputEnvelope>;
  delete?: InputMaybe<Array<PromotionHistoryWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<PromotionHistoryScalarWhereInput>>;
  disconnect?: InputMaybe<Array<PromotionHistoryWhereUniqueInput>>;
  set?: InputMaybe<Array<PromotionHistoryWhereUniqueInput>>;
  update?: InputMaybe<Array<PromotionHistoryUpdateWithWhereUniqueWithoutUserInput>>;
  updateMany?: InputMaybe<Array<PromotionHistoryUpdateManyWithWhereWithoutUserInput>>;
  upsert?: InputMaybe<Array<PromotionHistoryUpsertWithWhereUniqueWithoutUserInput>>;
};

export type PromotionHistoryUncheckedUpdateWithoutUserInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  newPosition?: InputMaybe<StringFieldUpdateOperationsInput>;
  oldPosition?: InputMaybe<StringFieldUpdateOperationsInput>;
  promotionDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
};

export type PromotionHistoryUpdateInput = {
  User?: InputMaybe<UserUpdateOneRequiredWithoutPromotionHistoriesNestedInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  newPosition?: InputMaybe<StringFieldUpdateOperationsInput>;
  oldPosition?: InputMaybe<StringFieldUpdateOperationsInput>;
  promotionDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
};

export type PromotionHistoryUpdateManyMutationInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  newPosition?: InputMaybe<StringFieldUpdateOperationsInput>;
  oldPosition?: InputMaybe<StringFieldUpdateOperationsInput>;
  promotionDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
};

export type PromotionHistoryUpdateManyWithWhereWithoutUserInput = {
  data: PromotionHistoryUpdateManyMutationInput;
  where: PromotionHistoryScalarWhereInput;
};

export type PromotionHistoryUpdateManyWithoutUserNestedInput = {
  connect?: InputMaybe<Array<PromotionHistoryWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<PromotionHistoryCreateOrConnectWithoutUserInput>>;
  create?: InputMaybe<Array<PromotionHistoryCreateWithoutUserInput>>;
  createMany?: InputMaybe<PromotionHistoryCreateManyUserInputEnvelope>;
  delete?: InputMaybe<Array<PromotionHistoryWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<PromotionHistoryScalarWhereInput>>;
  disconnect?: InputMaybe<Array<PromotionHistoryWhereUniqueInput>>;
  set?: InputMaybe<Array<PromotionHistoryWhereUniqueInput>>;
  update?: InputMaybe<Array<PromotionHistoryUpdateWithWhereUniqueWithoutUserInput>>;
  updateMany?: InputMaybe<Array<PromotionHistoryUpdateManyWithWhereWithoutUserInput>>;
  upsert?: InputMaybe<Array<PromotionHistoryUpsertWithWhereUniqueWithoutUserInput>>;
};

export type PromotionHistoryUpdateWithWhereUniqueWithoutUserInput = {
  data: PromotionHistoryUpdateWithoutUserInput;
  where: PromotionHistoryWhereUniqueInput;
};

export type PromotionHistoryUpdateWithoutUserInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  newPosition?: InputMaybe<StringFieldUpdateOperationsInput>;
  oldPosition?: InputMaybe<StringFieldUpdateOperationsInput>;
  promotionDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
};

export type PromotionHistoryUpsertWithWhereUniqueWithoutUserInput = {
  create: PromotionHistoryCreateWithoutUserInput;
  update: PromotionHistoryUpdateWithoutUserInput;
  where: PromotionHistoryWhereUniqueInput;
};

export type PromotionHistoryWhereInput = {
  AND?: InputMaybe<Array<PromotionHistoryWhereInput>>;
  NOT?: InputMaybe<Array<PromotionHistoryWhereInput>>;
  OR?: InputMaybe<Array<PromotionHistoryWhereInput>>;
  User?: InputMaybe<UserRelationFilter>;
  id?: InputMaybe<StringFilter>;
  newPosition?: InputMaybe<StringFilter>;
  oldPosition?: InputMaybe<StringFilter>;
  promotionDate?: InputMaybe<DateTimeFilter>;
  userId?: InputMaybe<StringFilter>;
};

export type PromotionHistoryWhereUniqueInput = {
  AND?: InputMaybe<Array<PromotionHistoryWhereInput>>;
  NOT?: InputMaybe<Array<PromotionHistoryWhereInput>>;
  OR?: InputMaybe<Array<PromotionHistoryWhereInput>>;
  User?: InputMaybe<UserRelationFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  newPosition?: InputMaybe<StringFilter>;
  oldPosition?: InputMaybe<StringFilter>;
  promotionDate?: InputMaybe<DateTimeFilter>;
  userId?: InputMaybe<StringFilter>;
};

export type Query = {
  aggregateAvistaIndustry?: Maybe<AggregateAvistaIndustry>;
  aggregateCompany?: Maybe<AggregateCompany>;
  aggregateExchangeRate?: Maybe<AggregateExchangeRate>;
  aggregateNotification?: Maybe<AggregateNotification>;
  aggregatePosition?: Maybe<AggregatePosition>;
  aggregatePromotionHistory?: Maybe<AggregatePromotionHistory>;
  aggregateScheduleNotification?: Maybe<AggregateScheduleNotification>;
  aggregateUser?: Maybe<AggregateUser>;
  exchangeRateMonthly: ExchangeRate;
  exchangeRatesMonthly?: Maybe<Array<ExchangeRate>>;
  findFirstAvistaIndustry?: Maybe<AvistaIndustry>;
  findFirstCompany?: Maybe<Company>;
  findFirstExchangeRate?: Maybe<ExchangeRate>;
  findFirstNotification?: Maybe<Notification>;
  findFirstPosition?: Maybe<Position>;
  findFirstPromotionHistory?: Maybe<PromotionHistory>;
  findFirstScheduleNotification?: Maybe<ScheduleNotification>;
  findFirstUser?: Maybe<User>;
  findManyAvistaIndustry: Array<AvistaIndustry>;
  findManyAvistaIndustryCount: Scalars["Int"]["output"];
  findManyCompany: Array<Company>;
  findManyCompanyCount: Scalars["Int"]["output"];
  findManyExchangeRate: Array<ExchangeRate>;
  findManyExchangeRateCount: Scalars["Int"]["output"];
  findManyNotification: Array<Notification>;
  findManyNotificationCount: Scalars["Int"]["output"];
  findManyPosition: Array<Position>;
  findManyPositionCount: Scalars["Int"]["output"];
  findManyPromotionHistory: Array<PromotionHistory>;
  findManyPromotionHistoryCount: Scalars["Int"]["output"];
  findManyScheduleNotification: Array<ScheduleNotification>;
  findManyScheduleNotificationCount: Scalars["Int"]["output"];
  findManyUser: Array<User>;
  findManyUserCount: Scalars["Int"]["output"];
  findUniqueAvistaIndustry?: Maybe<AvistaIndustry>;
  findUniqueCompany?: Maybe<Company>;
  findUniqueExchangeRate?: Maybe<ExchangeRate>;
  findUniqueNotification?: Maybe<Notification>;
  findUniquePosition?: Maybe<Position>;
  findUniquePromotionHistory?: Maybe<PromotionHistory>;
  findUniqueScheduleNotification?: Maybe<ScheduleNotification>;
  findUniqueUser?: Maybe<User>;
  getAllNotifications?: Maybe<Notifications>;
  getAvistaIndustries: Array<AvistaIndustry>;
  getConnectionsNotifications: NotificationConnection;
  getLeaderUserEntitiesByTeamRoles?: Maybe<Array<Maybe<LeaderUserEntity>>>;
  getNotificationComponentNotifications?: Maybe<NotificationComponentNotifications>;
  getPositions?: Maybe<Array<Maybe<Position>>>;
  getProjectEmployees?: Maybe<Array<Maybe<User>>>;
  getUserEmailsByLeaderRole?: Maybe<Array<Maybe<Scalars["String"]["output"]>>>;
  getUserEmailsByTeamRole?: Maybe<Array<Maybe<Scalars["String"]["output"]>>>;
  getUserRoles?: Maybe<Array<Maybe<Scalars["String"]["output"]>>>;
  getUserTable?: Maybe<UserTable>;
  getUsersByLeaderRole?: Maybe<Array<Maybe<User>>>;
  getUsersByTeamRole?: Maybe<Array<Maybe<User>>>;
  getUsersByTeamRoles?: Maybe<Array<Maybe<User>>>;
  loadPolicy?: Maybe<Scalars["Boolean"]["output"]>;
  minExchangeRate?: Maybe<Array<ExchangeRate>>;
  syncAllRoleToOtherService?: Maybe<Scalars["Boolean"]["output"]>;
};

export type QueryAggregateAvistaIndustryArgs = {
  cursor?: InputMaybe<AvistaIndustryWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<AvistaIndustryOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<AvistaIndustryWhereInput>;
};

export type QueryAggregateCompanyArgs = {
  cursor?: InputMaybe<CompanyWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<CompanyOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<CompanyWhereInput>;
};

export type QueryAggregateExchangeRateArgs = {
  cursor?: InputMaybe<ExchangeRateWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<ExchangeRateOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ExchangeRateWhereInput>;
};

export type QueryAggregateNotificationArgs = {
  cursor?: InputMaybe<NotificationWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<NotificationOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<NotificationWhereInput>;
};

export type QueryAggregatePositionArgs = {
  cursor?: InputMaybe<PositionWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<PositionOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<PositionWhereInput>;
};

export type QueryAggregatePromotionHistoryArgs = {
  cursor?: InputMaybe<PromotionHistoryWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<PromotionHistoryOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<PromotionHistoryWhereInput>;
};

export type QueryAggregateScheduleNotificationArgs = {
  cursor?: InputMaybe<ScheduleNotificationWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<ScheduleNotificationOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ScheduleNotificationWhereInput>;
};

export type QueryAggregateUserArgs = {
  cursor?: InputMaybe<UserWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<UserOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<UserWhereInput>;
};

export type QueryExchangeRateMonthlyArgs = {
  date: Scalars["DateTime"]["input"];
  foreignCurrency: Currency;
  localCurrency: Currency;
};

export type QueryExchangeRatesMonthlyArgs = {
  date: Scalars["DateTime"]["input"];
};

export type QueryFindFirstAvistaIndustryArgs = {
  cursor?: InputMaybe<AvistaIndustryWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<AvistaIndustryScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<AvistaIndustryOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<AvistaIndustryWhereInput>;
};

export type QueryFindFirstCompanyArgs = {
  cursor?: InputMaybe<CompanyWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<CompanyScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<CompanyOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<CompanyWhereInput>;
};

export type QueryFindFirstExchangeRateArgs = {
  cursor?: InputMaybe<ExchangeRateWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ExchangeRateScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ExchangeRateOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ExchangeRateWhereInput>;
};

export type QueryFindFirstNotificationArgs = {
  cursor?: InputMaybe<NotificationWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<NotificationScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<NotificationOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<NotificationWhereInput>;
};

export type QueryFindFirstPositionArgs = {
  cursor?: InputMaybe<PositionWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<PositionScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<PositionOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<PositionWhereInput>;
};

export type QueryFindFirstPromotionHistoryArgs = {
  cursor?: InputMaybe<PromotionHistoryWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<PromotionHistoryScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<PromotionHistoryOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<PromotionHistoryWhereInput>;
};

export type QueryFindFirstScheduleNotificationArgs = {
  cursor?: InputMaybe<ScheduleNotificationWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ScheduleNotificationScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ScheduleNotificationOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ScheduleNotificationWhereInput>;
};

export type QueryFindFirstUserArgs = {
  cursor?: InputMaybe<UserWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<UserScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<UserOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<UserWhereInput>;
};

export type QueryFindManyAvistaIndustryArgs = {
  cursor?: InputMaybe<AvistaIndustryWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<AvistaIndustryScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<AvistaIndustryOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<AvistaIndustryWhereInput>;
};

export type QueryFindManyAvistaIndustryCountArgs = {
  cursor?: InputMaybe<AvistaIndustryWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<AvistaIndustryScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<AvistaIndustryOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<AvistaIndustryWhereInput>;
};

export type QueryFindManyCompanyArgs = {
  cursor?: InputMaybe<CompanyWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<CompanyScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<CompanyOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<CompanyWhereInput>;
};

export type QueryFindManyCompanyCountArgs = {
  cursor?: InputMaybe<CompanyWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<CompanyScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<CompanyOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<CompanyWhereInput>;
};

export type QueryFindManyExchangeRateArgs = {
  cursor?: InputMaybe<ExchangeRateWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ExchangeRateScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ExchangeRateOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ExchangeRateWhereInput>;
};

export type QueryFindManyExchangeRateCountArgs = {
  cursor?: InputMaybe<ExchangeRateWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ExchangeRateScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ExchangeRateOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ExchangeRateWhereInput>;
};

export type QueryFindManyNotificationArgs = {
  cursor?: InputMaybe<NotificationWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<NotificationScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<NotificationOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<NotificationWhereInput>;
};

export type QueryFindManyNotificationCountArgs = {
  cursor?: InputMaybe<NotificationWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<NotificationScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<NotificationOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<NotificationWhereInput>;
};

export type QueryFindManyPositionArgs = {
  cursor?: InputMaybe<PositionWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<PositionScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<PositionOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<PositionWhereInput>;
};

export type QueryFindManyPositionCountArgs = {
  cursor?: InputMaybe<PositionWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<PositionScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<PositionOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<PositionWhereInput>;
};

export type QueryFindManyPromotionHistoryArgs = {
  cursor?: InputMaybe<PromotionHistoryWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<PromotionHistoryScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<PromotionHistoryOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<PromotionHistoryWhereInput>;
};

export type QueryFindManyPromotionHistoryCountArgs = {
  cursor?: InputMaybe<PromotionHistoryWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<PromotionHistoryScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<PromotionHistoryOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<PromotionHistoryWhereInput>;
};

export type QueryFindManyScheduleNotificationArgs = {
  cursor?: InputMaybe<ScheduleNotificationWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ScheduleNotificationScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ScheduleNotificationOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ScheduleNotificationWhereInput>;
};

export type QueryFindManyScheduleNotificationCountArgs = {
  cursor?: InputMaybe<ScheduleNotificationWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ScheduleNotificationScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ScheduleNotificationOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ScheduleNotificationWhereInput>;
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

export type QueryFindUniqueAvistaIndustryArgs = {
  where: AvistaIndustryWhereUniqueInput;
};

export type QueryFindUniqueCompanyArgs = {
  where: CompanyWhereUniqueInput;
};

export type QueryFindUniqueExchangeRateArgs = {
  where: ExchangeRateWhereUniqueInput;
};

export type QueryFindUniqueNotificationArgs = {
  where: NotificationWhereUniqueInput;
};

export type QueryFindUniquePositionArgs = {
  where: PositionWhereUniqueInput;
};

export type QueryFindUniquePromotionHistoryArgs = {
  where: PromotionHistoryWhereUniqueInput;
};

export type QueryFindUniqueScheduleNotificationArgs = {
  where: ScheduleNotificationWhereUniqueInput;
};

export type QueryFindUniqueUserArgs = {
  where: UserWhereUniqueInput;
};

export type QueryGetAllNotificationsArgs = {
  filterInput: Array<InputMaybe<FilterInput>>;
  paginationInput: PaginationInput;
  sortByInput: Array<InputMaybe<SortByInput>>;
};

export type QueryGetConnectionsNotificationsArgs = {
  after?: InputMaybe<Scalars["String"]["input"]>;
  before?: InputMaybe<Scalars["String"]["input"]>;
  first?: InputMaybe<Scalars["Int"]["input"]>;
  last?: InputMaybe<Scalars["Int"]["input"]>;
};

export type QueryGetLeaderUserEntitiesByTeamRolesArgs = {
  roles?: InputMaybe<Array<InputMaybe<TeamRole>>>;
};

export type QueryGetPositionsArgs = {
  orderBy?: InputMaybe<Array<PositionOrderByWithRelationInput>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<PositionWhereInput>;
};

export type QueryGetProjectEmployeesArgs = {
  afterLastEmploymentDate?: InputMaybe<Scalars["DateTime"]["input"]>;
  beforeLastEmploymentDate?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type QueryGetUserEmailsByLeaderRoleArgs = {
  role: LeaderRole;
};

export type QueryGetUserEmailsByTeamRoleArgs = {
  role: TeamRole;
};

export type QueryGetUserRolesArgs = {
  email: Scalars["String"]["input"];
};

export type QueryGetUserTableArgs = {
  orderBy?: InputMaybe<Array<UserOrderByWithRelationInput>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<UserWhereInput>;
};

export type QueryGetUsersByLeaderRoleArgs = {
  role?: InputMaybe<LeaderRole>;
};

export type QueryGetUsersByTeamRoleArgs = {
  role?: InputMaybe<TeamRole>;
};

export type QueryGetUsersByTeamRolesArgs = {
  roles?: InputMaybe<Array<InputMaybe<TeamRole>>>;
};

export enum QueryMode {
  Default = "default",
  Insensitive = "insensitive",
}

export type ScheduleNotification = {
  content: Scalars["String"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  emails: Array<Scalars["String"]["output"]>;
  id: Scalars["String"]["output"];
  refId: Scalars["String"]["output"];
  scheduleDate: Scalars["DateTime"]["output"];
  title: Scalars["String"]["output"];
};

export type ScheduleNotificationCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  content: Scalars["Int"]["output"];
  createdAt: Scalars["Int"]["output"];
  emails: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  refId: Scalars["Int"]["output"];
  scheduleDate: Scalars["Int"]["output"];
  title: Scalars["Int"]["output"];
};

export type ScheduleNotificationCountOrderByAggregateInput = {
  content?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  emails?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  refId?: InputMaybe<SortOrder>;
  scheduleDate?: InputMaybe<SortOrder>;
  title?: InputMaybe<SortOrder>;
};

export type ScheduleNotificationCreateInput = {
  content: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  emails?: InputMaybe<Array<Scalars["String"]["input"]>>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  refId: Scalars["String"]["input"];
  scheduleDate: Scalars["DateTime"]["input"];
  title: Scalars["String"]["input"];
};

export type ScheduleNotificationCreateManyInput = {
  content: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  emails?: InputMaybe<Array<Scalars["String"]["input"]>>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  refId: Scalars["String"]["input"];
  scheduleDate: Scalars["DateTime"]["input"];
  title: Scalars["String"]["input"];
};

export type ScheduleNotificationCreateemailsInput = {
  set: Array<Scalars["String"]["input"]>;
};

export type ScheduleNotificationGroupByOutputType = {
  _count?: Maybe<ScheduleNotificationCountAggregateOutputType>;
  _max?: Maybe<ScheduleNotificationMaxAggregateOutputType>;
  _min?: Maybe<ScheduleNotificationMinAggregateOutputType>;
  content: Scalars["String"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  emails?: Maybe<Array<Scalars["String"]["output"]>>;
  id: Scalars["String"]["output"];
  refId: Scalars["String"]["output"];
  scheduleDate: Scalars["DateTime"]["output"];
  title: Scalars["String"]["output"];
};

export type ScheduleNotificationMaxAggregateOutputType = {
  content?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  refId?: Maybe<Scalars["String"]["output"]>;
  scheduleDate?: Maybe<Scalars["DateTime"]["output"]>;
  title?: Maybe<Scalars["String"]["output"]>;
};

export type ScheduleNotificationMaxOrderByAggregateInput = {
  content?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  refId?: InputMaybe<SortOrder>;
  scheduleDate?: InputMaybe<SortOrder>;
  title?: InputMaybe<SortOrder>;
};

export type ScheduleNotificationMinAggregateOutputType = {
  content?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  refId?: Maybe<Scalars["String"]["output"]>;
  scheduleDate?: Maybe<Scalars["DateTime"]["output"]>;
  title?: Maybe<Scalars["String"]["output"]>;
};

export type ScheduleNotificationMinOrderByAggregateInput = {
  content?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  refId?: InputMaybe<SortOrder>;
  scheduleDate?: InputMaybe<SortOrder>;
  title?: InputMaybe<SortOrder>;
};

export type ScheduleNotificationOrderByWithAggregationInput = {
  _count?: InputMaybe<ScheduleNotificationCountOrderByAggregateInput>;
  _max?: InputMaybe<ScheduleNotificationMaxOrderByAggregateInput>;
  _min?: InputMaybe<ScheduleNotificationMinOrderByAggregateInput>;
  content?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  emails?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  refId?: InputMaybe<SortOrder>;
  scheduleDate?: InputMaybe<SortOrder>;
  title?: InputMaybe<SortOrder>;
};

export type ScheduleNotificationOrderByWithRelationInput = {
  content?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  emails?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  refId?: InputMaybe<SortOrder>;
  scheduleDate?: InputMaybe<SortOrder>;
  title?: InputMaybe<SortOrder>;
};

export enum ScheduleNotificationScalarFieldEnum {
  Content = "content",
  CreatedAt = "createdAt",
  Emails = "emails",
  Id = "id",
  RefId = "refId",
  ScheduleDate = "scheduleDate",
  Title = "title",
}

export type ScheduleNotificationScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<ScheduleNotificationScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<ScheduleNotificationScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<ScheduleNotificationScalarWhereWithAggregatesInput>>;
  content?: InputMaybe<StringWithAggregatesFilter>;
  createdAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  emails?: InputMaybe<StringNullableListFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  refId?: InputMaybe<StringWithAggregatesFilter>;
  scheduleDate?: InputMaybe<DateTimeWithAggregatesFilter>;
  title?: InputMaybe<StringWithAggregatesFilter>;
};

export type ScheduleNotificationUncheckedCreateInput = {
  content: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  emails?: InputMaybe<Array<Scalars["String"]["input"]>>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  refId: Scalars["String"]["input"];
  scheduleDate: Scalars["DateTime"]["input"];
  title: Scalars["String"]["input"];
};

export type ScheduleNotificationUncheckedUpdateInput = {
  content?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  emails?: InputMaybe<Array<Scalars["String"]["input"]>>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  refId?: InputMaybe<StringFieldUpdateOperationsInput>;
  scheduleDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ScheduleNotificationUncheckedUpdateManyInput = {
  content?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  emails?: InputMaybe<Array<Scalars["String"]["input"]>>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  refId?: InputMaybe<StringFieldUpdateOperationsInput>;
  scheduleDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ScheduleNotificationUpdateInput = {
  content?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  emails?: InputMaybe<Array<Scalars["String"]["input"]>>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  refId?: InputMaybe<StringFieldUpdateOperationsInput>;
  scheduleDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ScheduleNotificationUpdateManyMutationInput = {
  content?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  emails?: InputMaybe<Array<Scalars["String"]["input"]>>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  refId?: InputMaybe<StringFieldUpdateOperationsInput>;
  scheduleDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  title?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ScheduleNotificationUpdateemailsInput = {
  push?: InputMaybe<Array<Scalars["String"]["input"]>>;
  set?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type ScheduleNotificationWhereInput = {
  AND?: InputMaybe<Array<ScheduleNotificationWhereInput>>;
  NOT?: InputMaybe<Array<ScheduleNotificationWhereInput>>;
  OR?: InputMaybe<Array<ScheduleNotificationWhereInput>>;
  content?: InputMaybe<StringFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  emails?: InputMaybe<StringNullableListFilter>;
  id?: InputMaybe<StringFilter>;
  refId?: InputMaybe<StringFilter>;
  scheduleDate?: InputMaybe<DateTimeFilter>;
  title?: InputMaybe<StringFilter>;
};

export type ScheduleNotificationWhereUniqueInput = {
  AND?: InputMaybe<Array<ScheduleNotificationWhereInput>>;
  NOT?: InputMaybe<Array<ScheduleNotificationWhereInput>>;
  OR?: InputMaybe<Array<ScheduleNotificationWhereInput>>;
  content?: InputMaybe<StringFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  emails?: InputMaybe<StringNullableListFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  refId?: InputMaybe<Scalars["String"]["input"]>;
  scheduleDate?: InputMaybe<DateTimeFilter>;
  title?: InputMaybe<StringFilter>;
};

export type SortByInput = {
  desc?: InputMaybe<Scalars["Boolean"]["input"]>;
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

export type StringNullableListFilter = {
  equals?: InputMaybe<Array<Scalars["String"]["input"]>>;
  has?: InputMaybe<Scalars["String"]["input"]>;
  hasEvery?: InputMaybe<Array<Scalars["String"]["input"]>>;
  hasSome?: InputMaybe<Array<Scalars["String"]["input"]>>;
  isEmpty?: InputMaybe<Scalars["Boolean"]["input"]>;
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

export type Subscription = {
  watchNotification?: Maybe<WatchNotificationPayload>;
  watchNotifications?: Maybe<WatchNotificationsPayload>;
};

export type SubscriptionWatchNotificationArgs = {
  email: Scalars["String"]["input"];
};

export type SubscriptionWatchNotificationsArgs = {
  email: Scalars["String"]["input"];
};

export enum TeamRole {
  Accounting = "Accounting",
  Administration = "Administration",
  BvAdmin = "BV_Admin",
  BackOffice = "Back_Office",
  BeijingAccounting = "Beijing_Accounting",
  BeijingAdministration = "Beijing_Administration",
  BeijingBusinessValuation = "Beijing_Business_Valuation",
  BeijingCertifiedPublicValuer = "Beijing_Certified_Public_Valuer",
  BeijingFixedAsset = "Beijing_Fixed_Asset",
  BeijingHumanResources = "Beijing_Human_Resources",
  BeijingInformationTechnology = "Beijing_Information_Technology",
  BeijingMarketing = "Beijing_Marketing",
  BeijingOffice = "Beijing_Office",
  BeijingResearch = "Beijing_Research",
  BeijingRiskAdvisory = "Beijing_Risk_Advisory",
  BusinessValuation = "Business_Valuation",
  CpvJobFirstApprover = "CPV_Job_First_Approver",
  CpvJobSecondApprover = "CPV_Job_Second_Approver",
  CpvReviewer = "CPV_Reviewer",
  CertifiedPublicValuer = "Certified_Public_Valuer",
  CustomerRelationshipManagementClerk = "Customer_Relationship_Management_Clerk",
  ExportClientRecoveryRateHk = "Export_Client_Recovery_Rate_HK",
  ExportClientRecoveryRatePrc = "Export_Client_Recovery_Rate_PRC",
  FixedAsset = "Fixed_Asset",
  HangzhouAccounting = "Hangzhou_Accounting",
  HangzhouAdministration = "Hangzhou_Administration",
  HangzhouBusinessValuation = "Hangzhou_Business_Valuation",
  HangzhouCertifiedPublicValuer = "Hangzhou_Certified_Public_Valuer",
  HangzhouFixedAsset = "Hangzhou_Fixed_Asset",
  HangzhouHumanResources = "Hangzhou_Human_Resources",
  HangzhouInformationTechnology = "Hangzhou_Information_Technology",
  HangzhouMarketing = "Hangzhou_Marketing",
  HangzhouOffice = "Hangzhou_Office",
  HangzhouResearch = "Hangzhou_Research",
  HangzhouRiskAdvisory = "Hangzhou_Risk_Advisory",
  HongKongAccounting = "Hong_Kong_Accounting",
  HongKongAdministration = "Hong_Kong_Administration",
  HongKongBusinessValuation = "Hong_Kong_Business_Valuation",
  HongKongCertifiedPublicValuer = "Hong_Kong_Certified_Public_Valuer",
  HongKongFixedAsset = "Hong_Kong_Fixed_Asset",
  HongKongHumanResources = "Hong_Kong_Human_Resources",
  HongKongInformationTechnology = "Hong_Kong_Information_Technology",
  HongKongMarketing = "Hong_Kong_Marketing",
  HongKongOffice = "Hong_Kong_Office",
  HongKongResearch = "Hong_Kong_Research",
  HongKongRiskAdvisory = "Hong_Kong_Risk_Advisory",
  HumanResources = "Human_Resources",
  InformationTechnology = "Information_Technology",
  ManagingDirector = "Managing_Director",
  Marketing = "Marketing",
  Partner = "Partner",
  Research = "Research",
  RiskAdvisory = "Risk_Advisory",
  Server = "Server",
  ShanghaiAccounting = "Shanghai_Accounting",
  ShanghaiAdministration = "Shanghai_Administration",
  ShanghaiBusinessValuation = "Shanghai_Business_Valuation",
  ShanghaiCertifiedPublicValuer = "Shanghai_Certified_Public_Valuer",
  ShanghaiFixedAsset = "Shanghai_Fixed_Asset",
  ShanghaiHumanResources = "Shanghai_Human_Resources",
  ShanghaiInformationTechnology = "Shanghai_Information_Technology",
  ShanghaiMarketing = "Shanghai_Marketing",
  ShanghaiOffice = "Shanghai_Office",
  ShanghaiResearch = "Shanghai_Research",
  ShanghaiRiskAdvisory = "Shanghai_Risk_Advisory",
  ShenzhenAccounting = "Shenzhen_Accounting",
  ShenzhenAdministration = "Shenzhen_Administration",
  ShenzhenBusinessValuation = "Shenzhen_Business_Valuation",
  ShenzhenCertifiedPublicValuer = "Shenzhen_Certified_Public_Valuer",
  ShenzhenFixedAsset = "Shenzhen_Fixed_Asset",
  ShenzhenHumanResources = "Shenzhen_Human_Resources",
  ShenzhenInformationTechnology = "Shenzhen_Information_Technology",
  ShenzhenMarketing = "Shenzhen_Marketing",
  ShenzhenOffice = "Shenzhen_Office",
  ShenzhenResearch = "Shenzhen_Research",
  ShenzhenRiskAdvisory = "Shenzhen_Risk_Advisory",
}

export enum TransactionIsolationLevel {
  ReadCommitted = "ReadCommitted",
  ReadUncommitted = "ReadUncommitted",
  RepeatableRead = "RepeatableRead",
  Serializable = "Serializable",
}

export type User = {
  Company: Company;
  Positions: Array<Position>;
  PromotionHistories: Array<PromotionHistory>;
  annualLeaveAdjustment: Scalars["Float"]["output"];
  code: Scalars["String"]["output"];
  commencementDate: Scalars["DateTime"]["output"];
  companyId: Scalars["String"]["output"];
  contractType: ContractType;
  departments: Array<Department>;
  email: Scalars["String"]["output"];
  employmentStatus: EmploymentStatus;
  id: Scalars["String"]["output"];
  lastEmploymentDate?: Maybe<Scalars["DateTime"]["output"]>;
  name: Scalars["String"]["output"];
  workingLocation: WorkingLocation;
};

export type UserPositionsArgs = {
  cursor?: InputMaybe<PositionWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<PositionScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<PositionOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<PositionWhereInput>;
};

export type UserPromotionHistoriesArgs = {
  cursor?: InputMaybe<PromotionHistoryWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<PromotionHistoryScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<PromotionHistoryOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<PromotionHistoryWhereInput>;
};

export type UserAvgAggregateOutputType = {
  annualLeaveAdjustment?: Maybe<Scalars["Float"]["output"]>;
};

export type UserAvgOrderByAggregateInput = {
  annualLeaveAdjustment?: InputMaybe<SortOrder>;
};

export type UserCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  annualLeaveAdjustment: Scalars["Int"]["output"];
  code: Scalars["Int"]["output"];
  commencementDate: Scalars["Int"]["output"];
  companyId: Scalars["Int"]["output"];
  contractType: Scalars["Int"]["output"];
  departments: Scalars["Int"]["output"];
  email: Scalars["Int"]["output"];
  employmentStatus: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  lastEmploymentDate: Scalars["Int"]["output"];
  name: Scalars["Int"]["output"];
  workingLocation: Scalars["Int"]["output"];
};

export type UserCountOrderByAggregateInput = {
  annualLeaveAdjustment?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  commencementDate?: InputMaybe<SortOrder>;
  companyId?: InputMaybe<SortOrder>;
  contractType?: InputMaybe<SortOrder>;
  departments?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  employmentStatus?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  lastEmploymentDate?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  workingLocation?: InputMaybe<SortOrder>;
};

export type UserCountOutputType = {
  Positions: Scalars["Int"]["output"];
  PromotionHistories: Scalars["Int"]["output"];
};

export type UserCreateInput = {
  Company: CompanyCreateNestedOneWithoutUsersInput;
  Positions?: InputMaybe<PositionCreateNestedManyWithoutUserInput>;
  PromotionHistories?: InputMaybe<PromotionHistoryCreateNestedManyWithoutUserInput>;
  annualLeaveAdjustment?: InputMaybe<Scalars["Float"]["input"]>;
  code: Scalars["String"]["input"];
  commencementDate: Scalars["DateTime"]["input"];
  contractType: ContractType;
  departments?: InputMaybe<Array<Department>>;
  email: Scalars["String"]["input"];
  employmentStatus: EmploymentStatus;
  id?: InputMaybe<Scalars["String"]["input"]>;
  lastEmploymentDate?: InputMaybe<Scalars["DateTime"]["input"]>;
  name: Scalars["String"]["input"];
  workingLocation: WorkingLocation;
};

export type UserCreateManyCompanyInput = {
  annualLeaveAdjustment?: InputMaybe<Scalars["Float"]["input"]>;
  code: Scalars["String"]["input"];
  commencementDate: Scalars["DateTime"]["input"];
  contractType: ContractType;
  departments?: InputMaybe<Array<Department>>;
  email: Scalars["String"]["input"];
  employmentStatus: EmploymentStatus;
  id?: InputMaybe<Scalars["String"]["input"]>;
  lastEmploymentDate?: InputMaybe<Scalars["DateTime"]["input"]>;
  name: Scalars["String"]["input"];
  workingLocation: WorkingLocation;
};

export type UserCreateManyCompanyInputEnvelope = {
  data: Array<UserCreateManyCompanyInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type UserCreateManyInput = {
  annualLeaveAdjustment?: InputMaybe<Scalars["Float"]["input"]>;
  code: Scalars["String"]["input"];
  commencementDate: Scalars["DateTime"]["input"];
  companyId: Scalars["String"]["input"];
  contractType: ContractType;
  departments?: InputMaybe<Array<Department>>;
  email: Scalars["String"]["input"];
  employmentStatus: EmploymentStatus;
  id?: InputMaybe<Scalars["String"]["input"]>;
  lastEmploymentDate?: InputMaybe<Scalars["DateTime"]["input"]>;
  name: Scalars["String"]["input"];
  workingLocation: WorkingLocation;
};

export type UserCreateNestedManyWithoutCompanyInput = {
  connect?: InputMaybe<Array<UserWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<UserCreateOrConnectWithoutCompanyInput>>;
  create?: InputMaybe<Array<UserCreateWithoutCompanyInput>>;
  createMany?: InputMaybe<UserCreateManyCompanyInputEnvelope>;
};

export type UserCreateNestedManyWithoutPositionsInput = {
  connect?: InputMaybe<Array<UserWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<UserCreateOrConnectWithoutPositionsInput>>;
  create?: InputMaybe<Array<UserCreateWithoutPositionsInput>>;
};

export type UserCreateNestedOneWithoutPromotionHistoriesInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutPromotionHistoriesInput>;
  create?: InputMaybe<UserCreateWithoutPromotionHistoriesInput>;
};

export type UserCreateOrConnectWithoutCompanyInput = {
  create: UserCreateWithoutCompanyInput;
  where: UserWhereUniqueInput;
};

export type UserCreateOrConnectWithoutPositionsInput = {
  create: UserCreateWithoutPositionsInput;
  where: UserWhereUniqueInput;
};

export type UserCreateOrConnectWithoutPromotionHistoriesInput = {
  create: UserCreateWithoutPromotionHistoriesInput;
  where: UserWhereUniqueInput;
};

export type UserCreateWithoutCompanyInput = {
  Positions?: InputMaybe<PositionCreateNestedManyWithoutUserInput>;
  PromotionHistories?: InputMaybe<PromotionHistoryCreateNestedManyWithoutUserInput>;
  annualLeaveAdjustment?: InputMaybe<Scalars["Float"]["input"]>;
  code: Scalars["String"]["input"];
  commencementDate: Scalars["DateTime"]["input"];
  contractType: ContractType;
  departments?: InputMaybe<Array<Department>>;
  email: Scalars["String"]["input"];
  employmentStatus: EmploymentStatus;
  id?: InputMaybe<Scalars["String"]["input"]>;
  lastEmploymentDate?: InputMaybe<Scalars["DateTime"]["input"]>;
  name: Scalars["String"]["input"];
  workingLocation: WorkingLocation;
};

export type UserCreateWithoutPositionsInput = {
  Company: CompanyCreateNestedOneWithoutUsersInput;
  PromotionHistories?: InputMaybe<PromotionHistoryCreateNestedManyWithoutUserInput>;
  annualLeaveAdjustment?: InputMaybe<Scalars["Float"]["input"]>;
  code: Scalars["String"]["input"];
  commencementDate: Scalars["DateTime"]["input"];
  contractType: ContractType;
  departments?: InputMaybe<Array<Department>>;
  email: Scalars["String"]["input"];
  employmentStatus: EmploymentStatus;
  id?: InputMaybe<Scalars["String"]["input"]>;
  lastEmploymentDate?: InputMaybe<Scalars["DateTime"]["input"]>;
  name: Scalars["String"]["input"];
  workingLocation: WorkingLocation;
};

export type UserCreateWithoutPromotionHistoriesInput = {
  Company: CompanyCreateNestedOneWithoutUsersInput;
  Positions?: InputMaybe<PositionCreateNestedManyWithoutUserInput>;
  annualLeaveAdjustment?: InputMaybe<Scalars["Float"]["input"]>;
  code: Scalars["String"]["input"];
  commencementDate: Scalars["DateTime"]["input"];
  contractType: ContractType;
  departments?: InputMaybe<Array<Department>>;
  email: Scalars["String"]["input"];
  employmentStatus: EmploymentStatus;
  id?: InputMaybe<Scalars["String"]["input"]>;
  lastEmploymentDate?: InputMaybe<Scalars["DateTime"]["input"]>;
  name: Scalars["String"]["input"];
  workingLocation: WorkingLocation;
};

export type UserCreatedepartmentsInput = {
  set: Array<Department>;
};

export type UserGroupByOutputType = {
  _avg?: Maybe<UserAvgAggregateOutputType>;
  _count?: Maybe<UserCountAggregateOutputType>;
  _max?: Maybe<UserMaxAggregateOutputType>;
  _min?: Maybe<UserMinAggregateOutputType>;
  _sum?: Maybe<UserSumAggregateOutputType>;
  annualLeaveAdjustment: Scalars["Float"]["output"];
  code: Scalars["String"]["output"];
  commencementDate: Scalars["DateTime"]["output"];
  companyId: Scalars["String"]["output"];
  contractType: ContractType;
  departments?: Maybe<Array<Department>>;
  email: Scalars["String"]["output"];
  employmentStatus: EmploymentStatus;
  id: Scalars["String"]["output"];
  lastEmploymentDate?: Maybe<Scalars["DateTime"]["output"]>;
  name: Scalars["String"]["output"];
  workingLocation: WorkingLocation;
};

export type UserListRelationFilter = {
  every?: InputMaybe<UserWhereInput>;
  none?: InputMaybe<UserWhereInput>;
  some?: InputMaybe<UserWhereInput>;
};

export type UserMaxAggregateOutputType = {
  annualLeaveAdjustment?: Maybe<Scalars["Float"]["output"]>;
  code?: Maybe<Scalars["String"]["output"]>;
  commencementDate?: Maybe<Scalars["DateTime"]["output"]>;
  companyId?: Maybe<Scalars["String"]["output"]>;
  contractType?: Maybe<ContractType>;
  email?: Maybe<Scalars["String"]["output"]>;
  employmentStatus?: Maybe<EmploymentStatus>;
  id?: Maybe<Scalars["String"]["output"]>;
  lastEmploymentDate?: Maybe<Scalars["DateTime"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  workingLocation?: Maybe<WorkingLocation>;
};

export type UserMaxOrderByAggregateInput = {
  annualLeaveAdjustment?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  commencementDate?: InputMaybe<SortOrder>;
  companyId?: InputMaybe<SortOrder>;
  contractType?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  employmentStatus?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  lastEmploymentDate?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  workingLocation?: InputMaybe<SortOrder>;
};

export type UserMinAggregateOutputType = {
  annualLeaveAdjustment?: Maybe<Scalars["Float"]["output"]>;
  code?: Maybe<Scalars["String"]["output"]>;
  commencementDate?: Maybe<Scalars["DateTime"]["output"]>;
  companyId?: Maybe<Scalars["String"]["output"]>;
  contractType?: Maybe<ContractType>;
  email?: Maybe<Scalars["String"]["output"]>;
  employmentStatus?: Maybe<EmploymentStatus>;
  id?: Maybe<Scalars["String"]["output"]>;
  lastEmploymentDate?: Maybe<Scalars["DateTime"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  workingLocation?: Maybe<WorkingLocation>;
};

export type UserMinOrderByAggregateInput = {
  annualLeaveAdjustment?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  commencementDate?: InputMaybe<SortOrder>;
  companyId?: InputMaybe<SortOrder>;
  contractType?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  employmentStatus?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  lastEmploymentDate?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  workingLocation?: InputMaybe<SortOrder>;
};

export type UserOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type UserOrderByWithAggregationInput = {
  _avg?: InputMaybe<UserAvgOrderByAggregateInput>;
  _count?: InputMaybe<UserCountOrderByAggregateInput>;
  _max?: InputMaybe<UserMaxOrderByAggregateInput>;
  _min?: InputMaybe<UserMinOrderByAggregateInput>;
  _sum?: InputMaybe<UserSumOrderByAggregateInput>;
  annualLeaveAdjustment?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  commencementDate?: InputMaybe<SortOrder>;
  companyId?: InputMaybe<SortOrder>;
  contractType?: InputMaybe<SortOrder>;
  departments?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  employmentStatus?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  lastEmploymentDate?: InputMaybe<SortOrderInput>;
  name?: InputMaybe<SortOrder>;
  workingLocation?: InputMaybe<SortOrder>;
};

export type UserOrderByWithRelationInput = {
  Company?: InputMaybe<CompanyOrderByWithRelationInput>;
  Positions?: InputMaybe<PositionOrderByRelationAggregateInput>;
  PromotionHistories?: InputMaybe<PromotionHistoryOrderByRelationAggregateInput>;
  annualLeaveAdjustment?: InputMaybe<SortOrder>;
  code?: InputMaybe<SortOrder>;
  commencementDate?: InputMaybe<SortOrder>;
  companyId?: InputMaybe<SortOrder>;
  contractType?: InputMaybe<SortOrder>;
  departments?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  employmentStatus?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  lastEmploymentDate?: InputMaybe<SortOrderInput>;
  name?: InputMaybe<SortOrder>;
  workingLocation?: InputMaybe<SortOrder>;
};

export type UserRelationFilter = {
  is?: InputMaybe<UserWhereInput>;
  isNot?: InputMaybe<UserWhereInput>;
};

export enum UserScalarFieldEnum {
  AnnualLeaveAdjustment = "annualLeaveAdjustment",
  Code = "code",
  CommencementDate = "commencementDate",
  CompanyId = "companyId",
  ContractType = "contractType",
  Departments = "departments",
  Email = "email",
  EmploymentStatus = "employmentStatus",
  Id = "id",
  LastEmploymentDate = "lastEmploymentDate",
  Name = "name",
  WorkingLocation = "workingLocation",
}

export type UserScalarWhereInput = {
  AND?: InputMaybe<Array<UserScalarWhereInput>>;
  NOT?: InputMaybe<Array<UserScalarWhereInput>>;
  OR?: InputMaybe<Array<UserScalarWhereInput>>;
  annualLeaveAdjustment?: InputMaybe<FloatFilter>;
  code?: InputMaybe<StringFilter>;
  commencementDate?: InputMaybe<DateTimeFilter>;
  companyId?: InputMaybe<StringFilter>;
  contractType?: InputMaybe<EnumContractTypeFilter>;
  departments?: InputMaybe<EnumDepartmentNullableListFilter>;
  email?: InputMaybe<StringFilter>;
  employmentStatus?: InputMaybe<EnumEmploymentStatusFilter>;
  id?: InputMaybe<StringFilter>;
  lastEmploymentDate?: InputMaybe<DateTimeNullableFilter>;
  name?: InputMaybe<StringFilter>;
  workingLocation?: InputMaybe<EnumWorkingLocationFilter>;
};

export type UserScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<UserScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<UserScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<UserScalarWhereWithAggregatesInput>>;
  annualLeaveAdjustment?: InputMaybe<FloatWithAggregatesFilter>;
  code?: InputMaybe<StringWithAggregatesFilter>;
  commencementDate?: InputMaybe<DateTimeWithAggregatesFilter>;
  companyId?: InputMaybe<StringWithAggregatesFilter>;
  contractType?: InputMaybe<EnumContractTypeWithAggregatesFilter>;
  departments?: InputMaybe<EnumDepartmentNullableListFilter>;
  email?: InputMaybe<StringWithAggregatesFilter>;
  employmentStatus?: InputMaybe<EnumEmploymentStatusWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  lastEmploymentDate?: InputMaybe<DateTimeNullableWithAggregatesFilter>;
  name?: InputMaybe<StringWithAggregatesFilter>;
  workingLocation?: InputMaybe<EnumWorkingLocationWithAggregatesFilter>;
};

export type UserSumAggregateOutputType = {
  annualLeaveAdjustment?: Maybe<Scalars["Float"]["output"]>;
};

export type UserSumOrderByAggregateInput = {
  annualLeaveAdjustment?: InputMaybe<SortOrder>;
};

export type UserTable = {
  data?: Maybe<Array<User>>;
  total?: Maybe<Scalars["Int"]["output"]>;
};

export type UserUncheckedCreateInput = {
  Positions?: InputMaybe<PositionUncheckedCreateNestedManyWithoutUserInput>;
  PromotionHistories?: InputMaybe<PromotionHistoryUncheckedCreateNestedManyWithoutUserInput>;
  annualLeaveAdjustment?: InputMaybe<Scalars["Float"]["input"]>;
  code: Scalars["String"]["input"];
  commencementDate: Scalars["DateTime"]["input"];
  companyId: Scalars["String"]["input"];
  contractType: ContractType;
  departments?: InputMaybe<Array<Department>>;
  email: Scalars["String"]["input"];
  employmentStatus: EmploymentStatus;
  id?: InputMaybe<Scalars["String"]["input"]>;
  lastEmploymentDate?: InputMaybe<Scalars["DateTime"]["input"]>;
  name: Scalars["String"]["input"];
  workingLocation: WorkingLocation;
};

export type UserUncheckedCreateNestedManyWithoutCompanyInput = {
  connect?: InputMaybe<Array<UserWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<UserCreateOrConnectWithoutCompanyInput>>;
  create?: InputMaybe<Array<UserCreateWithoutCompanyInput>>;
  createMany?: InputMaybe<UserCreateManyCompanyInputEnvelope>;
};

export type UserUncheckedCreateNestedManyWithoutPositionsInput = {
  connect?: InputMaybe<Array<UserWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<UserCreateOrConnectWithoutPositionsInput>>;
  create?: InputMaybe<Array<UserCreateWithoutPositionsInput>>;
};

export type UserUncheckedCreateWithoutCompanyInput = {
  Positions?: InputMaybe<PositionUncheckedCreateNestedManyWithoutUserInput>;
  PromotionHistories?: InputMaybe<PromotionHistoryUncheckedCreateNestedManyWithoutUserInput>;
  annualLeaveAdjustment?: InputMaybe<Scalars["Float"]["input"]>;
  code: Scalars["String"]["input"];
  commencementDate: Scalars["DateTime"]["input"];
  contractType: ContractType;
  departments?: InputMaybe<Array<Department>>;
  email: Scalars["String"]["input"];
  employmentStatus: EmploymentStatus;
  id?: InputMaybe<Scalars["String"]["input"]>;
  lastEmploymentDate?: InputMaybe<Scalars["DateTime"]["input"]>;
  name: Scalars["String"]["input"];
  workingLocation: WorkingLocation;
};

export type UserUncheckedCreateWithoutPositionsInput = {
  PromotionHistories?: InputMaybe<PromotionHistoryUncheckedCreateNestedManyWithoutUserInput>;
  annualLeaveAdjustment?: InputMaybe<Scalars["Float"]["input"]>;
  code: Scalars["String"]["input"];
  commencementDate: Scalars["DateTime"]["input"];
  companyId: Scalars["String"]["input"];
  contractType: ContractType;
  departments?: InputMaybe<Array<Department>>;
  email: Scalars["String"]["input"];
  employmentStatus: EmploymentStatus;
  id?: InputMaybe<Scalars["String"]["input"]>;
  lastEmploymentDate?: InputMaybe<Scalars["DateTime"]["input"]>;
  name: Scalars["String"]["input"];
  workingLocation: WorkingLocation;
};

export type UserUncheckedCreateWithoutPromotionHistoriesInput = {
  Positions?: InputMaybe<PositionUncheckedCreateNestedManyWithoutUserInput>;
  annualLeaveAdjustment?: InputMaybe<Scalars["Float"]["input"]>;
  code: Scalars["String"]["input"];
  commencementDate: Scalars["DateTime"]["input"];
  companyId: Scalars["String"]["input"];
  contractType: ContractType;
  departments?: InputMaybe<Array<Department>>;
  email: Scalars["String"]["input"];
  employmentStatus: EmploymentStatus;
  id?: InputMaybe<Scalars["String"]["input"]>;
  lastEmploymentDate?: InputMaybe<Scalars["DateTime"]["input"]>;
  name: Scalars["String"]["input"];
  workingLocation: WorkingLocation;
};

export type UserUncheckedUpdateInput = {
  Positions?: InputMaybe<PositionUncheckedUpdateManyWithoutUserNestedInput>;
  PromotionHistories?: InputMaybe<PromotionHistoryUncheckedUpdateManyWithoutUserNestedInput>;
  annualLeaveAdjustment?: InputMaybe<FloatFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  commencementDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  companyId?: InputMaybe<StringFieldUpdateOperationsInput>;
  contractType?: InputMaybe<EnumContractTypeFieldUpdateOperationsInput>;
  departments?: InputMaybe<Array<Department>>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  employmentStatus?: InputMaybe<EnumEmploymentStatusFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  lastEmploymentDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  workingLocation?: InputMaybe<EnumWorkingLocationFieldUpdateOperationsInput>;
};

export type UserUncheckedUpdateManyInput = {
  annualLeaveAdjustment?: InputMaybe<FloatFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  commencementDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  companyId?: InputMaybe<StringFieldUpdateOperationsInput>;
  contractType?: InputMaybe<EnumContractTypeFieldUpdateOperationsInput>;
  departments?: InputMaybe<Array<Department>>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  employmentStatus?: InputMaybe<EnumEmploymentStatusFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  lastEmploymentDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  workingLocation?: InputMaybe<EnumWorkingLocationFieldUpdateOperationsInput>;
};

export type UserUncheckedUpdateManyWithoutCompanyInput = {
  annualLeaveAdjustment?: InputMaybe<FloatFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  commencementDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  contractType?: InputMaybe<EnumContractTypeFieldUpdateOperationsInput>;
  departments?: InputMaybe<Array<Department>>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  employmentStatus?: InputMaybe<EnumEmploymentStatusFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  lastEmploymentDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  workingLocation?: InputMaybe<EnumWorkingLocationFieldUpdateOperationsInput>;
};

export type UserUncheckedUpdateManyWithoutCompanyNestedInput = {
  connect?: InputMaybe<Array<UserWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<UserCreateOrConnectWithoutCompanyInput>>;
  create?: InputMaybe<Array<UserCreateWithoutCompanyInput>>;
  createMany?: InputMaybe<UserCreateManyCompanyInputEnvelope>;
  delete?: InputMaybe<Array<UserWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<UserScalarWhereInput>>;
  disconnect?: InputMaybe<Array<UserWhereUniqueInput>>;
  set?: InputMaybe<Array<UserWhereUniqueInput>>;
  update?: InputMaybe<Array<UserUpdateWithWhereUniqueWithoutCompanyInput>>;
  updateMany?: InputMaybe<Array<UserUpdateManyWithWhereWithoutCompanyInput>>;
  upsert?: InputMaybe<Array<UserUpsertWithWhereUniqueWithoutCompanyInput>>;
};

export type UserUncheckedUpdateManyWithoutPositionsInput = {
  annualLeaveAdjustment?: InputMaybe<FloatFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  commencementDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  companyId?: InputMaybe<StringFieldUpdateOperationsInput>;
  contractType?: InputMaybe<EnumContractTypeFieldUpdateOperationsInput>;
  departments?: InputMaybe<Array<Department>>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  employmentStatus?: InputMaybe<EnumEmploymentStatusFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  lastEmploymentDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  workingLocation?: InputMaybe<EnumWorkingLocationFieldUpdateOperationsInput>;
};

export type UserUncheckedUpdateManyWithoutPositionsNestedInput = {
  connect?: InputMaybe<Array<UserWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<UserCreateOrConnectWithoutPositionsInput>>;
  create?: InputMaybe<Array<UserCreateWithoutPositionsInput>>;
  delete?: InputMaybe<Array<UserWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<UserScalarWhereInput>>;
  disconnect?: InputMaybe<Array<UserWhereUniqueInput>>;
  set?: InputMaybe<Array<UserWhereUniqueInput>>;
  update?: InputMaybe<Array<UserUpdateWithWhereUniqueWithoutPositionsInput>>;
  updateMany?: InputMaybe<Array<UserUpdateManyWithWhereWithoutPositionsInput>>;
  upsert?: InputMaybe<Array<UserUpsertWithWhereUniqueWithoutPositionsInput>>;
};

export type UserUncheckedUpdateWithoutCompanyInput = {
  Positions?: InputMaybe<PositionUncheckedUpdateManyWithoutUserNestedInput>;
  PromotionHistories?: InputMaybe<PromotionHistoryUncheckedUpdateManyWithoutUserNestedInput>;
  annualLeaveAdjustment?: InputMaybe<FloatFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  commencementDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  contractType?: InputMaybe<EnumContractTypeFieldUpdateOperationsInput>;
  departments?: InputMaybe<Array<Department>>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  employmentStatus?: InputMaybe<EnumEmploymentStatusFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  lastEmploymentDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  workingLocation?: InputMaybe<EnumWorkingLocationFieldUpdateOperationsInput>;
};

export type UserUncheckedUpdateWithoutPositionsInput = {
  PromotionHistories?: InputMaybe<PromotionHistoryUncheckedUpdateManyWithoutUserNestedInput>;
  annualLeaveAdjustment?: InputMaybe<FloatFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  commencementDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  companyId?: InputMaybe<StringFieldUpdateOperationsInput>;
  contractType?: InputMaybe<EnumContractTypeFieldUpdateOperationsInput>;
  departments?: InputMaybe<Array<Department>>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  employmentStatus?: InputMaybe<EnumEmploymentStatusFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  lastEmploymentDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  workingLocation?: InputMaybe<EnumWorkingLocationFieldUpdateOperationsInput>;
};

export type UserUncheckedUpdateWithoutPromotionHistoriesInput = {
  Positions?: InputMaybe<PositionUncheckedUpdateManyWithoutUserNestedInput>;
  annualLeaveAdjustment?: InputMaybe<FloatFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  commencementDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  companyId?: InputMaybe<StringFieldUpdateOperationsInput>;
  contractType?: InputMaybe<EnumContractTypeFieldUpdateOperationsInput>;
  departments?: InputMaybe<Array<Department>>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  employmentStatus?: InputMaybe<EnumEmploymentStatusFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  lastEmploymentDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  workingLocation?: InputMaybe<EnumWorkingLocationFieldUpdateOperationsInput>;
};

export type UserUpdateInput = {
  Company?: InputMaybe<CompanyUpdateOneRequiredWithoutUsersNestedInput>;
  Positions?: InputMaybe<PositionUpdateManyWithoutUserNestedInput>;
  PromotionHistories?: InputMaybe<PromotionHistoryUpdateManyWithoutUserNestedInput>;
  annualLeaveAdjustment?: InputMaybe<FloatFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  commencementDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  contractType?: InputMaybe<EnumContractTypeFieldUpdateOperationsInput>;
  departments?: InputMaybe<Array<Department>>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  employmentStatus?: InputMaybe<EnumEmploymentStatusFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  lastEmploymentDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  workingLocation?: InputMaybe<EnumWorkingLocationFieldUpdateOperationsInput>;
};

export type UserUpdateManyMutationInput = {
  annualLeaveAdjustment?: InputMaybe<FloatFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  commencementDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  contractType?: InputMaybe<EnumContractTypeFieldUpdateOperationsInput>;
  departments?: InputMaybe<Array<Department>>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  employmentStatus?: InputMaybe<EnumEmploymentStatusFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  lastEmploymentDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  workingLocation?: InputMaybe<EnumWorkingLocationFieldUpdateOperationsInput>;
};

export type UserUpdateManyWithWhereWithoutCompanyInput = {
  data: UserUpdateManyMutationInput;
  where: UserScalarWhereInput;
};

export type UserUpdateManyWithWhereWithoutPositionsInput = {
  data: UserUpdateManyMutationInput;
  where: UserScalarWhereInput;
};

export type UserUpdateManyWithoutCompanyNestedInput = {
  connect?: InputMaybe<Array<UserWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<UserCreateOrConnectWithoutCompanyInput>>;
  create?: InputMaybe<Array<UserCreateWithoutCompanyInput>>;
  createMany?: InputMaybe<UserCreateManyCompanyInputEnvelope>;
  delete?: InputMaybe<Array<UserWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<UserScalarWhereInput>>;
  disconnect?: InputMaybe<Array<UserWhereUniqueInput>>;
  set?: InputMaybe<Array<UserWhereUniqueInput>>;
  update?: InputMaybe<Array<UserUpdateWithWhereUniqueWithoutCompanyInput>>;
  updateMany?: InputMaybe<Array<UserUpdateManyWithWhereWithoutCompanyInput>>;
  upsert?: InputMaybe<Array<UserUpsertWithWhereUniqueWithoutCompanyInput>>;
};

export type UserUpdateManyWithoutPositionsNestedInput = {
  connect?: InputMaybe<Array<UserWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<UserCreateOrConnectWithoutPositionsInput>>;
  create?: InputMaybe<Array<UserCreateWithoutPositionsInput>>;
  delete?: InputMaybe<Array<UserWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<UserScalarWhereInput>>;
  disconnect?: InputMaybe<Array<UserWhereUniqueInput>>;
  set?: InputMaybe<Array<UserWhereUniqueInput>>;
  update?: InputMaybe<Array<UserUpdateWithWhereUniqueWithoutPositionsInput>>;
  updateMany?: InputMaybe<Array<UserUpdateManyWithWhereWithoutPositionsInput>>;
  upsert?: InputMaybe<Array<UserUpsertWithWhereUniqueWithoutPositionsInput>>;
};

export type UserUpdateOneRequiredWithoutPromotionHistoriesNestedInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutPromotionHistoriesInput>;
  create?: InputMaybe<UserCreateWithoutPromotionHistoriesInput>;
  update?: InputMaybe<UserUpdateToOneWithWhereWithoutPromotionHistoriesInput>;
  upsert?: InputMaybe<UserUpsertWithoutPromotionHistoriesInput>;
};

export type UserUpdateToOneWithWhereWithoutPromotionHistoriesInput = {
  data: UserUpdateWithoutPromotionHistoriesInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserUpdateWithWhereUniqueWithoutCompanyInput = {
  data: UserUpdateWithoutCompanyInput;
  where: UserWhereUniqueInput;
};

export type UserUpdateWithWhereUniqueWithoutPositionsInput = {
  data: UserUpdateWithoutPositionsInput;
  where: UserWhereUniqueInput;
};

export type UserUpdateWithoutCompanyInput = {
  Positions?: InputMaybe<PositionUpdateManyWithoutUserNestedInput>;
  PromotionHistories?: InputMaybe<PromotionHistoryUpdateManyWithoutUserNestedInput>;
  annualLeaveAdjustment?: InputMaybe<FloatFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  commencementDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  contractType?: InputMaybe<EnumContractTypeFieldUpdateOperationsInput>;
  departments?: InputMaybe<Array<Department>>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  employmentStatus?: InputMaybe<EnumEmploymentStatusFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  lastEmploymentDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  workingLocation?: InputMaybe<EnumWorkingLocationFieldUpdateOperationsInput>;
};

export type UserUpdateWithoutPositionsInput = {
  Company?: InputMaybe<CompanyUpdateOneRequiredWithoutUsersNestedInput>;
  PromotionHistories?: InputMaybe<PromotionHistoryUpdateManyWithoutUserNestedInput>;
  annualLeaveAdjustment?: InputMaybe<FloatFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  commencementDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  contractType?: InputMaybe<EnumContractTypeFieldUpdateOperationsInput>;
  departments?: InputMaybe<Array<Department>>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  employmentStatus?: InputMaybe<EnumEmploymentStatusFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  lastEmploymentDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  workingLocation?: InputMaybe<EnumWorkingLocationFieldUpdateOperationsInput>;
};

export type UserUpdateWithoutPromotionHistoriesInput = {
  Company?: InputMaybe<CompanyUpdateOneRequiredWithoutUsersNestedInput>;
  Positions?: InputMaybe<PositionUpdateManyWithoutUserNestedInput>;
  annualLeaveAdjustment?: InputMaybe<FloatFieldUpdateOperationsInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  commencementDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  contractType?: InputMaybe<EnumContractTypeFieldUpdateOperationsInput>;
  departments?: InputMaybe<Array<Department>>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  employmentStatus?: InputMaybe<EnumEmploymentStatusFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  lastEmploymentDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  workingLocation?: InputMaybe<EnumWorkingLocationFieldUpdateOperationsInput>;
};

export type UserUpdatedepartmentsInput = {
  push?: InputMaybe<Array<Department>>;
  set?: InputMaybe<Array<Department>>;
};

export type UserUpsertWithWhereUniqueWithoutCompanyInput = {
  create: UserCreateWithoutCompanyInput;
  update: UserUpdateWithoutCompanyInput;
  where: UserWhereUniqueInput;
};

export type UserUpsertWithWhereUniqueWithoutPositionsInput = {
  create: UserCreateWithoutPositionsInput;
  update: UserUpdateWithoutPositionsInput;
  where: UserWhereUniqueInput;
};

export type UserUpsertWithoutPromotionHistoriesInput = {
  create: UserCreateWithoutPromotionHistoriesInput;
  update: UserUpdateWithoutPromotionHistoriesInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserWhereInput = {
  AND?: InputMaybe<Array<UserWhereInput>>;
  Company?: InputMaybe<CompanyRelationFilter>;
  NOT?: InputMaybe<Array<UserWhereInput>>;
  OR?: InputMaybe<Array<UserWhereInput>>;
  Positions?: InputMaybe<PositionListRelationFilter>;
  PromotionHistories?: InputMaybe<PromotionHistoryListRelationFilter>;
  annualLeaveAdjustment?: InputMaybe<FloatFilter>;
  code?: InputMaybe<StringFilter>;
  commencementDate?: InputMaybe<DateTimeFilter>;
  companyId?: InputMaybe<StringFilter>;
  contractType?: InputMaybe<EnumContractTypeFilter>;
  departments?: InputMaybe<EnumDepartmentNullableListFilter>;
  email?: InputMaybe<StringFilter>;
  employmentStatus?: InputMaybe<EnumEmploymentStatusFilter>;
  id?: InputMaybe<StringFilter>;
  lastEmploymentDate?: InputMaybe<DateTimeNullableFilter>;
  name?: InputMaybe<StringFilter>;
  workingLocation?: InputMaybe<EnumWorkingLocationFilter>;
};

export type UserWhereUniqueInput = {
  AND?: InputMaybe<Array<UserWhereInput>>;
  Company?: InputMaybe<CompanyRelationFilter>;
  NOT?: InputMaybe<Array<UserWhereInput>>;
  OR?: InputMaybe<Array<UserWhereInput>>;
  Positions?: InputMaybe<PositionListRelationFilter>;
  PromotionHistories?: InputMaybe<PromotionHistoryListRelationFilter>;
  annualLeaveAdjustment?: InputMaybe<FloatFilter>;
  code?: InputMaybe<Scalars["String"]["input"]>;
  commencementDate?: InputMaybe<DateTimeFilter>;
  companyId?: InputMaybe<StringFilter>;
  contractType?: InputMaybe<EnumContractTypeFilter>;
  departments?: InputMaybe<EnumDepartmentNullableListFilter>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  employmentStatus?: InputMaybe<EnumEmploymentStatusFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  lastEmploymentDate?: InputMaybe<DateTimeNullableFilter>;
  name?: InputMaybe<StringFilter>;
  workingLocation?: InputMaybe<EnumWorkingLocationFilter>;
};

export type WatchNotificationPayload = {
  notification: Notification;
};

export type WatchNotificationsPayload = {
  notifications?: Maybe<Array<Maybe<Notification>>>;
};

export enum WorkingLocation {
  Beijing = "Beijing",
  Hangzhou = "Hangzhou",
  HongKong = "Hong_Kong",
  Shanghai = "Shanghai",
  Shenzhen = "Shenzhen",
}

export type ChangeNotificationStatusMutationVariables = Exact<{
  ids: Array<InputMaybe<Scalars["String"]["input"]>> | InputMaybe<Scalars["String"]["input"]>;
  status: NotificationStatus;
}>;

export type ChangeNotificationStatusMutation = {
  changeNotificationStatus?: { count: number } | null;
};

export type ExchangeRateMonthlyQueryVariables = Exact<{
  date: Scalars["DateTime"]["input"];
  foreignCurrency: Currency;
  localCurrency: Currency;
}>;

export type ExchangeRateMonthlyQuery = { exchangeRateMonthly: { rate: number } };

export type ExchangeRatesMonthlyQueryVariables = Exact<{
  date: Scalars["DateTime"]["input"];
}>;

export type ExchangeRatesMonthlyQuery = {
  exchangeRatesMonthly?: Array<{
    date: string;
    foreignCurrency: Currency;
    localCurrency: Currency;
    rate: number;
  }> | null;
};

export type GetUsersQueryVariables = Exact<{
  where?: InputMaybe<UserWhereInput>;
}>;

export type GetUsersQuery = {
  findManyUser: Array<{
    code: string;
    email: string;
    name: string;
    departments: Array<Department>;
    employmentStatus: EmploymentStatus;
    Positions: Array<{ name: string; hourlyRate: number }>;
    Company: { location: CompanyLocation };
  }>;
};

export type GetUserQueryVariables = Exact<{
  where: UserWhereUniqueInput;
}>;

export type GetUserQuery = {
  findUniqueUser?: {
    employmentStatus: EmploymentStatus;
    Company: { location: CompanyLocation };
  } | null;
};

export type GetJobClosingAdminStageApproverQueryVariables = Exact<{ [key: string]: never }>;

export type GetJobClosingAdminStageApproverQuery = { findManyUser: Array<{ email: string }> };

export type GetUsersByTeamRolesQueryVariables = Exact<{
  roles?: InputMaybe<Array<InputMaybe<TeamRole>> | InputMaybe<TeamRole>>;
}>;

export type GetUsersByTeamRolesQuery = {
  getUsersByTeamRoles?: Array<{ id: string; email: string } | null> | null;
};

export type GetUsersByLeaderRoleQueryVariables = Exact<{
  role?: InputMaybe<LeaderRole>;
}>;

export type GetUsersByLeaderRoleQuery = {
  getUsersByLeaderRole?: Array<{ id: string; email: string } | null> | null;
};

export type GetProjectEmployeesQueryVariables = Exact<{
  afterLastEmploymentDate?: InputMaybe<Scalars["DateTime"]["input"]>;
  beforeLastEmploymentDate?: InputMaybe<Scalars["DateTime"]["input"]>;
}>;

export type GetProjectEmployeesQuery = {
  getProjectEmployees?: Array<{
    name: string;
    code: string;
    employmentStatus: EmploymentStatus;
    email: string;
    departments: Array<Department>;
    workingLocation: WorkingLocation;
    Positions: Array<{ hourlyRate: number }>;
  } | null> | null;
};

export const ChangeNotificationStatusDocument = gql`
  mutation changeNotificationStatus($ids: [String]!, $status: NotificationStatus!) {
    changeNotificationStatus(ids: $ids, status: $status) {
      count
    }
  }
`;
export const ExchangeRateMonthlyDocument = gql`
  query exchangeRateMonthly(
    $date: DateTime!
    $foreignCurrency: Currency!
    $localCurrency: Currency!
  ) {
    exchangeRateMonthly(
      date: $date
      foreignCurrency: $foreignCurrency
      localCurrency: $localCurrency
    ) {
      rate
    }
  }
`;
export const ExchangeRatesMonthlyDocument = gql`
  query exchangeRatesMonthly($date: DateTime!) {
    exchangeRatesMonthly(date: $date) {
      date
      foreignCurrency
      localCurrency
      rate
    }
  }
`;
export const GetUsersDocument = gql`
  query getUsers($where: UserWhereInput) {
    findManyUser(where: $where) {
      code
      email
      name
      Positions {
        name
        hourlyRate
      }
      Company {
        location
      }
      departments
      employmentStatus
    }
  }
`;
export const GetUserDocument = gql`
  query getUser($where: UserWhereUniqueInput!) {
    findUniqueUser(where: $where) {
      employmentStatus
      Company {
        location
      }
    }
  }
`;
export const GetJobClosingAdminStageApproverDocument = gql`
  query getJobClosingAdminStageApprover {
    findManyUser(
      where: {
        departments: { hasSome: [Accounting, Administration] }
        employmentStatus: { in: [Active, Under_Probation] }
      }
    ) {
      email
    }
  }
`;
export const GetUsersByTeamRolesDocument = gql`
  query getUsersByTeamRoles($roles: [TeamRole]) {
    getUsersByTeamRoles(roles: $roles) {
      id
      email
    }
  }
`;
export const GetUsersByLeaderRoleDocument = gql`
  query getUsersByLeaderRole($role: LeaderRole) {
    getUsersByLeaderRole(role: $role) {
      id
      email
    }
  }
`;
export const GetProjectEmployeesDocument = gql`
  query getProjectEmployees(
    $afterLastEmploymentDate: DateTime
    $beforeLastEmploymentDate: DateTime
  ) {
    getProjectEmployees(
      afterLastEmploymentDate: $afterLastEmploymentDate
      beforeLastEmploymentDate: $beforeLastEmploymentDate
    ) {
      name
      code
      employmentStatus
      email
      departments
      workingLocation
      Positions {
        hourlyRate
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
    changeNotificationStatus(
      variables: ChangeNotificationStatusMutationVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<ChangeNotificationStatusMutation> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<ChangeNotificationStatusMutation>(
            ChangeNotificationStatusDocument,
            variables,
            { ...requestHeaders, ...wrappedRequestHeaders },
          ),
        "changeNotificationStatus",
        "mutation",
        variables,
      );
    },
    exchangeRateMonthly(
      variables: ExchangeRateMonthlyQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<ExchangeRateMonthlyQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<ExchangeRateMonthlyQuery>(ExchangeRateMonthlyDocument, variables, {
            ...requestHeaders,
            ...wrappedRequestHeaders,
          }),
        "exchangeRateMonthly",
        "query",
        variables,
      );
    },
    exchangeRatesMonthly(
      variables: ExchangeRatesMonthlyQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<ExchangeRatesMonthlyQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<ExchangeRatesMonthlyQuery>(ExchangeRatesMonthlyDocument, variables, {
            ...requestHeaders,
            ...wrappedRequestHeaders,
          }),
        "exchangeRatesMonthly",
        "query",
        variables,
      );
    },
    getUsers(
      variables?: GetUsersQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<GetUsersQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<GetUsersQuery>(GetUsersDocument, variables, {
            ...requestHeaders,
            ...wrappedRequestHeaders,
          }),
        "getUsers",
        "query",
        variables,
      );
    },
    getUser(
      variables: GetUserQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<GetUserQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<GetUserQuery>(GetUserDocument, variables, {
            ...requestHeaders,
            ...wrappedRequestHeaders,
          }),
        "getUser",
        "query",
        variables,
      );
    },
    getJobClosingAdminStageApprover(
      variables?: GetJobClosingAdminStageApproverQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<GetJobClosingAdminStageApproverQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<GetJobClosingAdminStageApproverQuery>(
            GetJobClosingAdminStageApproverDocument,
            variables,
            { ...requestHeaders, ...wrappedRequestHeaders },
          ),
        "getJobClosingAdminStageApprover",
        "query",
        variables,
      );
    },
    getUsersByTeamRoles(
      variables?: GetUsersByTeamRolesQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<GetUsersByTeamRolesQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<GetUsersByTeamRolesQuery>(GetUsersByTeamRolesDocument, variables, {
            ...requestHeaders,
            ...wrappedRequestHeaders,
          }),
        "getUsersByTeamRoles",
        "query",
        variables,
      );
    },
    getUsersByLeaderRole(
      variables?: GetUsersByLeaderRoleQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<GetUsersByLeaderRoleQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<GetUsersByLeaderRoleQuery>(GetUsersByLeaderRoleDocument, variables, {
            ...requestHeaders,
            ...wrappedRequestHeaders,
          }),
        "getUsersByLeaderRole",
        "query",
        variables,
      );
    },
    getProjectEmployees(
      variables?: GetProjectEmployeesQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<GetProjectEmployeesQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<GetProjectEmployeesQuery>(GetProjectEmployeesDocument, variables, {
            ...requestHeaders,
            ...wrappedRequestHeaders,
          }),
        "getProjectEmployees",
        "query",
        variables,
      );
    },
  };
}
export type Sdk = ReturnType<typeof getSdk>;
