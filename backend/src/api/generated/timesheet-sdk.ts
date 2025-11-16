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
  DateTimeISO: { input: string; output: string };
  Json: { input: any; output: any };
  Upload: { input: any; output: any };
};

export type AggregateBeijingAttendanceRawData = {
  _count?: Maybe<BeijingAttendanceRawDataCountAggregateOutputType>;
  _max?: Maybe<BeijingAttendanceRawDataMaxAggregateOutputType>;
  _min?: Maybe<BeijingAttendanceRawDataMinAggregateOutputType>;
};

export type AggregateHolidayRecord = {
  _count?: Maybe<HolidayRecordCountAggregateOutputType>;
  _max?: Maybe<HolidayRecordMaxAggregateOutputType>;
  _min?: Maybe<HolidayRecordMinAggregateOutputType>;
};

export type AggregateJob = {
  _avg?: Maybe<JobAvgAggregateOutputType>;
  _count?: Maybe<JobCountAggregateOutputType>;
  _max?: Maybe<JobMaxAggregateOutputType>;
  _min?: Maybe<JobMinAggregateOutputType>;
  _sum?: Maybe<JobSumAggregateOutputType>;
};

export type AggregateJobOrdering = {
  _count?: Maybe<JobOrderingCountAggregateOutputType>;
  _max?: Maybe<JobOrderingMaxAggregateOutputType>;
  _min?: Maybe<JobOrderingMinAggregateOutputType>;
};

export type AggregateJobUserMapping = {
  _avg?: Maybe<JobUserMappingAvgAggregateOutputType>;
  _count?: Maybe<JobUserMappingCountAggregateOutputType>;
  _max?: Maybe<JobUserMappingMaxAggregateOutputType>;
  _min?: Maybe<JobUserMappingMinAggregateOutputType>;
  _sum?: Maybe<JobUserMappingSumAggregateOutputType>;
};

export type AggregateShanghaiAttendanceRawData = {
  _count?: Maybe<ShanghaiAttendanceRawDataCountAggregateOutputType>;
  _max?: Maybe<ShanghaiAttendanceRawDataMaxAggregateOutputType>;
  _min?: Maybe<ShanghaiAttendanceRawDataMinAggregateOutputType>;
};

export type AggregateTimesheet = {
  _avg?: Maybe<TimesheetAvgAggregateOutputType>;
  _count?: Maybe<TimesheetCountAggregateOutputType>;
  _max?: Maybe<TimesheetMaxAggregateOutputType>;
  _min?: Maybe<TimesheetMinAggregateOutputType>;
  _sum?: Maybe<TimesheetSumAggregateOutputType>;
};

export type AggregateUser = {
  _count?: Maybe<UserCountAggregateOutputType>;
  _max?: Maybe<UserMaxAggregateOutputType>;
  _min?: Maybe<UserMinAggregateOutputType>;
};

export type AttendanceRawDataInput = {
  excelFile: Scalars["Upload"]["input"];
  type: AttendanceRawDataType;
};

export enum AttendanceRawDataType {
  Beijing = "Beijing",
  HongKong = "Hong_Kong",
  Shanghai = "Shanghai",
}

export type BatchPayload = {
  count: Scalars["Int"]["output"];
};

export type BeijingAttendanceRawData = {
  attendanceMessage: Scalars["String"]["output"];
  cardId: Scalars["String"]["output"];
  cardReaderId: Scalars["String"]["output"];
  eventType: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  time: Scalars["String"]["output"];
  workerId: Scalars["String"]["output"];
};

export type BeijingAttendanceRawDataCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  attendanceMessage: Scalars["Int"]["output"];
  cardId: Scalars["Int"]["output"];
  cardReaderId: Scalars["Int"]["output"];
  eventType: Scalars["Int"]["output"];
  name: Scalars["Int"]["output"];
  time: Scalars["Int"]["output"];
  workerId: Scalars["Int"]["output"];
};

export type BeijingAttendanceRawDataCountOrderByAggregateInput = {
  attendanceMessage?: InputMaybe<SortOrder>;
  cardId?: InputMaybe<SortOrder>;
  cardReaderId?: InputMaybe<SortOrder>;
  eventType?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  time?: InputMaybe<SortOrder>;
  workerId?: InputMaybe<SortOrder>;
};

export type BeijingAttendanceRawDataCreateInput = {
  attendanceMessage: Scalars["String"]["input"];
  cardId: Scalars["String"]["input"];
  cardReaderId: Scalars["String"]["input"];
  eventType: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  time: Scalars["String"]["input"];
  workerId: Scalars["String"]["input"];
};

export type BeijingAttendanceRawDataCreateManyInput = {
  attendanceMessage: Scalars["String"]["input"];
  cardId: Scalars["String"]["input"];
  cardReaderId: Scalars["String"]["input"];
  eventType: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  time: Scalars["String"]["input"];
  workerId: Scalars["String"]["input"];
};

export type BeijingAttendanceRawDataGroupByOutputType = {
  _count?: Maybe<BeijingAttendanceRawDataCountAggregateOutputType>;
  _max?: Maybe<BeijingAttendanceRawDataMaxAggregateOutputType>;
  _min?: Maybe<BeijingAttendanceRawDataMinAggregateOutputType>;
  attendanceMessage: Scalars["String"]["output"];
  cardId: Scalars["String"]["output"];
  cardReaderId: Scalars["String"]["output"];
  eventType: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  time: Scalars["String"]["output"];
  workerId: Scalars["String"]["output"];
};

export type BeijingAttendanceRawDataMaxAggregateOutputType = {
  attendanceMessage?: Maybe<Scalars["String"]["output"]>;
  cardId?: Maybe<Scalars["String"]["output"]>;
  cardReaderId?: Maybe<Scalars["String"]["output"]>;
  eventType?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  time?: Maybe<Scalars["String"]["output"]>;
  workerId?: Maybe<Scalars["String"]["output"]>;
};

export type BeijingAttendanceRawDataMaxOrderByAggregateInput = {
  attendanceMessage?: InputMaybe<SortOrder>;
  cardId?: InputMaybe<SortOrder>;
  cardReaderId?: InputMaybe<SortOrder>;
  eventType?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  time?: InputMaybe<SortOrder>;
  workerId?: InputMaybe<SortOrder>;
};

export type BeijingAttendanceRawDataMinAggregateOutputType = {
  attendanceMessage?: Maybe<Scalars["String"]["output"]>;
  cardId?: Maybe<Scalars["String"]["output"]>;
  cardReaderId?: Maybe<Scalars["String"]["output"]>;
  eventType?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  time?: Maybe<Scalars["String"]["output"]>;
  workerId?: Maybe<Scalars["String"]["output"]>;
};

export type BeijingAttendanceRawDataMinOrderByAggregateInput = {
  attendanceMessage?: InputMaybe<SortOrder>;
  cardId?: InputMaybe<SortOrder>;
  cardReaderId?: InputMaybe<SortOrder>;
  eventType?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  time?: InputMaybe<SortOrder>;
  workerId?: InputMaybe<SortOrder>;
};

export type BeijingAttendanceRawDataOrderByWithAggregationInput = {
  _count?: InputMaybe<BeijingAttendanceRawDataCountOrderByAggregateInput>;
  _max?: InputMaybe<BeijingAttendanceRawDataMaxOrderByAggregateInput>;
  _min?: InputMaybe<BeijingAttendanceRawDataMinOrderByAggregateInput>;
  attendanceMessage?: InputMaybe<SortOrder>;
  cardId?: InputMaybe<SortOrder>;
  cardReaderId?: InputMaybe<SortOrder>;
  eventType?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  time?: InputMaybe<SortOrder>;
  workerId?: InputMaybe<SortOrder>;
};

export type BeijingAttendanceRawDataOrderByWithRelationInput = {
  attendanceMessage?: InputMaybe<SortOrder>;
  cardId?: InputMaybe<SortOrder>;
  cardReaderId?: InputMaybe<SortOrder>;
  eventType?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  time?: InputMaybe<SortOrder>;
  workerId?: InputMaybe<SortOrder>;
};

export enum BeijingAttendanceRawDataScalarFieldEnum {
  AttendanceMessage = "attendanceMessage",
  CardId = "cardId",
  CardReaderId = "cardReaderId",
  EventType = "eventType",
  Name = "name",
  Time = "time",
  WorkerId = "workerId",
}

export type BeijingAttendanceRawDataScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<BeijingAttendanceRawDataScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<BeijingAttendanceRawDataScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<BeijingAttendanceRawDataScalarWhereWithAggregatesInput>>;
  attendanceMessage?: InputMaybe<StringWithAggregatesFilter>;
  cardId?: InputMaybe<StringWithAggregatesFilter>;
  cardReaderId?: InputMaybe<StringWithAggregatesFilter>;
  eventType?: InputMaybe<StringWithAggregatesFilter>;
  name?: InputMaybe<StringWithAggregatesFilter>;
  time?: InputMaybe<StringWithAggregatesFilter>;
  workerId?: InputMaybe<StringWithAggregatesFilter>;
};

export type BeijingAttendanceRawDataUncheckedCreateInput = {
  attendanceMessage: Scalars["String"]["input"];
  cardId: Scalars["String"]["input"];
  cardReaderId: Scalars["String"]["input"];
  eventType: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  time: Scalars["String"]["input"];
  workerId: Scalars["String"]["input"];
};

export type BeijingAttendanceRawDataUncheckedUpdateInput = {
  attendanceMessage?: InputMaybe<StringFieldUpdateOperationsInput>;
  cardId?: InputMaybe<StringFieldUpdateOperationsInput>;
  cardReaderId?: InputMaybe<StringFieldUpdateOperationsInput>;
  eventType?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  time?: InputMaybe<StringFieldUpdateOperationsInput>;
  workerId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type BeijingAttendanceRawDataUncheckedUpdateManyInput = {
  attendanceMessage?: InputMaybe<StringFieldUpdateOperationsInput>;
  cardId?: InputMaybe<StringFieldUpdateOperationsInput>;
  cardReaderId?: InputMaybe<StringFieldUpdateOperationsInput>;
  eventType?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  time?: InputMaybe<StringFieldUpdateOperationsInput>;
  workerId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type BeijingAttendanceRawDataUpdateInput = {
  attendanceMessage?: InputMaybe<StringFieldUpdateOperationsInput>;
  cardId?: InputMaybe<StringFieldUpdateOperationsInput>;
  cardReaderId?: InputMaybe<StringFieldUpdateOperationsInput>;
  eventType?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  time?: InputMaybe<StringFieldUpdateOperationsInput>;
  workerId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type BeijingAttendanceRawDataUpdateManyMutationInput = {
  attendanceMessage?: InputMaybe<StringFieldUpdateOperationsInput>;
  cardId?: InputMaybe<StringFieldUpdateOperationsInput>;
  cardReaderId?: InputMaybe<StringFieldUpdateOperationsInput>;
  eventType?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  time?: InputMaybe<StringFieldUpdateOperationsInput>;
  workerId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type BeijingAttendanceRawDataWhereInput = {
  AND?: InputMaybe<Array<BeijingAttendanceRawDataWhereInput>>;
  NOT?: InputMaybe<Array<BeijingAttendanceRawDataWhereInput>>;
  OR?: InputMaybe<Array<BeijingAttendanceRawDataWhereInput>>;
  attendanceMessage?: InputMaybe<StringFilter>;
  cardId?: InputMaybe<StringFilter>;
  cardReaderId?: InputMaybe<StringFilter>;
  eventType?: InputMaybe<StringFilter>;
  name?: InputMaybe<StringFilter>;
  time?: InputMaybe<StringFilter>;
  workerId?: InputMaybe<StringFilter>;
};

export type BeijingAttendanceRawDataWhereUniqueInput = {
  AND?: InputMaybe<Array<BeijingAttendanceRawDataWhereInput>>;
  NOT?: InputMaybe<Array<BeijingAttendanceRawDataWhereInput>>;
  OR?: InputMaybe<Array<BeijingAttendanceRawDataWhereInput>>;
  attendanceMessage?: InputMaybe<StringFilter>;
  cardId?: InputMaybe<StringFilter>;
  cardReaderId?: InputMaybe<StringFilter>;
  eventType?: InputMaybe<StringFilter>;
  name?: InputMaybe<StringFilter>;
  time?: InputMaybe<Scalars["String"]["input"]>;
  workerId?: InputMaybe<StringFilter>;
};

export type CreateManyBeijingAttendanceRawDataAndReturnOutputType = {
  attendanceMessage: Scalars["String"]["output"];
  cardId: Scalars["String"]["output"];
  cardReaderId: Scalars["String"]["output"];
  eventType: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  time: Scalars["String"]["output"];
  workerId: Scalars["String"]["output"];
};

export type CreateManyHolidayRecordAndReturnOutputType = {
  endDate: Scalars["DateTimeISO"]["output"];
  holidayId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  jobId: Scalars["String"]["output"];
  locationType?: Maybe<HolidayLocationType>;
  name: Scalars["String"]["output"];
  startDate: Scalars["DateTimeISO"]["output"];
  timesheetId?: Maybe<Array<Scalars["String"]["output"]>>;
};

export type CreateManyJobAndReturnOutputType = {
  endDate?: Maybe<Scalars["DateTimeISO"]["output"]>;
  id: Scalars["String"]["output"];
  jobCode: Scalars["String"]["output"];
  jobCreatedAt?: Maybe<Scalars["DateTimeISO"]["output"]>;
  jobName: Scalars["String"]["output"];
  proposedHours: Scalars["Float"]["output"];
  startDate?: Maybe<Scalars["DateTimeISO"]["output"]>;
  status: JobStatus;
  type: JobType;
};

export type CreateManyJobOrderingAndReturnOutputType = {
  id: Scalars["String"]["output"];
  ordering?: Maybe<Array<Scalars["String"]["output"]>>;
  type: JobOrderingType;
  user: Scalars["String"]["output"];
};

export type CreateManyJobUserMappingAndReturnOutputType = {
  Job: Job;
  User: User;
  budgetHour: Scalars["Float"]["output"];
  id: Scalars["String"]["output"];
  jobId: Scalars["String"]["output"];
  userId: Scalars["String"]["output"];
};

export type CreateManyShanghaiAttendanceRawDataAndReturnOutputType = {
  cardId: Scalars["String"]["output"];
  department: Scalars["String"]["output"];
  description: Scalars["String"]["output"];
  location: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  pass: Scalars["String"]["output"];
  serialId: Scalars["String"]["output"];
  time: Scalars["String"]["output"];
  workerId: Scalars["String"]["output"];
};

export type CreateManyTimesheetAndReturnOutputType = {
  Job: Job;
  createdAt: Scalars["DateTimeISO"]["output"];
  date: Scalars["DateTimeISO"]["output"];
  description: Scalars["String"]["output"];
  hour: Scalars["Float"]["output"];
  id: Scalars["String"]["output"];
  jobId: Scalars["String"]["output"];
  refId?: Maybe<Scalars["String"]["output"]>;
  updateAt: Scalars["DateTimeISO"]["output"];
};

export type CreateManyUserAndReturnOutputType = {
  email: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
};

export type DateTimeFieldUpdateOperationsInput = {
  set?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
};

export type DateTimeFilter = {
  equals?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  gt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  gte?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  in?: InputMaybe<Array<Scalars["DateTimeISO"]["input"]>>;
  lt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  lte?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  not?: InputMaybe<NestedDateTimeFilter>;
  notIn?: InputMaybe<Array<Scalars["DateTimeISO"]["input"]>>;
};

export type DateTimeNullableFilter = {
  equals?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  gt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  gte?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  in?: InputMaybe<Array<Scalars["DateTimeISO"]["input"]>>;
  lt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  lte?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  not?: InputMaybe<NestedDateTimeNullableFilter>;
  notIn?: InputMaybe<Array<Scalars["DateTimeISO"]["input"]>>;
};

export type DateTimeNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedDateTimeNullableFilter>;
  _min?: InputMaybe<NestedDateTimeNullableFilter>;
  equals?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  gt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  gte?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  in?: InputMaybe<Array<Scalars["DateTimeISO"]["input"]>>;
  lt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  lte?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  not?: InputMaybe<NestedDateTimeNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Scalars["DateTimeISO"]["input"]>>;
};

export type DateTimeWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedDateTimeFilter>;
  _min?: InputMaybe<NestedDateTimeFilter>;
  equals?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  gt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  gte?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  in?: InputMaybe<Array<Scalars["DateTimeISO"]["input"]>>;
  lt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  lte?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  not?: InputMaybe<NestedDateTimeWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Scalars["DateTimeISO"]["input"]>>;
};

export enum DeptName {
  Bjval = "BJVAL",
  Hkra = "HKRA",
  Hkval = "HKVAL",
  Md = "MD",
  Shval = "SHVAL",
}

export type EnumHolidayLocationTypeNullableFilter = {
  equals?: InputMaybe<HolidayLocationType>;
  in?: InputMaybe<Array<HolidayLocationType>>;
  not?: InputMaybe<NestedEnumHolidayLocationTypeNullableFilter>;
  notIn?: InputMaybe<Array<HolidayLocationType>>;
};

export type EnumHolidayLocationTypeNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedEnumHolidayLocationTypeNullableFilter>;
  _min?: InputMaybe<NestedEnumHolidayLocationTypeNullableFilter>;
  equals?: InputMaybe<HolidayLocationType>;
  in?: InputMaybe<Array<HolidayLocationType>>;
  not?: InputMaybe<NestedEnumHolidayLocationTypeNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<HolidayLocationType>>;
};

export type EnumJobOrderingTypeFieldUpdateOperationsInput = {
  set?: InputMaybe<JobOrderingType>;
};

export type EnumJobOrderingTypeFilter = {
  equals?: InputMaybe<JobOrderingType>;
  in?: InputMaybe<Array<JobOrderingType>>;
  not?: InputMaybe<NestedEnumJobOrderingTypeFilter>;
  notIn?: InputMaybe<Array<JobOrderingType>>;
};

export type EnumJobOrderingTypeWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumJobOrderingTypeFilter>;
  _min?: InputMaybe<NestedEnumJobOrderingTypeFilter>;
  equals?: InputMaybe<JobOrderingType>;
  in?: InputMaybe<Array<JobOrderingType>>;
  not?: InputMaybe<NestedEnumJobOrderingTypeWithAggregatesFilter>;
  notIn?: InputMaybe<Array<JobOrderingType>>;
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

export enum ExcelExportType {
  FillInRecord = "FillInRecord",
  StaffUtilization = "StaffUtilization",
  SummaryPerJob = "SummaryPerJob",
}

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

export enum HolidayLocationType {
  Hk = "HK",
  Prc = "PRC",
}

export type HolidayRecord = {
  endDate: Scalars["DateTimeISO"]["output"];
  holidayId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  jobId: Scalars["String"]["output"];
  locationType?: Maybe<HolidayLocationType>;
  name: Scalars["String"]["output"];
  startDate: Scalars["DateTimeISO"]["output"];
  timesheetId: Array<Scalars["String"]["output"]>;
};

export type HolidayRecordCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  endDate: Scalars["Int"]["output"];
  holidayId: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  jobId: Scalars["Int"]["output"];
  locationType: Scalars["Int"]["output"];
  name: Scalars["Int"]["output"];
  startDate: Scalars["Int"]["output"];
  timesheetId: Scalars["Int"]["output"];
};

export type HolidayRecordCountOrderByAggregateInput = {
  endDate?: InputMaybe<SortOrder>;
  holidayId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobId?: InputMaybe<SortOrder>;
  locationType?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  startDate?: InputMaybe<SortOrder>;
  timesheetId?: InputMaybe<SortOrder>;
};

export type HolidayRecordCreateInput = {
  endDate: Scalars["DateTimeISO"]["input"];
  holidayId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobId: Scalars["String"]["input"];
  locationType?: InputMaybe<HolidayLocationType>;
  name: Scalars["String"]["input"];
  startDate: Scalars["DateTimeISO"]["input"];
  timesheetId?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type HolidayRecordCreateManyInput = {
  endDate: Scalars["DateTimeISO"]["input"];
  holidayId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobId: Scalars["String"]["input"];
  locationType?: InputMaybe<HolidayLocationType>;
  name: Scalars["String"]["input"];
  startDate: Scalars["DateTimeISO"]["input"];
  timesheetId?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type HolidayRecordCreatetimesheetIdInput = {
  set: Array<Scalars["String"]["input"]>;
};

export type HolidayRecordGroupByOutputType = {
  _count?: Maybe<HolidayRecordCountAggregateOutputType>;
  _max?: Maybe<HolidayRecordMaxAggregateOutputType>;
  _min?: Maybe<HolidayRecordMinAggregateOutputType>;
  endDate: Scalars["DateTimeISO"]["output"];
  holidayId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  jobId: Scalars["String"]["output"];
  locationType?: Maybe<HolidayLocationType>;
  name: Scalars["String"]["output"];
  startDate: Scalars["DateTimeISO"]["output"];
  timesheetId?: Maybe<Array<Scalars["String"]["output"]>>;
};

export type HolidayRecordMaxAggregateOutputType = {
  endDate?: Maybe<Scalars["DateTimeISO"]["output"]>;
  holidayId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  jobId?: Maybe<Scalars["String"]["output"]>;
  locationType?: Maybe<HolidayLocationType>;
  name?: Maybe<Scalars["String"]["output"]>;
  startDate?: Maybe<Scalars["DateTimeISO"]["output"]>;
};

export type HolidayRecordMaxOrderByAggregateInput = {
  endDate?: InputMaybe<SortOrder>;
  holidayId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobId?: InputMaybe<SortOrder>;
  locationType?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  startDate?: InputMaybe<SortOrder>;
};

export type HolidayRecordMinAggregateOutputType = {
  endDate?: Maybe<Scalars["DateTimeISO"]["output"]>;
  holidayId?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  jobId?: Maybe<Scalars["String"]["output"]>;
  locationType?: Maybe<HolidayLocationType>;
  name?: Maybe<Scalars["String"]["output"]>;
  startDate?: Maybe<Scalars["DateTimeISO"]["output"]>;
};

export type HolidayRecordMinOrderByAggregateInput = {
  endDate?: InputMaybe<SortOrder>;
  holidayId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobId?: InputMaybe<SortOrder>;
  locationType?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  startDate?: InputMaybe<SortOrder>;
};

export type HolidayRecordOrderByWithAggregationInput = {
  _count?: InputMaybe<HolidayRecordCountOrderByAggregateInput>;
  _max?: InputMaybe<HolidayRecordMaxOrderByAggregateInput>;
  _min?: InputMaybe<HolidayRecordMinOrderByAggregateInput>;
  endDate?: InputMaybe<SortOrder>;
  holidayId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobId?: InputMaybe<SortOrder>;
  locationType?: InputMaybe<SortOrderInput>;
  name?: InputMaybe<SortOrder>;
  startDate?: InputMaybe<SortOrder>;
  timesheetId?: InputMaybe<SortOrder>;
};

export type HolidayRecordOrderByWithRelationInput = {
  endDate?: InputMaybe<SortOrder>;
  holidayId?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobId?: InputMaybe<SortOrder>;
  locationType?: InputMaybe<SortOrderInput>;
  name?: InputMaybe<SortOrder>;
  startDate?: InputMaybe<SortOrder>;
  timesheetId?: InputMaybe<SortOrder>;
};

export enum HolidayRecordScalarFieldEnum {
  EndDate = "endDate",
  HolidayId = "holidayId",
  Id = "id",
  JobId = "jobId",
  LocationType = "locationType",
  Name = "name",
  StartDate = "startDate",
  TimesheetId = "timesheetId",
}

export type HolidayRecordScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<HolidayRecordScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<HolidayRecordScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<HolidayRecordScalarWhereWithAggregatesInput>>;
  endDate?: InputMaybe<DateTimeWithAggregatesFilter>;
  holidayId?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  jobId?: InputMaybe<StringWithAggregatesFilter>;
  locationType?: InputMaybe<EnumHolidayLocationTypeNullableWithAggregatesFilter>;
  name?: InputMaybe<StringWithAggregatesFilter>;
  startDate?: InputMaybe<DateTimeWithAggregatesFilter>;
  timesheetId?: InputMaybe<StringNullableListFilter>;
};

export type HolidayRecordUncheckedCreateInput = {
  endDate: Scalars["DateTimeISO"]["input"];
  holidayId: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobId: Scalars["String"]["input"];
  locationType?: InputMaybe<HolidayLocationType>;
  name: Scalars["String"]["input"];
  startDate: Scalars["DateTimeISO"]["input"];
  timesheetId?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type HolidayRecordUncheckedUpdateInput = {
  endDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  holidayId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobId?: InputMaybe<StringFieldUpdateOperationsInput>;
  locationType?: InputMaybe<NullableEnumHolidayLocationTypeFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  startDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  timesheetId?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type HolidayRecordUncheckedUpdateManyInput = {
  endDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  holidayId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobId?: InputMaybe<StringFieldUpdateOperationsInput>;
  locationType?: InputMaybe<NullableEnumHolidayLocationTypeFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  startDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  timesheetId?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type HolidayRecordUpdateInput = {
  endDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  holidayId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobId?: InputMaybe<StringFieldUpdateOperationsInput>;
  locationType?: InputMaybe<NullableEnumHolidayLocationTypeFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  startDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  timesheetId?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type HolidayRecordUpdateManyMutationInput = {
  endDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  holidayId?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobId?: InputMaybe<StringFieldUpdateOperationsInput>;
  locationType?: InputMaybe<NullableEnumHolidayLocationTypeFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  startDate?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  timesheetId?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type HolidayRecordUpdatetimesheetIdInput = {
  push?: InputMaybe<Array<Scalars["String"]["input"]>>;
  set?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type HolidayRecordWhereInput = {
  AND?: InputMaybe<Array<HolidayRecordWhereInput>>;
  NOT?: InputMaybe<Array<HolidayRecordWhereInput>>;
  OR?: InputMaybe<Array<HolidayRecordWhereInput>>;
  endDate?: InputMaybe<DateTimeFilter>;
  holidayId?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  jobId?: InputMaybe<StringFilter>;
  locationType?: InputMaybe<EnumHolidayLocationTypeNullableFilter>;
  name?: InputMaybe<StringFilter>;
  startDate?: InputMaybe<DateTimeFilter>;
  timesheetId?: InputMaybe<StringNullableListFilter>;
};

export type HolidayRecordWhereUniqueInput = {
  AND?: InputMaybe<Array<HolidayRecordWhereInput>>;
  NOT?: InputMaybe<Array<HolidayRecordWhereInput>>;
  OR?: InputMaybe<Array<HolidayRecordWhereInput>>;
  endDate?: InputMaybe<DateTimeFilter>;
  holidayId?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobId?: InputMaybe<Scalars["String"]["input"]>;
  locationType?: InputMaybe<EnumHolidayLocationTypeNullableFilter>;
  name?: InputMaybe<StringFilter>;
  startDate?: InputMaybe<DateTimeFilter>;
  timesheetId?: InputMaybe<StringNullableListFilter>;
};

export type Job = {
  JobUserMapping: Array<JobUserMapping>;
  Timesheets: Array<Timesheet>;
  _count: JobCountOutputType;
  endDate?: Maybe<Scalars["DateTimeISO"]["output"]>;
  id: Scalars["String"]["output"];
  jobCode: Scalars["String"]["output"];
  jobCreatedAt?: Maybe<Scalars["DateTimeISO"]["output"]>;
  jobName: Scalars["String"]["output"];
  proposedHours: Scalars["Float"]["output"];
  startDate?: Maybe<Scalars["DateTimeISO"]["output"]>;
  status: JobStatus;
  type: JobType;
};

export type JobJobUserMappingArgs = {
  cursor?: InputMaybe<JobUserMappingWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<JobUserMappingScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<JobUserMappingOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<JobUserMappingWhereInput>;
};

export type JobTimesheetsArgs = {
  cursor?: InputMaybe<TimesheetWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<TimesheetScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<TimesheetOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<TimesheetWhereInput>;
};

export type JobAvgAggregateOutputType = {
  proposedHours?: Maybe<Scalars["Float"]["output"]>;
};

export type JobAvgOrderByAggregateInput = {
  proposedHours?: InputMaybe<SortOrder>;
};

export type JobCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  endDate: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  jobCode: Scalars["Int"]["output"];
  jobCreatedAt: Scalars["Int"]["output"];
  jobName: Scalars["Int"]["output"];
  proposedHours: Scalars["Int"]["output"];
  startDate: Scalars["Int"]["output"];
  status: Scalars["Int"]["output"];
  type: Scalars["Int"]["output"];
};

export type JobCountOrderByAggregateInput = {
  endDate?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobCode?: InputMaybe<SortOrder>;
  jobCreatedAt?: InputMaybe<SortOrder>;
  jobName?: InputMaybe<SortOrder>;
  proposedHours?: InputMaybe<SortOrder>;
  startDate?: InputMaybe<SortOrder>;
  status?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
};

export type JobCountOutputType = {
  JobUserMapping: Scalars["Int"]["output"];
  Timesheets: Scalars["Int"]["output"];
};

export type JobCreateInput = {
  JobUserMapping?: InputMaybe<JobUserMappingCreateNestedManyWithoutJobInput>;
  Timesheets?: InputMaybe<TimesheetCreateNestedManyWithoutJobInput>;
  endDate?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobCreatedAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  jobName: Scalars["String"]["input"];
  proposedHours?: InputMaybe<Scalars["Float"]["input"]>;
  startDate?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  status?: InputMaybe<JobStatus>;
  type: JobType;
};

export type JobCreateManyInput = {
  endDate?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobCreatedAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  jobName: Scalars["String"]["input"];
  proposedHours?: InputMaybe<Scalars["Float"]["input"]>;
  startDate?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  status?: InputMaybe<JobStatus>;
  type: JobType;
};

export type JobCreateNestedOneWithoutJobUserMappingInput = {
  connect?: InputMaybe<JobWhereUniqueInput>;
  connectOrCreate?: InputMaybe<JobCreateOrConnectWithoutJobUserMappingInput>;
  create?: InputMaybe<JobCreateWithoutJobUserMappingInput>;
};

export type JobCreateNestedOneWithoutTimesheetsInput = {
  connect?: InputMaybe<JobWhereUniqueInput>;
  connectOrCreate?: InputMaybe<JobCreateOrConnectWithoutTimesheetsInput>;
  create?: InputMaybe<JobCreateWithoutTimesheetsInput>;
};

export type JobCreateOrConnectWithoutJobUserMappingInput = {
  create: JobCreateWithoutJobUserMappingInput;
  where: JobWhereUniqueInput;
};

export type JobCreateOrConnectWithoutTimesheetsInput = {
  create: JobCreateWithoutTimesheetsInput;
  where: JobWhereUniqueInput;
};

export type JobCreateWithoutJobUserMappingInput = {
  Timesheets?: InputMaybe<TimesheetCreateNestedManyWithoutJobInput>;
  endDate?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobCreatedAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  jobName: Scalars["String"]["input"];
  proposedHours?: InputMaybe<Scalars["Float"]["input"]>;
  startDate?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  status?: InputMaybe<JobStatus>;
  type: JobType;
};

export type JobCreateWithoutTimesheetsInput = {
  JobUserMapping?: InputMaybe<JobUserMappingCreateNestedManyWithoutJobInput>;
  endDate?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobCreatedAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  jobName: Scalars["String"]["input"];
  proposedHours?: InputMaybe<Scalars["Float"]["input"]>;
  startDate?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  status?: InputMaybe<JobStatus>;
  type: JobType;
};

export type JobGroupByOutputType = {
  _avg?: Maybe<JobAvgAggregateOutputType>;
  _count?: Maybe<JobCountAggregateOutputType>;
  _max?: Maybe<JobMaxAggregateOutputType>;
  _min?: Maybe<JobMinAggregateOutputType>;
  _sum?: Maybe<JobSumAggregateOutputType>;
  endDate?: Maybe<Scalars["DateTimeISO"]["output"]>;
  id: Scalars["String"]["output"];
  jobCode: Scalars["String"]["output"];
  jobCreatedAt?: Maybe<Scalars["DateTimeISO"]["output"]>;
  jobName: Scalars["String"]["output"];
  proposedHours: Scalars["Float"]["output"];
  startDate?: Maybe<Scalars["DateTimeISO"]["output"]>;
  status: JobStatus;
  type: JobType;
};

export type JobMaxAggregateOutputType = {
  endDate?: Maybe<Scalars["DateTimeISO"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  jobCode?: Maybe<Scalars["String"]["output"]>;
  jobCreatedAt?: Maybe<Scalars["DateTimeISO"]["output"]>;
  jobName?: Maybe<Scalars["String"]["output"]>;
  proposedHours?: Maybe<Scalars["Float"]["output"]>;
  startDate?: Maybe<Scalars["DateTimeISO"]["output"]>;
  status?: Maybe<JobStatus>;
  type?: Maybe<JobType>;
};

export type JobMaxOrderByAggregateInput = {
  endDate?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobCode?: InputMaybe<SortOrder>;
  jobCreatedAt?: InputMaybe<SortOrder>;
  jobName?: InputMaybe<SortOrder>;
  proposedHours?: InputMaybe<SortOrder>;
  startDate?: InputMaybe<SortOrder>;
  status?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
};

export type JobMinAggregateOutputType = {
  endDate?: Maybe<Scalars["DateTimeISO"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  jobCode?: Maybe<Scalars["String"]["output"]>;
  jobCreatedAt?: Maybe<Scalars["DateTimeISO"]["output"]>;
  jobName?: Maybe<Scalars["String"]["output"]>;
  proposedHours?: Maybe<Scalars["Float"]["output"]>;
  startDate?: Maybe<Scalars["DateTimeISO"]["output"]>;
  status?: Maybe<JobStatus>;
  type?: Maybe<JobType>;
};

export type JobMinOrderByAggregateInput = {
  endDate?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobCode?: InputMaybe<SortOrder>;
  jobCreatedAt?: InputMaybe<SortOrder>;
  jobName?: InputMaybe<SortOrder>;
  proposedHours?: InputMaybe<SortOrder>;
  startDate?: InputMaybe<SortOrder>;
  status?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
};

export type JobOrderByWithAggregationInput = {
  _avg?: InputMaybe<JobAvgOrderByAggregateInput>;
  _count?: InputMaybe<JobCountOrderByAggregateInput>;
  _max?: InputMaybe<JobMaxOrderByAggregateInput>;
  _min?: InputMaybe<JobMinOrderByAggregateInput>;
  _sum?: InputMaybe<JobSumOrderByAggregateInput>;
  endDate?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  jobCode?: InputMaybe<SortOrder>;
  jobCreatedAt?: InputMaybe<SortOrderInput>;
  jobName?: InputMaybe<SortOrder>;
  proposedHours?: InputMaybe<SortOrder>;
  startDate?: InputMaybe<SortOrderInput>;
  status?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
};

export type JobOrderByWithRelationInput = {
  JobUserMapping?: InputMaybe<JobUserMappingOrderByRelationAggregateInput>;
  Timesheets?: InputMaybe<TimesheetOrderByRelationAggregateInput>;
  endDate?: InputMaybe<SortOrderInput>;
  id?: InputMaybe<SortOrder>;
  jobCode?: InputMaybe<SortOrder>;
  jobCreatedAt?: InputMaybe<SortOrderInput>;
  jobName?: InputMaybe<SortOrder>;
  proposedHours?: InputMaybe<SortOrder>;
  startDate?: InputMaybe<SortOrderInput>;
  status?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
};

export type JobOrdering = {
  id: Scalars["String"]["output"];
  ordering: Array<Scalars["String"]["output"]>;
  type: JobOrderingType;
  user: Scalars["String"]["output"];
};

export type JobOrderingCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  ordering: Scalars["Int"]["output"];
  type: Scalars["Int"]["output"];
  user: Scalars["Int"]["output"];
};

export type JobOrderingCountOrderByAggregateInput = {
  id?: InputMaybe<SortOrder>;
  ordering?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
  user?: InputMaybe<SortOrder>;
};

export type JobOrderingCreateInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  ordering?: InputMaybe<Array<Scalars["String"]["input"]>>;
  type: JobOrderingType;
  user: Scalars["String"]["input"];
};

export type JobOrderingCreateManyInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  ordering?: InputMaybe<Array<Scalars["String"]["input"]>>;
  type: JobOrderingType;
  user: Scalars["String"]["input"];
};

export type JobOrderingCreateorderingInput = {
  set: Array<Scalars["String"]["input"]>;
};

export type JobOrderingGroupByOutputType = {
  _count?: Maybe<JobOrderingCountAggregateOutputType>;
  _max?: Maybe<JobOrderingMaxAggregateOutputType>;
  _min?: Maybe<JobOrderingMinAggregateOutputType>;
  id: Scalars["String"]["output"];
  ordering?: Maybe<Array<Scalars["String"]["output"]>>;
  type: JobOrderingType;
  user: Scalars["String"]["output"];
};

export type JobOrderingMaxAggregateOutputType = {
  id?: Maybe<Scalars["String"]["output"]>;
  type?: Maybe<JobOrderingType>;
  user?: Maybe<Scalars["String"]["output"]>;
};

export type JobOrderingMaxOrderByAggregateInput = {
  id?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
  user?: InputMaybe<SortOrder>;
};

export type JobOrderingMinAggregateOutputType = {
  id?: Maybe<Scalars["String"]["output"]>;
  type?: Maybe<JobOrderingType>;
  user?: Maybe<Scalars["String"]["output"]>;
};

export type JobOrderingMinOrderByAggregateInput = {
  id?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
  user?: InputMaybe<SortOrder>;
};

export type JobOrderingOrderByWithAggregationInput = {
  _count?: InputMaybe<JobOrderingCountOrderByAggregateInput>;
  _max?: InputMaybe<JobOrderingMaxOrderByAggregateInput>;
  _min?: InputMaybe<JobOrderingMinOrderByAggregateInput>;
  id?: InputMaybe<SortOrder>;
  ordering?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
  user?: InputMaybe<SortOrder>;
};

export type JobOrderingOrderByWithRelationInput = {
  id?: InputMaybe<SortOrder>;
  ordering?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
  user?: InputMaybe<SortOrder>;
};

export enum JobOrderingScalarFieldEnum {
  Id = "id",
  Ordering = "ordering",
  Type = "type",
  User = "user",
}

export type JobOrderingScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<JobOrderingScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<JobOrderingScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<JobOrderingScalarWhereWithAggregatesInput>>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  ordering?: InputMaybe<StringNullableListFilter>;
  type?: InputMaybe<EnumJobOrderingTypeWithAggregatesFilter>;
  user?: InputMaybe<StringWithAggregatesFilter>;
};

export enum JobOrderingType {
  ActiveJob = "ActiveJob",
}

export type JobOrderingUncheckedCreateInput = {
  id?: InputMaybe<Scalars["String"]["input"]>;
  ordering?: InputMaybe<Array<Scalars["String"]["input"]>>;
  type: JobOrderingType;
  user: Scalars["String"]["input"];
};

export type JobOrderingUncheckedUpdateInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  ordering?: InputMaybe<Array<Scalars["String"]["input"]>>;
  type?: InputMaybe<EnumJobOrderingTypeFieldUpdateOperationsInput>;
  user?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type JobOrderingUncheckedUpdateManyInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  ordering?: InputMaybe<Array<Scalars["String"]["input"]>>;
  type?: InputMaybe<EnumJobOrderingTypeFieldUpdateOperationsInput>;
  user?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type JobOrderingUpdateInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  ordering?: InputMaybe<Array<Scalars["String"]["input"]>>;
  type?: InputMaybe<EnumJobOrderingTypeFieldUpdateOperationsInput>;
  user?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type JobOrderingUpdateManyMutationInput = {
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  ordering?: InputMaybe<Array<Scalars["String"]["input"]>>;
  type?: InputMaybe<EnumJobOrderingTypeFieldUpdateOperationsInput>;
  user?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type JobOrderingUpdateorderingInput = {
  push?: InputMaybe<Array<Scalars["String"]["input"]>>;
  set?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type JobOrderingUserTypeCompoundUniqueInput = {
  type: JobOrderingType;
  user: Scalars["String"]["input"];
};

export type JobOrderingWhereInput = {
  AND?: InputMaybe<Array<JobOrderingWhereInput>>;
  NOT?: InputMaybe<Array<JobOrderingWhereInput>>;
  OR?: InputMaybe<Array<JobOrderingWhereInput>>;
  id?: InputMaybe<StringFilter>;
  ordering?: InputMaybe<StringNullableListFilter>;
  type?: InputMaybe<EnumJobOrderingTypeFilter>;
  user?: InputMaybe<StringFilter>;
};

export type JobOrderingWhereUniqueInput = {
  AND?: InputMaybe<Array<JobOrderingWhereInput>>;
  NOT?: InputMaybe<Array<JobOrderingWhereInput>>;
  OR?: InputMaybe<Array<JobOrderingWhereInput>>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  ordering?: InputMaybe<StringNullableListFilter>;
  type?: InputMaybe<EnumJobOrderingTypeFilter>;
  user?: InputMaybe<StringFilter>;
  user_type?: InputMaybe<JobOrderingUserTypeCompoundUniqueInput>;
};

export enum JobScalarFieldEnum {
  EndDate = "endDate",
  Id = "id",
  JobCode = "jobCode",
  JobCreatedAt = "jobCreatedAt",
  JobName = "jobName",
  ProposedHours = "proposedHours",
  StartDate = "startDate",
  Status = "status",
  Type = "type",
}

export type JobScalarRelationFilter = {
  is?: InputMaybe<JobWhereInput>;
  isNot?: InputMaybe<JobWhereInput>;
};

export type JobScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<JobScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<JobScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<JobScalarWhereWithAggregatesInput>>;
  endDate?: InputMaybe<DateTimeNullableWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  jobCode?: InputMaybe<StringWithAggregatesFilter>;
  jobCreatedAt?: InputMaybe<DateTimeNullableWithAggregatesFilter>;
  jobName?: InputMaybe<StringWithAggregatesFilter>;
  proposedHours?: InputMaybe<FloatWithAggregatesFilter>;
  startDate?: InputMaybe<DateTimeNullableWithAggregatesFilter>;
  status?: InputMaybe<EnumJobStatusWithAggregatesFilter>;
  type?: InputMaybe<EnumJobTypeWithAggregatesFilter>;
};

export enum JobStatus {
  Active = "Active",
  Closed = "Closed",
}

export type JobSumAggregateOutputType = {
  proposedHours?: Maybe<Scalars["Float"]["output"]>;
};

export type JobSumOrderByAggregateInput = {
  proposedHours?: InputMaybe<SortOrder>;
};

export type JobTotalHour = {
  hours: Scalars["Float"]["output"];
  jobCode: Scalars["String"]["output"];
};

export enum JobType {
  EngagementLetter = "EngagementLetter",
  GeneratedInternalJob = "GeneratedInternalJob",
  Holiday = "Holiday",
  Internal = "Internal",
  Job = "Job",
  Leave = "Leave",
  Other = "Other",
  Travel = "Travel",
}

export type JobUncheckedCreateInput = {
  JobUserMapping?: InputMaybe<JobUserMappingUncheckedCreateNestedManyWithoutJobInput>;
  Timesheets?: InputMaybe<TimesheetUncheckedCreateNestedManyWithoutJobInput>;
  endDate?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobCreatedAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  jobName: Scalars["String"]["input"];
  proposedHours?: InputMaybe<Scalars["Float"]["input"]>;
  startDate?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  status?: InputMaybe<JobStatus>;
  type: JobType;
};

export type JobUncheckedCreateWithoutJobUserMappingInput = {
  Timesheets?: InputMaybe<TimesheetUncheckedCreateNestedManyWithoutJobInput>;
  endDate?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobCreatedAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  jobName: Scalars["String"]["input"];
  proposedHours?: InputMaybe<Scalars["Float"]["input"]>;
  startDate?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  status?: InputMaybe<JobStatus>;
  type: JobType;
};

export type JobUncheckedCreateWithoutTimesheetsInput = {
  JobUserMapping?: InputMaybe<JobUserMappingUncheckedCreateNestedManyWithoutJobInput>;
  endDate?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode: Scalars["String"]["input"];
  jobCreatedAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  jobName: Scalars["String"]["input"];
  proposedHours?: InputMaybe<Scalars["Float"]["input"]>;
  startDate?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  status?: InputMaybe<JobStatus>;
  type: JobType;
};

export type JobUncheckedUpdateInput = {
  JobUserMapping?: InputMaybe<JobUserMappingUncheckedUpdateManyWithoutJobNestedInput>;
  Timesheets?: InputMaybe<TimesheetUncheckedUpdateManyWithoutJobNestedInput>;
  endDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCreatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  proposedHours?: InputMaybe<FloatFieldUpdateOperationsInput>;
  startDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
};

export type JobUncheckedUpdateManyInput = {
  endDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCreatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  proposedHours?: InputMaybe<FloatFieldUpdateOperationsInput>;
  startDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
};

export type JobUncheckedUpdateWithoutJobUserMappingInput = {
  Timesheets?: InputMaybe<TimesheetUncheckedUpdateManyWithoutJobNestedInput>;
  endDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCreatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  proposedHours?: InputMaybe<FloatFieldUpdateOperationsInput>;
  startDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
};

export type JobUncheckedUpdateWithoutTimesheetsInput = {
  JobUserMapping?: InputMaybe<JobUserMappingUncheckedUpdateManyWithoutJobNestedInput>;
  endDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCreatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  proposedHours?: InputMaybe<FloatFieldUpdateOperationsInput>;
  startDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
};

export type JobUpdateInput = {
  JobUserMapping?: InputMaybe<JobUserMappingUpdateManyWithoutJobNestedInput>;
  Timesheets?: InputMaybe<TimesheetUpdateManyWithoutJobNestedInput>;
  endDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCreatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  proposedHours?: InputMaybe<FloatFieldUpdateOperationsInput>;
  startDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
};

export type JobUpdateManyMutationInput = {
  endDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCreatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  proposedHours?: InputMaybe<FloatFieldUpdateOperationsInput>;
  startDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
};

export type JobUpdateOneRequiredWithoutJobUserMappingNestedInput = {
  connect?: InputMaybe<JobWhereUniqueInput>;
  connectOrCreate?: InputMaybe<JobCreateOrConnectWithoutJobUserMappingInput>;
  create?: InputMaybe<JobCreateWithoutJobUserMappingInput>;
  update?: InputMaybe<JobUpdateToOneWithWhereWithoutJobUserMappingInput>;
  upsert?: InputMaybe<JobUpsertWithoutJobUserMappingInput>;
};

export type JobUpdateOneRequiredWithoutTimesheetsNestedInput = {
  connect?: InputMaybe<JobWhereUniqueInput>;
  connectOrCreate?: InputMaybe<JobCreateOrConnectWithoutTimesheetsInput>;
  create?: InputMaybe<JobCreateWithoutTimesheetsInput>;
  update?: InputMaybe<JobUpdateToOneWithWhereWithoutTimesheetsInput>;
  upsert?: InputMaybe<JobUpsertWithoutTimesheetsInput>;
};

export type JobUpdateToOneWithWhereWithoutJobUserMappingInput = {
  data: JobUpdateWithoutJobUserMappingInput;
  where?: InputMaybe<JobWhereInput>;
};

export type JobUpdateToOneWithWhereWithoutTimesheetsInput = {
  data: JobUpdateWithoutTimesheetsInput;
  where?: InputMaybe<JobWhereInput>;
};

export type JobUpdateWithoutJobUserMappingInput = {
  Timesheets?: InputMaybe<TimesheetUpdateManyWithoutJobNestedInput>;
  endDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCreatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  proposedHours?: InputMaybe<FloatFieldUpdateOperationsInput>;
  startDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
};

export type JobUpdateWithoutTimesheetsInput = {
  JobUserMapping?: InputMaybe<JobUserMappingUpdateManyWithoutJobNestedInput>;
  endDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCode?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobCreatedAt?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  jobName?: InputMaybe<StringFieldUpdateOperationsInput>;
  proposedHours?: InputMaybe<FloatFieldUpdateOperationsInput>;
  startDate?: InputMaybe<NullableDateTimeFieldUpdateOperationsInput>;
  status?: InputMaybe<EnumJobStatusFieldUpdateOperationsInput>;
  type?: InputMaybe<EnumJobTypeFieldUpdateOperationsInput>;
};

export type JobUpsertWithoutJobUserMappingInput = {
  create: JobCreateWithoutJobUserMappingInput;
  update: JobUpdateWithoutJobUserMappingInput;
  where?: InputMaybe<JobWhereInput>;
};

export type JobUpsertWithoutTimesheetsInput = {
  create: JobCreateWithoutTimesheetsInput;
  update: JobUpdateWithoutTimesheetsInput;
  where?: InputMaybe<JobWhereInput>;
};

export type JobUserMapping = {
  Job: Job;
  User: User;
  budgetHour: Scalars["Float"]["output"];
  id: Scalars["String"]["output"];
  jobId: Scalars["String"]["output"];
  userId: Scalars["String"]["output"];
};

export type JobUserMappingAvgAggregateOutputType = {
  budgetHour?: Maybe<Scalars["Float"]["output"]>;
};

export type JobUserMappingAvgOrderByAggregateInput = {
  budgetHour?: InputMaybe<SortOrder>;
};

export type JobUserMappingCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  budgetHour: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  jobId: Scalars["Int"]["output"];
  userId: Scalars["Int"]["output"];
};

export type JobUserMappingCountOrderByAggregateInput = {
  budgetHour?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobId?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type JobUserMappingCreateInput = {
  Job: JobCreateNestedOneWithoutJobUserMappingInput;
  User: UserCreateNestedOneWithoutJobUserMappingInput;
  budgetHour?: InputMaybe<Scalars["Float"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type JobUserMappingCreateManyInput = {
  budgetHour?: InputMaybe<Scalars["Float"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobId: Scalars["String"]["input"];
  userId: Scalars["String"]["input"];
};

export type JobUserMappingCreateManyJobInput = {
  budgetHour?: InputMaybe<Scalars["Float"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  userId: Scalars["String"]["input"];
};

export type JobUserMappingCreateManyJobInputEnvelope = {
  data: Array<JobUserMappingCreateManyJobInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type JobUserMappingCreateManyUserInput = {
  budgetHour?: InputMaybe<Scalars["Float"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobId: Scalars["String"]["input"];
};

export type JobUserMappingCreateManyUserInputEnvelope = {
  data: Array<JobUserMappingCreateManyUserInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type JobUserMappingCreateNestedManyWithoutJobInput = {
  connect?: InputMaybe<Array<JobUserMappingWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<JobUserMappingCreateOrConnectWithoutJobInput>>;
  create?: InputMaybe<Array<JobUserMappingCreateWithoutJobInput>>;
  createMany?: InputMaybe<JobUserMappingCreateManyJobInputEnvelope>;
};

export type JobUserMappingCreateNestedManyWithoutUserInput = {
  connect?: InputMaybe<Array<JobUserMappingWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<JobUserMappingCreateOrConnectWithoutUserInput>>;
  create?: InputMaybe<Array<JobUserMappingCreateWithoutUserInput>>;
  createMany?: InputMaybe<JobUserMappingCreateManyUserInputEnvelope>;
};

export type JobUserMappingCreateOrConnectWithoutJobInput = {
  create: JobUserMappingCreateWithoutJobInput;
  where: JobUserMappingWhereUniqueInput;
};

export type JobUserMappingCreateOrConnectWithoutUserInput = {
  create: JobUserMappingCreateWithoutUserInput;
  where: JobUserMappingWhereUniqueInput;
};

export type JobUserMappingCreateWithoutJobInput = {
  User: UserCreateNestedOneWithoutJobUserMappingInput;
  budgetHour?: InputMaybe<Scalars["Float"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type JobUserMappingCreateWithoutUserInput = {
  Job: JobCreateNestedOneWithoutJobUserMappingInput;
  budgetHour?: InputMaybe<Scalars["Float"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type JobUserMappingGroupByOutputType = {
  _avg?: Maybe<JobUserMappingAvgAggregateOutputType>;
  _count?: Maybe<JobUserMappingCountAggregateOutputType>;
  _max?: Maybe<JobUserMappingMaxAggregateOutputType>;
  _min?: Maybe<JobUserMappingMinAggregateOutputType>;
  _sum?: Maybe<JobUserMappingSumAggregateOutputType>;
  budgetHour: Scalars["Float"]["output"];
  id: Scalars["String"]["output"];
  jobId: Scalars["String"]["output"];
  userId: Scalars["String"]["output"];
};

export type JobUserMappingListRelationFilter = {
  every?: InputMaybe<JobUserMappingWhereInput>;
  none?: InputMaybe<JobUserMappingWhereInput>;
  some?: InputMaybe<JobUserMappingWhereInput>;
};

export type JobUserMappingMaxAggregateOutputType = {
  budgetHour?: Maybe<Scalars["Float"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  jobId?: Maybe<Scalars["String"]["output"]>;
  userId?: Maybe<Scalars["String"]["output"]>;
};

export type JobUserMappingMaxOrderByAggregateInput = {
  budgetHour?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobId?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type JobUserMappingMinAggregateOutputType = {
  budgetHour?: Maybe<Scalars["Float"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  jobId?: Maybe<Scalars["String"]["output"]>;
  userId?: Maybe<Scalars["String"]["output"]>;
};

export type JobUserMappingMinOrderByAggregateInput = {
  budgetHour?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobId?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type JobUserMappingOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type JobUserMappingOrderByWithAggregationInput = {
  _avg?: InputMaybe<JobUserMappingAvgOrderByAggregateInput>;
  _count?: InputMaybe<JobUserMappingCountOrderByAggregateInput>;
  _max?: InputMaybe<JobUserMappingMaxOrderByAggregateInput>;
  _min?: InputMaybe<JobUserMappingMinOrderByAggregateInput>;
  _sum?: InputMaybe<JobUserMappingSumOrderByAggregateInput>;
  budgetHour?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobId?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export type JobUserMappingOrderByWithRelationInput = {
  Job?: InputMaybe<JobOrderByWithRelationInput>;
  User?: InputMaybe<UserOrderByWithRelationInput>;
  budgetHour?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobId?: InputMaybe<SortOrder>;
  userId?: InputMaybe<SortOrder>;
};

export enum JobUserMappingScalarFieldEnum {
  BudgetHour = "budgetHour",
  Id = "id",
  JobId = "jobId",
  UserId = "userId",
}

export type JobUserMappingScalarWhereInput = {
  AND?: InputMaybe<Array<JobUserMappingScalarWhereInput>>;
  NOT?: InputMaybe<Array<JobUserMappingScalarWhereInput>>;
  OR?: InputMaybe<Array<JobUserMappingScalarWhereInput>>;
  budgetHour?: InputMaybe<FloatFilter>;
  id?: InputMaybe<StringFilter>;
  jobId?: InputMaybe<StringFilter>;
  userId?: InputMaybe<StringFilter>;
};

export type JobUserMappingScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<JobUserMappingScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<JobUserMappingScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<JobUserMappingScalarWhereWithAggregatesInput>>;
  budgetHour?: InputMaybe<FloatWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  jobId?: InputMaybe<StringWithAggregatesFilter>;
  userId?: InputMaybe<StringWithAggregatesFilter>;
};

export type JobUserMappingSumAggregateOutputType = {
  budgetHour?: Maybe<Scalars["Float"]["output"]>;
};

export type JobUserMappingSumOrderByAggregateInput = {
  budgetHour?: InputMaybe<SortOrder>;
};

export type JobUserMappingUncheckedCreateInput = {
  budgetHour?: InputMaybe<Scalars["Float"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobId: Scalars["String"]["input"];
  userId: Scalars["String"]["input"];
};

export type JobUserMappingUncheckedCreateNestedManyWithoutJobInput = {
  connect?: InputMaybe<Array<JobUserMappingWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<JobUserMappingCreateOrConnectWithoutJobInput>>;
  create?: InputMaybe<Array<JobUserMappingCreateWithoutJobInput>>;
  createMany?: InputMaybe<JobUserMappingCreateManyJobInputEnvelope>;
};

export type JobUserMappingUncheckedCreateNestedManyWithoutUserInput = {
  connect?: InputMaybe<Array<JobUserMappingWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<JobUserMappingCreateOrConnectWithoutUserInput>>;
  create?: InputMaybe<Array<JobUserMappingCreateWithoutUserInput>>;
  createMany?: InputMaybe<JobUserMappingCreateManyUserInputEnvelope>;
};

export type JobUserMappingUncheckedCreateWithoutJobInput = {
  budgetHour?: InputMaybe<Scalars["Float"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  userId: Scalars["String"]["input"];
};

export type JobUserMappingUncheckedCreateWithoutUserInput = {
  budgetHour?: InputMaybe<Scalars["Float"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobId: Scalars["String"]["input"];
};

export type JobUserMappingUncheckedUpdateInput = {
  budgetHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobId?: InputMaybe<StringFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type JobUserMappingUncheckedUpdateManyInput = {
  budgetHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobId?: InputMaybe<StringFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type JobUserMappingUncheckedUpdateManyWithoutJobInput = {
  budgetHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type JobUserMappingUncheckedUpdateManyWithoutJobNestedInput = {
  connect?: InputMaybe<Array<JobUserMappingWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<JobUserMappingCreateOrConnectWithoutJobInput>>;
  create?: InputMaybe<Array<JobUserMappingCreateWithoutJobInput>>;
  createMany?: InputMaybe<JobUserMappingCreateManyJobInputEnvelope>;
  delete?: InputMaybe<Array<JobUserMappingWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<JobUserMappingScalarWhereInput>>;
  disconnect?: InputMaybe<Array<JobUserMappingWhereUniqueInput>>;
  set?: InputMaybe<Array<JobUserMappingWhereUniqueInput>>;
  update?: InputMaybe<Array<JobUserMappingUpdateWithWhereUniqueWithoutJobInput>>;
  updateMany?: InputMaybe<Array<JobUserMappingUpdateManyWithWhereWithoutJobInput>>;
  upsert?: InputMaybe<Array<JobUserMappingUpsertWithWhereUniqueWithoutJobInput>>;
};

export type JobUserMappingUncheckedUpdateManyWithoutUserInput = {
  budgetHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type JobUserMappingUncheckedUpdateManyWithoutUserNestedInput = {
  connect?: InputMaybe<Array<JobUserMappingWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<JobUserMappingCreateOrConnectWithoutUserInput>>;
  create?: InputMaybe<Array<JobUserMappingCreateWithoutUserInput>>;
  createMany?: InputMaybe<JobUserMappingCreateManyUserInputEnvelope>;
  delete?: InputMaybe<Array<JobUserMappingWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<JobUserMappingScalarWhereInput>>;
  disconnect?: InputMaybe<Array<JobUserMappingWhereUniqueInput>>;
  set?: InputMaybe<Array<JobUserMappingWhereUniqueInput>>;
  update?: InputMaybe<Array<JobUserMappingUpdateWithWhereUniqueWithoutUserInput>>;
  updateMany?: InputMaybe<Array<JobUserMappingUpdateManyWithWhereWithoutUserInput>>;
  upsert?: InputMaybe<Array<JobUserMappingUpsertWithWhereUniqueWithoutUserInput>>;
};

export type JobUserMappingUncheckedUpdateWithoutJobInput = {
  budgetHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  userId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type JobUserMappingUncheckedUpdateWithoutUserInput = {
  budgetHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type JobUserMappingUpdateInput = {
  Job?: InputMaybe<JobUpdateOneRequiredWithoutJobUserMappingNestedInput>;
  User?: InputMaybe<UserUpdateOneRequiredWithoutJobUserMappingNestedInput>;
  budgetHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type JobUserMappingUpdateManyMutationInput = {
  budgetHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type JobUserMappingUpdateManyWithWhereWithoutJobInput = {
  data: JobUserMappingUpdateManyMutationInput;
  where: JobUserMappingScalarWhereInput;
};

export type JobUserMappingUpdateManyWithWhereWithoutUserInput = {
  data: JobUserMappingUpdateManyMutationInput;
  where: JobUserMappingScalarWhereInput;
};

export type JobUserMappingUpdateManyWithoutJobNestedInput = {
  connect?: InputMaybe<Array<JobUserMappingWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<JobUserMappingCreateOrConnectWithoutJobInput>>;
  create?: InputMaybe<Array<JobUserMappingCreateWithoutJobInput>>;
  createMany?: InputMaybe<JobUserMappingCreateManyJobInputEnvelope>;
  delete?: InputMaybe<Array<JobUserMappingWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<JobUserMappingScalarWhereInput>>;
  disconnect?: InputMaybe<Array<JobUserMappingWhereUniqueInput>>;
  set?: InputMaybe<Array<JobUserMappingWhereUniqueInput>>;
  update?: InputMaybe<Array<JobUserMappingUpdateWithWhereUniqueWithoutJobInput>>;
  updateMany?: InputMaybe<Array<JobUserMappingUpdateManyWithWhereWithoutJobInput>>;
  upsert?: InputMaybe<Array<JobUserMappingUpsertWithWhereUniqueWithoutJobInput>>;
};

export type JobUserMappingUpdateManyWithoutUserNestedInput = {
  connect?: InputMaybe<Array<JobUserMappingWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<JobUserMappingCreateOrConnectWithoutUserInput>>;
  create?: InputMaybe<Array<JobUserMappingCreateWithoutUserInput>>;
  createMany?: InputMaybe<JobUserMappingCreateManyUserInputEnvelope>;
  delete?: InputMaybe<Array<JobUserMappingWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<JobUserMappingScalarWhereInput>>;
  disconnect?: InputMaybe<Array<JobUserMappingWhereUniqueInput>>;
  set?: InputMaybe<Array<JobUserMappingWhereUniqueInput>>;
  update?: InputMaybe<Array<JobUserMappingUpdateWithWhereUniqueWithoutUserInput>>;
  updateMany?: InputMaybe<Array<JobUserMappingUpdateManyWithWhereWithoutUserInput>>;
  upsert?: InputMaybe<Array<JobUserMappingUpsertWithWhereUniqueWithoutUserInput>>;
};

export type JobUserMappingUpdateWithWhereUniqueWithoutJobInput = {
  data: JobUserMappingUpdateWithoutJobInput;
  where: JobUserMappingWhereUniqueInput;
};

export type JobUserMappingUpdateWithWhereUniqueWithoutUserInput = {
  data: JobUserMappingUpdateWithoutUserInput;
  where: JobUserMappingWhereUniqueInput;
};

export type JobUserMappingUpdateWithoutJobInput = {
  User?: InputMaybe<UserUpdateOneRequiredWithoutJobUserMappingNestedInput>;
  budgetHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type JobUserMappingUpdateWithoutUserInput = {
  Job?: InputMaybe<JobUpdateOneRequiredWithoutJobUserMappingNestedInput>;
  budgetHour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type JobUserMappingUpsertWithWhereUniqueWithoutJobInput = {
  create: JobUserMappingCreateWithoutJobInput;
  update: JobUserMappingUpdateWithoutJobInput;
  where: JobUserMappingWhereUniqueInput;
};

export type JobUserMappingUpsertWithWhereUniqueWithoutUserInput = {
  create: JobUserMappingCreateWithoutUserInput;
  update: JobUserMappingUpdateWithoutUserInput;
  where: JobUserMappingWhereUniqueInput;
};

export type JobUserMappingWhereInput = {
  AND?: InputMaybe<Array<JobUserMappingWhereInput>>;
  Job?: InputMaybe<JobScalarRelationFilter>;
  NOT?: InputMaybe<Array<JobUserMappingWhereInput>>;
  OR?: InputMaybe<Array<JobUserMappingWhereInput>>;
  User?: InputMaybe<UserScalarRelationFilter>;
  budgetHour?: InputMaybe<FloatFilter>;
  id?: InputMaybe<StringFilter>;
  jobId?: InputMaybe<StringFilter>;
  userId?: InputMaybe<StringFilter>;
};

export type JobUserMappingWhereUniqueInput = {
  AND?: InputMaybe<Array<JobUserMappingWhereInput>>;
  Job?: InputMaybe<JobScalarRelationFilter>;
  NOT?: InputMaybe<Array<JobUserMappingWhereInput>>;
  OR?: InputMaybe<Array<JobUserMappingWhereInput>>;
  User?: InputMaybe<UserScalarRelationFilter>;
  budgetHour?: InputMaybe<FloatFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobId?: InputMaybe<StringFilter>;
  userId?: InputMaybe<StringFilter>;
};

export type JobWhereInput = {
  AND?: InputMaybe<Array<JobWhereInput>>;
  JobUserMapping?: InputMaybe<JobUserMappingListRelationFilter>;
  NOT?: InputMaybe<Array<JobWhereInput>>;
  OR?: InputMaybe<Array<JobWhereInput>>;
  Timesheets?: InputMaybe<TimesheetListRelationFilter>;
  endDate?: InputMaybe<DateTimeNullableFilter>;
  id?: InputMaybe<StringFilter>;
  jobCode?: InputMaybe<StringFilter>;
  jobCreatedAt?: InputMaybe<DateTimeNullableFilter>;
  jobName?: InputMaybe<StringFilter>;
  proposedHours?: InputMaybe<FloatFilter>;
  startDate?: InputMaybe<DateTimeNullableFilter>;
  status?: InputMaybe<EnumJobStatusFilter>;
  type?: InputMaybe<EnumJobTypeFilter>;
};

export type JobWhereUniqueInput = {
  AND?: InputMaybe<Array<JobWhereInput>>;
  JobUserMapping?: InputMaybe<JobUserMappingListRelationFilter>;
  NOT?: InputMaybe<Array<JobWhereInput>>;
  OR?: InputMaybe<Array<JobWhereInput>>;
  Timesheets?: InputMaybe<TimesheetListRelationFilter>;
  endDate?: InputMaybe<DateTimeNullableFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobCode?: InputMaybe<Scalars["String"]["input"]>;
  jobCreatedAt?: InputMaybe<DateTimeNullableFilter>;
  jobName?: InputMaybe<StringFilter>;
  proposedHours?: InputMaybe<FloatFilter>;
  startDate?: InputMaybe<DateTimeNullableFilter>;
  status?: InputMaybe<EnumJobStatusFilter>;
  type?: InputMaybe<EnumJobTypeFilter>;
};

export type Mutation = {
  addStaffHolidays: Scalars["Boolean"]["output"];
  createOneBeijingAttendanceRawData: BeijingAttendanceRawData;
  createOneHolidayRecord: HolidayRecord;
  createOneJob: Job;
  createOneJobOrdering: JobOrdering;
  createOneJobUserMapping: JobUserMapping;
  createOneShanghaiAttendanceRawData: ShanghaiAttendanceRawData;
  createOneTimesheet: Timesheet;
  createOneUser: User;
  createTimesheet: Timesheet;
  deleteManyBeijingAttendanceRawData?: Maybe<BatchPayload>;
  deleteManyHolidayRecord?: Maybe<BatchPayload>;
  deleteManyJob?: Maybe<BatchPayload>;
  deleteManyJobOrdering?: Maybe<BatchPayload>;
  deleteManyJobUserMapping?: Maybe<BatchPayload>;
  deleteManyShanghaiAttendanceRawData?: Maybe<BatchPayload>;
  deleteManyTimesheet?: Maybe<BatchPayload>;
  deleteManyUser?: Maybe<BatchPayload>;
  deleteOneBeijingAttendanceRawData?: Maybe<BeijingAttendanceRawData>;
  deleteOneHolidayRecord?: Maybe<HolidayRecord>;
  deleteOneJob?: Maybe<Job>;
  deleteOneJobOrdering?: Maybe<JobOrdering>;
  deleteOneJobUserMapping?: Maybe<JobUserMapping>;
  deleteOneShanghaiAttendanceRawData?: Maybe<ShanghaiAttendanceRawData>;
  deleteOneTimesheet?: Maybe<Timesheet>;
  deleteOneUser?: Maybe<User>;
  deleteTimesheet: Timesheet;
  saveAttendanceRecord: Scalars["Boolean"]["output"];
  updateManyBeijingAttendanceRawData?: Maybe<BatchPayload>;
  updateManyHolidayRecord?: Maybe<BatchPayload>;
  updateManyJob?: Maybe<BatchPayload>;
  updateManyJobOrdering?: Maybe<BatchPayload>;
  updateManyJobUserMapping?: Maybe<BatchPayload>;
  updateManyShanghaiAttendanceRawData?: Maybe<BatchPayload>;
  updateManyTimesheet?: Maybe<BatchPayload>;
  updateManyUser?: Maybe<BatchPayload>;
  updateOneBeijingAttendanceRawData: BeijingAttendanceRawData;
  updateOneHolidayRecord: HolidayRecord;
  updateOneJob: Job;
  updateOneJobOrdering: JobOrdering;
  updateOneJobUserMapping: JobUserMapping;
  updateOneShanghaiAttendanceRawData: ShanghaiAttendanceRawData;
  updateOneTimesheet: Timesheet;
  updateOneUser: User;
  updateTimesheet: Timesheet;
  upsertJobOrdering: JobOrdering;
  upsertOneBeijingAttendanceRawData?: Maybe<BeijingAttendanceRawData>;
  upsertOneHolidayRecord?: Maybe<HolidayRecord>;
  upsertOneJob?: Maybe<Job>;
  upsertOneJobOrdering?: Maybe<JobOrdering>;
  upsertOneJobUserMapping?: Maybe<JobUserMapping>;
  upsertOneShanghaiAttendanceRawData?: Maybe<ShanghaiAttendanceRawData>;
  upsertOneTimesheet?: Maybe<Timesheet>;
  upsertOneUser?: Maybe<User>;
};

export type MutationCreateOneBeijingAttendanceRawDataArgs = {
  data: BeijingAttendanceRawDataCreateInput;
};

export type MutationCreateOneHolidayRecordArgs = {
  data: HolidayRecordCreateInput;
};

export type MutationCreateOneJobArgs = {
  data: JobCreateInput;
};

export type MutationCreateOneJobOrderingArgs = {
  data: JobOrderingCreateInput;
};

export type MutationCreateOneJobUserMappingArgs = {
  data: JobUserMappingCreateInput;
};

export type MutationCreateOneShanghaiAttendanceRawDataArgs = {
  data: ShanghaiAttendanceRawDataCreateInput;
};

export type MutationCreateOneTimesheetArgs = {
  data: TimesheetCreateInput;
};

export type MutationCreateOneUserArgs = {
  data: UserCreateInput;
};

export type MutationCreateTimesheetArgs = {
  data: TimesheetInput;
};

export type MutationDeleteManyBeijingAttendanceRawDataArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<BeijingAttendanceRawDataWhereInput>;
};

export type MutationDeleteManyHolidayRecordArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HolidayRecordWhereInput>;
};

export type MutationDeleteManyJobArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<JobWhereInput>;
};

export type MutationDeleteManyJobOrderingArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<JobOrderingWhereInput>;
};

export type MutationDeleteManyJobUserMappingArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<JobUserMappingWhereInput>;
};

export type MutationDeleteManyShanghaiAttendanceRawDataArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ShanghaiAttendanceRawDataWhereInput>;
};

export type MutationDeleteManyTimesheetArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<TimesheetWhereInput>;
};

export type MutationDeleteManyUserArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<UserWhereInput>;
};

export type MutationDeleteOneBeijingAttendanceRawDataArgs = {
  where: BeijingAttendanceRawDataWhereUniqueInput;
};

export type MutationDeleteOneHolidayRecordArgs = {
  where: HolidayRecordWhereUniqueInput;
};

export type MutationDeleteOneJobArgs = {
  where: JobWhereUniqueInput;
};

export type MutationDeleteOneJobOrderingArgs = {
  where: JobOrderingWhereUniqueInput;
};

export type MutationDeleteOneJobUserMappingArgs = {
  where: JobUserMappingWhereUniqueInput;
};

export type MutationDeleteOneShanghaiAttendanceRawDataArgs = {
  where: ShanghaiAttendanceRawDataWhereUniqueInput;
};

export type MutationDeleteOneTimesheetArgs = {
  where: TimesheetWhereUniqueInput;
};

export type MutationDeleteOneUserArgs = {
  where: UserWhereUniqueInput;
};

export type MutationDeleteTimesheetArgs = {
  id: Scalars["String"]["input"];
};

export type MutationSaveAttendanceRecordArgs = {
  data: AttendanceRawDataInput;
};

export type MutationUpdateManyBeijingAttendanceRawDataArgs = {
  data: BeijingAttendanceRawDataUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<BeijingAttendanceRawDataWhereInput>;
};

export type MutationUpdateManyHolidayRecordArgs = {
  data: HolidayRecordUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HolidayRecordWhereInput>;
};

export type MutationUpdateManyJobArgs = {
  data: JobUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<JobWhereInput>;
};

export type MutationUpdateManyJobOrderingArgs = {
  data: JobOrderingUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<JobOrderingWhereInput>;
};

export type MutationUpdateManyJobUserMappingArgs = {
  data: JobUserMappingUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<JobUserMappingWhereInput>;
};

export type MutationUpdateManyShanghaiAttendanceRawDataArgs = {
  data: ShanghaiAttendanceRawDataUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ShanghaiAttendanceRawDataWhereInput>;
};

export type MutationUpdateManyTimesheetArgs = {
  data: TimesheetUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<TimesheetWhereInput>;
};

export type MutationUpdateManyUserArgs = {
  data: UserUpdateManyMutationInput;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<UserWhereInput>;
};

export type MutationUpdateOneBeijingAttendanceRawDataArgs = {
  data: BeijingAttendanceRawDataUpdateInput;
  where: BeijingAttendanceRawDataWhereUniqueInput;
};

export type MutationUpdateOneHolidayRecordArgs = {
  data: HolidayRecordUpdateInput;
  where: HolidayRecordWhereUniqueInput;
};

export type MutationUpdateOneJobArgs = {
  data: JobUpdateInput;
  where: JobWhereUniqueInput;
};

export type MutationUpdateOneJobOrderingArgs = {
  data: JobOrderingUpdateInput;
  where: JobOrderingWhereUniqueInput;
};

export type MutationUpdateOneJobUserMappingArgs = {
  data: JobUserMappingUpdateInput;
  where: JobUserMappingWhereUniqueInput;
};

export type MutationUpdateOneShanghaiAttendanceRawDataArgs = {
  data: ShanghaiAttendanceRawDataUpdateInput;
  where: ShanghaiAttendanceRawDataWhereUniqueInput;
};

export type MutationUpdateOneTimesheetArgs = {
  data: TimesheetUpdateInput;
  where: TimesheetWhereUniqueInput;
};

export type MutationUpdateOneUserArgs = {
  data: UserUpdateInput;
  where: UserWhereUniqueInput;
};

export type MutationUpdateTimesheetArgs = {
  data: TimesheetInput;
  id: Scalars["String"]["input"];
};

export type MutationUpsertJobOrderingArgs = {
  ordering: Array<InputMaybe<Scalars["String"]["input"]>>;
  type: JobOrderingType;
};

export type MutationUpsertOneBeijingAttendanceRawDataArgs = {
  create: BeijingAttendanceRawDataCreateInput;
  update: BeijingAttendanceRawDataUpdateInput;
  where: BeijingAttendanceRawDataWhereUniqueInput;
};

export type MutationUpsertOneHolidayRecordArgs = {
  create: HolidayRecordCreateInput;
  update: HolidayRecordUpdateInput;
  where: HolidayRecordWhereUniqueInput;
};

export type MutationUpsertOneJobArgs = {
  create: JobCreateInput;
  update: JobUpdateInput;
  where: JobWhereUniqueInput;
};

export type MutationUpsertOneJobOrderingArgs = {
  create: JobOrderingCreateInput;
  update: JobOrderingUpdateInput;
  where: JobOrderingWhereUniqueInput;
};

export type MutationUpsertOneJobUserMappingArgs = {
  create: JobUserMappingCreateInput;
  update: JobUserMappingUpdateInput;
  where: JobUserMappingWhereUniqueInput;
};

export type MutationUpsertOneShanghaiAttendanceRawDataArgs = {
  create: ShanghaiAttendanceRawDataCreateInput;
  update: ShanghaiAttendanceRawDataUpdateInput;
  where: ShanghaiAttendanceRawDataWhereUniqueInput;
};

export type MutationUpsertOneTimesheetArgs = {
  create: TimesheetCreateInput;
  update: TimesheetUpdateInput;
  where: TimesheetWhereUniqueInput;
};

export type MutationUpsertOneUserArgs = {
  create: UserCreateInput;
  update: UserUpdateInput;
  where: UserWhereUniqueInput;
};

export type NestedDateTimeFilter = {
  equals?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  gt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  gte?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  in?: InputMaybe<Array<Scalars["DateTimeISO"]["input"]>>;
  lt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  lte?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  not?: InputMaybe<NestedDateTimeFilter>;
  notIn?: InputMaybe<Array<Scalars["DateTimeISO"]["input"]>>;
};

export type NestedDateTimeNullableFilter = {
  equals?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  gt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  gte?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  in?: InputMaybe<Array<Scalars["DateTimeISO"]["input"]>>;
  lt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  lte?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  not?: InputMaybe<NestedDateTimeNullableFilter>;
  notIn?: InputMaybe<Array<Scalars["DateTimeISO"]["input"]>>;
};

export type NestedDateTimeNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedDateTimeNullableFilter>;
  _min?: InputMaybe<NestedDateTimeNullableFilter>;
  equals?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  gt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  gte?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  in?: InputMaybe<Array<Scalars["DateTimeISO"]["input"]>>;
  lt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  lte?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  not?: InputMaybe<NestedDateTimeNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Scalars["DateTimeISO"]["input"]>>;
};

export type NestedDateTimeWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedDateTimeFilter>;
  _min?: InputMaybe<NestedDateTimeFilter>;
  equals?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  gt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  gte?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  in?: InputMaybe<Array<Scalars["DateTimeISO"]["input"]>>;
  lt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  lte?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  not?: InputMaybe<NestedDateTimeWithAggregatesFilter>;
  notIn?: InputMaybe<Array<Scalars["DateTimeISO"]["input"]>>;
};

export type NestedEnumHolidayLocationTypeNullableFilter = {
  equals?: InputMaybe<HolidayLocationType>;
  in?: InputMaybe<Array<HolidayLocationType>>;
  not?: InputMaybe<NestedEnumHolidayLocationTypeNullableFilter>;
  notIn?: InputMaybe<Array<HolidayLocationType>>;
};

export type NestedEnumHolidayLocationTypeNullableWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntNullableFilter>;
  _max?: InputMaybe<NestedEnumHolidayLocationTypeNullableFilter>;
  _min?: InputMaybe<NestedEnumHolidayLocationTypeNullableFilter>;
  equals?: InputMaybe<HolidayLocationType>;
  in?: InputMaybe<Array<HolidayLocationType>>;
  not?: InputMaybe<NestedEnumHolidayLocationTypeNullableWithAggregatesFilter>;
  notIn?: InputMaybe<Array<HolidayLocationType>>;
};

export type NestedEnumJobOrderingTypeFilter = {
  equals?: InputMaybe<JobOrderingType>;
  in?: InputMaybe<Array<JobOrderingType>>;
  not?: InputMaybe<NestedEnumJobOrderingTypeFilter>;
  notIn?: InputMaybe<Array<JobOrderingType>>;
};

export type NestedEnumJobOrderingTypeWithAggregatesFilter = {
  _count?: InputMaybe<NestedIntFilter>;
  _max?: InputMaybe<NestedEnumJobOrderingTypeFilter>;
  _min?: InputMaybe<NestedEnumJobOrderingTypeFilter>;
  equals?: InputMaybe<JobOrderingType>;
  in?: InputMaybe<Array<JobOrderingType>>;
  not?: InputMaybe<NestedEnumJobOrderingTypeWithAggregatesFilter>;
  notIn?: InputMaybe<Array<JobOrderingType>>;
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
  set?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
};

export type NullableEnumHolidayLocationTypeFieldUpdateOperationsInput = {
  set?: InputMaybe<HolidayLocationType>;
};

export type NullableStringFieldUpdateOperationsInput = {
  set?: InputMaybe<Scalars["String"]["input"]>;
};

export enum NullsOrder {
  First = "first",
  Last = "last",
}

export type Query = {
  aggregateBeijingAttendanceRawData?: Maybe<AggregateBeijingAttendanceRawData>;
  aggregateHolidayRecord?: Maybe<AggregateHolidayRecord>;
  aggregateJob?: Maybe<AggregateJob>;
  aggregateJobOrdering?: Maybe<AggregateJobOrdering>;
  aggregateJobUserMapping?: Maybe<AggregateJobUserMapping>;
  aggregateShanghaiAttendanceRawData?: Maybe<AggregateShanghaiAttendanceRawData>;
  aggregateTimesheet?: Maybe<AggregateTimesheet>;
  aggregateUser?: Maybe<AggregateUser>;
  findFirstBeijingAttendanceRawData?: Maybe<BeijingAttendanceRawData>;
  findFirstHolidayRecord?: Maybe<HolidayRecord>;
  findFirstJob?: Maybe<Job>;
  findFirstJobOrdering?: Maybe<JobOrdering>;
  findFirstJobUserMapping?: Maybe<JobUserMapping>;
  findFirstShanghaiAttendanceRawData?: Maybe<ShanghaiAttendanceRawData>;
  findFirstTimesheet?: Maybe<Timesheet>;
  findFirstUser?: Maybe<User>;
  findManyBeijingAttendanceRawData: Array<BeijingAttendanceRawData>;
  findManyBeijingAttendanceRawDataCount: Scalars["Int"]["output"];
  findManyHolidayRecord: Array<HolidayRecord>;
  findManyHolidayRecordCount: Scalars["Int"]["output"];
  findManyJob: Array<Job>;
  findManyJobCount: Scalars["Int"]["output"];
  findManyJobOrdering: Array<JobOrdering>;
  findManyJobOrderingCount: Scalars["Int"]["output"];
  findManyJobUserMapping: Array<JobUserMapping>;
  findManyJobUserMappingCount: Scalars["Int"]["output"];
  findManyShanghaiAttendanceRawData: Array<ShanghaiAttendanceRawData>;
  findManyShanghaiAttendanceRawDataCount: Scalars["Int"]["output"];
  findManyTimesheet: Array<Timesheet>;
  findManyTimesheetCount: Scalars["Int"]["output"];
  findManyUser: Array<User>;
  findManyUserCount: Scalars["Int"]["output"];
  findUniqueBeijingAttendanceRawData?: Maybe<BeijingAttendanceRawData>;
  findUniqueHolidayRecord?: Maybe<HolidayRecord>;
  findUniqueJob?: Maybe<Job>;
  findUniqueJobOrdering?: Maybe<JobOrdering>;
  findUniqueJobUserMapping?: Maybe<JobUserMapping>;
  findUniqueShanghaiAttendanceRawData?: Maybe<ShanghaiAttendanceRawData>;
  findUniqueTimesheet?: Maybe<Timesheet>;
  findUniqueUser?: Maybe<User>;
  getJobs: Array<Job>;
  getJobsByNameOrCode: Array<Maybe<Job>>;
  getJobsTotalHours: Array<JobTotalHour>;
  getTimesheetRecordByJobCode: Array<Maybe<Timesheet>>;
  getUnsignedDutyStaff: Array<Scalars["String"]["output"]>;
  getUserTaskHours: UsersTaskTotalHour;
  getUserTasksHours: Array<UsersTaskTotalHour>;
  getUserTimesheetRecords: Array<Maybe<Timesheet>>;
  getWeeklyTimesheet?: Maybe<Array<WeeklyTimesheet>>;
  jobOrdering: JobOrdering;
  timesheet: Timesheet;
};

export type QueryAggregateBeijingAttendanceRawDataArgs = {
  cursor?: InputMaybe<BeijingAttendanceRawDataWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<BeijingAttendanceRawDataOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<BeijingAttendanceRawDataWhereInput>;
};

export type QueryAggregateHolidayRecordArgs = {
  cursor?: InputMaybe<HolidayRecordWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<HolidayRecordOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HolidayRecordWhereInput>;
};

export type QueryAggregateJobArgs = {
  cursor?: InputMaybe<JobWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<JobOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<JobWhereInput>;
};

export type QueryAggregateJobOrderingArgs = {
  cursor?: InputMaybe<JobOrderingWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<JobOrderingOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<JobOrderingWhereInput>;
};

export type QueryAggregateJobUserMappingArgs = {
  cursor?: InputMaybe<JobUserMappingWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<JobUserMappingOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<JobUserMappingWhereInput>;
};

export type QueryAggregateShanghaiAttendanceRawDataArgs = {
  cursor?: InputMaybe<ShanghaiAttendanceRawDataWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<ShanghaiAttendanceRawDataOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ShanghaiAttendanceRawDataWhereInput>;
};

export type QueryAggregateTimesheetArgs = {
  cursor?: InputMaybe<TimesheetWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<TimesheetOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<TimesheetWhereInput>;
};

export type QueryAggregateUserArgs = {
  cursor?: InputMaybe<UserWhereUniqueInput>;
  orderBy?: InputMaybe<Array<InputMaybe<UserOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<UserWhereInput>;
};

export type QueryFindFirstBeijingAttendanceRawDataArgs = {
  cursor?: InputMaybe<BeijingAttendanceRawDataWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<BeijingAttendanceRawDataScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<BeijingAttendanceRawDataOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<BeijingAttendanceRawDataWhereInput>;
};

export type QueryFindFirstHolidayRecordArgs = {
  cursor?: InputMaybe<HolidayRecordWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<HolidayRecordScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<HolidayRecordOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HolidayRecordWhereInput>;
};

export type QueryFindFirstJobArgs = {
  cursor?: InputMaybe<JobWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<JobScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<JobOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<JobWhereInput>;
};

export type QueryFindFirstJobOrderingArgs = {
  cursor?: InputMaybe<JobOrderingWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<JobOrderingScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<JobOrderingOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<JobOrderingWhereInput>;
};

export type QueryFindFirstJobUserMappingArgs = {
  cursor?: InputMaybe<JobUserMappingWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<JobUserMappingScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<JobUserMappingOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<JobUserMappingWhereInput>;
};

export type QueryFindFirstShanghaiAttendanceRawDataArgs = {
  cursor?: InputMaybe<ShanghaiAttendanceRawDataWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ShanghaiAttendanceRawDataScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ShanghaiAttendanceRawDataOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ShanghaiAttendanceRawDataWhereInput>;
};

export type QueryFindFirstTimesheetArgs = {
  cursor?: InputMaybe<TimesheetWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<TimesheetScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<TimesheetOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<TimesheetWhereInput>;
};

export type QueryFindFirstUserArgs = {
  cursor?: InputMaybe<UserWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<UserScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<UserOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<UserWhereInput>;
};

export type QueryFindManyBeijingAttendanceRawDataArgs = {
  cursor?: InputMaybe<BeijingAttendanceRawDataWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<BeijingAttendanceRawDataScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<BeijingAttendanceRawDataOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<BeijingAttendanceRawDataWhereInput>;
};

export type QueryFindManyBeijingAttendanceRawDataCountArgs = {
  cursor?: InputMaybe<BeijingAttendanceRawDataWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<BeijingAttendanceRawDataScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<BeijingAttendanceRawDataOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<BeijingAttendanceRawDataWhereInput>;
};

export type QueryFindManyHolidayRecordArgs = {
  cursor?: InputMaybe<HolidayRecordWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<HolidayRecordScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<HolidayRecordOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HolidayRecordWhereInput>;
};

export type QueryFindManyHolidayRecordCountArgs = {
  cursor?: InputMaybe<HolidayRecordWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<HolidayRecordScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<HolidayRecordOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<HolidayRecordWhereInput>;
};

export type QueryFindManyJobArgs = {
  cursor?: InputMaybe<JobWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<JobScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<JobOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<JobWhereInput>;
};

export type QueryFindManyJobCountArgs = {
  cursor?: InputMaybe<JobWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<JobScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<JobOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<JobWhereInput>;
};

export type QueryFindManyJobOrderingArgs = {
  cursor?: InputMaybe<JobOrderingWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<JobOrderingScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<JobOrderingOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<JobOrderingWhereInput>;
};

export type QueryFindManyJobOrderingCountArgs = {
  cursor?: InputMaybe<JobOrderingWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<JobOrderingScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<JobOrderingOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<JobOrderingWhereInput>;
};

export type QueryFindManyJobUserMappingArgs = {
  cursor?: InputMaybe<JobUserMappingWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<JobUserMappingScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<JobUserMappingOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<JobUserMappingWhereInput>;
};

export type QueryFindManyJobUserMappingCountArgs = {
  cursor?: InputMaybe<JobUserMappingWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<JobUserMappingScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<JobUserMappingOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<JobUserMappingWhereInput>;
};

export type QueryFindManyShanghaiAttendanceRawDataArgs = {
  cursor?: InputMaybe<ShanghaiAttendanceRawDataWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ShanghaiAttendanceRawDataScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ShanghaiAttendanceRawDataOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ShanghaiAttendanceRawDataWhereInput>;
};

export type QueryFindManyShanghaiAttendanceRawDataCountArgs = {
  cursor?: InputMaybe<ShanghaiAttendanceRawDataWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<ShanghaiAttendanceRawDataScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<ShanghaiAttendanceRawDataOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<ShanghaiAttendanceRawDataWhereInput>;
};

export type QueryFindManyTimesheetArgs = {
  cursor?: InputMaybe<TimesheetWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<TimesheetScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<TimesheetOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<TimesheetWhereInput>;
};

export type QueryFindManyTimesheetCountArgs = {
  cursor?: InputMaybe<TimesheetWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<TimesheetScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<TimesheetOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<TimesheetWhereInput>;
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

export type QueryFindUniqueBeijingAttendanceRawDataArgs = {
  where: BeijingAttendanceRawDataWhereUniqueInput;
};

export type QueryFindUniqueHolidayRecordArgs = {
  where: HolidayRecordWhereUniqueInput;
};

export type QueryFindUniqueJobArgs = {
  where: JobWhereUniqueInput;
};

export type QueryFindUniqueJobOrderingArgs = {
  where: JobOrderingWhereUniqueInput;
};

export type QueryFindUniqueJobUserMappingArgs = {
  where: JobUserMappingWhereUniqueInput;
};

export type QueryFindUniqueShanghaiAttendanceRawDataArgs = {
  where: ShanghaiAttendanceRawDataWhereUniqueInput;
};

export type QueryFindUniqueTimesheetArgs = {
  where: TimesheetWhereUniqueInput;
};

export type QueryFindUniqueUserArgs = {
  where: UserWhereUniqueInput;
};

export type QueryGetJobsByNameOrCodeArgs = {
  keyword: Scalars["String"]["input"];
};

export type QueryGetTimesheetRecordByJobCodeArgs = {
  jobCode: Scalars["String"]["input"];
};

export type QueryGetUnsignedDutyStaffArgs = {
  from: Scalars["DateTimeISO"]["input"];
  to: Scalars["DateTimeISO"]["input"];
};

export type QueryGetUserTaskHoursArgs = {
  code: Scalars["String"]["input"];
};

export type QueryGetUserTasksHoursArgs = {
  codes: Array<Scalars["String"]["input"]>;
};

export type QueryGetUserTimesheetRecordsArgs = {
  from: Scalars["DateTimeISO"]["input"];
  to: Scalars["DateTimeISO"]["input"];
  userEmail: Scalars["String"]["input"];
};

export type QueryGetWeeklyTimesheetArgs = {
  date?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
};

export type QueryJobOrderingArgs = {
  type: JobOrderingType;
};

export type QueryTimesheetArgs = {
  id: Scalars["String"]["input"];
};

export enum QueryMode {
  Default = "default",
  Insensitive = "insensitive",
}

export type ShanghaiAttendanceRawData = {
  cardId: Scalars["String"]["output"];
  department: Scalars["String"]["output"];
  description: Scalars["String"]["output"];
  location: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  pass: Scalars["String"]["output"];
  serialId: Scalars["String"]["output"];
  time: Scalars["String"]["output"];
  workerId: Scalars["String"]["output"];
};

export type ShanghaiAttendanceRawDataCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  cardId: Scalars["Int"]["output"];
  department: Scalars["Int"]["output"];
  description: Scalars["Int"]["output"];
  location: Scalars["Int"]["output"];
  name: Scalars["Int"]["output"];
  pass: Scalars["Int"]["output"];
  serialId: Scalars["Int"]["output"];
  time: Scalars["Int"]["output"];
  workerId: Scalars["Int"]["output"];
};

export type ShanghaiAttendanceRawDataCountOrderByAggregateInput = {
  cardId?: InputMaybe<SortOrder>;
  department?: InputMaybe<SortOrder>;
  description?: InputMaybe<SortOrder>;
  location?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  pass?: InputMaybe<SortOrder>;
  serialId?: InputMaybe<SortOrder>;
  time?: InputMaybe<SortOrder>;
  workerId?: InputMaybe<SortOrder>;
};

export type ShanghaiAttendanceRawDataCreateInput = {
  cardId: Scalars["String"]["input"];
  department: Scalars["String"]["input"];
  description: Scalars["String"]["input"];
  location: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  pass: Scalars["String"]["input"];
  serialId: Scalars["String"]["input"];
  time: Scalars["String"]["input"];
  workerId: Scalars["String"]["input"];
};

export type ShanghaiAttendanceRawDataCreateManyInput = {
  cardId: Scalars["String"]["input"];
  department: Scalars["String"]["input"];
  description: Scalars["String"]["input"];
  location: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  pass: Scalars["String"]["input"];
  serialId: Scalars["String"]["input"];
  time: Scalars["String"]["input"];
  workerId: Scalars["String"]["input"];
};

export type ShanghaiAttendanceRawDataGroupByOutputType = {
  _count?: Maybe<ShanghaiAttendanceRawDataCountAggregateOutputType>;
  _max?: Maybe<ShanghaiAttendanceRawDataMaxAggregateOutputType>;
  _min?: Maybe<ShanghaiAttendanceRawDataMinAggregateOutputType>;
  cardId: Scalars["String"]["output"];
  department: Scalars["String"]["output"];
  description: Scalars["String"]["output"];
  location: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  pass: Scalars["String"]["output"];
  serialId: Scalars["String"]["output"];
  time: Scalars["String"]["output"];
  workerId: Scalars["String"]["output"];
};

export type ShanghaiAttendanceRawDataMaxAggregateOutputType = {
  cardId?: Maybe<Scalars["String"]["output"]>;
  department?: Maybe<Scalars["String"]["output"]>;
  description?: Maybe<Scalars["String"]["output"]>;
  location?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  pass?: Maybe<Scalars["String"]["output"]>;
  serialId?: Maybe<Scalars["String"]["output"]>;
  time?: Maybe<Scalars["String"]["output"]>;
  workerId?: Maybe<Scalars["String"]["output"]>;
};

export type ShanghaiAttendanceRawDataMaxOrderByAggregateInput = {
  cardId?: InputMaybe<SortOrder>;
  department?: InputMaybe<SortOrder>;
  description?: InputMaybe<SortOrder>;
  location?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  pass?: InputMaybe<SortOrder>;
  serialId?: InputMaybe<SortOrder>;
  time?: InputMaybe<SortOrder>;
  workerId?: InputMaybe<SortOrder>;
};

export type ShanghaiAttendanceRawDataMinAggregateOutputType = {
  cardId?: Maybe<Scalars["String"]["output"]>;
  department?: Maybe<Scalars["String"]["output"]>;
  description?: Maybe<Scalars["String"]["output"]>;
  location?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  pass?: Maybe<Scalars["String"]["output"]>;
  serialId?: Maybe<Scalars["String"]["output"]>;
  time?: Maybe<Scalars["String"]["output"]>;
  workerId?: Maybe<Scalars["String"]["output"]>;
};

export type ShanghaiAttendanceRawDataMinOrderByAggregateInput = {
  cardId?: InputMaybe<SortOrder>;
  department?: InputMaybe<SortOrder>;
  description?: InputMaybe<SortOrder>;
  location?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  pass?: InputMaybe<SortOrder>;
  serialId?: InputMaybe<SortOrder>;
  time?: InputMaybe<SortOrder>;
  workerId?: InputMaybe<SortOrder>;
};

export type ShanghaiAttendanceRawDataOrderByWithAggregationInput = {
  _count?: InputMaybe<ShanghaiAttendanceRawDataCountOrderByAggregateInput>;
  _max?: InputMaybe<ShanghaiAttendanceRawDataMaxOrderByAggregateInput>;
  _min?: InputMaybe<ShanghaiAttendanceRawDataMinOrderByAggregateInput>;
  cardId?: InputMaybe<SortOrder>;
  department?: InputMaybe<SortOrder>;
  description?: InputMaybe<SortOrder>;
  location?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  pass?: InputMaybe<SortOrder>;
  serialId?: InputMaybe<SortOrder>;
  time?: InputMaybe<SortOrder>;
  workerId?: InputMaybe<SortOrder>;
};

export type ShanghaiAttendanceRawDataOrderByWithRelationInput = {
  cardId?: InputMaybe<SortOrder>;
  department?: InputMaybe<SortOrder>;
  description?: InputMaybe<SortOrder>;
  location?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  pass?: InputMaybe<SortOrder>;
  serialId?: InputMaybe<SortOrder>;
  time?: InputMaybe<SortOrder>;
  workerId?: InputMaybe<SortOrder>;
};

export enum ShanghaiAttendanceRawDataScalarFieldEnum {
  CardId = "cardId",
  Department = "department",
  Description = "description",
  Location = "location",
  Name = "name",
  Pass = "pass",
  SerialId = "serialId",
  Time = "time",
  WorkerId = "workerId",
}

export type ShanghaiAttendanceRawDataScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<ShanghaiAttendanceRawDataScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<ShanghaiAttendanceRawDataScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<ShanghaiAttendanceRawDataScalarWhereWithAggregatesInput>>;
  cardId?: InputMaybe<StringWithAggregatesFilter>;
  department?: InputMaybe<StringWithAggregatesFilter>;
  description?: InputMaybe<StringWithAggregatesFilter>;
  location?: InputMaybe<StringWithAggregatesFilter>;
  name?: InputMaybe<StringWithAggregatesFilter>;
  pass?: InputMaybe<StringWithAggregatesFilter>;
  serialId?: InputMaybe<StringWithAggregatesFilter>;
  time?: InputMaybe<StringWithAggregatesFilter>;
  workerId?: InputMaybe<StringWithAggregatesFilter>;
};

export type ShanghaiAttendanceRawDataUncheckedCreateInput = {
  cardId: Scalars["String"]["input"];
  department: Scalars["String"]["input"];
  description: Scalars["String"]["input"];
  location: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  pass: Scalars["String"]["input"];
  serialId: Scalars["String"]["input"];
  time: Scalars["String"]["input"];
  workerId: Scalars["String"]["input"];
};

export type ShanghaiAttendanceRawDataUncheckedUpdateInput = {
  cardId?: InputMaybe<StringFieldUpdateOperationsInput>;
  department?: InputMaybe<StringFieldUpdateOperationsInput>;
  description?: InputMaybe<StringFieldUpdateOperationsInput>;
  location?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  pass?: InputMaybe<StringFieldUpdateOperationsInput>;
  serialId?: InputMaybe<StringFieldUpdateOperationsInput>;
  time?: InputMaybe<StringFieldUpdateOperationsInput>;
  workerId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ShanghaiAttendanceRawDataUncheckedUpdateManyInput = {
  cardId?: InputMaybe<StringFieldUpdateOperationsInput>;
  department?: InputMaybe<StringFieldUpdateOperationsInput>;
  description?: InputMaybe<StringFieldUpdateOperationsInput>;
  location?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  pass?: InputMaybe<StringFieldUpdateOperationsInput>;
  serialId?: InputMaybe<StringFieldUpdateOperationsInput>;
  time?: InputMaybe<StringFieldUpdateOperationsInput>;
  workerId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ShanghaiAttendanceRawDataUpdateInput = {
  cardId?: InputMaybe<StringFieldUpdateOperationsInput>;
  department?: InputMaybe<StringFieldUpdateOperationsInput>;
  description?: InputMaybe<StringFieldUpdateOperationsInput>;
  location?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  pass?: InputMaybe<StringFieldUpdateOperationsInput>;
  serialId?: InputMaybe<StringFieldUpdateOperationsInput>;
  time?: InputMaybe<StringFieldUpdateOperationsInput>;
  workerId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ShanghaiAttendanceRawDataUpdateManyMutationInput = {
  cardId?: InputMaybe<StringFieldUpdateOperationsInput>;
  department?: InputMaybe<StringFieldUpdateOperationsInput>;
  description?: InputMaybe<StringFieldUpdateOperationsInput>;
  location?: InputMaybe<StringFieldUpdateOperationsInput>;
  name?: InputMaybe<StringFieldUpdateOperationsInput>;
  pass?: InputMaybe<StringFieldUpdateOperationsInput>;
  serialId?: InputMaybe<StringFieldUpdateOperationsInput>;
  time?: InputMaybe<StringFieldUpdateOperationsInput>;
  workerId?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type ShanghaiAttendanceRawDataWhereInput = {
  AND?: InputMaybe<Array<ShanghaiAttendanceRawDataWhereInput>>;
  NOT?: InputMaybe<Array<ShanghaiAttendanceRawDataWhereInput>>;
  OR?: InputMaybe<Array<ShanghaiAttendanceRawDataWhereInput>>;
  cardId?: InputMaybe<StringFilter>;
  department?: InputMaybe<StringFilter>;
  description?: InputMaybe<StringFilter>;
  location?: InputMaybe<StringFilter>;
  name?: InputMaybe<StringFilter>;
  pass?: InputMaybe<StringFilter>;
  serialId?: InputMaybe<StringFilter>;
  time?: InputMaybe<StringFilter>;
  workerId?: InputMaybe<StringFilter>;
};

export type ShanghaiAttendanceRawDataWhereUniqueInput = {
  AND?: InputMaybe<Array<ShanghaiAttendanceRawDataWhereInput>>;
  NOT?: InputMaybe<Array<ShanghaiAttendanceRawDataWhereInput>>;
  OR?: InputMaybe<Array<ShanghaiAttendanceRawDataWhereInput>>;
  cardId?: InputMaybe<StringFilter>;
  department?: InputMaybe<StringFilter>;
  description?: InputMaybe<StringFilter>;
  location?: InputMaybe<StringFilter>;
  name?: InputMaybe<StringFilter>;
  pass?: InputMaybe<StringFilter>;
  serialId?: InputMaybe<Scalars["String"]["input"]>;
  time?: InputMaybe<StringFilter>;
  workerId?: InputMaybe<StringFilter>;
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

export type Timesheet = {
  Job: Job;
  Users: Array<User>;
  _count: TimesheetCountOutputType;
  createdAt: Scalars["DateTimeISO"]["output"];
  date: Scalars["DateTimeISO"]["output"];
  description: Scalars["String"]["output"];
  hour: Scalars["Float"]["output"];
  id: Scalars["String"]["output"];
  jobId: Scalars["String"]["output"];
  refId?: Maybe<Scalars["String"]["output"]>;
  updateAt: Scalars["DateTimeISO"]["output"];
};

export type TimesheetUsersArgs = {
  cursor?: InputMaybe<UserWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<UserScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<UserOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<UserWhereInput>;
};

export type TimesheetAvgAggregateOutputType = {
  hour?: Maybe<Scalars["Float"]["output"]>;
};

export type TimesheetAvgOrderByAggregateInput = {
  hour?: InputMaybe<SortOrder>;
};

export type TimesheetCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  createdAt: Scalars["Int"]["output"];
  date: Scalars["Int"]["output"];
  description: Scalars["Int"]["output"];
  hour: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
  jobId: Scalars["Int"]["output"];
  refId: Scalars["Int"]["output"];
  updateAt: Scalars["Int"]["output"];
};

export type TimesheetCountOrderByAggregateInput = {
  createdAt?: InputMaybe<SortOrder>;
  date?: InputMaybe<SortOrder>;
  description?: InputMaybe<SortOrder>;
  hour?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobId?: InputMaybe<SortOrder>;
  refId?: InputMaybe<SortOrder>;
  updateAt?: InputMaybe<SortOrder>;
};

export type TimesheetCountOutputType = {
  Users: Scalars["Int"]["output"];
};

export type TimesheetCreateInput = {
  Job: JobCreateNestedOneWithoutTimesheetsInput;
  Users?: InputMaybe<UserCreateNestedManyWithoutTimesheetsInput>;
  createdAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  date: Scalars["DateTimeISO"]["input"];
  description: Scalars["String"]["input"];
  hour: Scalars["Float"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  refId?: InputMaybe<Scalars["String"]["input"]>;
  updateAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
};

export type TimesheetCreateManyInput = {
  createdAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  date: Scalars["DateTimeISO"]["input"];
  description: Scalars["String"]["input"];
  hour: Scalars["Float"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobId: Scalars["String"]["input"];
  refId?: InputMaybe<Scalars["String"]["input"]>;
  updateAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
};

export type TimesheetCreateManyJobInput = {
  createdAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  date: Scalars["DateTimeISO"]["input"];
  description: Scalars["String"]["input"];
  hour: Scalars["Float"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  refId?: InputMaybe<Scalars["String"]["input"]>;
  updateAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
};

export type TimesheetCreateManyJobInputEnvelope = {
  data: Array<TimesheetCreateManyJobInput>;
  skipDuplicates?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type TimesheetCreateNestedManyWithoutJobInput = {
  connect?: InputMaybe<Array<TimesheetWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<TimesheetCreateOrConnectWithoutJobInput>>;
  create?: InputMaybe<Array<TimesheetCreateWithoutJobInput>>;
  createMany?: InputMaybe<TimesheetCreateManyJobInputEnvelope>;
};

export type TimesheetCreateNestedManyWithoutUsersInput = {
  connect?: InputMaybe<Array<TimesheetWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<TimesheetCreateOrConnectWithoutUsersInput>>;
  create?: InputMaybe<Array<TimesheetCreateWithoutUsersInput>>;
};

export type TimesheetCreateOrConnectWithoutJobInput = {
  create: TimesheetCreateWithoutJobInput;
  where: TimesheetWhereUniqueInput;
};

export type TimesheetCreateOrConnectWithoutUsersInput = {
  create: TimesheetCreateWithoutUsersInput;
  where: TimesheetWhereUniqueInput;
};

export type TimesheetCreateWithoutJobInput = {
  Users?: InputMaybe<UserCreateNestedManyWithoutTimesheetsInput>;
  createdAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  date: Scalars["DateTimeISO"]["input"];
  description: Scalars["String"]["input"];
  hour: Scalars["Float"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  refId?: InputMaybe<Scalars["String"]["input"]>;
  updateAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
};

export type TimesheetCreateWithoutUsersInput = {
  Job: JobCreateNestedOneWithoutTimesheetsInput;
  createdAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  date: Scalars["DateTimeISO"]["input"];
  description: Scalars["String"]["input"];
  hour: Scalars["Float"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  refId?: InputMaybe<Scalars["String"]["input"]>;
  updateAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
};

export type TimesheetGroupByOutputType = {
  _avg?: Maybe<TimesheetAvgAggregateOutputType>;
  _count?: Maybe<TimesheetCountAggregateOutputType>;
  _max?: Maybe<TimesheetMaxAggregateOutputType>;
  _min?: Maybe<TimesheetMinAggregateOutputType>;
  _sum?: Maybe<TimesheetSumAggregateOutputType>;
  createdAt: Scalars["DateTimeISO"]["output"];
  date: Scalars["DateTimeISO"]["output"];
  description: Scalars["String"]["output"];
  hour: Scalars["Float"]["output"];
  id: Scalars["String"]["output"];
  jobId: Scalars["String"]["output"];
  refId?: Maybe<Scalars["String"]["output"]>;
  updateAt: Scalars["DateTimeISO"]["output"];
};

export type TimesheetInput = {
  date: Scalars["DateTimeISO"]["input"];
  description: Scalars["String"]["input"];
  hour: Scalars["Float"]["input"];
  jobId: Scalars["String"]["input"];
};

export type TimesheetListRelationFilter = {
  every?: InputMaybe<TimesheetWhereInput>;
  none?: InputMaybe<TimesheetWhereInput>;
  some?: InputMaybe<TimesheetWhereInput>;
};

export type TimesheetMaxAggregateOutputType = {
  createdAt?: Maybe<Scalars["DateTimeISO"]["output"]>;
  date?: Maybe<Scalars["DateTimeISO"]["output"]>;
  description?: Maybe<Scalars["String"]["output"]>;
  hour?: Maybe<Scalars["Float"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  jobId?: Maybe<Scalars["String"]["output"]>;
  refId?: Maybe<Scalars["String"]["output"]>;
  updateAt?: Maybe<Scalars["DateTimeISO"]["output"]>;
};

export type TimesheetMaxOrderByAggregateInput = {
  createdAt?: InputMaybe<SortOrder>;
  date?: InputMaybe<SortOrder>;
  description?: InputMaybe<SortOrder>;
  hour?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobId?: InputMaybe<SortOrder>;
  refId?: InputMaybe<SortOrder>;
  updateAt?: InputMaybe<SortOrder>;
};

export type TimesheetMinAggregateOutputType = {
  createdAt?: Maybe<Scalars["DateTimeISO"]["output"]>;
  date?: Maybe<Scalars["DateTimeISO"]["output"]>;
  description?: Maybe<Scalars["String"]["output"]>;
  hour?: Maybe<Scalars["Float"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  jobId?: Maybe<Scalars["String"]["output"]>;
  refId?: Maybe<Scalars["String"]["output"]>;
  updateAt?: Maybe<Scalars["DateTimeISO"]["output"]>;
};

export type TimesheetMinOrderByAggregateInput = {
  createdAt?: InputMaybe<SortOrder>;
  date?: InputMaybe<SortOrder>;
  description?: InputMaybe<SortOrder>;
  hour?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobId?: InputMaybe<SortOrder>;
  refId?: InputMaybe<SortOrder>;
  updateAt?: InputMaybe<SortOrder>;
};

export type TimesheetOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
};

export type TimesheetOrderByWithAggregationInput = {
  _avg?: InputMaybe<TimesheetAvgOrderByAggregateInput>;
  _count?: InputMaybe<TimesheetCountOrderByAggregateInput>;
  _max?: InputMaybe<TimesheetMaxOrderByAggregateInput>;
  _min?: InputMaybe<TimesheetMinOrderByAggregateInput>;
  _sum?: InputMaybe<TimesheetSumOrderByAggregateInput>;
  createdAt?: InputMaybe<SortOrder>;
  date?: InputMaybe<SortOrder>;
  description?: InputMaybe<SortOrder>;
  hour?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobId?: InputMaybe<SortOrder>;
  refId?: InputMaybe<SortOrderInput>;
  updateAt?: InputMaybe<SortOrder>;
};

export type TimesheetOrderByWithRelationInput = {
  Job?: InputMaybe<JobOrderByWithRelationInput>;
  Users?: InputMaybe<UserOrderByRelationAggregateInput>;
  createdAt?: InputMaybe<SortOrder>;
  date?: InputMaybe<SortOrder>;
  description?: InputMaybe<SortOrder>;
  hour?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  jobId?: InputMaybe<SortOrder>;
  refId?: InputMaybe<SortOrderInput>;
  updateAt?: InputMaybe<SortOrder>;
};

export enum TimesheetScalarFieldEnum {
  CreatedAt = "createdAt",
  Date = "date",
  Description = "description",
  Hour = "hour",
  Id = "id",
  JobId = "jobId",
  RefId = "refId",
  UpdateAt = "updateAt",
}

export type TimesheetScalarWhereInput = {
  AND?: InputMaybe<Array<TimesheetScalarWhereInput>>;
  NOT?: InputMaybe<Array<TimesheetScalarWhereInput>>;
  OR?: InputMaybe<Array<TimesheetScalarWhereInput>>;
  createdAt?: InputMaybe<DateTimeFilter>;
  date?: InputMaybe<DateTimeFilter>;
  description?: InputMaybe<StringFilter>;
  hour?: InputMaybe<FloatFilter>;
  id?: InputMaybe<StringFilter>;
  jobId?: InputMaybe<StringFilter>;
  refId?: InputMaybe<StringNullableFilter>;
  updateAt?: InputMaybe<DateTimeFilter>;
};

export type TimesheetScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<TimesheetScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<TimesheetScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<TimesheetScalarWhereWithAggregatesInput>>;
  createdAt?: InputMaybe<DateTimeWithAggregatesFilter>;
  date?: InputMaybe<DateTimeWithAggregatesFilter>;
  description?: InputMaybe<StringWithAggregatesFilter>;
  hour?: InputMaybe<FloatWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
  jobId?: InputMaybe<StringWithAggregatesFilter>;
  refId?: InputMaybe<StringNullableWithAggregatesFilter>;
  updateAt?: InputMaybe<DateTimeWithAggregatesFilter>;
};

export type TimesheetSumAggregateOutputType = {
  hour?: Maybe<Scalars["Float"]["output"]>;
};

export type TimesheetSumOrderByAggregateInput = {
  hour?: InputMaybe<SortOrder>;
};

export type TimesheetUncheckedCreateInput = {
  Users?: InputMaybe<UserUncheckedCreateNestedManyWithoutTimesheetsInput>;
  createdAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  date: Scalars["DateTimeISO"]["input"];
  description: Scalars["String"]["input"];
  hour: Scalars["Float"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobId: Scalars["String"]["input"];
  refId?: InputMaybe<Scalars["String"]["input"]>;
  updateAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
};

export type TimesheetUncheckedCreateNestedManyWithoutJobInput = {
  connect?: InputMaybe<Array<TimesheetWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<TimesheetCreateOrConnectWithoutJobInput>>;
  create?: InputMaybe<Array<TimesheetCreateWithoutJobInput>>;
  createMany?: InputMaybe<TimesheetCreateManyJobInputEnvelope>;
};

export type TimesheetUncheckedCreateNestedManyWithoutUsersInput = {
  connect?: InputMaybe<Array<TimesheetWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<TimesheetCreateOrConnectWithoutUsersInput>>;
  create?: InputMaybe<Array<TimesheetCreateWithoutUsersInput>>;
};

export type TimesheetUncheckedCreateWithoutJobInput = {
  Users?: InputMaybe<UserUncheckedCreateNestedManyWithoutTimesheetsInput>;
  createdAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  date: Scalars["DateTimeISO"]["input"];
  description: Scalars["String"]["input"];
  hour: Scalars["Float"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  refId?: InputMaybe<Scalars["String"]["input"]>;
  updateAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
};

export type TimesheetUncheckedCreateWithoutUsersInput = {
  createdAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
  date: Scalars["DateTimeISO"]["input"];
  description: Scalars["String"]["input"];
  hour: Scalars["Float"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobId: Scalars["String"]["input"];
  refId?: InputMaybe<Scalars["String"]["input"]>;
  updateAt?: InputMaybe<Scalars["DateTimeISO"]["input"]>;
};

export type TimesheetUncheckedUpdateInput = {
  Users?: InputMaybe<UserUncheckedUpdateManyWithoutTimesheetsNestedInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  description?: InputMaybe<StringFieldUpdateOperationsInput>;
  hour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobId?: InputMaybe<StringFieldUpdateOperationsInput>;
  refId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updateAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
};

export type TimesheetUncheckedUpdateManyInput = {
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  description?: InputMaybe<StringFieldUpdateOperationsInput>;
  hour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobId?: InputMaybe<StringFieldUpdateOperationsInput>;
  refId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updateAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
};

export type TimesheetUncheckedUpdateManyWithoutJobInput = {
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  description?: InputMaybe<StringFieldUpdateOperationsInput>;
  hour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  refId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updateAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
};

export type TimesheetUncheckedUpdateManyWithoutJobNestedInput = {
  connect?: InputMaybe<Array<TimesheetWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<TimesheetCreateOrConnectWithoutJobInput>>;
  create?: InputMaybe<Array<TimesheetCreateWithoutJobInput>>;
  createMany?: InputMaybe<TimesheetCreateManyJobInputEnvelope>;
  delete?: InputMaybe<Array<TimesheetWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<TimesheetScalarWhereInput>>;
  disconnect?: InputMaybe<Array<TimesheetWhereUniqueInput>>;
  set?: InputMaybe<Array<TimesheetWhereUniqueInput>>;
  update?: InputMaybe<Array<TimesheetUpdateWithWhereUniqueWithoutJobInput>>;
  updateMany?: InputMaybe<Array<TimesheetUpdateManyWithWhereWithoutJobInput>>;
  upsert?: InputMaybe<Array<TimesheetUpsertWithWhereUniqueWithoutJobInput>>;
};

export type TimesheetUncheckedUpdateManyWithoutUsersInput = {
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  description?: InputMaybe<StringFieldUpdateOperationsInput>;
  hour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobId?: InputMaybe<StringFieldUpdateOperationsInput>;
  refId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updateAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
};

export type TimesheetUncheckedUpdateManyWithoutUsersNestedInput = {
  connect?: InputMaybe<Array<TimesheetWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<TimesheetCreateOrConnectWithoutUsersInput>>;
  create?: InputMaybe<Array<TimesheetCreateWithoutUsersInput>>;
  delete?: InputMaybe<Array<TimesheetWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<TimesheetScalarWhereInput>>;
  disconnect?: InputMaybe<Array<TimesheetWhereUniqueInput>>;
  set?: InputMaybe<Array<TimesheetWhereUniqueInput>>;
  update?: InputMaybe<Array<TimesheetUpdateWithWhereUniqueWithoutUsersInput>>;
  updateMany?: InputMaybe<Array<TimesheetUpdateManyWithWhereWithoutUsersInput>>;
  upsert?: InputMaybe<Array<TimesheetUpsertWithWhereUniqueWithoutUsersInput>>;
};

export type TimesheetUncheckedUpdateWithoutJobInput = {
  Users?: InputMaybe<UserUncheckedUpdateManyWithoutTimesheetsNestedInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  description?: InputMaybe<StringFieldUpdateOperationsInput>;
  hour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  refId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updateAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
};

export type TimesheetUncheckedUpdateWithoutUsersInput = {
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  description?: InputMaybe<StringFieldUpdateOperationsInput>;
  hour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  jobId?: InputMaybe<StringFieldUpdateOperationsInput>;
  refId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updateAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
};

export type TimesheetUpdateInput = {
  Job?: InputMaybe<JobUpdateOneRequiredWithoutTimesheetsNestedInput>;
  Users?: InputMaybe<UserUpdateManyWithoutTimesheetsNestedInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  description?: InputMaybe<StringFieldUpdateOperationsInput>;
  hour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  refId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updateAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
};

export type TimesheetUpdateManyMutationInput = {
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  description?: InputMaybe<StringFieldUpdateOperationsInput>;
  hour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  refId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updateAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
};

export type TimesheetUpdateManyWithWhereWithoutJobInput = {
  data: TimesheetUpdateManyMutationInput;
  where: TimesheetScalarWhereInput;
};

export type TimesheetUpdateManyWithWhereWithoutUsersInput = {
  data: TimesheetUpdateManyMutationInput;
  where: TimesheetScalarWhereInput;
};

export type TimesheetUpdateManyWithoutJobNestedInput = {
  connect?: InputMaybe<Array<TimesheetWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<TimesheetCreateOrConnectWithoutJobInput>>;
  create?: InputMaybe<Array<TimesheetCreateWithoutJobInput>>;
  createMany?: InputMaybe<TimesheetCreateManyJobInputEnvelope>;
  delete?: InputMaybe<Array<TimesheetWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<TimesheetScalarWhereInput>>;
  disconnect?: InputMaybe<Array<TimesheetWhereUniqueInput>>;
  set?: InputMaybe<Array<TimesheetWhereUniqueInput>>;
  update?: InputMaybe<Array<TimesheetUpdateWithWhereUniqueWithoutJobInput>>;
  updateMany?: InputMaybe<Array<TimesheetUpdateManyWithWhereWithoutJobInput>>;
  upsert?: InputMaybe<Array<TimesheetUpsertWithWhereUniqueWithoutJobInput>>;
};

export type TimesheetUpdateManyWithoutUsersNestedInput = {
  connect?: InputMaybe<Array<TimesheetWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<TimesheetCreateOrConnectWithoutUsersInput>>;
  create?: InputMaybe<Array<TimesheetCreateWithoutUsersInput>>;
  delete?: InputMaybe<Array<TimesheetWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<TimesheetScalarWhereInput>>;
  disconnect?: InputMaybe<Array<TimesheetWhereUniqueInput>>;
  set?: InputMaybe<Array<TimesheetWhereUniqueInput>>;
  update?: InputMaybe<Array<TimesheetUpdateWithWhereUniqueWithoutUsersInput>>;
  updateMany?: InputMaybe<Array<TimesheetUpdateManyWithWhereWithoutUsersInput>>;
  upsert?: InputMaybe<Array<TimesheetUpsertWithWhereUniqueWithoutUsersInput>>;
};

export type TimesheetUpdateWithWhereUniqueWithoutJobInput = {
  data: TimesheetUpdateWithoutJobInput;
  where: TimesheetWhereUniqueInput;
};

export type TimesheetUpdateWithWhereUniqueWithoutUsersInput = {
  data: TimesheetUpdateWithoutUsersInput;
  where: TimesheetWhereUniqueInput;
};

export type TimesheetUpdateWithoutJobInput = {
  Users?: InputMaybe<UserUpdateManyWithoutTimesheetsNestedInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  description?: InputMaybe<StringFieldUpdateOperationsInput>;
  hour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  refId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updateAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
};

export type TimesheetUpdateWithoutUsersInput = {
  Job?: InputMaybe<JobUpdateOneRequiredWithoutTimesheetsNestedInput>;
  createdAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  date?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
  description?: InputMaybe<StringFieldUpdateOperationsInput>;
  hour?: InputMaybe<FloatFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
  refId?: InputMaybe<NullableStringFieldUpdateOperationsInput>;
  updateAt?: InputMaybe<DateTimeFieldUpdateOperationsInput>;
};

export type TimesheetUpsertWithWhereUniqueWithoutJobInput = {
  create: TimesheetCreateWithoutJobInput;
  update: TimesheetUpdateWithoutJobInput;
  where: TimesheetWhereUniqueInput;
};

export type TimesheetUpsertWithWhereUniqueWithoutUsersInput = {
  create: TimesheetCreateWithoutUsersInput;
  update: TimesheetUpdateWithoutUsersInput;
  where: TimesheetWhereUniqueInput;
};

export type TimesheetWhereInput = {
  AND?: InputMaybe<Array<TimesheetWhereInput>>;
  Job?: InputMaybe<JobScalarRelationFilter>;
  NOT?: InputMaybe<Array<TimesheetWhereInput>>;
  OR?: InputMaybe<Array<TimesheetWhereInput>>;
  Users?: InputMaybe<UserListRelationFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  date?: InputMaybe<DateTimeFilter>;
  description?: InputMaybe<StringFilter>;
  hour?: InputMaybe<FloatFilter>;
  id?: InputMaybe<StringFilter>;
  jobId?: InputMaybe<StringFilter>;
  refId?: InputMaybe<StringNullableFilter>;
  updateAt?: InputMaybe<DateTimeFilter>;
};

export type TimesheetWhereUniqueInput = {
  AND?: InputMaybe<Array<TimesheetWhereInput>>;
  Job?: InputMaybe<JobScalarRelationFilter>;
  NOT?: InputMaybe<Array<TimesheetWhereInput>>;
  OR?: InputMaybe<Array<TimesheetWhereInput>>;
  Users?: InputMaybe<UserListRelationFilter>;
  createdAt?: InputMaybe<DateTimeFilter>;
  date?: InputMaybe<DateTimeFilter>;
  description?: InputMaybe<StringFilter>;
  hour?: InputMaybe<FloatFilter>;
  id?: InputMaybe<Scalars["String"]["input"]>;
  jobId?: InputMaybe<StringFilter>;
  refId?: InputMaybe<StringNullableFilter>;
  updateAt?: InputMaybe<DateTimeFilter>;
};

export enum TransactionIsolationLevel {
  ReadCommitted = "ReadCommitted",
  ReadUncommitted = "ReadUncommitted",
  RepeatableRead = "RepeatableRead",
  Serializable = "Serializable",
}

export type UpdateManyBeijingAttendanceRawDataAndReturnOutputType = {
  attendanceMessage: Scalars["String"]["output"];
  cardId: Scalars["String"]["output"];
  cardReaderId: Scalars["String"]["output"];
  eventType: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  time: Scalars["String"]["output"];
  workerId: Scalars["String"]["output"];
};

export type UpdateManyHolidayRecordAndReturnOutputType = {
  endDate: Scalars["DateTimeISO"]["output"];
  holidayId: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
  jobId: Scalars["String"]["output"];
  locationType?: Maybe<HolidayLocationType>;
  name: Scalars["String"]["output"];
  startDate: Scalars["DateTimeISO"]["output"];
  timesheetId?: Maybe<Array<Scalars["String"]["output"]>>;
};

export type UpdateManyJobAndReturnOutputType = {
  endDate?: Maybe<Scalars["DateTimeISO"]["output"]>;
  id: Scalars["String"]["output"];
  jobCode: Scalars["String"]["output"];
  jobCreatedAt?: Maybe<Scalars["DateTimeISO"]["output"]>;
  jobName: Scalars["String"]["output"];
  proposedHours: Scalars["Float"]["output"];
  startDate?: Maybe<Scalars["DateTimeISO"]["output"]>;
  status: JobStatus;
  type: JobType;
};

export type UpdateManyJobOrderingAndReturnOutputType = {
  id: Scalars["String"]["output"];
  ordering?: Maybe<Array<Scalars["String"]["output"]>>;
  type: JobOrderingType;
  user: Scalars["String"]["output"];
};

export type UpdateManyJobUserMappingAndReturnOutputType = {
  Job: Job;
  User: User;
  budgetHour: Scalars["Float"]["output"];
  id: Scalars["String"]["output"];
  jobId: Scalars["String"]["output"];
  userId: Scalars["String"]["output"];
};

export type UpdateManyShanghaiAttendanceRawDataAndReturnOutputType = {
  cardId: Scalars["String"]["output"];
  department: Scalars["String"]["output"];
  description: Scalars["String"]["output"];
  location: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  pass: Scalars["String"]["output"];
  serialId: Scalars["String"]["output"];
  time: Scalars["String"]["output"];
  workerId: Scalars["String"]["output"];
};

export type UpdateManyTimesheetAndReturnOutputType = {
  Job: Job;
  createdAt: Scalars["DateTimeISO"]["output"];
  date: Scalars["DateTimeISO"]["output"];
  description: Scalars["String"]["output"];
  hour: Scalars["Float"]["output"];
  id: Scalars["String"]["output"];
  jobId: Scalars["String"]["output"];
  refId?: Maybe<Scalars["String"]["output"]>;
  updateAt: Scalars["DateTimeISO"]["output"];
};

export type UpdateManyUserAndReturnOutputType = {
  email: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
};

export type User = {
  JobUserMapping: Array<JobUserMapping>;
  Timesheets: Array<Timesheet>;
  _count: UserCountOutputType;
  email: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
};

export type UserJobUserMappingArgs = {
  cursor?: InputMaybe<JobUserMappingWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<JobUserMappingScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<JobUserMappingOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<JobUserMappingWhereInput>;
};

export type UserTimesheetsArgs = {
  cursor?: InputMaybe<TimesheetWhereUniqueInput>;
  distinct?: InputMaybe<Array<InputMaybe<TimesheetScalarFieldEnum>>>;
  orderBy?: InputMaybe<Array<InputMaybe<TimesheetOrderByWithRelationInput>>>;
  skip?: InputMaybe<Scalars["Int"]["input"]>;
  take?: InputMaybe<Scalars["Int"]["input"]>;
  where?: InputMaybe<TimesheetWhereInput>;
};

export type UserCountAggregateOutputType = {
  _all: Scalars["Int"]["output"];
  email: Scalars["Int"]["output"];
  id: Scalars["Int"]["output"];
};

export type UserCountOrderByAggregateInput = {
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export type UserCountOutputType = {
  JobUserMapping: Scalars["Int"]["output"];
  Timesheets: Scalars["Int"]["output"];
};

export type UserCreateInput = {
  JobUserMapping?: InputMaybe<JobUserMappingCreateNestedManyWithoutUserInput>;
  Timesheets?: InputMaybe<TimesheetCreateNestedManyWithoutUsersInput>;
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
};

export type UserCreateManyInput = {
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
};

export type UserCreateNestedManyWithoutTimesheetsInput = {
  connect?: InputMaybe<Array<UserWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<UserCreateOrConnectWithoutTimesheetsInput>>;
  create?: InputMaybe<Array<UserCreateWithoutTimesheetsInput>>;
};

export type UserCreateNestedOneWithoutJobUserMappingInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutJobUserMappingInput>;
  create?: InputMaybe<UserCreateWithoutJobUserMappingInput>;
};

export type UserCreateOrConnectWithoutJobUserMappingInput = {
  create: UserCreateWithoutJobUserMappingInput;
  where: UserWhereUniqueInput;
};

export type UserCreateOrConnectWithoutTimesheetsInput = {
  create: UserCreateWithoutTimesheetsInput;
  where: UserWhereUniqueInput;
};

export type UserCreateWithoutJobUserMappingInput = {
  Timesheets?: InputMaybe<TimesheetCreateNestedManyWithoutUsersInput>;
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
};

export type UserCreateWithoutTimesheetsInput = {
  JobUserMapping?: InputMaybe<JobUserMappingCreateNestedManyWithoutUserInput>;
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
};

export type UserGroupByOutputType = {
  _count?: Maybe<UserCountAggregateOutputType>;
  _max?: Maybe<UserMaxAggregateOutputType>;
  _min?: Maybe<UserMinAggregateOutputType>;
  email: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
};

export type UserHours = {
  email: Scalars["String"]["output"];
  hour: Scalars["Float"]["output"];
};

export type UserListRelationFilter = {
  every?: InputMaybe<UserWhereInput>;
  none?: InputMaybe<UserWhereInput>;
  some?: InputMaybe<UserWhereInput>;
};

export type UserMaxAggregateOutputType = {
  email?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
};

export type UserMaxOrderByAggregateInput = {
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export type UserMinAggregateOutputType = {
  email?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
};

export type UserMinOrderByAggregateInput = {
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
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
};

export type UserOrderByWithRelationInput = {
  JobUserMapping?: InputMaybe<JobUserMappingOrderByRelationAggregateInput>;
  Timesheets?: InputMaybe<TimesheetOrderByRelationAggregateInput>;
  email?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
};

export enum UserScalarFieldEnum {
  Email = "email",
  Id = "id",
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
};

export type UserScalarWhereWithAggregatesInput = {
  AND?: InputMaybe<Array<UserScalarWhereWithAggregatesInput>>;
  NOT?: InputMaybe<Array<UserScalarWhereWithAggregatesInput>>;
  OR?: InputMaybe<Array<UserScalarWhereWithAggregatesInput>>;
  email?: InputMaybe<StringWithAggregatesFilter>;
  id?: InputMaybe<StringWithAggregatesFilter>;
};

export type UserUncheckedCreateInput = {
  JobUserMapping?: InputMaybe<JobUserMappingUncheckedCreateNestedManyWithoutUserInput>;
  Timesheets?: InputMaybe<TimesheetUncheckedCreateNestedManyWithoutUsersInput>;
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
};

export type UserUncheckedCreateNestedManyWithoutTimesheetsInput = {
  connect?: InputMaybe<Array<UserWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<UserCreateOrConnectWithoutTimesheetsInput>>;
  create?: InputMaybe<Array<UserCreateWithoutTimesheetsInput>>;
};

export type UserUncheckedCreateWithoutJobUserMappingInput = {
  Timesheets?: InputMaybe<TimesheetUncheckedCreateNestedManyWithoutUsersInput>;
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
};

export type UserUncheckedCreateWithoutTimesheetsInput = {
  JobUserMapping?: InputMaybe<JobUserMappingUncheckedCreateNestedManyWithoutUserInput>;
  email: Scalars["String"]["input"];
  id: Scalars["String"]["input"];
};

export type UserUncheckedUpdateInput = {
  JobUserMapping?: InputMaybe<JobUserMappingUncheckedUpdateManyWithoutUserNestedInput>;
  Timesheets?: InputMaybe<TimesheetUncheckedUpdateManyWithoutUsersNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUncheckedUpdateManyInput = {
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUncheckedUpdateManyWithoutTimesheetsInput = {
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUncheckedUpdateManyWithoutTimesheetsNestedInput = {
  connect?: InputMaybe<Array<UserWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<UserCreateOrConnectWithoutTimesheetsInput>>;
  create?: InputMaybe<Array<UserCreateWithoutTimesheetsInput>>;
  delete?: InputMaybe<Array<UserWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<UserScalarWhereInput>>;
  disconnect?: InputMaybe<Array<UserWhereUniqueInput>>;
  set?: InputMaybe<Array<UserWhereUniqueInput>>;
  update?: InputMaybe<Array<UserUpdateWithWhereUniqueWithoutTimesheetsInput>>;
  updateMany?: InputMaybe<Array<UserUpdateManyWithWhereWithoutTimesheetsInput>>;
  upsert?: InputMaybe<Array<UserUpsertWithWhereUniqueWithoutTimesheetsInput>>;
};

export type UserUncheckedUpdateWithoutJobUserMappingInput = {
  Timesheets?: InputMaybe<TimesheetUncheckedUpdateManyWithoutUsersNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUncheckedUpdateWithoutTimesheetsInput = {
  JobUserMapping?: InputMaybe<JobUserMappingUncheckedUpdateManyWithoutUserNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUpdateInput = {
  JobUserMapping?: InputMaybe<JobUserMappingUpdateManyWithoutUserNestedInput>;
  Timesheets?: InputMaybe<TimesheetUpdateManyWithoutUsersNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUpdateManyMutationInput = {
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUpdateManyWithWhereWithoutTimesheetsInput = {
  data: UserUpdateManyMutationInput;
  where: UserScalarWhereInput;
};

export type UserUpdateManyWithoutTimesheetsNestedInput = {
  connect?: InputMaybe<Array<UserWhereUniqueInput>>;
  connectOrCreate?: InputMaybe<Array<UserCreateOrConnectWithoutTimesheetsInput>>;
  create?: InputMaybe<Array<UserCreateWithoutTimesheetsInput>>;
  delete?: InputMaybe<Array<UserWhereUniqueInput>>;
  deleteMany?: InputMaybe<Array<UserScalarWhereInput>>;
  disconnect?: InputMaybe<Array<UserWhereUniqueInput>>;
  set?: InputMaybe<Array<UserWhereUniqueInput>>;
  update?: InputMaybe<Array<UserUpdateWithWhereUniqueWithoutTimesheetsInput>>;
  updateMany?: InputMaybe<Array<UserUpdateManyWithWhereWithoutTimesheetsInput>>;
  upsert?: InputMaybe<Array<UserUpsertWithWhereUniqueWithoutTimesheetsInput>>;
};

export type UserUpdateOneRequiredWithoutJobUserMappingNestedInput = {
  connect?: InputMaybe<UserWhereUniqueInput>;
  connectOrCreate?: InputMaybe<UserCreateOrConnectWithoutJobUserMappingInput>;
  create?: InputMaybe<UserCreateWithoutJobUserMappingInput>;
  update?: InputMaybe<UserUpdateToOneWithWhereWithoutJobUserMappingInput>;
  upsert?: InputMaybe<UserUpsertWithoutJobUserMappingInput>;
};

export type UserUpdateToOneWithWhereWithoutJobUserMappingInput = {
  data: UserUpdateWithoutJobUserMappingInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserUpdateWithWhereUniqueWithoutTimesheetsInput = {
  data: UserUpdateWithoutTimesheetsInput;
  where: UserWhereUniqueInput;
};

export type UserUpdateWithoutJobUserMappingInput = {
  Timesheets?: InputMaybe<TimesheetUpdateManyWithoutUsersNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUpdateWithoutTimesheetsInput = {
  JobUserMapping?: InputMaybe<JobUserMappingUpdateManyWithoutUserNestedInput>;
  email?: InputMaybe<StringFieldUpdateOperationsInput>;
  id?: InputMaybe<StringFieldUpdateOperationsInput>;
};

export type UserUpsertWithWhereUniqueWithoutTimesheetsInput = {
  create: UserCreateWithoutTimesheetsInput;
  update: UserUpdateWithoutTimesheetsInput;
  where: UserWhereUniqueInput;
};

export type UserUpsertWithoutJobUserMappingInput = {
  create: UserCreateWithoutJobUserMappingInput;
  update: UserUpdateWithoutJobUserMappingInput;
  where?: InputMaybe<UserWhereInput>;
};

export type UserWhereInput = {
  AND?: InputMaybe<Array<UserWhereInput>>;
  JobUserMapping?: InputMaybe<JobUserMappingListRelationFilter>;
  NOT?: InputMaybe<Array<UserWhereInput>>;
  OR?: InputMaybe<Array<UserWhereInput>>;
  Timesheets?: InputMaybe<TimesheetListRelationFilter>;
  email?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
};

export type UserWhereUniqueInput = {
  AND?: InputMaybe<Array<UserWhereInput>>;
  JobUserMapping?: InputMaybe<JobUserMappingListRelationFilter>;
  NOT?: InputMaybe<Array<UserWhereInput>>;
  OR?: InputMaybe<Array<UserWhereInput>>;
  Timesheets?: InputMaybe<TimesheetListRelationFilter>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  id?: InputMaybe<Scalars["String"]["input"]>;
};

export type UsersTaskTotalHour = {
  code: Scalars["String"]["output"];
  totalHour: Scalars["Float"]["output"];
  users: Array<Maybe<UserHours>>;
};

export type WeeklyTimesheet = {
  data: Array<Timesheet>;
  date?: Maybe<Scalars["DateTimeISO"]["output"]>;
};

export type TimesheetsQueryVariables = Exact<{
  where: TimesheetWhereInput;
}>;

export type TimesheetsQuery = {
  findManyTimesheet: Array<{
    description: string;
    date: string;
    id: string;
    hour: number;
    refId?: string | null;
    createdAt: string;
    Users: Array<{ email: string }>;
    Job: { jobCode: string; jobName: string; type: JobType };
  }>;
};

export type GetUserTasksHoursQueryVariables = Exact<{
  codes: Array<Scalars["String"]["input"]> | Scalars["String"]["input"];
}>;

export type GetUserTasksHoursQuery = {
  getUserTasksHours: Array<{ code: string; users: Array<{ email: string; hour: number } | null> }>;
};

export type GetTimesheetRecordByJobCodeQueryVariables = Exact<{
  jobCode: Scalars["String"]["input"];
}>;

export type GetTimesheetRecordByJobCodeQuery = {
  getTimesheetRecordByJobCode: Array<{
    date: string;
    hour: number;
    Users: Array<{ email: string }>;
  } | null>;
};

export type GetUserTimesheetRecordsQueryVariables = Exact<{
  from: Scalars["DateTimeISO"]["input"];
  to: Scalars["DateTimeISO"]["input"];
  userEmail: Scalars["String"]["input"];
}>;

export type GetUserTimesheetRecordsQuery = {
  getUserTimesheetRecords: Array<{ date: string; hour: number; Job: { type: JobType } } | null>;
};

export const TimesheetsDocument = gql`
  query Timesheets($where: TimesheetWhereInput!) {
    findManyTimesheet(where: $where) {
      description
      date
      id
      hour
      refId
      Users {
        email
      }
      Job {
        jobCode
        jobName
        type
      }
      createdAt
    }
  }
`;
export const GetUserTasksHoursDocument = gql`
  query getUserTasksHours($codes: [String!]!) {
    getUserTasksHours(codes: $codes) {
      code
      users {
        email
        hour
      }
    }
  }
`;
export const GetTimesheetRecordByJobCodeDocument = gql`
  query getTimesheetRecordByJobCode($jobCode: String!) {
    getTimesheetRecordByJobCode(jobCode: $jobCode) {
      date
      hour
      Users {
        email
      }
    }
  }
`;
export const GetUserTimesheetRecordsDocument = gql`
  query getUserTimesheetRecords($from: DateTimeISO!, $to: DateTimeISO!, $userEmail: String!) {
    getUserTimesheetRecords(from: $from, to: $to, userEmail: $userEmail) {
      date
      hour
      Job {
        type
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
    Timesheets(
      variables: TimesheetsQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<TimesheetsQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<TimesheetsQuery>(TimesheetsDocument, variables, {
            ...requestHeaders,
            ...wrappedRequestHeaders,
          }),
        "Timesheets",
        "query",
        variables,
      );
    },
    getUserTasksHours(
      variables: GetUserTasksHoursQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<GetUserTasksHoursQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<GetUserTasksHoursQuery>(GetUserTasksHoursDocument, variables, {
            ...requestHeaders,
            ...wrappedRequestHeaders,
          }),
        "getUserTasksHours",
        "query",
        variables,
      );
    },
    getTimesheetRecordByJobCode(
      variables: GetTimesheetRecordByJobCodeQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<GetTimesheetRecordByJobCodeQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<GetTimesheetRecordByJobCodeQuery>(
            GetTimesheetRecordByJobCodeDocument,
            variables,
            { ...requestHeaders, ...wrappedRequestHeaders },
          ),
        "getTimesheetRecordByJobCode",
        "query",
        variables,
      );
    },
    getUserTimesheetRecords(
      variables: GetUserTimesheetRecordsQueryVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<GetUserTimesheetRecordsQuery> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<GetUserTimesheetRecordsQuery>(GetUserTimesheetRecordsDocument, variables, {
            ...requestHeaders,
            ...wrappedRequestHeaders,
          }),
        "getUserTimesheetRecords",
        "query",
        variables,
      );
    },
  };
}
export type Sdk = ReturnType<typeof getSdk>;
