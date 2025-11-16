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

export type AggregateInternalJobCode = {
  _avg?: Maybe<InternalJobCodeAvgAggregateOutputType>;
  _count?: Maybe<InternalJobCodeCountAggregateOutputType>;
  _max?: Maybe<InternalJobCodeMaxAggregateOutputType>;
  _min?: Maybe<InternalJobCodeMinAggregateOutputType>;
  _sum?: Maybe<InternalJobCodeSumAggregateOutputType>;
};

export type AggregateManHour = {
  _avg?: Maybe<ManHourAvgAggregateOutputType>;
  _count?: Maybe<ManHourCountAggregateOutputType>;
  _max?: Maybe<ManHourMaxAggregateOutputType>;
  _min?: Maybe<ManHourMinAggregateOutputType>;
  _sum?: Maybe<ManHourSumAggregateOutputType>;
};

export type AggregateUser = {
  _count?: Maybe<UserCountAggregateOutputType>;
  _max?: Maybe<UserMaxAggregateOutputType>;
  _min?: Maybe<UserMinAggregateOutputType>;
};

export type BatchPayload = {
  count: Scalars["Int"]["output"];
};

export type CreateManyInternalJobCodeAndReturnOutputType = {
  abPercentage: Scalars["Float"]["output"];
  actualTotalHour: Scalars["Float"]["output"];
  approvedAt?: Maybe<Scalars["DateTime"]["output"]>;
  approvedBy?: Maybe<User>;
  approverId?: Maybe<Scalars["String"]["output"]>;
  budgetDuration: Scalars["Float"]["output"];
  companyLocation: Scalars["String"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  createdBy: User;
  creatorId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  jobCode: Scalars["String"]["output"];
  jobDateEnd: Scalars["DateTime"]["output"];
  jobDateStart: Scalars["DateTime"]["output"];
  jobDescription: Scalars["String"]["output"];
  jobName: Scalars["String"]["output"];
  jobType: JobTypes;
  lastUpdatedAt?: Maybe<Scalars["DateTime"]["output"]>;
  lastUpdatedBy: User;
  lastUpdatedById: Scalars["String"]["output"];
  mic: User;
  micId: Scalars["String"]["output"];
  status: JobStatus;
  teamRoles?: Maybe<Array<Scalars["String"]["output"]>>;
  workingLocation: Scalars["String"]["output"];
};

export type CreateManyManHourAndReturnOutputType = {
  InternalJobCode: InternalJobCode;
  User: User;
  actualHour: Scalars["Float"]["output"];
  budgetHour: Scalars["Float"]["output"];
  id: Scalars["String"]["output"];
  internalJobCodeId: Scalars["String"]["output"];
  userId: Scalars["String"]["output"];
};

export type CreateManyUserAndReturnOutputType = {
  code: Scalars["String"]["output"];
  companyLocation: Scalars["String"]["output"];
  email: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  teamRoles?: Maybe<Array<Scalars["String"]["output"]>>;
};

export type CustomInternalJobCodeCreateInput = {
  abPercentage: Scalars["Float"]["input"];
  actualTotalHour: Scalars["Float"]["input"];
  budgetDuration: Scalars["Float"]["input"];
  companyLocation: Scalars["String"]["input"];
  jobDateEnd: Scalars["DateTime"]["input"];
  jobDateStart: Scalars["DateTime"]["input"];
  jobDescription: Scalars["String"]["input"];
  jobName: Scalars["String"]["input"];
  jobType: JobTypes;
  manhours?: InputMaybe<ManHourCreateNestedManyWithoutInternalJobCodeInput>;
  mic: UserCreateNestedOneWithoutMicOfInternalJobCodeInput;
  teamRoles: Array<Scalars["String"]["input"]>;
  workingLocation: Scalars["String"]["input"];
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

export type DtoInternalJobCodeUpdateInput = {
  abPercentage?: InputMaybe<Scalars["Float"]["input"]>;
  actualTotalHour?: InputMaybe<Scalars["Float"]["input"]>;
  budgetDuration?: InputMaybe<Scalars["Float"]["input"]>;
  companyLocation: Scalars["String"]["input"];
  jobCode?: InputMaybe<Scalars["String"]["input"]>;
  jobDateEnd?: InputMaybe<Scalars["DateTime"]["input"]>;
  jobDateStart?: InputMaybe<Scalars["DateTime"]["input"]>;
  jobDescription?: InputMaybe<Scalars["String"]["input"]>;
  jobName?: InputMaybe<Scalars["String"]["input"]>;
  jobType?: InputMaybe<JobTypes>;
  manhours?: InputMaybe<DtoManHourUpdateManyInput>;
  mic?: InputMaybe<DtoMicUpdateInput>;
  teamRoles: Array<Scalars["String"]["input"]>;
  workingLocation: Scalars["String"]["input"];
};

export type DtoManHourFieldInput = {
  actualHour: Scalars["Float"]["input"];
  budgetHour: Scalars["Float"]["input"];
  connectUser?: InputMaybe<UserWhereUniqueInput>;
};

export type DtoManHourFieldUpdateInput = {
  data: DtoManHourFieldInput;
  where: ManHourWhereUniqueInput;
};

export type DtoManHourUpdateManyInput = {
  create?: InputMaybe<Array<InputMaybe<ManHourCreateWithoutInternalJobCodeInput>>>;
  delete?: InputMaybe<Array<InputMaybe<ManHourWhereUniqueInput>>>;
  update?: InputMaybe<Array<InputMaybe<DtoManHourFieldUpdateInput>>>;
};

export type DtoMicUpdateInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
};

export type EnumJobStatusFieldUpdateOperationsInput = {
  set?: InputMaybe<JobStatus>;
};

export type EnumJobStatusFilter = {
  equals?: InputMaybe<JobStatus>;
  in?: InputMaybe<Array<JobStatus>>;
  not?: InputMaybe<NestedEnumJobStatusFilter>;
  notIn?: InputMaybe<Array<JobStatus>>;
};

export type EnumJobStatusWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumJobStatusFilter>;
  _min?: InputMaybe<NestedEnumJobStatusFilter>;
  equals?: InputMaybe<JobStatus>;
  in?: InputMaybe<Array<JobStatus>>;
  not?: InputMaybe<NestedEnumJobStatusWithAggregatesFilter>;
  notIn?: InputMaybe<Array<JobStatus>>;
};

export type EnumJobTypesFieldUpdateOperationsInput = {
  set?: InputMaybe<JobTypes>;
};

export type EnumJobTypesFilter = {
  equals?: InputMaybe<JobTypes>;
  in?: InputMaybe<Array<JobTypes>>;
  not?: InputMaybe<NestedEnumJobTypesFilter>;
  notIn?: InputMaybe<Array<JobTypes>>;
};

export type EnumJobTypesWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumJobTypesFilter>;
  _min?: InputMaybe<NestedEnumJobTypesFilter>;
  equals?: InputMaybe<JobTypes>;
  in?: InputMaybe<Array<JobTypes>>;
  not?: InputMaybe<NestedEnumJobTypesWithAggregatesFilter>;
  notIn?: InputMaybe<Array<JobTypes>>;
};

export type FilterInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  value?: InputMaybe<Scalars["String"]["input"]>;
};

export type FilterInputs = {
  filters?: InputMaybe<Array<InputMaybe<FilterInput>>>;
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

export type InternalJobCode = {
  _count: InternalJobCodeCountOutputType;
  abPercentage: Scalars["Float"]["output"];
  actualTotalHour: Scalars["Float"]["output"];
  approvedAt?: Maybe<Scalars["DateTime"]["output"]>;
  approvedBy?: Maybe<User>;
  approverId?: Maybe<Scalars["String"]["output"]>;
  budgetDuration: Scalars["Float"]["output"];
  companyLocation: Scalars["String"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  createdBy: User;
  creatorId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  jobCode: Scalars["String"]["output"];
  jobDateEnd: Scalars["DateTime"]["output"];
  jobDateStart: Scalars["DateTime"]["output"];
  jobDescription: Scalars["String"]["output"];
  jobName: Scalars["String"]["output"];
  jobType: JobTypes;
  lastUpdatedAt?: Maybe<Scalars["DateTime"]["output"]>;
  lastUpdatedBy: User;
  lastUpdatedById: Scalars["String"]["output"];
  manhours: Array<ManHour>;
  mic: User;
  micId: Scalars["String"]["output"];
  status: JobStatus;
  teamRoles: Array<Scalars["String"]["output"]>;
  workingLocation: Scalars["String"]["output"];
};

export type InternalJobCodeApprovedByArgs = {
  where?: InputMaybe<UserWhereInput>;
};

export type InternalJobCodeManhoursArgs = {
  cursor?: InputMaybe<ManHourWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ManHourScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ManHourOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ManHourWhereInput>;
};

export type InternalJobCodeAvgAggregateOutputType = {
  abPercentage?: Maybe<Scalars["Float"]["output"]>;
  actualTotalHour?: Maybe<Scalars["Float"]["output"]>;
  budgetDuration?: Maybe<Scalars["Float"]["output"]>;
};

export type InternalJobCodeAvgOrderByAggregateInput = {
  abPercentage?: InputMaybe<SortOrder>;
  actualTotalHour?: InputMaybe<SortOrder>;
  budgetDuration?: InputMaybe<SortOrder>;
};

export type InternalJobCodeCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  abPercentage: Scalars["Int"]["output"];
  actualTotalHour: Scalars["Int"]["output"];
  approvedAt: Scalars["Int"]["output"];
  approverId: Scalars["Int"]["output"];
  budgetDuration: Scalars["Int"]["output"];
  companyLocation: Scalars["Int"]["output"];
  createdAt: Scalars["Int"]["output"];
  creatorId: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  jobCode: Scalars["Int"]["output"];
  jobDateEnd: Scalars["Int"]["output"];
  jobDateStart: Scalars["Int"]["output"];
  jobDescription: Scalars["Int"]["output"];
  jobName: Scalars["Int"]["output"];
  jobType: Scalars["Int"]["output"];
  lastUpdatedAt: Scalars["Int"]["output"];
  lastUpdatedById: Scalars["Int"]["output"];
  micId: Scalars["Int"]["output"];
  status: Scalars["Int"]["output"];
  teamRoles: Scalars["Int"]["output"];
  workingLocation: Scalars["Int"]["output"];
};

export type InternalJobCodeCountOrderByAggregateInput = {
  abPercentage?: InputMaybe<SortOrder>;
  actualTotalHour?: InputMaybe<SortOrder>;
  approvedAt?: InputMaybe<SortOrder>;
  approverId?: InputMaybe<SortOrder>;
  budgetDuration?: InputMaybe<SortOrder>;
  companyLocation?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  creatorId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobCode?: InputMaybe<SortOrder>;
  jobDateEnd?: InputMaybe<SortOrder>;
  jobDateStart?: InputMaybe<SortOrder>;
  jobDescription?: InputMaybe<SortOrder>;
  jobName?: InputMaybe<SortOrder>;
  jobType?: InputMaybe<SortOrder>;
  lastUpdatedAt?: InputMaybe<SortOrder>;
  lastUpdatedById?: InputMaybe<SortOrder>;
  micId?: InputMaybe<SortOrder>;
  status?: InputMaybe<SortOrder>;
  teamRoles?: InputMaybe<SortOrder>;
  workingLocation?: InputMaybe<SortOrder>;
};

export type InternalJobCodeCountOutputType = {
  manhours: Scalars["Int"]["output"];
};

export type InternalJobCodeCreateInput = {
  abPercentage: Scalars["Float"]["input"];
  actualTotalHour: Scalars["Float"]["input"];
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approvedBy?: InputMaybe<UserCreateNestedOneWithoutApprovedInternalJobCodeInput>;
  budgetDuration: Scalars["Float"]["input"];
  companyLocation: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: UserCreateNestedOneWithoutCreatedInternalJobCodeInput;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobDateEnd: Scalars["DateTime"]["input"];
  jobDateStart: Scalars["DateTime"]["input"];
  jobDescription: Scalars["String"]["input"];
  jobName: Scalars["String"]["input"];
  jobType: JobTypes;
  lastUpdatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lastUpdatedBy: UserCreateNestedOneWithoutLastUpdatedInternalJobCodeInput;
  manhours?: InputMaybe<ManHourCreateNestedManyWithoutInternalJobCodeInput>;
  mic: UserCreateNestedOneWithoutMicOfInternalJobCodeInput;
  status?: InputMaybe<JobStatus>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation: Scalars["String"]["input"];
};

export type InternalJobCodeCreateManyApprovedByInput = {
  abPercentage: Scalars["Float"]["input"];
  actualTotalHour: Scalars["Float"]["input"];
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  budgetDuration: Scalars["Float"]["input"];
  companyLocation: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  creatorId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobDateEnd: Scalars["DateTime"]["input"];
  jobDateStart: Scalars["DateTime"]["input"];
  jobDescription: Scalars["String"]["input"];
  jobName: Scalars["String"]["input"];
  jobType: JobTypes;
  lastUpdatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lastUpdatedById: Scalars["String"]["input"];
  micId: Scalars["String"]["input"];
  status?: InputMaybe<JobStatus>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation: Scalars["String"]["input"];
};

export type InternalJobCodeCreateManyApprovedByInputEnvelope = {
  data: Array<InternalJobCodeCreateManyApprovedByInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type InternalJobCodeCreateManyCreatedByInput = {
  abPercentage: Scalars["Float"]["input"];
  actualTotalHour: Scalars["Float"]["input"];
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approverId?: InputMaybe<Scalars["String"]["input"]>;
  budgetDuration: Scalars["Float"]["input"];
  companyLocation: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobDateEnd: Scalars["DateTime"]["input"];
  jobDateStart: Scalars["DateTime"]["input"];
  jobDescription: Scalars["String"]["input"];
  jobName: Scalars["String"]["input"];
  jobType: JobTypes;
  lastUpdatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lastUpdatedById: Scalars["String"]["input"];
  micId: Scalars["String"]["input"];
  status?: InputMaybe<JobStatus>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation: Scalars["String"]["input"];
};

export type InternalJobCodeCreateManyCreatedByInputEnvelope = {
  data: Array<InternalJobCodeCreateManyCreatedByInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type InternalJobCodeCreateManyInput = {
  abPercentage: Scalars["Float"]["input"];
  actualTotalHour: Scalars["Float"]["input"];
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approverId?: InputMaybe<Scalars["String"]["input"]>;
  budgetDuration: Scalars["Float"]["input"];
  companyLocation: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  creatorId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobDateEnd: Scalars["DateTime"]["input"];
  jobDateStart: Scalars["DateTime"]["input"];
  jobDescription: Scalars["String"]["input"];
  jobName: Scalars["String"]["input"];
  jobType: JobTypes;
  lastUpdatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lastUpdatedById: Scalars["String"]["input"];
  micId: Scalars["String"]["input"];
  status?: InputMaybe<JobStatus>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation: Scalars["String"]["input"];
};

export type InternalJobCodeCreateManyLastUpdatedByInput = {
  abPercentage: Scalars["Float"]["input"];
  actualTotalHour: Scalars["Float"]["input"];
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approverId?: InputMaybe<Scalars["String"]["input"]>;
  budgetDuration: Scalars["Float"]["input"];
  companyLocation: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  creatorId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobDateEnd: Scalars["DateTime"]["input"];
  jobDateStart: Scalars["DateTime"]["input"];
  jobDescription: Scalars["String"]["input"];
  jobName: Scalars["String"]["input"];
  jobType: JobTypes;
  lastUpdatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  micId: Scalars["String"]["input"];
  status?: InputMaybe<JobStatus>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation: Scalars["String"]["input"];
};

export type InternalJobCodeCreateManyLastUpdatedByInputEnvelope = {
  data: Array<InternalJobCodeCreateManyLastUpdatedByInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type InternalJobCodeCreateManyMicInput = {
  abPercentage: Scalars["Float"]["input"];
  actualTotalHour: Scalars["Float"]["input"];
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approverId?: InputMaybe<Scalars["String"]["input"]>;
  budgetDuration: Scalars["Float"]["input"];
  companyLocation: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  creatorId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobDateEnd: Scalars["DateTime"]["input"];
  jobDateStart: Scalars["DateTime"]["input"];
  jobDescription: Scalars["String"]["input"];
  jobName: Scalars["String"]["input"];
  jobType: JobTypes;
  lastUpdatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lastUpdatedById: Scalars["String"]["input"];
  status?: InputMaybe<JobStatus>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation: Scalars["String"]["input"];
};

export type InternalJobCodeCreateManyMicInputEnvelope = {
  data: Array<InternalJobCodeCreateManyMicInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type InternalJobCodeCreateNestedManyWithoutApprovedByInput = {
  connect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<InternalJobCodeCreateOrConnectWithoutApprovedByInput>>;
  create?: InputMaybe<Array<InternalJobCodeCreateWithoutApprovedByInput>>;
  createMany?: InputMaybe<InternalJobCodeCreateManyApprovedByInputEnvelope>;
};

export type InternalJobCodeCreateNestedManyWithoutCreatedByInput = {
  connect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<InternalJobCodeCreateOrConnectWithoutCreatedByInput>>;
  create?: InputMaybe<Array<InternalJobCodeCreateWithoutCreatedByInput>>;
  createMany?: InputMaybe<InternalJobCodeCreateManyCreatedByInputEnvelope>;
};

export type InternalJobCodeCreateNestedManyWithoutLastUpdatedByInput = {
  connect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<InternalJobCodeCreateOrConnectWithoutLastUpdatedByInput>>;
  create?: InputMaybe<Array<InternalJobCodeCreateWithoutLastUpdatedByInput>>;
  createMany?: InputMaybe<InternalJobCodeCreateManyLastUpdatedByInputEnvelope>;
};

export type InternalJobCodeCreateNestedManyWithoutMicInput = {
  connect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<InternalJobCodeCreateOrConnectWithoutMicInput>>;
  create?: InputMaybe<Array<InternalJobCodeCreateWithoutMicInput>>;
  createMany?: InputMaybe<InternalJobCodeCreateManyMicInputEnvelope>;
};

export type InternalJobCodeCreateNestedOneWithoutManhoursInput = {
  connect?: InputMaybe<InternalJobCodeWhereUniqueInput>;
  connectOrCreate?: InputMaybe<InternalJobCodeCreateOrConnectWithoutManhoursInput>;
  create?: InputMaybe<InternalJobCodeCreateWithoutManhoursInput>;
};

export type InternalJobCodeCreateOrConnectWithoutApprovedByInput = {
  create: InternalJobCodeCreateWithoutApprovedByInput;
  where: InternalJobCodeWhereUniqueInput;
};

export type InternalJobCodeCreateOrConnectWithoutCreatedByInput = {
  create: InternalJobCodeCreateWithoutCreatedByInput;
  where: InternalJobCodeWhereUniqueInput;
};

export type InternalJobCodeCreateOrConnectWithoutLastUpdatedByInput = {
  create: InternalJobCodeCreateWithoutLastUpdatedByInput;
  where: InternalJobCodeWhereUniqueInput;
};

export type InternalJobCodeCreateOrConnectWithoutManhoursInput = {
  create: InternalJobCodeCreateWithoutManhoursInput;
  where: InternalJobCodeWhereUniqueInput;
};

export type InternalJobCodeCreateOrConnectWithoutMicInput = {
  create: InternalJobCodeCreateWithoutMicInput;
  where: InternalJobCodeWhereUniqueInput;
};

export type InternalJobCodeCreateWithoutApprovedByInput = {
  abPercentage: Scalars["Float"]["input"];
  actualTotalHour: Scalars["Float"]["input"];
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  budgetDuration: Scalars["Float"]["input"];
  companyLocation: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: UserCreateNestedOneWithoutCreatedInternalJobCodeInput;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobDateEnd: Scalars["DateTime"]["input"];
  jobDateStart: Scalars["DateTime"]["input"];
  jobDescription: Scalars["String"]["input"];
  jobName: Scalars["String"]["input"];
  jobType: JobTypes;
  lastUpdatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lastUpdatedBy: UserCreateNestedOneWithoutLastUpdatedInternalJobCodeInput;
  manhours?: InputMaybe<ManHourCreateNestedManyWithoutInternalJobCodeInput>;
  mic: UserCreateNestedOneWithoutMicOfInternalJobCodeInput;
  status?: InputMaybe<JobStatus>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation: Scalars["String"]["input"];
};

export type InternalJobCodeCreateWithoutCreatedByInput = {
  abPercentage: Scalars["Float"]["input"];
  actualTotalHour: Scalars["Float"]["input"];
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approvedBy?: InputMaybe<UserCreateNestedOneWithoutApprovedInternalJobCodeInput>;
  budgetDuration: Scalars["Float"]["input"];
  companyLocation: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobDateEnd: Scalars["DateTime"]["input"];
  jobDateStart: Scalars["DateTime"]["input"];
  jobDescription: Scalars["String"]["input"];
  jobName: Scalars["String"]["input"];
  jobType: JobTypes;
  lastUpdatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lastUpdatedBy: UserCreateNestedOneWithoutLastUpdatedInternalJobCodeInput;
  manhours?: InputMaybe<ManHourCreateNestedManyWithoutInternalJobCodeInput>;
  mic: UserCreateNestedOneWithoutMicOfInternalJobCodeInput;
  status?: InputMaybe<JobStatus>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation: Scalars["String"]["input"];
};

export type InternalJobCodeCreateWithoutLastUpdatedByInput = {
  abPercentage: Scalars["Float"]["input"];
  actualTotalHour: Scalars["Float"]["input"];
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approvedBy?: InputMaybe<UserCreateNestedOneWithoutApprovedInternalJobCodeInput>;
  budgetDuration: Scalars["Float"]["input"];
  companyLocation: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: UserCreateNestedOneWithoutCreatedInternalJobCodeInput;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobDateEnd: Scalars["DateTime"]["input"];
  jobDateStart: Scalars["DateTime"]["input"];
  jobDescription: Scalars["String"]["input"];
  jobName: Scalars["String"]["input"];
  jobType: JobTypes;
  lastUpdatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  manhours?: InputMaybe<ManHourCreateNestedManyWithoutInternalJobCodeInput>;
  mic: UserCreateNestedOneWithoutMicOfInternalJobCodeInput;
  status?: InputMaybe<JobStatus>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation: Scalars["String"]["input"];
};

export type InternalJobCodeCreateWithoutManhoursInput = {
  abPercentage: Scalars["Float"]["input"];
  actualTotalHour: Scalars["Float"]["input"];
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approvedBy?: InputMaybe<UserCreateNestedOneWithoutApprovedInternalJobCodeInput>;
  budgetDuration: Scalars["Float"]["input"];
  companyLocation: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: UserCreateNestedOneWithoutCreatedInternalJobCodeInput;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobDateEnd: Scalars["DateTime"]["input"];
  jobDateStart: Scalars["DateTime"]["input"];
  jobDescription: Scalars["String"]["input"];
  jobName: Scalars["String"]["input"];
  jobType: JobTypes;
  lastUpdatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lastUpdatedBy: UserCreateNestedOneWithoutLastUpdatedInternalJobCodeInput;
  mic: UserCreateNestedOneWithoutMicOfInternalJobCodeInput;
  status?: InputMaybe<JobStatus>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation: Scalars["String"]["input"];
};

export type InternalJobCodeCreateWithoutMicInput = {
  abPercentage: Scalars["Float"]["input"];
  actualTotalHour: Scalars["Float"]["input"];
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approvedBy?: InputMaybe<UserCreateNestedOneWithoutApprovedInternalJobCodeInput>;
  budgetDuration: Scalars["Float"]["input"];
  companyLocation: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  createdBy: UserCreateNestedOneWithoutCreatedInternalJobCodeInput;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobDateEnd: Scalars["DateTime"]["input"];
  jobDateStart: Scalars["DateTime"]["input"];
  jobDescription: Scalars["String"]["input"];
  jobName: Scalars["String"]["input"];
  jobType: JobTypes;
  lastUpdatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lastUpdatedBy: UserCreateNestedOneWithoutLastUpdatedInternalJobCodeInput;
  manhours?: InputMaybe<ManHourCreateNestedManyWithoutInternalJobCodeInput>;
  status?: InputMaybe<JobStatus>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation: Scalars["String"]["input"];
};

export type InternalJobCodeCreateteamRolesInput = {
  set: Array<Scalars["String"]["input"]>;
};

export type InternalJobCodeDropDownOption = {
  jobCode: Scalars["String"]["output"];
  jobDescription: Scalars["String"]["output"];
  jobName: Scalars["String"]["output"];
};

export type InternalJobCodeGroupByOutputType = {
  _avg?: Maybe<InternalJobCodeAvgAggregateOutputType>;
  _count?: Maybe<InternalJobCodeCountAggregateOutputType>;
  _max?: Maybe<InternalJobCodeMaxAggregateOutputType>;
  _min?: Maybe<InternalJobCodeMinAggregateOutputType>;
  _sum?: Maybe<InternalJobCodeSumAggregateOutputType>;
  abPercentage: Scalars["Float"]["output"];
  actualTotalHour: Scalars["Float"]["output"];
  approvedAt?: Maybe<Scalars["DateTime"]["output"]>;
  approverId?: Maybe<Scalars["String"]["output"]>;
  budgetDuration: Scalars["Float"]["output"];
  companyLocation: Scalars["String"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  creatorId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  jobCode: Scalars["String"]["output"];
  jobDateEnd: Scalars["DateTime"]["output"];
  jobDateStart: Scalars["DateTime"]["output"];
  jobDescription: Scalars["String"]["output"];
  jobName: Scalars["String"]["output"];
  jobType: JobTypes;
  lastUpdatedAt?: Maybe<Scalars["DateTime"]["output"]>;
  lastUpdatedById: Scalars["String"]["output"];
  micId: Scalars["String"]["output"];
  status: JobStatus;
  teamRoles?: Maybe<Array<Scalars["String"]["output"]>>;
  workingLocation: Scalars["String"]["output"];
};

export type InternalJobCodeListRelationFilter = {
  every?: InputMaybe<InternalJobCodeWhereInput>;
  none?: InputMaybe<InternalJobCodeWhereInput>;
  some?: InputMaybe<InternalJobCodeWhereInput>;
};

export type InternalJobCodeMaxAggregateOutputType = {
  abPercentage?: Maybe<Scalars["Float"]["output"]>;
  actualTotalHour?: Maybe<Scalars["Float"]["output"]>;
  approvedAt?: Maybe<Scalars["DateTime"]["output"]>;
  approverId?: Maybe<Scalars["String"]["output"]>;
  budgetDuration?: Maybe<Scalars["Float"]["output"]>;
  companyLocation?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  creatorId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  jobCode?: Maybe<Scalars["String"]["output"]>;
  jobDateEnd?: Maybe<Scalars["DateTime"]["output"]>;
  jobDateStart?: Maybe<Scalars["DateTime"]["output"]>;
  jobDescription?: Maybe<Scalars["String"]["output"]>;
  jobName?: Maybe<Scalars["String"]["output"]>;
  jobType?: Maybe<JobTypes>;
  lastUpdatedAt?: Maybe<Scalars["DateTime"]["output"]>;
  lastUpdatedById?: Maybe<Scalars["String"]["output"]>;
  micId?: Maybe<Scalars["String"]["output"]>;
  status?: Maybe<JobStatus>;
  workingLocation?: Maybe<Scalars["String"]["output"]>;
};

export type InternalJobCodeMaxOrderByAggregateInput = {
  abPercentage?: InputMaybe<SortOrder>;
  actualTotalHour?: InputMaybe<SortOrder>;
  approvedAt?: InputMaybe<SortOrder>;
  approverId?: InputMaybe<SortOrder>;
  budgetDuration?: InputMaybe<SortOrder>;
  companyLocation?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  creatorId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobCode?: InputMaybe<SortOrder>;
  jobDateEnd?: InputMaybe<SortOrder>;
  jobDateStart?: InputMaybe<SortOrder>;
  jobDescription?: InputMaybe<SortOrder>;
  jobName?: InputMaybe<SortOrder>;
  jobType?: InputMaybe<SortOrder>;
  lastUpdatedAt?: InputMaybe<SortOrder>;
  lastUpdatedById?: InputMaybe<SortOrder>;
  micId?: InputMaybe<SortOrder>;
  status?: InputMaybe<SortOrder>;
  workingLocation?: InputMaybe<SortOrder>;
};

export type InternalJobCodeMinAggregateOutputType = {
  abPercentage?: Maybe<Scalars["Float"]["output"]>;
  actualTotalHour?: Maybe<Scalars["Float"]["output"]>;
  approvedAt?: Maybe<Scalars["DateTime"]["output"]>;
  approverId?: Maybe<Scalars["String"]["output"]>;
  budgetDuration?: Maybe<Scalars["Float"]["output"]>;
  companyLocation?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["DateTime"]["output"]>;
  creatorId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  jobCode?: Maybe<Scalars["String"]["output"]>;
  jobDateEnd?: Maybe<Scalars["DateTime"]["output"]>;
  jobDateStart?: Maybe<Scalars["DateTime"]["output"]>;
  jobDescription?: Maybe<Scalars["String"]["output"]>;
  jobName?: Maybe<Scalars["String"]["output"]>;
  jobType?: Maybe<JobTypes>;
  lastUpdatedAt?: Maybe<Scalars["DateTime"]["output"]>;
  lastUpdatedById?: Maybe<Scalars["String"]["output"]>;
  micId?: Maybe<Scalars["String"]["output"]>;
  status?: Maybe<JobStatus>;
  workingLocation?: Maybe<Scalars["String"]["output"]>;
};

export type InternalJobCodeMinOrderByAggregateInput = {
  abPercentage?: InputMaybe<SortOrder>;
  actualTotalHour?: InputMaybe<SortOrder>;
  approvedAt?: InputMaybe<SortOrder>;
  approverId?: InputMaybe<SortOrder>;
  budgetDuration?: InputMaybe<SortOrder>;
  companyLocation?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  creatorId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobCode?: InputMaybe<SortOrder>;
  jobDateEnd?: InputMaybe<SortOrder>;
  jobDateStart?: InputMaybe<SortOrder>;
  jobDescription?: InputMaybe<SortOrder>;
  jobName?: InputMaybe<SortOrder>;
  jobType?: InputMaybe<SortOrder>;
  lastUpdatedAt?: InputMaybe<SortOrder>;
  lastUpdatedById?: InputMaybe<SortOrder>;
  micId?: InputMaybe<SortOrder>;
  status?: InputMaybe<SortOrder>;
  workingLocation?: InputMaybe<SortOrder>;
};

export type InternalJobCodeOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type InternalJobCodeOrderByWithAggregationInput = {
  _avg?: InputMaybe<InternalJobCodeAvgOrderByAggregateInput>;
  _count?: InputMaybe<InternalJobCodeCountOrderByAggregateInput>;
  _max?: InputMaybe<InternalJobCodeMaxOrderByAggregateInput>;
  _min?: InputMaybe<InternalJobCodeMinOrderByAggregateInput>;
  _sum?: InputMaybe<InternalJobCodeSumOrderByAggregateInput>;
  abPercentage?: InputMaybe<SortOrder>;
  actualTotalHour?: InputMaybe<SortOrder>;
  approvedAt?: InputMaybe<SortOrderInput>;
  approverId?: InputMaybe<SortOrderInput>;
  budgetDuration?: InputMaybe<SortOrder>;
  companyLocation?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  creatorId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobCode?: InputMaybe<SortOrder>;
  jobDateEnd?: InputMaybe<SortOrder>;
  jobDateStart?: InputMaybe<SortOrder>;
  jobDescription?: InputMaybe<SortOrder>;
  jobName?: InputMaybe<SortOrder>;
  jobType?: InputMaybe<SortOrder>;
  lastUpdatedAt?: InputMaybe<SortOrderInput>;
  lastUpdatedById?: InputMaybe<SortOrder>;
  micId?: InputMaybe<SortOrder>;
  status?: InputMaybe<SortOrder>;
  teamRoles?: InputMaybe<SortOrder>;
  workingLocation?: InputMaybe<SortOrder>;
};

export type InternalJobCodeOrderByWithRelationInput = {
  abPercentage?: InputMaybe<SortOrder>;
  actualTotalHour?: InputMaybe<SortOrder>;
  approvedAt?: InputMaybe<SortOrderInput>;
  approvedBy?: InputMaybe<UserOrderByWithRelationInput>;
  approverId?: InputMaybe<SortOrderInput>;
  budgetDuration?: InputMaybe<SortOrder>;
  companyLocation?: InputMaybe<SortOrder>;
  createdAt?: InputMaybe<SortOrder>;
  createdBy?: InputMaybe<UserOrderByWithRelationInput>;
  creatorId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobCode?: InputMaybe<SortOrder>;
  jobDateEnd?: InputMaybe<SortOrder>;
  jobDateStart?: InputMaybe<SortOrder>;
  jobDescription?: InputMaybe<SortOrder>;
  jobName?: InputMaybe<SortOrder>;
  jobType?: InputMaybe<SortOrder>;
  lastUpdatedAt?: InputMaybe<SortOrderInput>;
  lastUpdatedBy?: InputMaybe<UserOrderByWithRelationInput>;
  lastUpdatedById?: InputMaybe<SortOrder>;
  manhours?: InputMaybe<ManHourOrderByRelationAggregateInput>;
  mic?: InputMaybe<UserOrderByWithRelationInput>;
  micId?: InputMaybe<SortOrder>;
  status?: InputMaybe<SortOrder>;
  teamRoles?: InputMaybe<SortOrder>;
  workingLocation?: InputMaybe<SortOrder>;
};

export enum InternalJobCodeScalarFieldEnum {
  AbPercentage = "abPercentage",
  ActualTotalHour = "actualTotalHour",
  ApprovedAt = "approvedAt",
  ApproverId = "approverId",
  BudgetDuration = "budgetDuration",
  CompanyLocation = "companyLocation",
  CreatedAt = "createdAt",
  CreatorId = "creatorId",
  Id = "id",
  JobCode = "jobCode",
  JobDateEnd = "jobDateEnd",
  JobDateStart = "jobDateStart",
  JobDescription = "jobDescription",
  JobName = "jobName",
  JobType = "jobType",
  LastUpdatedAt = "lastUpdatedAt",
  LastUpdatedById = "lastUpdatedById",
  MicId = "micId",
  Status = "status",
  TeamRoles = "teamRoles",
  WorkingLocation = "workingLocation",
}

export type InternalJobCodeScalarRelationFilter = {
  is?: InputMaybe<InternalJobCodeWhereInput>;
  isNot?: InputMaybe<InternalJobCodeWhereInput>;
};

export type InternalJobCodeScalarWhereInput = {
  AND?: InputMaybe<Array<InternalJobCodeScalarWhereInput>>;
  NOT?: InputMaybe<Array<InternalJobCodeScalarWhereInput>>;
  OR?: InputMaybe<Array<InternalJobCodeScalarWhereInput>>;
  abPercentage?: InputMaybe<FloatFilter>;
  actualTotalHour?: InputMaybe<FloatFilter>;
  approvedAt?: InputMaybe<DateTimeNullableFilter>;
  approverId?: InputMaybe<StringNullableFilter>;
  budgetDuration?: InputMaybe<FloatFilter>;
  companyLocation?: InputMaybe<StringFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  creatorId?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  jobCode?: InputMaybe<StringFilter>;
  jobDateEnd?: InputMaybe<DateTimeFilter>;
  jobDateStart?: InputMaybe<DateTimeFilter>;
  jobDescription?: InputMaybe<StringFilter>;
  jobName?: InputMaybe<StringFilter>;
  jobType?: InputMaybe<EnumJobTypesFilter>;
  lastUpdatedAt?: InputMaybe<DateTimeNullableFilter>;
  lastUpdatedById?: InputMaybe<StringFilter>;
  micId?: InputMaybe<StringFilter>;
  status?: InputMaybe<EnumJobStatusFilter>;
  teamRoles?: InputMaybe<StringNullableListFilter>;
  workingLocation?: InputMaybe<StringFilter>;
};

export type InternalJobCodeScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<InternalJobCodeScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<InternalJobCodeScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<InternalJobCodeScalarWhereWithAggregatesInput>>;
  abPercentage?: InputMaybe<FloatWithAggregatesFilter>;
  actualTotalHour?: InputMaybe<FloatWithAggregatesFilter>;
  approvedAt?: InputMaybe<DateTimeNullableWithAggregatesFilter>;
  approverId?: InputMaybe<StringNullableWithAggregatesFilter>;
  budgetDuration?: InputMaybe<FloatWithAggregatesFilter>;
  companyLocation?: InputMaybe<StringWithAggregatesFilter>;
  createdAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  creatorId?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  jobCode?: InputMaybe<StringWithAggregatesFilter>;
  jobDateEnd?: InputMaybe<DateTimeWithAggregatesFilter>;
  jobDateStart?: InputMaybe<DateTimeWithAggregatesFilter>;
  jobDescription?: InputMaybe<StringWithAggregatesFilter>;
  jobName?: InputMaybe<StringWithAggregatesFilter>;
  jobType?: InputMaybe<EnumJobTypesWithAggregatesFilter>;
  lastUpdatedAt?: InputMaybe<DateTimeNullableWithAggregatesFilter>;
  lastUpdatedById?: InputMaybe<StringWithAggregatesFilter>;
  micId?: InputMaybe<StringWithAggregatesFilter>;
  status?: InputMaybe<EnumJobStatusWithAggregatesFilter>;
  teamRoles?: InputMaybe<StringNullableListFilter>;
  workingLocation?: InputMaybe<StringWithAggregatesFilter>;
};

export type InternalJobCodeSumAggregateOutputType = {
  abPercentage?: Maybe<Scalars["Float"]["output"]>;
  actualTotalHour?: Maybe<Scalars["Float"]["output"]>;
  budgetDuration?: Maybe<Scalars["Float"]["output"]>;
};

export type InternalJobCodeSumOrderByAggregateInput = {
  abPercentage?: InputMaybe<SortOrder>;
  actualTotalHour?: InputMaybe<SortOrder>;
  budgetDuration?: InputMaybe<SortOrder>;
};

export type InternalJobCodeUncheckedCreateInput = {
  abPercentage: Scalars["Float"]["input"];
  actualTotalHour: Scalars["Float"]["input"];
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approverId?: InputMaybe<Scalars["String"]["input"]>;
  budgetDuration: Scalars["Float"]["input"];
  companyLocation: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  creatorId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobDateEnd: Scalars["DateTime"]["input"];
  jobDateStart: Scalars["DateTime"]["input"];
  jobDescription: Scalars["String"]["input"];
  jobName: Scalars["String"]["input"];
  jobType: JobTypes;
  lastUpdatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lastUpdatedById: Scalars["String"]["input"];
  manhours?: InputMaybe<ManHourUncheckedCreateNestedManyWithoutInternalJobCodeInput>;
  micId: Scalars["String"]["input"];
  status?: InputMaybe<JobStatus>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation: Scalars["String"]["input"];
};

export type InternalJobCodeUncheckedCreateNestedManyWithoutApprovedByInput = {
  connect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<InternalJobCodeCreateOrConnectWithoutApprovedByInput>>;
  create?: InputMaybe<Array<InternalJobCodeCreateWithoutApprovedByInput>>;
  createMany?: InputMaybe<InternalJobCodeCreateManyApprovedByInputEnvelope>;
};

export type InternalJobCodeUncheckedCreateNestedManyWithoutCreatedByInput = {
  connect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<InternalJobCodeCreateOrConnectWithoutCreatedByInput>>;
  create?: InputMaybe<Array<InternalJobCodeCreateWithoutCreatedByInput>>;
  createMany?: InputMaybe<InternalJobCodeCreateManyCreatedByInputEnvelope>;
};

export type InternalJobCodeUncheckedCreateNestedManyWithoutLastUpdatedByInput = {
  connect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<InternalJobCodeCreateOrConnectWithoutLastUpdatedByInput>>;
  create?: InputMaybe<Array<InternalJobCodeCreateWithoutLastUpdatedByInput>>;
  createMany?: InputMaybe<InternalJobCodeCreateManyLastUpdatedByInputEnvelope>;
};

export type InternalJobCodeUncheckedCreateNestedManyWithoutMicInput = {
  connect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<InternalJobCodeCreateOrConnectWithoutMicInput>>;
  create?: InputMaybe<Array<InternalJobCodeCreateWithoutMicInput>>;
  createMany?: InputMaybe<InternalJobCodeCreateManyMicInputEnvelope>;
};

export type InternalJobCodeUncheckedCreateWithoutApprovedByInput = {
  abPercentage: Scalars["Float"]["input"];
  actualTotalHour: Scalars["Float"]["input"];
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  budgetDuration: Scalars["Float"]["input"];
  companyLocation: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  creatorId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobDateEnd: Scalars["DateTime"]["input"];
  jobDateStart: Scalars["DateTime"]["input"];
  jobDescription: Scalars["String"]["input"];
  jobName: Scalars["String"]["input"];
  jobType: JobTypes;
  lastUpdatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lastUpdatedById: Scalars["String"]["input"];
  manhours?: InputMaybe<ManHourUncheckedCreateNestedManyWithoutInternalJobCodeInput>;
  micId: Scalars["String"]["input"];
  status?: InputMaybe<JobStatus>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation: Scalars["String"]["input"];
};

export type InternalJobCodeUncheckedCreateWithoutCreatedByInput = {
  abPercentage: Scalars["Float"]["input"];
  actualTotalHour: Scalars["Float"]["input"];
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approverId?: InputMaybe<Scalars["String"]["input"]>;
  budgetDuration: Scalars["Float"]["input"];
  companyLocation: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobDateEnd: Scalars["DateTime"]["input"];
  jobDateStart: Scalars["DateTime"]["input"];
  jobDescription: Scalars["String"]["input"];
  jobName: Scalars["String"]["input"];
  jobType: JobTypes;
  lastUpdatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lastUpdatedById: Scalars["String"]["input"];
  manhours?: InputMaybe<ManHourUncheckedCreateNestedManyWithoutInternalJobCodeInput>;
  micId: Scalars["String"]["input"];
  status?: InputMaybe<JobStatus>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation: Scalars["String"]["input"];
};

export type InternalJobCodeUncheckedCreateWithoutLastUpdatedByInput = {
  abPercentage: Scalars["Float"]["input"];
  actualTotalHour: Scalars["Float"]["input"];
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approverId?: InputMaybe<Scalars["String"]["input"]>;
  budgetDuration: Scalars["Float"]["input"];
  companyLocation: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  creatorId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobDateEnd: Scalars["DateTime"]["input"];
  jobDateStart: Scalars["DateTime"]["input"];
  jobDescription: Scalars["String"]["input"];
  jobName: Scalars["String"]["input"];
  jobType: JobTypes;
  lastUpdatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  manhours?: InputMaybe<ManHourUncheckedCreateNestedManyWithoutInternalJobCodeInput>;
  micId: Scalars["String"]["input"];
  status?: InputMaybe<JobStatus>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation: Scalars["String"]["input"];
};

export type InternalJobCodeUncheckedCreateWithoutManhoursInput = {
  abPercentage: Scalars["Float"]["input"];
  actualTotalHour: Scalars["Float"]["input"];
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approverId?: InputMaybe<Scalars["String"]["input"]>;
  budgetDuration: Scalars["Float"]["input"];
  companyLocation: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  creatorId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobDateEnd: Scalars["DateTime"]["input"];
  jobDateStart: Scalars["DateTime"]["input"];
  jobDescription: Scalars["String"]["input"];
  jobName: Scalars["String"]["input"];
  jobType: JobTypes;
  lastUpdatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lastUpdatedById: Scalars["String"]["input"];
  micId: Scalars["String"]["input"];
  status?: InputMaybe<JobStatus>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation: Scalars["String"]["input"];
};

export type InternalJobCodeUncheckedCreateWithoutMicInput = {
  abPercentage: Scalars["Float"]["input"];
  actualTotalHour: Scalars["Float"]["input"];
  approvedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  approverId?: InputMaybe<Scalars["String"]["input"]>;
  budgetDuration: Scalars["Float"]["input"];
  companyLocation: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  creatorId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobDateEnd: Scalars["DateTime"]["input"];
  jobDateStart: Scalars["DateTime"]["input"];
  jobDescription: Scalars["String"]["input"];
  jobName: Scalars["String"]["input"];
  jobType: JobTypes;
  lastUpdatedAt?: InputMaybe<Scalars["DateTime"]["input"]>;
  lastUpdatedById: Scalars["String"]["input"];
  manhours?: InputMaybe<ManHourUncheckedCreateNestedManyWithoutInternalJobCodeInput>;
  status?: InputMaybe<JobStatus>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation: Scalars["String"]["input"];
};

export type InternalJobCodeUncheckedUpdateInput = {
  abPercentage?: InputMaybe<FloatFieldUpdateOperationsInput>;
  actualTotalHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  budgetDuration?: InputMaybe<FloatFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  creatorId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobDateEnd?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDateStart?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDescription?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobType?: InputMaybe<EnumJobTypesFieldUpdateOperationsInput>;
  lastUpdatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  lastUpdatedById?: InputMaybe<StringFieldUpdateOperationsInput>;
  manhours?: InputMaybe<ManHourUncheckedUpdateManyWithoutInternalJobCodeNestedInput>;
  micId?: InputMaybe<StringFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InternalJobCodeUncheckedUpdateManyInput = {
  abPercentage?: InputMaybe<FloatFieldUpdateOperationsInput>;
  actualTotalHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  budgetDuration?: InputMaybe<FloatFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  creatorId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobDateEnd?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDateStart?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDescription?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobType?: InputMaybe<EnumJobTypesFieldUpdateOperationsInput>;
  lastUpdatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  lastUpdatedById?: InputMaybe<StringFieldUpdateOperationsInput>;
  micId?: InputMaybe<StringFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InternalJobCodeUncheckedUpdateManyWithoutApprovedByInput = {
  abPercentage?: InputMaybe<FloatFieldUpdateOperationsInput>;
  actualTotalHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  budgetDuration?: InputMaybe<FloatFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  creatorId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobDateEnd?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDateStart?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDescription?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobType?: InputMaybe<EnumJobTypesFieldUpdateOperationsInput>;
  lastUpdatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  lastUpdatedById?: InputMaybe<StringFieldUpdateOperationsInput>;
  micId?: InputMaybe<StringFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InternalJobCodeUncheckedUpdateManyWithoutApprovedByNestedInput = {
  connect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<InternalJobCodeCreateOrConnectWithoutApprovedByInput>>;
  create?: InputMaybe<Array<InternalJobCodeCreateWithoutApprovedByInput>>;
  createMany?: InputMaybe<InternalJobCodeCreateManyApprovedByInputEnvelope>;
  delete?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<InternalJobCodeScalarWhereInput>>;
  disconnect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  set?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  update?: InputMaybe<Array<InternalJobCodeUpdateWithWhereUniqueWithoutApprovedByInput>>;
  updateMany?: InputMaybe<Array<InternalJobCodeUpdateManyWithWhereWithoutApprovedByInput>>;
  upsert?: InputMaybe<Array<InternalJobCodeUpsertWithWhereUniqueWithoutApprovedByInput>>;
};

export type InternalJobCodeUncheckedUpdateManyWithoutCreatedByInput = {
  abPercentage?: InputMaybe<FloatFieldUpdateOperationsInput>;
  actualTotalHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  budgetDuration?: InputMaybe<FloatFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobDateEnd?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDateStart?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDescription?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobType?: InputMaybe<EnumJobTypesFieldUpdateOperationsInput>;
  lastUpdatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  lastUpdatedById?: InputMaybe<StringFieldUpdateOperationsInput>;
  micId?: InputMaybe<StringFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InternalJobCodeUncheckedUpdateManyWithoutCreatedByNestedInput = {
  connect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<InternalJobCodeCreateOrConnectWithoutCreatedByInput>>;
  create?: InputMaybe<Array<InternalJobCodeCreateWithoutCreatedByInput>>;
  createMany?: InputMaybe<InternalJobCodeCreateManyCreatedByInputEnvelope>;
  delete?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<InternalJobCodeScalarWhereInput>>;
  disconnect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  set?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  update?: InputMaybe<Array<InternalJobCodeUpdateWithWhereUniqueWithoutCreatedByInput>>;
  updateMany?: InputMaybe<Array<InternalJobCodeUpdateManyWithWhereWithoutCreatedByInput>>;
  upsert?: InputMaybe<Array<InternalJobCodeUpsertWithWhereUniqueWithoutCreatedByInput>>;
};

export type InternalJobCodeUncheckedUpdateManyWithoutLastUpdatedByInput = {
  abPercentage?: InputMaybe<FloatFieldUpdateOperationsInput>;
  actualTotalHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  budgetDuration?: InputMaybe<FloatFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  creatorId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobDateEnd?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDateStart?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDescription?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobType?: InputMaybe<EnumJobTypesFieldUpdateOperationsInput>;
  lastUpdatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  micId?: InputMaybe<StringFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InternalJobCodeUncheckedUpdateManyWithoutLastUpdatedByNestedInput = {
  connect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<InternalJobCodeCreateOrConnectWithoutLastUpdatedByInput>>;
  create?: InputMaybe<Array<InternalJobCodeCreateWithoutLastUpdatedByInput>>;
  createMany?: InputMaybe<InternalJobCodeCreateManyLastUpdatedByInputEnvelope>;
  delete?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<InternalJobCodeScalarWhereInput>>;
  disconnect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  set?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  update?: InputMaybe<Array<InternalJobCodeUpdateWithWhereUniqueWithoutLastUpdatedByInput>>;
  updateMany?: InputMaybe<Array<InternalJobCodeUpdateManyWithWhereWithoutLastUpdatedByInput>>;
  upsert?: InputMaybe<Array<InternalJobCodeUpsertWithWhereUniqueWithoutLastUpdatedByInput>>;
};

export type InternalJobCodeUncheckedUpdateManyWithoutMicInput = {
  abPercentage?: InputMaybe<FloatFieldUpdateOperationsInput>;
  actualTotalHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  budgetDuration?: InputMaybe<FloatFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  creatorId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobDateEnd?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDateStart?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDescription?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobType?: InputMaybe<EnumJobTypesFieldUpdateOperationsInput>;
  lastUpdatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  lastUpdatedById?: InputMaybe<StringFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InternalJobCodeUncheckedUpdateManyWithoutMicNestedInput = {
  connect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<InternalJobCodeCreateOrConnectWithoutMicInput>>;
  create?: InputMaybe<Array<InternalJobCodeCreateWithoutMicInput>>;
  createMany?: InputMaybe<InternalJobCodeCreateManyMicInputEnvelope>;
  delete?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<InternalJobCodeScalarWhereInput>>;
  disconnect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  set?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  update?: InputMaybe<Array<InternalJobCodeUpdateWithWhereUniqueWithoutMicInput>>;
  updateMany?: InputMaybe<Array<InternalJobCodeUpdateManyWithWhereWithoutMicInput>>;
  upsert?: InputMaybe<Array<InternalJobCodeUpsertWithWhereUniqueWithoutMicInput>>;
};

export type InternalJobCodeUncheckedUpdateWithoutApprovedByInput = {
  abPercentage?: InputMaybe<FloatFieldUpdateOperationsInput>;
  actualTotalHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  budgetDuration?: InputMaybe<FloatFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  creatorId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobDateEnd?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDateStart?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDescription?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobType?: InputMaybe<EnumJobTypesFieldUpdateOperationsInput>;
  lastUpdatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  lastUpdatedById?: InputMaybe<StringFieldUpdateOperationsInput>;
  manhours?: InputMaybe<ManHourUncheckedUpdateManyWithoutInternalJobCodeNestedInput>;
  micId?: InputMaybe<StringFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InternalJobCodeUncheckedUpdateWithoutCreatedByInput = {
  abPercentage?: InputMaybe<FloatFieldUpdateOperationsInput>;
  actualTotalHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  budgetDuration?: InputMaybe<FloatFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobDateEnd?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDateStart?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDescription?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobType?: InputMaybe<EnumJobTypesFieldUpdateOperationsInput>;
  lastUpdatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  lastUpdatedById?: InputMaybe<StringFieldUpdateOperationsInput>;
  manhours?: InputMaybe<ManHourUncheckedUpdateManyWithoutInternalJobCodeNestedInput>;
  micId?: InputMaybe<StringFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InternalJobCodeUncheckedUpdateWithoutLastUpdatedByInput = {
  abPercentage?: InputMaybe<FloatFieldUpdateOperationsInput>;
  actualTotalHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  budgetDuration?: InputMaybe<FloatFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  creatorId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobDateEnd?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDateStart?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDescription?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobType?: InputMaybe<EnumJobTypesFieldUpdateOperationsInput>;
  lastUpdatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  manhours?: InputMaybe<ManHourUncheckedUpdateManyWithoutInternalJobCodeNestedInput>;
  micId?: InputMaybe<StringFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InternalJobCodeUncheckedUpdateWithoutManhoursInput = {
  abPercentage?: InputMaybe<FloatFieldUpdateOperationsInput>;
  actualTotalHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  budgetDuration?: InputMaybe<FloatFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  creatorId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobDateEnd?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDateStart?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDescription?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobType?: InputMaybe<EnumJobTypesFieldUpdateOperationsInput>;
  lastUpdatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  lastUpdatedById?: InputMaybe<StringFieldUpdateOperationsInput>;
  micId?: InputMaybe<StringFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InternalJobCodeUncheckedUpdateWithoutMicInput = {
  abPercentage?: InputMaybe<FloatFieldUpdateOperationsInput>;
  actualTotalHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approverId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  budgetDuration?: InputMaybe<FloatFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  creatorId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobDateEnd?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDateStart?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDescription?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobType?: InputMaybe<EnumJobTypesFieldUpdateOperationsInput>;
  lastUpdatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  lastUpdatedById?: InputMaybe<StringFieldUpdateOperationsInput>;
  manhours?: InputMaybe<ManHourUncheckedUpdateManyWithoutInternalJobCodeNestedInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InternalJobCodeUpdateInput = {
  abPercentage?: InputMaybe<FloatFieldUpdateOperationsInput>;
  actualTotalHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approvedBy?: InputMaybe<UserUpdateOneWithoutApprovedInternalJobCodeNestedInput>;
  budgetDuration?: InputMaybe<FloatFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<UserUpdateOneRequiredWithoutCreatedInternalJobCodeNestedInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobDateEnd?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDateStart?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDescription?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobType?: InputMaybe<EnumJobTypesFieldUpdateOperationsInput>;
  lastUpdatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  lastUpdatedBy?: InputMaybe<UserUpdateOneRequiredWithoutLastUpdatedInternalJobCodeNestedInput>;
  manhours?: InputMaybe<ManHourUpdateManyWithoutInternalJobCodeNestedInput>;
  mic?: InputMaybe<UserUpdateOneRequiredWithoutMicOfInternalJobCodeNestedInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InternalJobCodeUpdateManyMutationInput = {
  abPercentage?: InputMaybe<FloatFieldUpdateOperationsInput>;
  actualTotalHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  budgetDuration?: InputMaybe<FloatFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobDateEnd?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDateStart?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDescription?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobType?: InputMaybe<EnumJobTypesFieldUpdateOperationsInput>;
  lastUpdatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InternalJobCodeUpdateManyWithWhereWithoutApprovedByInput = {
  data: InternalJobCodeUpdateManyMutationInput;
  where: InternalJobCodeScalarWhereInput;
};

export type InternalJobCodeUpdateManyWithWhereWithoutCreatedByInput = {
  data: InternalJobCodeUpdateManyMutationInput;
  where: InternalJobCodeScalarWhereInput;
};

export type InternalJobCodeUpdateManyWithWhereWithoutLastUpdatedByInput = {
  data: InternalJobCodeUpdateManyMutationInput;
  where: InternalJobCodeScalarWhereInput;
};

export type InternalJobCodeUpdateManyWithWhereWithoutMicInput = {
  data: InternalJobCodeUpdateManyMutationInput;
  where: InternalJobCodeScalarWhereInput;
};

export type InternalJobCodeUpdateManyWithoutApprovedByNestedInput = {
  connect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<InternalJobCodeCreateOrConnectWithoutApprovedByInput>>;
  create?: InputMaybe<Array<InternalJobCodeCreateWithoutApprovedByInput>>;
  createMany?: InputMaybe<InternalJobCodeCreateManyApprovedByInputEnvelope>;
  delete?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<InternalJobCodeScalarWhereInput>>;
  disconnect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  set?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  update?: InputMaybe<Array<InternalJobCodeUpdateWithWhereUniqueWithoutApprovedByInput>>;
  updateMany?: InputMaybe<Array<InternalJobCodeUpdateManyWithWhereWithoutApprovedByInput>>;
  upsert?: InputMaybe<Array<InternalJobCodeUpsertWithWhereUniqueWithoutApprovedByInput>>;
};

export type InternalJobCodeUpdateManyWithoutCreatedByNestedInput = {
  connect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<InternalJobCodeCreateOrConnectWithoutCreatedByInput>>;
  create?: InputMaybe<Array<InternalJobCodeCreateWithoutCreatedByInput>>;
  createMany?: InputMaybe<InternalJobCodeCreateManyCreatedByInputEnvelope>;
  delete?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<InternalJobCodeScalarWhereInput>>;
  disconnect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  set?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  update?: InputMaybe<Array<InternalJobCodeUpdateWithWhereUniqueWithoutCreatedByInput>>;
  updateMany?: InputMaybe<Array<InternalJobCodeUpdateManyWithWhereWithoutCreatedByInput>>;
  upsert?: InputMaybe<Array<InternalJobCodeUpsertWithWhereUniqueWithoutCreatedByInput>>;
};

export type InternalJobCodeUpdateManyWithoutLastUpdatedByNestedInput = {
  connect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<InternalJobCodeCreateOrConnectWithoutLastUpdatedByInput>>;
  create?: InputMaybe<Array<InternalJobCodeCreateWithoutLastUpdatedByInput>>;
  createMany?: InputMaybe<InternalJobCodeCreateManyLastUpdatedByInputEnvelope>;
  delete?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<InternalJobCodeScalarWhereInput>>;
  disconnect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  set?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  update?: InputMaybe<Array<InternalJobCodeUpdateWithWhereUniqueWithoutLastUpdatedByInput>>;
  updateMany?: InputMaybe<Array<InternalJobCodeUpdateManyWithWhereWithoutLastUpdatedByInput>>;
  upsert?: InputMaybe<Array<InternalJobCodeUpsertWithWhereUniqueWithoutLastUpdatedByInput>>;
};

export type InternalJobCodeUpdateManyWithoutMicNestedInput = {
  connect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<InternalJobCodeCreateOrConnectWithoutMicInput>>;
  create?: InputMaybe<Array<InternalJobCodeCreateWithoutMicInput>>;
  createMany?: InputMaybe<InternalJobCodeCreateManyMicInputEnvelope>;
  delete?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<InternalJobCodeScalarWhereInput>>;
  disconnect?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  set?: InputMaybe<Array<InternalJobCodeWhereUniqueInput>>;
  update?: InputMaybe<Array<InternalJobCodeUpdateWithWhereUniqueWithoutMicInput>>;
  updateMany?: InputMaybe<Array<InternalJobCodeUpdateManyWithWhereWithoutMicInput>>;
  upsert?: InputMaybe<Array<InternalJobCodeUpsertWithWhereUniqueWithoutMicInput>>;
};

export type InternalJobCodeUpdateOneRequiredWithoutManhoursNestedInput = {
  connect?: InputMaybe<InternalJobCodeWhereUniqueInput>;
  connectOrCreate?: InputMaybe<InternalJobCodeCreateOrConnectWithoutManhoursInput>;
  create?: InputMaybe<InternalJobCodeCreateWithoutManhoursInput>;
  update?: InputMaybe<InternalJobCodeUpdateToOneWithWhereWithoutManhoursInput>;
  upsert?: InputMaybe<InternalJobCodeUpsertWithoutManhoursInput>;
};

export type InternalJobCodeUpdateToOneWithWhereWithoutManhoursInput = {
  data: InternalJobCodeUpdateWithoutManhoursInput;
  where?: InputMaybe<InternalJobCodeWhereInput>;
};

export type InternalJobCodeUpdateWithWhereUniqueWithoutApprovedByInput = {
  data: InternalJobCodeUpdateWithoutApprovedByInput;
  where: InternalJobCodeWhereUniqueInput;
};

export type InternalJobCodeUpdateWithWhereUniqueWithoutCreatedByInput = {
  data: InternalJobCodeUpdateWithoutCreatedByInput;
  where: InternalJobCodeWhereUniqueInput;
};

export type InternalJobCodeUpdateWithWhereUniqueWithoutLastUpdatedByInput = {
  data: InternalJobCodeUpdateWithoutLastUpdatedByInput;
  where: InternalJobCodeWhereUniqueInput;
};

export type InternalJobCodeUpdateWithWhereUniqueWithoutMicInput = {
  data: InternalJobCodeUpdateWithoutMicInput;
  where: InternalJobCodeWhereUniqueInput;
};

export type InternalJobCodeUpdateWithoutApprovedByInput = {
  abPercentage?: InputMaybe<FloatFieldUpdateOperationsInput>;
  actualTotalHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  budgetDuration?: InputMaybe<FloatFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<UserUpdateOneRequiredWithoutCreatedInternalJobCodeNestedInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobDateEnd?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDateStart?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDescription?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobType?: InputMaybe<EnumJobTypesFieldUpdateOperationsInput>;
  lastUpdatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  lastUpdatedBy?: InputMaybe<UserUpdateOneRequiredWithoutLastUpdatedInternalJobCodeNestedInput>;
  manhours?: InputMaybe<ManHourUpdateManyWithoutInternalJobCodeNestedInput>;
  mic?: InputMaybe<UserUpdateOneRequiredWithoutMicOfInternalJobCodeNestedInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InternalJobCodeUpdateWithoutCreatedByInput = {
  abPercentage?: InputMaybe<FloatFieldUpdateOperationsInput>;
  actualTotalHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approvedBy?: InputMaybe<UserUpdateOneWithoutApprovedInternalJobCodeNestedInput>;
  budgetDuration?: InputMaybe<FloatFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobDateEnd?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDateStart?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDescription?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobType?: InputMaybe<EnumJobTypesFieldUpdateOperationsInput>;
  lastUpdatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  lastUpdatedBy?: InputMaybe<UserUpdateOneRequiredWithoutLastUpdatedInternalJobCodeNestedInput>;
  manhours?: InputMaybe<ManHourUpdateManyWithoutInternalJobCodeNestedInput>;
  mic?: InputMaybe<UserUpdateOneRequiredWithoutMicOfInternalJobCodeNestedInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InternalJobCodeUpdateWithoutLastUpdatedByInput = {
  abPercentage?: InputMaybe<FloatFieldUpdateOperationsInput>;
  actualTotalHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approvedBy?: InputMaybe<UserUpdateOneWithoutApprovedInternalJobCodeNestedInput>;
  budgetDuration?: InputMaybe<FloatFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<UserUpdateOneRequiredWithoutCreatedInternalJobCodeNestedInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobDateEnd?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDateStart?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDescription?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobType?: InputMaybe<EnumJobTypesFieldUpdateOperationsInput>;
  lastUpdatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  manhours?: InputMaybe<ManHourUpdateManyWithoutInternalJobCodeNestedInput>;
  mic?: InputMaybe<UserUpdateOneRequiredWithoutMicOfInternalJobCodeNestedInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InternalJobCodeUpdateWithoutManhoursInput = {
  abPercentage?: InputMaybe<FloatFieldUpdateOperationsInput>;
  actualTotalHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approvedBy?: InputMaybe<UserUpdateOneWithoutApprovedInternalJobCodeNestedInput>;
  budgetDuration?: InputMaybe<FloatFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<UserUpdateOneRequiredWithoutCreatedInternalJobCodeNestedInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobDateEnd?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDateStart?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDescription?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobType?: InputMaybe<EnumJobTypesFieldUpdateOperationsInput>;
  lastUpdatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  lastUpdatedBy?: InputMaybe<UserUpdateOneRequiredWithoutLastUpdatedInternalJobCodeNestedInput>;
  mic?: InputMaybe<UserUpdateOneRequiredWithoutMicOfInternalJobCodeNestedInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InternalJobCodeUpdateWithoutMicInput = {
  abPercentage?: InputMaybe<FloatFieldUpdateOperationsInput>;
  actualTotalHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  approvedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  approvedBy?: InputMaybe<UserUpdateOneWithoutApprovedInternalJobCodeNestedInput>;
  budgetDuration?: InputMaybe<FloatFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  createdBy?: InputMaybe<UserUpdateOneRequiredWithoutCreatedInternalJobCodeNestedInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobDateEnd?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDateStart?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  jobDescription?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobType?: InputMaybe<EnumJobTypesFieldUpdateOperationsInput>;
  lastUpdatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  lastUpdatedBy?: InputMaybe<UserUpdateOneRequiredWithoutLastUpdatedInternalJobCodeNestedInput>;
  manhours?: InputMaybe<ManHourUpdateManyWithoutInternalJobCodeNestedInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
  workingLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type InternalJobCodeUpdateteamRolesInput = {
  push?: InputMaybe<Array<Scalars["String"]["input"]>>;
  set?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type InternalJobCodeUpsertWithWhereUniqueWithoutApprovedByInput = {
  create: InternalJobCodeCreateWithoutApprovedByInput;
  update: InternalJobCodeUpdateWithoutApprovedByInput;
  where: InternalJobCodeWhereUniqueInput;
};

export type InternalJobCodeUpsertWithWhereUniqueWithoutCreatedByInput = {
  create: InternalJobCodeCreateWithoutCreatedByInput;
  update: InternalJobCodeUpdateWithoutCreatedByInput;
  where: InternalJobCodeWhereUniqueInput;
};

export type InternalJobCodeUpsertWithWhereUniqueWithoutLastUpdatedByInput = {
  create: InternalJobCodeCreateWithoutLastUpdatedByInput;
  update: InternalJobCodeUpdateWithoutLastUpdatedByInput;
  where: InternalJobCodeWhereUniqueInput;
};

export type InternalJobCodeUpsertWithWhereUniqueWithoutMicInput = {
  create: InternalJobCodeCreateWithoutMicInput;
  update: InternalJobCodeUpdateWithoutMicInput;
  where: InternalJobCodeWhereUniqueInput;
};

export type InternalJobCodeUpsertWithoutManhoursInput = {
  create: InternalJobCodeCreateWithoutManhoursInput;
  update: InternalJobCodeUpdateWithoutManhoursInput;
  where?: InputMaybe<InternalJobCodeWhereInput>;
};

export type InternalJobCodeWhereInput = {
  AND?: InputMaybe<Array<InternalJobCodeWhereInput>>;
  NOT?: InputMaybe<Array<InternalJobCodeWhereInput>>;
  OR?: InputMaybe<Array<InternalJobCodeWhereInput>>;
  abPercentage?: InputMaybe<FloatFilter>;
  actualTotalHour?: InputMaybe<FloatFilter>;
  approvedAt?: InputMaybe<DateTimeNullableFilter>;
  approvedBy?: InputMaybe<UserNullableScalarRelationFilter>;
  approverId?: InputMaybe<StringNullableFilter>;
  budgetDuration?: InputMaybe<FloatFilter>;
  companyLocation?: InputMaybe<StringFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  createdBy?: InputMaybe<UserScalarRelationFilter>;
  creatorId?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  jobCode?: InputMaybe<StringFilter>;
  jobDateEnd?: InputMaybe<DateTimeFilter>;
  jobDateStart?: InputMaybe<DateTimeFilter>;
  jobDescription?: InputMaybe<StringFilter>;
  jobName?: InputMaybe<StringFilter>;
  jobType?: InputMaybe<EnumJobTypesFilter>;
  lastUpdatedAt?: InputMaybe<DateTimeNullableFilter>;
  lastUpdatedBy?: InputMaybe<UserScalarRelationFilter>;
  lastUpdatedById?: InputMaybe<StringFilter>;
  manhours?: InputMaybe<ManHourListRelationFilter>;
  mic?: InputMaybe<UserScalarRelationFilter>;
  micId?: InputMaybe<StringFilter>;
  status?: InputMaybe<EnumJobStatusFilter>;
  teamRoles?: InputMaybe<StringNullableListFilter>;
  workingLocation?: InputMaybe<StringFilter>;
};

export type InternalJobCodeWhereUniqueInput = {
  AND?: InputMaybe<Array<InternalJobCodeWhereInput>>;
  NOT?: InputMaybe<Array<InternalJobCodeWhereInput>>;
  OR?: InputMaybe<Array<InternalJobCodeWhereInput>>;
  abPercentage?: InputMaybe<FloatFilter>;
  actualTotalHour?: InputMaybe<FloatFilter>;
  approvedAt?: InputMaybe<DateTimeNullableFilter>;
  approvedBy?: InputMaybe<UserNullableScalarRelationFilter>;
  approverId?: InputMaybe<StringNullableFilter>;
  budgetDuration?: InputMaybe<FloatFilter>;
  companyLocation?: InputMaybe<StringFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  createdBy?: InputMaybe<UserScalarRelationFilter>;
  creatorId?: InputMaybe<StringFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode?: InputMaybe<Scalars["String"]["input"]>;
  jobDateEnd?: InputMaybe<DateTimeFilter>;
  jobDateStart?: InputMaybe<DateTimeFilter>;
  jobDescription?: InputMaybe<StringFilter>;
  jobName?: InputMaybe<StringFilter>;
  jobType?: InputMaybe<EnumJobTypesFilter>;
  lastUpdatedAt?: InputMaybe<DateTimeNullableFilter>;
  lastUpdatedBy?: InputMaybe<UserScalarRelationFilter>;
  lastUpdatedById?: InputMaybe<StringFilter>;
  manhours?: InputMaybe<ManHourListRelationFilter>;
  mic?: InputMaybe<UserScalarRelationFilter>;
  micId?: InputMaybe<StringFilter>;
  status?: InputMaybe<EnumJobStatusFilter>;
  teamRoles?: InputMaybe<StringNullableListFilter>;
  workingLocation?: InputMaybe<StringFilter>;
};

export type InternalJobCodes = {
  data: Array<Maybe<InternalJobCode>>;
  total: Scalars["Int"]["output"];
};

export enum JobStatus {
  Active = "ACTIVE",
  Cancelled = "CANCELLED",
  Expired = "EXPIRED",
  Initial = "INITIAL",
  Pending = "PENDING",
  Rejected = "REJECTED",
  Terminated = "TERMINATED",
}

export enum JobTypes {
  Ce = "CE",
  It = "IT",
  Mk = "MK",
  Mt = "MT",
  Ot = "OT",
  Rc = "RC",
  Rs = "RS",
  Tb = "TB",
  Tg = "TG",
}

export type ManHour = {
  InternalJobCode: InternalJobCode;
  User: User;
  actualHour: Scalars["Float"]["output"];
  budgetHour: Scalars["Float"]["output"];
  id: Scalars["String"]["output"];
  internalJobCodeId: Scalars["String"]["output"];
  userId: Scalars["String"]["output"];
};

export type ManHourAvgAggregateOutputType = {
  actualHour?: Maybe<Scalars["Float"]["output"]>;
  budgetHour?: Maybe<Scalars["Float"]["output"]>;
};

export type ManHourAvgOrderByAggregateInput = {
  actualHour?: InputMaybe<SortOrder>;
  budgetHour?: InputMaybe<SortOrder>;
};

export type ManHourCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  actualHour: Scalars["Int"]["output"];
  budgetHour: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  internalJobCodeId: Scalars["Int"]["output"];
  userId: Scalars["Int"]["output"];
};

export type ManHourCountOrderByAggregateInput = {
  actualHour?: InputMaybe<SortOrder>;
  budgetHour?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  internalJobCodeId?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type ManHourCreateInput = {
  InternalJobCode: InternalJobCodeCreateNestedOneWithoutManhoursInput;
  User: UserCreateNestedOneWithoutManHourInput;
  actualHour: Scalars["Float"]["input"];
  budgetHour: Scalars["Float"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type ManHourCreateManyInput = {
  actualHour: Scalars["Float"]["input"];
  budgetHour: Scalars["Float"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  internalJobCodeId: Scalars["String"]["input"];
  userId: Scalars["String"]["input"];
};

export type ManHourCreateManyInternalJobCodeInput = {
  actualHour: Scalars["Float"]["input"];
  budgetHour: Scalars["Float"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  userId: Scalars["String"]["input"];
};

export type ManHourCreateManyInternalJobCodeInputEnvelope = {
  data: Array<ManHourCreateManyInternalJobCodeInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type ManHourCreateManyUserInput = {
  actualHour: Scalars["Float"]["input"];
  budgetHour: Scalars["Float"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  internalJobCodeId: Scalars["String"]["input"];
};

export type ManHourCreateManyUserInputEnvelope = {
  data: Array<ManHourCreateManyUserInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type ManHourCreateNestedManyWithoutInternalJobCodeInput = {
  connect?: InputMaybe<Array<ManHourWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ManHourCreateOrConnectWithoutInternalJobCodeInput>>;
  create?: InputMaybe<Array<ManHourCreateWithoutInternalJobCodeInput>>;
  createMany?: InputMaybe<ManHourCreateManyInternalJobCodeInputEnvelope>;
};

export type ManHourCreateNestedManyWithoutUserInput = {
  connect?: InputMaybe<Array<ManHourWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ManHourCreateOrConnectWithoutUserInput>>;
  create?: InputMaybe<Array<ManHourCreateWithoutUserInput>>;
  createMany?: InputMaybe<ManHourCreateManyUserInputEnvelope>;
};

export type ManHourCreateOrConnectWithoutInternalJobCodeInput = {
  create: ManHourCreateWithoutInternalJobCodeInput;
  where: ManHourWhereUniqueInput;
};

export type ManHourCreateOrConnectWithoutUserInput = {
  create: ManHourCreateWithoutUserInput;
  where: ManHourWhereUniqueInput;
};

export type ManHourCreateWithoutInternalJobCodeInput = {
  User: UserCreateNestedOneWithoutManHourInput;
  actualHour: Scalars["Float"]["input"];
  budgetHour: Scalars["Float"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type ManHourCreateWithoutUserInput = {
  InternalJobCode: InternalJobCodeCreateNestedOneWithoutManhoursInput;
  actualHour: Scalars["Float"]["input"];
  budgetHour: Scalars["Float"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type ManHourGroupByOutputType = {
  _avg?: Maybe<ManHourAvgAggregateOutputType>;
  _count?: Maybe<ManHourCountAggregateOutputType>;
  _max?: Maybe<ManHourMaxAggregateOutputType>;
  _min?: Maybe<ManHourMinAggregateOutputType>;
  _sum?: Maybe<ManHourSumAggregateOutputType>;
  actualHour: Scalars["Float"]["output"];
  budgetHour: Scalars["Float"]["output"];
  id: Scalars["String"]["output"];
  internalJobCodeId: Scalars["String"]["output"];
  userId: Scalars["String"]["output"];
};

export type ManHourListRelationFilter = {
  every?: InputMaybe<ManHourWhereInput>;
  none?: InputMaybe<ManHourWhereInput>;
  some?: InputMaybe<ManHourWhereInput>;
};

export type ManHourMaxAggregateOutputType = {
  actualHour?: Maybe<Scalars["Float"]["output"]>;
  budgetHour?: Maybe<Scalars["Float"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  internalJobCodeId?: Maybe<Scalars["String"]["output"]>;
  userId?: Maybe<Scalars["String"]["output"]>;
};

export type ManHourMaxOrderByAggregateInput = {
  actualHour?: InputMaybe<SortOrder>;
  budgetHour?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  internalJobCodeId?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type ManHourMinAggregateOutputType = {
  actualHour?: Maybe<Scalars["Float"]["output"]>;
  budgetHour?: Maybe<Scalars["Float"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  internalJobCodeId?: Maybe<Scalars["String"]["output"]>;
  userId?: Maybe<Scalars["String"]["output"]>;
};

export type ManHourMinOrderByAggregateInput = {
  actualHour?: InputMaybe<SortOrder>;
  budgetHour?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  internalJobCodeId?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type ManHourOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type ManHourOrderByWithAggregationInput = {
  _avg?: InputMaybe<ManHourAvgOrderByAggregateInput>;
  _count?: InputMaybe<ManHourCountOrderByAggregateInput>;
  _max?: InputMaybe<ManHourMaxOrderByAggregateInput>;
  _min?: InputMaybe<ManHourMinOrderByAggregateInput>;
  _sum?: InputMaybe<ManHourSumOrderByAggregateInput>;
  actualHour?: InputMaybe<SortOrder>;
  budgetHour?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  internalJobCodeId?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type ManHourOrderByWithRelationInput = {
  InternalJobCode?: InputMaybe<InternalJobCodeOrderByWithRelationInput>;
  User?: InputMaybe<UserOrderByWithRelationInput>;
  actualHour?: InputMaybe<SortOrder>;
  budgetHour?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  internalJobCodeId?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export enum ManHourScalarFieldEnum {
  ActualHour = "actualHour",
  BudgetHour = "budgetHour",
  Id = "id",
  InternalJobCodeId = "internalJobCodeId",
  UserId = "userId",
}

export type ManHourScalarWhereInput = {
  AND?: InputMaybe<Array<ManHourScalarWhereInput>>;
  NOT?: InputMaybe<Array<ManHourScalarWhereInput>>;
  OR?: InputMaybe<Array<ManHourScalarWhereInput>>;
  actualHour?: InputMaybe<FloatFilter>;
  budgetHour?: InputMaybe<FloatFilter>;
  id?: InputMaybe<StringFilter>;
  internalJobCodeId?: InputMaybe<StringFilter>;
  userId?: InputMaybe<StringFilter>;
};

export type ManHourScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<ManHourScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<ManHourScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<ManHourScalarWhereWithAggregatesInput>>;
  actualHour?: InputMaybe<FloatWithAggregatesFilter>;
  budgetHour?: InputMaybe<FloatWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  internalJobCodeId?: InputMaybe<StringWithAggregatesFilter>;
  userId?: InputMaybe<StringWithAggregatesFilter>;
};

export type ManHourSumAggregateOutputType = {
  actualHour?: Maybe<Scalars["Float"]["output"]>;
  budgetHour?: Maybe<Scalars["Float"]["output"]>;
};

export type ManHourSumOrderByAggregateInput = {
  actualHour?: InputMaybe<SortOrder>;
  budgetHour?: InputMaybe<SortOrder>;
};

export type ManHourUncheckedCreateInput = {
  actualHour: Scalars["Float"]["input"];
  budgetHour: Scalars["Float"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  internalJobCodeId: Scalars["String"]["input"];
  userId: Scalars["String"]["input"];
};

export type ManHourUncheckedCreateNestedManyWithoutInternalJobCodeInput = {
  connect?: InputMaybe<Array<ManHourWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ManHourCreateOrConnectWithoutInternalJobCodeInput>>;
  create?: InputMaybe<Array<ManHourCreateWithoutInternalJobCodeInput>>;
  createMany?: InputMaybe<ManHourCreateManyInternalJobCodeInputEnvelope>;
};

export type ManHourUncheckedCreateNestedManyWithoutUserInput = {
  connect?: InputMaybe<Array<ManHourWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ManHourCreateOrConnectWithoutUserInput>>;
  create?: InputMaybe<Array<ManHourCreateWithoutUserInput>>;
  createMany?: InputMaybe<ManHourCreateManyUserInputEnvelope>;
};

export type ManHourUncheckedCreateWithoutInternalJobCodeInput = {
  actualHour: Scalars["Float"]["input"];
  budgetHour: Scalars["Float"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  userId: Scalars["String"]["input"];
};

export type ManHourUncheckedCreateWithoutUserInput = {
  actualHour: Scalars["Float"]["input"];
  budgetHour: Scalars["Float"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  internalJobCodeId: Scalars["String"]["input"];
};

export type ManHourUncheckedUpdateInput = {
  actualHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  budgetHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  internalJobCodeId?: InputMaybe<StringFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ManHourUncheckedUpdateManyInput = {
  actualHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  budgetHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  internalJobCodeId?: InputMaybe<StringFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ManHourUncheckedUpdateManyWithoutInternalJobCodeInput = {
  actualHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  budgetHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ManHourUncheckedUpdateManyWithoutInternalJobCodeNestedInput = {
  connect?: InputMaybe<Array<ManHourWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ManHourCreateOrConnectWithoutInternalJobCodeInput>>;
  create?: InputMaybe<Array<ManHourCreateWithoutInternalJobCodeInput>>;
  createMany?: InputMaybe<ManHourCreateManyInternalJobCodeInputEnvelope>;
  delete?: InputMaybe<Array<ManHourWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ManHourScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ManHourWhereUniqueInput>>;
  set?: InputMaybe<Array<ManHourWhereUniqueInput>>;
  update?: InputMaybe<Array<ManHourUpdateWithWhereUniqueWithoutInternalJobCodeInput>>;
  updateMany?: InputMaybe<Array<ManHourUpdateManyWithWhereWithoutInternalJobCodeInput>>;
  upsert?: InputMaybe<Array<ManHourUpsertWithWhereUniqueWithoutInternalJobCodeInput>>;
};

export type ManHourUncheckedUpdateManyWithoutUserInput = {
  actualHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  budgetHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  internalJobCodeId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ManHourUncheckedUpdateManyWithoutUserNestedInput = {
  connect?: InputMaybe<Array<ManHourWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ManHourCreateOrConnectWithoutUserInput>>;
  create?: InputMaybe<Array<ManHourCreateWithoutUserInput>>;
  createMany?: InputMaybe<ManHourCreateManyUserInputEnvelope>;
  delete?: InputMaybe<Array<ManHourWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ManHourScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ManHourWhereUniqueInput>>;
  set?: InputMaybe<Array<ManHourWhereUniqueInput>>;
  update?: InputMaybe<Array<ManHourUpdateWithWhereUniqueWithoutUserInput>>;
  updateMany?: InputMaybe<Array<ManHourUpdateManyWithWhereWithoutUserInput>>;
  upsert?: InputMaybe<Array<ManHourUpsertWithWhereUniqueWithoutUserInput>>;
};

export type ManHourUncheckedUpdateWithoutInternalJobCodeInput = {
  actualHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  budgetHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ManHourUncheckedUpdateWithoutUserInput = {
  actualHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  budgetHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  internalJobCodeId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ManHourUpdateInput = {
  InternalJobCode?: InputMaybe<InternalJobCodeUpdateOneRequiredWithoutManhoursNestedInput>;
  User?: InputMaybe<UserUpdateOneRequiredWithoutManHourNestedInput>;
  actualHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  budgetHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ManHourUpdateManyMutationInput = {
  actualHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  budgetHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ManHourUpdateManyWithWhereWithoutInternalJobCodeInput = {
  data: ManHourUpdateManyMutationInput;
  where: ManHourScalarWhereInput;
};

export type ManHourUpdateManyWithWhereWithoutUserInput = {
  data: ManHourUpdateManyMutationInput;
  where: ManHourScalarWhereInput;
};

export type ManHourUpdateManyWithoutInternalJobCodeNestedInput = {
  connect?: InputMaybe<Array<ManHourWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ManHourCreateOrConnectWithoutInternalJobCodeInput>>;
  create?: InputMaybe<Array<ManHourCreateWithoutInternalJobCodeInput>>;
  createMany?: InputMaybe<ManHourCreateManyInternalJobCodeInputEnvelope>;
  delete?: InputMaybe<Array<ManHourWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ManHourScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ManHourWhereUniqueInput>>;
  set?: InputMaybe<Array<ManHourWhereUniqueInput>>;
  update?: InputMaybe<Array<ManHourUpdateWithWhereUniqueWithoutInternalJobCodeInput>>;
  updateMany?: InputMaybe<Array<ManHourUpdateManyWithWhereWithoutInternalJobCodeInput>>;
  upsert?: InputMaybe<Array<ManHourUpsertWithWhereUniqueWithoutInternalJobCodeInput>>;
};

export type ManHourUpdateManyWithoutUserNestedInput = {
  connect?: InputMaybe<Array<ManHourWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<ManHourCreateOrConnectWithoutUserInput>>;
  create?: InputMaybe<Array<ManHourCreateWithoutUserInput>>;
  createMany?: InputMaybe<ManHourCreateManyUserInputEnvelope>;
  delete?: InputMaybe<Array<ManHourWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<ManHourScalarWhereInput>>;
  disconnect?: InputMaybe<Array<ManHourWhereUniqueInput>>;
  set?: InputMaybe<Array<ManHourWhereUniqueInput>>;
  update?: InputMaybe<Array<ManHourUpdateWithWhereUniqueWithoutUserInput>>;
  updateMany?: InputMaybe<Array<ManHourUpdateManyWithWhereWithoutUserInput>>;
  upsert?: InputMaybe<Array<ManHourUpsertWithWhereUniqueWithoutUserInput>>;
};

export type ManHourUpdateWithWhereUniqueWithoutInternalJobCodeInput = {
  data: ManHourUpdateWithoutInternalJobCodeInput;
  where: ManHourWhereUniqueInput;
};

export type ManHourUpdateWithWhereUniqueWithoutUserInput = {
  data: ManHourUpdateWithoutUserInput;
  where: ManHourWhereUniqueInput;
};

export type ManHourUpdateWithoutInternalJobCodeInput = {
  User?: InputMaybe<UserUpdateOneRequiredWithoutManHourNestedInput>;
  actualHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  budgetHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ManHourUpdateWithoutUserInput = {
  InternalJobCode?: InputMaybe<InternalJobCodeUpdateOneRequiredWithoutManhoursNestedInput>;
  actualHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  budgetHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ManHourUpsertWithWhereUniqueWithoutInternalJobCodeInput = {
  create: ManHourCreateWithoutInternalJobCodeInput;
  update: ManHourUpdateWithoutInternalJobCodeInput;
  where: ManHourWhereUniqueInput;
};

export type ManHourUpsertWithWhereUniqueWithoutUserInput = {
  create: ManHourCreateWithoutUserInput;
  update: ManHourUpdateWithoutUserInput;
  where: ManHourWhereUniqueInput;
};

export type ManHourWhereInput = {
  AND?: InputMaybe<Array<ManHourWhereInput>>;
  InternalJobCode?: InputMaybe<InternalJobCodeScalarRelationFilter>;
  NOT?: InputMaybe<Array<ManHourWhereInput>>;
  OR?: InputMaybe<Array<ManHourWhereInput>>;
  User?: InputMaybe<UserScalarRelationFilter>;
  actualHour?: InputMaybe<FloatFilter>;
  budgetHour?: InputMaybe<FloatFilter>;
  id?: InputMaybe<StringFilter>;
  internalJobCodeId?: InputMaybe<StringFilter>;
  userId?: InputMaybe<StringFilter>;
};

export type ManHourWhereUniqueInput = {
  AND?: InputMaybe<Array<ManHourWhereInput>>;
  InternalJobCode?: InputMaybe<InternalJobCodeScalarRelationFilter>;
  NOT?: InputMaybe<Array<ManHourWhereInput>>;
  OR?: InputMaybe<Array<ManHourWhereInput>>;
  User?: InputMaybe<UserScalarRelationFilter>;
  actualHour?: InputMaybe<FloatFilter>;
  budgetHour?: InputMaybe<FloatFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  internalJobCodeId?: InputMaybe<StringFilter>;
  userId?: InputMaybe<StringFilter>;
};

export type Mutation = {
  approveInternalJobCode?: Maybe<InternalJobCode>;
  createOneInternalJobCode: InternalJobCode;
  createOneManHour: ManHour;
  createOneUser: User;
  customCreateOneInternalJobCode: InternalJobCode;
  customUpdateOneInternalJobCode?: Maybe<InternalJobCode>;
  deleteManyInternalJobCode?: Maybe<BatchPayload>;
  deleteManyManHour?: Maybe<BatchPayload>;
  deleteManyUser?: Maybe<BatchPayload>;
  deleteOneInternalJobCode?: Maybe<InternalJobCode>;
  deleteOneManHour?: Maybe<ManHour>;
  deleteOneUser?: Maybe<User>;
  updateManyInternalJobCode?: Maybe<BatchPayload>;
  updateManyManHour?: Maybe<BatchPayload>;
  updateManyUser?: Maybe<BatchPayload>;
  updateOneInternalJobCode: InternalJobCode;
  updateOneManHour: ManHour;
  updateOneUser: User;
  upsertOneInternalJobCode?: Maybe<InternalJobCode>;
  upsertOneManHour?: Maybe<ManHour>;
  upsertOneUser?: Maybe<User>;
};

export type MutationApproveInternalJobCodeArgs = {
  status: JobStatus;
  where: InternalJobCodeWhereUniqueInput;
};

export type MutationCreateOneInternalJobCodeArgs = {
  data: InternalJobCodeCreateInput;
};

export type MutationCreateOneManHourArgs = {
  data: ManHourCreateInput;
};

export type MutationCreateOneUserArgs = {
  data: UserCreateInput;
};

export type MutationCustomCreateOneInternalJobCodeArgs = {
  data: CustomInternalJobCodeCreateInput;
};

export type MutationCustomUpdateOneInternalJobCodeArgs = {
  data: DtoInternalJobCodeUpdateInput;
  where: InternalJobCodeWhereUniqueInput;
};

export type MutationDeleteManyInternalJobCodeArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<InternalJobCodeWhereInput>;
};

export type MutationDeleteManyManHourArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ManHourWhereInput>;
};

export type MutationDeleteManyUserArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<UserWhereInput>;
};

export type MutationDeleteOneInternalJobCodeArgs = {
  where: InternalJobCodeWhereUniqueInput;
};

export type MutationDeleteOneManHourArgs = {
  where: ManHourWhereUniqueInput;
};

export type MutationDeleteOneUserArgs = {
  where: UserWhereUniqueInput;
};

export type MutationUpdateManyInternalJobCodeArgs = {
  data: InternalJobCodeUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<InternalJobCodeWhereInput>;
};

export type MutationUpdateManyManHourArgs = {
  data: ManHourUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ManHourWhereInput>;
};

export type MutationUpdateManyUserArgs = {
  data: UserUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<UserWhereInput>;
};

export type MutationUpdateOneInternalJobCodeArgs = {
  data: InternalJobCodeUpdateInput;
  where: InternalJobCodeWhereUniqueInput;
};

export type MutationUpdateOneManHourArgs = {
  data: ManHourUpdateInput;
  where: ManHourWhereUniqueInput;
};

export type MutationUpdateOneUserArgs = {
  data: UserUpdateInput;
  where: UserWhereUniqueInput;
};

export type MutationUpsertOneInternalJobCodeArgs = {
  create: InternalJobCodeCreateInput;
  update: InternalJobCodeUpdateInput;
  where: InternalJobCodeWhereUniqueInput;
};

export type MutationUpsertOneManHourArgs = {
  create: ManHourCreateInput;
  update: ManHourUpdateInput;
  where: ManHourWhereUniqueInput;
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

export type NestedEnumJobStatusFilter = {
  equals?: InputMaybe<JobStatus>;
  in?: InputMaybe<Array<JobStatus>>;
  not?: InputMaybe<NestedEnumJobStatusFilter>;
  notIn?: InputMaybe<Array<JobStatus>>;
};

export type NestedEnumJobStatusWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumJobStatusFilter>;
  _min?: InputMaybe<NestedEnumJobStatusFilter>;
  equals?: InputMaybe<JobStatus>;
  in?: InputMaybe<Array<JobStatus>>;
  not?: InputMaybe<NestedEnumJobStatusWithAggregatesFilter>;
  notIn?: InputMaybe<Array<JobStatus>>;
};

export type NestedEnumJobTypesFilter = {
  equals?: InputMaybe<JobTypes>;
  in?: InputMaybe<Array<JobTypes>>;
  not?: InputMaybe<NestedEnumJobTypesFilter>;
  notIn?: InputMaybe<Array<JobTypes>>;
};

export type NestedEnumJobTypesWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumJobTypesFilter>;
  _min?: InputMaybe<NestedEnumJobTypesFilter>;
  equals?: InputMaybe<JobTypes>;
  in?: InputMaybe<Array<JobTypes>>;
  not?: InputMaybe<NestedEnumJobTypesWithAggregatesFilter>;
  notIn?: InputMaybe<Array<JobTypes>>;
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

export type NullableDateTimeFieldUpdateOperationsInput = {
  set?: InputMaybe<Scalars["DateTime"]["input"]>;
};

export type NullableStringFieldUpdateOperationsInput = {
  set?: InputMaybe<Scalars["String"]["input"]>;
};

export enum NullsOrder {
  First = "first",
  Last = "last",
}

export type PaginationInput = {
  limit: Scalars["Int"]["input"];
  offset: Scalars["Int"]["input"];
};

export type Query = {
  aggregateInternalJobCode?: Maybe<AggregateInternalJobCode>;
  aggregateManHour?: Maybe<AggregateManHour>;
  aggregateUser?: Maybe<AggregateUser>;
  findFirstInternalJobCode?: Maybe<InternalJobCode>;
  findFirstManHour?: Maybe<ManHour>;
  findFirstUser?: Maybe<User>;
  findManyInternalJobCode: Array<InternalJobCode>;
  findManyInternalJobCodeCount: Scalars["Int"]["output"];
  findManyManHour: Array<ManHour>;
  findManyManHourCount: Scalars["Int"]["output"];
  findManyUser: Array<User>;
  findManyUserCount: Scalars["Int"]["output"];
  findUniqueInternalJobCode?: Maybe<InternalJobCode>;
  findUniqueManHour?: Maybe<ManHour>;
  findUniqueUser?: Maybe<User>;
  getInternalJobCode: InternalJobCode;
  getInternalJobCodeDropDownOptions: Array<Maybe<InternalJobCodeDropDownOption>>;
  getInternalJobCodes: Array<InternalJobCode>;
  getInternalJobCodesTable?: Maybe<InternalJobCodes>;
};

export type QueryAggregateInternalJobCodeArgs = {
  cursor?: InputMaybe<InternalJobCodeWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<InternalJobCodeOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<InternalJobCodeWhereInput>;
};

export type QueryAggregateManHourArgs = {
  cursor?: InputMaybe<ManHourWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<ManHourOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ManHourWhereInput>;
};

export type QueryAggregateUserArgs = {
  cursor?: InputMaybe<UserWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<UserOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<UserWhereInput>;
};

export type QueryFindFirstInternalJobCodeArgs = {
  cursor?: InputMaybe<InternalJobCodeWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<InternalJobCodeScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<InternalJobCodeOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<InternalJobCodeWhereInput>;
};

export type QueryFindFirstManHourArgs = {
  cursor?: InputMaybe<ManHourWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ManHourScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ManHourOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ManHourWhereInput>;
};

export type QueryFindFirstUserArgs = {
  cursor?: InputMaybe<UserWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<UserScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<UserOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<UserWhereInput>;
};

export type QueryFindManyInternalJobCodeArgs = {
  cursor?: InputMaybe<InternalJobCodeWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<InternalJobCodeScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<InternalJobCodeOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<InternalJobCodeWhereInput>;
};

export type QueryFindManyInternalJobCodeCountArgs = {
  cursor?: InputMaybe<InternalJobCodeWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<InternalJobCodeScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<InternalJobCodeOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<InternalJobCodeWhereInput>;
};

export type QueryFindManyManHourArgs = {
  cursor?: InputMaybe<ManHourWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ManHourScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ManHourOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ManHourWhereInput>;
};

export type QueryFindManyManHourCountArgs = {
  cursor?: InputMaybe<ManHourWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ManHourScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ManHourOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ManHourWhereInput>;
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

export type QueryFindUniqueInternalJobCodeArgs = {
  where: InternalJobCodeWhereUniqueInput;
};

export type QueryFindUniqueManHourArgs = {
  where: ManHourWhereUniqueInput;
};

export type QueryFindUniqueUserArgs = {
  where: UserWhereUniqueInput;
};

export type QueryGetInternalJobCodeArgs = {
  where?: InputMaybe<InternalJobCodeWhereUniqueInput>;
};

export type QueryGetInternalJobCodeDropDownOptionsArgs = {
  email: Scalars["String"]["input"];
  orderBy?: InputMaybe<Array<InternalJobCodeOrderByWithRelationInput>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<InternalJobCodeWhereInput>;
};

export type QueryGetInternalJobCodesArgs = {
  where?: InputMaybe<InternalJobCodeWhereInput>;
};

export type QueryGetInternalJobCodesTableArgs = {
  filterInputs?: InputMaybe<Array<InputMaybe<FilterInput>>>;
  orderBy?: InputMaybe<SortByInput>;
  paginationInput: PaginationInput;
};

export enum QueryMode {
  Default = "default",
  Insensitive = "insensitive",
}

export type SearchInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  value?: InputMaybe<Scalars["String"]["input"]>;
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

export type UpdateManyInternalJobCodeAndReturnOutputType = {
  abPercentage: Scalars["Float"]["output"];
  actualTotalHour: Scalars["Float"]["output"];
  approvedAt?: Maybe<Scalars["DateTime"]["output"]>;
  approvedBy?: Maybe<User>;
  approverId?: Maybe<Scalars["String"]["output"]>;
  budgetDuration: Scalars["Float"]["output"];
  companyLocation: Scalars["String"]["output"];
  createdAt: Scalars["DateTime"]["output"];
  createdBy: User;
  creatorId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  jobCode: Scalars["String"]["output"];
  jobDateEnd: Scalars["DateTime"]["output"];
  jobDateStart: Scalars["DateTime"]["output"];
  jobDescription: Scalars["String"]["output"];
  jobName: Scalars["String"]["output"];
  jobType: JobTypes;
  lastUpdatedAt?: Maybe<Scalars["DateTime"]["output"]>;
  lastUpdatedBy: User;
  lastUpdatedById: Scalars["String"]["output"];
  mic: User;
  micId: Scalars["String"]["output"];
  status: JobStatus;
  teamRoles?: Maybe<Array<Scalars["String"]["output"]>>;
  workingLocation: Scalars["String"]["output"];
};

export type UpdateManyManHourAndReturnOutputType = {
  InternalJobCode: InternalJobCode;
  User: User;
  actualHour: Scalars["Float"]["output"];
  budgetHour: Scalars["Float"]["output"];
  id: Scalars["String"]["output"];
  internalJobCodeId: Scalars["String"]["output"];
  userId: Scalars["String"]["output"];
};

export type UpdateManyUserAndReturnOutputType = {
  code: Scalars["String"]["output"];
  companyLocation: Scalars["String"]["output"];
  email: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  teamRoles?: Maybe<Array<Scalars["String"]["output"]>>;
};

export type User = {
  ApprovedInternalJobCode: Array<InternalJobCode>;
  CreatedInternalJobCode: Array<InternalJobCode>;
  LastUpdatedInternalJobCode: Array<InternalJobCode>;
  ManHour: Array<ManHour>;
  MicOfInternalJobCode: Array<InternalJobCode>;
  _count: UserCountOutputType;
  code: Scalars["String"]["output"];
  companyLocation: Scalars["String"]["output"];
  email: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  teamRoles: Array<Scalars["String"]["output"]>;
};

export type UserApprovedInternalJobCodeArgs = {
  cursor?: InputMaybe<InternalJobCodeWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<InternalJobCodeScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<InternalJobCodeOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<InternalJobCodeWhereInput>;
};

export type UserCreatedInternalJobCodeArgs = {
  cursor?: InputMaybe<InternalJobCodeWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<InternalJobCodeScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<InternalJobCodeOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<InternalJobCodeWhereInput>;
};

export type UserLastUpdatedInternalJobCodeArgs = {
  cursor?: InputMaybe<InternalJobCodeWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<InternalJobCodeScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<InternalJobCodeOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<InternalJobCodeWhereInput>;
};

export type UserManHourArgs = {
  cursor?: InputMaybe<ManHourWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ManHourScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ManHourOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ManHourWhereInput>;
};

export type UserMicOfInternalJobCodeArgs = {
  cursor?: InputMaybe<InternalJobCodeWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<InternalJobCodeScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<InternalJobCodeOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<InternalJobCodeWhereInput>;
};

export type UserCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  code: Scalars["Int"]["output"];
  companyLocation: Scalars["Int"]["output"];
  email: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  name: Scalars["Int"]["output"];
  teamRoles: Scalars["Int"]["output"];
};

export type UserCountOrderByAggregateInput = {
  code?: InputMaybe<SortOrder>;
  companyLocation?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  teamRoles?: InputMaybe<SortOrder>;
};

export type UserCountOutputType = {
  ApprovedInternalJobCode: Scalars["Int"]["output"];
  CreatedInternalJobCode: Scalars["Int"]["output"];
  LastUpdatedInternalJobCode: Scalars["Int"]["output"];
  ManHour: Scalars["Int"]["output"];
  MicOfInternalJobCode: Scalars["Int"]["output"];
};

export type UserCreateInput = {
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeCreateNestedManyWithoutApprovedByInput>;
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeCreateNestedManyWithoutCreatedByInput>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeCreateNestedManyWithoutLastUpdatedByInput>;
  ManHour?: InputMaybe<ManHourCreateNestedManyWithoutUserInput>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeCreateNestedManyWithoutMicInput>;
  code: Scalars["String"]["input"];
  companyLocation: Scalars["String"]["input"];
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserCreateManyInput = {
  code: Scalars["String"]["input"];
  companyLocation: Scalars["String"]["input"];
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserCreateNestedOneWithoutApprovedInternalJobCodeInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutApprovedInternalJobCodeInput>;
  create?: InputMaybe<UserCreateWithoutApprovedInternalJobCodeInput>;
};

export type UserCreateNestedOneWithoutCreatedInternalJobCodeInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutCreatedInternalJobCodeInput>;
  create?: InputMaybe<UserCreateWithoutCreatedInternalJobCodeInput>;
};

export type UserCreateNestedOneWithoutLastUpdatedInternalJobCodeInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutLastUpdatedInternalJobCodeInput>;
  create?: InputMaybe<UserCreateWithoutLastUpdatedInternalJobCodeInput>;
};

export type UserCreateNestedOneWithoutManHourInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutManHourInput>;
  create?: InputMaybe<UserCreateWithoutManHourInput>;
};

export type UserCreateNestedOneWithoutMicOfInternalJobCodeInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutMicOfInternalJobCodeInput>;
  create?: InputMaybe<UserCreateWithoutMicOfInternalJobCodeInput>;
};

export type UserCreateOrConnectWithoutApprovedInternalJobCodeInput = {
  create: UserCreateWithoutApprovedInternalJobCodeInput;
  where: UserWhereUniqueInput;
};

export type UserCreateOrConnectWithoutCreatedInternalJobCodeInput = {
  create: UserCreateWithoutCreatedInternalJobCodeInput;
  where: UserWhereUniqueInput;
};

export type UserCreateOrConnectWithoutLastUpdatedInternalJobCodeInput = {
  create: UserCreateWithoutLastUpdatedInternalJobCodeInput;
  where: UserWhereUniqueInput;
};

export type UserCreateOrConnectWithoutManHourInput = {
  create: UserCreateWithoutManHourInput;
  where: UserWhereUniqueInput;
};

export type UserCreateOrConnectWithoutMicOfInternalJobCodeInput = {
  create: UserCreateWithoutMicOfInternalJobCodeInput;
  where: UserWhereUniqueInput;
};

export type UserCreateWithoutApprovedInternalJobCodeInput = {
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeCreateNestedManyWithoutCreatedByInput>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeCreateNestedManyWithoutLastUpdatedByInput>;
  ManHour?: InputMaybe<ManHourCreateNestedManyWithoutUserInput>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeCreateNestedManyWithoutMicInput>;
  code: Scalars["String"]["input"];
  companyLocation: Scalars["String"]["input"];
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserCreateWithoutCreatedInternalJobCodeInput = {
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeCreateNestedManyWithoutApprovedByInput>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeCreateNestedManyWithoutLastUpdatedByInput>;
  ManHour?: InputMaybe<ManHourCreateNestedManyWithoutUserInput>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeCreateNestedManyWithoutMicInput>;
  code: Scalars["String"]["input"];
  companyLocation: Scalars["String"]["input"];
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserCreateWithoutLastUpdatedInternalJobCodeInput = {
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeCreateNestedManyWithoutApprovedByInput>;
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeCreateNestedManyWithoutCreatedByInput>;
  ManHour?: InputMaybe<ManHourCreateNestedManyWithoutUserInput>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeCreateNestedManyWithoutMicInput>;
  code: Scalars["String"]["input"];
  companyLocation: Scalars["String"]["input"];
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserCreateWithoutManHourInput = {
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeCreateNestedManyWithoutApprovedByInput>;
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeCreateNestedManyWithoutCreatedByInput>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeCreateNestedManyWithoutLastUpdatedByInput>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeCreateNestedManyWithoutMicInput>;
  code: Scalars["String"]["input"];
  companyLocation: Scalars["String"]["input"];
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserCreateWithoutMicOfInternalJobCodeInput = {
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeCreateNestedManyWithoutApprovedByInput>;
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeCreateNestedManyWithoutCreatedByInput>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeCreateNestedManyWithoutLastUpdatedByInput>;
  ManHour?: InputMaybe<ManHourCreateNestedManyWithoutUserInput>;
  code: Scalars["String"]["input"];
  companyLocation: Scalars["String"]["input"];
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserCreateteamRolesInput = {
  set: Array<Scalars["String"]["input"]>;
};

export type UserGroupByOutputType = {
  _count?: Maybe<UserCountAggregateOutputType>;
  _max?: Maybe<UserMaxAggregateOutputType>;
  _min?: Maybe<UserMinAggregateOutputType>;
  code: Scalars["String"]["output"];
  companyLocation: Scalars["String"]["output"];
  email: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  teamRoles?: Maybe<Array<Scalars["String"]["output"]>>;
};

export type UserMaxAggregateOutputType = {
  code?: Maybe<Scalars["String"]["output"]>;
  companyLocation?: Maybe<Scalars["String"]["output"]>;
  email?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
};

export type UserMaxOrderByAggregateInput = {
  code?: InputMaybe<SortOrder>;
  companyLocation?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type UserMinAggregateOutputType = {
  code?: Maybe<Scalars["String"]["output"]>;
  companyLocation?: Maybe<Scalars["String"]["output"]>;
  email?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
};

export type UserMinOrderByAggregateInput = {
  code?: InputMaybe<SortOrder>;
  companyLocation?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
};

export type UserNullableScalarRelationFilter = {
  is?: InputMaybe<UserWhereInput>;
  isNot?: InputMaybe<UserWhereInput>;
};

export type UserOrderByWithAggregationInput = {
  _count?: InputMaybe<UserCountOrderByAggregateInput>;
  _max?: InputMaybe<UserMaxOrderByAggregateInput>;
  _min?: InputMaybe<UserMinOrderByAggregateInput>;
  code?: InputMaybe<SortOrder>;
  companyLocation?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  teamRoles?: InputMaybe<SortOrder>;
};

export type UserOrderByWithRelationInput = {
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeOrderByRelationAggregateInput>;
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeOrderByRelationAggregateInput>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeOrderByRelationAggregateInput>;
  ManHour?: InputMaybe<ManHourOrderByRelationAggregateInput>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeOrderByRelationAggregateInput>;
  code?: InputMaybe<SortOrder>;
  companyLocation?: InputMaybe<SortOrder>;
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  teamRoles?: InputMaybe<SortOrder>;
};

export enum UserScalarFieldEnum {
  Code = "code",
  CompanyLocation = "companyLocation",
  Email = "email",
  Id = "id",
  Name = "name",
  TeamRoles = "teamRoles",
}

export type UserScalarRelationFilter = {
  is?: InputMaybe<UserWhereInput>;
  isNot?: InputMaybe<UserWhereInput>;
};

export type UserScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<UserScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<UserScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<UserScalarWhereWithAggregatesInput>>;
  code?: InputMaybe<StringWithAggregatesFilter>;
  companyLocation?: InputMaybe<StringWithAggregatesFilter>;
  email?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  name?: InputMaybe<StringWithAggregatesFilter>;
  teamRoles?: InputMaybe<StringNullableListFilter>;
};

export type UserUncheckedCreateInput = {
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedCreateNestedManyWithoutApprovedByInput>;
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedCreateNestedManyWithoutCreatedByInput>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedCreateNestedManyWithoutLastUpdatedByInput>;
  ManHour?: InputMaybe<ManHourUncheckedCreateNestedManyWithoutUserInput>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeUncheckedCreateNestedManyWithoutMicInput>;
  code: Scalars["String"]["input"];
  companyLocation: Scalars["String"]["input"];
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserUncheckedCreateWithoutApprovedInternalJobCodeInput = {
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedCreateNestedManyWithoutCreatedByInput>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedCreateNestedManyWithoutLastUpdatedByInput>;
  ManHour?: InputMaybe<ManHourUncheckedCreateNestedManyWithoutUserInput>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeUncheckedCreateNestedManyWithoutMicInput>;
  code: Scalars["String"]["input"];
  companyLocation: Scalars["String"]["input"];
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserUncheckedCreateWithoutCreatedInternalJobCodeInput = {
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedCreateNestedManyWithoutApprovedByInput>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedCreateNestedManyWithoutLastUpdatedByInput>;
  ManHour?: InputMaybe<ManHourUncheckedCreateNestedManyWithoutUserInput>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeUncheckedCreateNestedManyWithoutMicInput>;
  code: Scalars["String"]["input"];
  companyLocation: Scalars["String"]["input"];
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserUncheckedCreateWithoutLastUpdatedInternalJobCodeInput = {
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedCreateNestedManyWithoutApprovedByInput>;
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedCreateNestedManyWithoutCreatedByInput>;
  ManHour?: InputMaybe<ManHourUncheckedCreateNestedManyWithoutUserInput>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeUncheckedCreateNestedManyWithoutMicInput>;
  code: Scalars["String"]["input"];
  companyLocation: Scalars["String"]["input"];
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserUncheckedCreateWithoutManHourInput = {
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedCreateNestedManyWithoutApprovedByInput>;
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedCreateNestedManyWithoutCreatedByInput>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedCreateNestedManyWithoutLastUpdatedByInput>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeUncheckedCreateNestedManyWithoutMicInput>;
  code: Scalars["String"]["input"];
  companyLocation: Scalars["String"]["input"];
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserUncheckedCreateWithoutMicOfInternalJobCodeInput = {
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedCreateNestedManyWithoutApprovedByInput>;
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedCreateNestedManyWithoutCreatedByInput>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedCreateNestedManyWithoutLastUpdatedByInput>;
  ManHour?: InputMaybe<ManHourUncheckedCreateNestedManyWithoutUserInput>;
  code: Scalars["String"]["input"];
  companyLocation: Scalars["String"]["input"];
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserUncheckedUpdateInput = {
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedUpdateManyWithoutApprovedByNestedInput>;
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedUpdateManyWithoutCreatedByNestedInput>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedUpdateManyWithoutLastUpdatedByNestedInput>;
  ManHour?: InputMaybe<ManHourUncheckedUpdateManyWithoutUserNestedInput>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeUncheckedUpdateManyWithoutMicNestedInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserUncheckedUpdateManyInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserUncheckedUpdateWithoutApprovedInternalJobCodeInput = {
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedUpdateManyWithoutCreatedByNestedInput>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedUpdateManyWithoutLastUpdatedByNestedInput>;
  ManHour?: InputMaybe<ManHourUncheckedUpdateManyWithoutUserNestedInput>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeUncheckedUpdateManyWithoutMicNestedInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserUncheckedUpdateWithoutCreatedInternalJobCodeInput = {
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedUpdateManyWithoutApprovedByNestedInput>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedUpdateManyWithoutLastUpdatedByNestedInput>;
  ManHour?: InputMaybe<ManHourUncheckedUpdateManyWithoutUserNestedInput>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeUncheckedUpdateManyWithoutMicNestedInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserUncheckedUpdateWithoutLastUpdatedInternalJobCodeInput = {
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedUpdateManyWithoutApprovedByNestedInput>;
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedUpdateManyWithoutCreatedByNestedInput>;
  ManHour?: InputMaybe<ManHourUncheckedUpdateManyWithoutUserNestedInput>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeUncheckedUpdateManyWithoutMicNestedInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserUncheckedUpdateWithoutManHourInput = {
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedUpdateManyWithoutApprovedByNestedInput>;
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedUpdateManyWithoutCreatedByNestedInput>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedUpdateManyWithoutLastUpdatedByNestedInput>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeUncheckedUpdateManyWithoutMicNestedInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserUncheckedUpdateWithoutMicOfInternalJobCodeInput = {
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedUpdateManyWithoutApprovedByNestedInput>;
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedUpdateManyWithoutCreatedByNestedInput>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeUncheckedUpdateManyWithoutLastUpdatedByNestedInput>;
  ManHour?: InputMaybe<ManHourUncheckedUpdateManyWithoutUserNestedInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserUpdateInput = {
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeUpdateManyWithoutApprovedByNestedInput>;
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeUpdateManyWithoutCreatedByNestedInput>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeUpdateManyWithoutLastUpdatedByNestedInput>;
  ManHour?: InputMaybe<ManHourUpdateManyWithoutUserNestedInput>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeUpdateManyWithoutMicNestedInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserUpdateManyMutationInput = {
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserUpdateOneRequiredWithoutCreatedInternalJobCodeNestedInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutCreatedInternalJobCodeInput>;
  create?: InputMaybe<UserCreateWithoutCreatedInternalJobCodeInput>;
  update?: InputMaybe<UserUpdateToOneWithWhereWithoutCreatedInternalJobCodeInput>;
  upsert?: InputMaybe<UserUpsertWithoutCreatedInternalJobCodeInput>;
};

export type UserUpdateOneRequiredWithoutLastUpdatedInternalJobCodeNestedInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutLastUpdatedInternalJobCodeInput>;
  create?: InputMaybe<UserCreateWithoutLastUpdatedInternalJobCodeInput>;
  update?: InputMaybe<UserUpdateToOneWithWhereWithoutLastUpdatedInternalJobCodeInput>;
  upsert?: InputMaybe<UserUpsertWithoutLastUpdatedInternalJobCodeInput>;
};

export type UserUpdateOneRequiredWithoutManHourNestedInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutManHourInput>;
  create?: InputMaybe<UserCreateWithoutManHourInput>;
  update?: InputMaybe<UserUpdateToOneWithWhereWithoutManHourInput>;
  upsert?: InputMaybe<UserUpsertWithoutManHourInput>;
};

export type UserUpdateOneRequiredWithoutMicOfInternalJobCodeNestedInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutMicOfInternalJobCodeInput>;
  create?: InputMaybe<UserCreateWithoutMicOfInternalJobCodeInput>;
  update?: InputMaybe<UserUpdateToOneWithWhereWithoutMicOfInternalJobCodeInput>;
  upsert?: InputMaybe<UserUpsertWithoutMicOfInternalJobCodeInput>;
};

export type UserUpdateOneWithoutApprovedInternalJobCodeNestedInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutApprovedInternalJobCodeInput>;
  create?: InputMaybe<UserCreateWithoutApprovedInternalJobCodeInput>;
  delete?: InputMaybe<UserWhereInput>;
  disconnect?: InputMaybe<UserWhereInput>;
  update?: InputMaybe<UserUpdateToOneWithWhereWithoutApprovedInternalJobCodeInput>;
  upsert?: InputMaybe<UserUpsertWithoutApprovedInternalJobCodeInput>;
};

export type UserUpdateToOneWithWhereWithoutApprovedInternalJobCodeInput = {
  data: UserUpdateWithoutApprovedInternalJobCodeInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserUpdateToOneWithWhereWithoutCreatedInternalJobCodeInput = {
  data: UserUpdateWithoutCreatedInternalJobCodeInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserUpdateToOneWithWhereWithoutLastUpdatedInternalJobCodeInput = {
  data: UserUpdateWithoutLastUpdatedInternalJobCodeInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserUpdateToOneWithWhereWithoutManHourInput = {
  data: UserUpdateWithoutManHourInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserUpdateToOneWithWhereWithoutMicOfInternalJobCodeInput = {
  data: UserUpdateWithoutMicOfInternalJobCodeInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserUpdateWithoutApprovedInternalJobCodeInput = {
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeUpdateManyWithoutCreatedByNestedInput>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeUpdateManyWithoutLastUpdatedByNestedInput>;
  ManHour?: InputMaybe<ManHourUpdateManyWithoutUserNestedInput>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeUpdateManyWithoutMicNestedInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserUpdateWithoutCreatedInternalJobCodeInput = {
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeUpdateManyWithoutApprovedByNestedInput>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeUpdateManyWithoutLastUpdatedByNestedInput>;
  ManHour?: InputMaybe<ManHourUpdateManyWithoutUserNestedInput>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeUpdateManyWithoutMicNestedInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserUpdateWithoutLastUpdatedInternalJobCodeInput = {
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeUpdateManyWithoutApprovedByNestedInput>;
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeUpdateManyWithoutCreatedByNestedInput>;
  ManHour?: InputMaybe<ManHourUpdateManyWithoutUserNestedInput>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeUpdateManyWithoutMicNestedInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserUpdateWithoutManHourInput = {
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeUpdateManyWithoutApprovedByNestedInput>;
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeUpdateManyWithoutCreatedByNestedInput>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeUpdateManyWithoutLastUpdatedByNestedInput>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeUpdateManyWithoutMicNestedInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserUpdateWithoutMicOfInternalJobCodeInput = {
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeUpdateManyWithoutApprovedByNestedInput>;
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeUpdateManyWithoutCreatedByNestedInput>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeUpdateManyWithoutLastUpdatedByNestedInput>;
  ManHour?: InputMaybe<ManHourUpdateManyWithoutUserNestedInput>;
  code?: InputMaybe<StringFieldUpdateOperationsInput>;
  companyLocation?: InputMaybe<StringFieldUpdateOperationsInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  teamRoles?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserUpdateteamRolesInput = {
  push?: InputMaybe<Array<Scalars["String"]["input"]>>;
  set?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type UserUpsertWithoutApprovedInternalJobCodeInput = {
  create: UserCreateWithoutApprovedInternalJobCodeInput;
  update: UserUpdateWithoutApprovedInternalJobCodeInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserUpsertWithoutCreatedInternalJobCodeInput = {
  create: UserCreateWithoutCreatedInternalJobCodeInput;
  update: UserUpdateWithoutCreatedInternalJobCodeInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserUpsertWithoutLastUpdatedInternalJobCodeInput = {
  create: UserCreateWithoutLastUpdatedInternalJobCodeInput;
  update: UserUpdateWithoutLastUpdatedInternalJobCodeInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserUpsertWithoutManHourInput = {
  create: UserCreateWithoutManHourInput;
  update: UserUpdateWithoutManHourInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserUpsertWithoutMicOfInternalJobCodeInput = {
  create: UserCreateWithoutMicOfInternalJobCodeInput;
  update: UserUpdateWithoutMicOfInternalJobCodeInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserWhereInput = {
  AND?: InputMaybe<Array<UserWhereInput>>;
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeListRelationFilter>;
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeListRelationFilter>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeListRelationFilter>;
  ManHour?: InputMaybe<ManHourListRelationFilter>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeListRelationFilter>;
  NOT?: InputMaybe<Array<UserWhereInput>>;
  OR?: InputMaybe<Array<UserWhereInput>>;
  code?: InputMaybe<StringFilter>;
  companyLocation?: InputMaybe<StringFilter>;
  email?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  name?: InputMaybe<StringFilter>;
  teamRoles?: InputMaybe<StringNullableListFilter>;
};

export type UserWhereUniqueInput = {
  AND?: InputMaybe<Array<UserWhereInput>>;
  ApprovedInternalJobCode?: InputMaybe<InternalJobCodeListRelationFilter>;
  CreatedInternalJobCode?: InputMaybe<InternalJobCodeListRelationFilter>;
  LastUpdatedInternalJobCode?: InputMaybe<InternalJobCodeListRelationFilter>;
  ManHour?: InputMaybe<ManHourListRelationFilter>;
  MicOfInternalJobCode?: InputMaybe<InternalJobCodeListRelationFilter>;
  NOT?: InputMaybe<Array<UserWhereInput>>;
  OR?: InputMaybe<Array<UserWhereInput>>;
  code?: InputMaybe<Scalars["String"]["input"]>;
  companyLocation?: InputMaybe<StringFilter>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<StringFilter>;
  teamRoles?: InputMaybe<StringNullableListFilter>;
};

export type GetInternalJobCodeQueryVariables = Exact<{
  where: InternalJobCodeWhereUniqueInput;
}>;

export type GetInternalJobCodeQuery = {
  getInternalJobCode: { jobDescription: string; manhours: Array<{ User: { email: string } }> };
};

export type GetInternalJobCodesQueryVariables = Exact<{
  where?: InputMaybe<InternalJobCodeWhereInput>;
}>;

export type GetInternalJobCodesQuery = {
  getInternalJobCodes: Array<{ jobDescription: string; jobCode: string; teamRoles: Array<string> }>;
};

export type GetInternalJobCodeDropDownOptionsQueryVariables = Exact<{
  email: Scalars["String"]["input"];
  where?: InputMaybe<InternalJobCodeWhereInput>;
  orderBy?: InputMaybe<
    Array<InternalJobCodeOrderByWithRelationInput> | InternalJobCodeOrderByWithRelationInput
  >;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
}>;

export type GetInternalJobCodeDropDownOptionsQuery = {
  getInternalJobCodeDropDownOptions: Array<{ jobCode: string; jobName: string } | null>;
};

export const GetInternalJobCodeDocument = gql`
  query GetInternalJobCode($where: InternalJobCodeWhereUniqueInput!) {
    getInternalJobCode(where: $where) {
      jobDescription
      manhours {
        User {
          email
        }
      }
    }
  }
`;
export const GetInternalJobCodesDocument = gql`
  query GetInternalJobCodes($where: InternalJobCodeWhereInput) {
    getInternalJobCodes(where: $where) {
      jobDescription
      jobCode
      teamRoles
    }
  }
`;
export const GetInternalJobCodeDropDownOptionsDocument = gql`
  query GetInternalJobCodeDropDownOptions(
    $email: String!
    $where: InternalJobCodeWhereInput
    $orderBy: [InternalJobCodeOrderByWithRelationInput!]
    $take: Int
    $skip: Int
  ) {
    getInternalJobCodeDropDownOptions(
      email: $email
      where: $where
      orderBy: $orderBy
      take: $take
      skip: $skip
    ) {
      jobCode
      jobName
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
    GetInternalJobCode(
      variables: GetInternalJobCodeQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<GetInternalJobCodeQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<GetInternalJobCodeQuery>(GetInternalJobCodeDocument, variables, {
            ...requestHeaders,
            ...wrappedRequestHeaders,
          }),
        "GetInternalJobCode",
        "query",
        variables,
      );
    },
    GetInternalJobCodes(
      variables?: GetInternalJobCodesQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<GetInternalJobCodesQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<GetInternalJobCodesQuery>(GetInternalJobCodesDocument, variables, {
            ...requestHeaders,
            ...wrappedRequestHeaders,
          }),
        "GetInternalJobCodes",
        "query",
        variables,
      );
    },
    GetInternalJobCodeDropDownOptions(
      variables: GetInternalJobCodeDropDownOptionsQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<GetInternalJobCodeDropDownOptionsQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<GetInternalJobCodeDropDownOptionsQuery>(
            GetInternalJobCodeDropDownOptionsDocument,
            variables,
            { ...requestHeaders, ...wrappedRequestHeaders },
          ),
        "GetInternalJobCodeDropDownOptions",
        "query",
        variables,
      );
    },
  };
}
export type Sdk = ReturnType<typeof getSdk>;
