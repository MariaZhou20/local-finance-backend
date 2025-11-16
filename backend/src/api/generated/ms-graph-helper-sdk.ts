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
  Stream: { input: any; output: any };
  Upload: { input: any; output: any };
};

export type Attendee = {
  /** Includes the name and SMTP address of the attendee. */
  emailAddress: EmailAddress;
  /** The attendee type: required, optional, resource. By default, it is "required" */
  type?: Scalars["String"]["input"];
};

export type CalendarObject = {
  id?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
};

export type CalendarsInput = {
  filter?: InputMaybe<Scalars["String"]["input"]>;
  userPrincipalName: Scalars["String"]["input"];
};

export type CreateEventInput = {
  /** The collection of attendees for the event. */
  attendees?: InputMaybe<Array<InputMaybe<Attendee>>>;
  /** The body of the message associated with the event. It can be in HTML or text format. */
  body?: InputMaybe<ItemBody>;
  calendarID?: InputMaybe<Scalars["String"]["input"]>;
  creator: Scalars["String"]["input"];
  /** The date, time, and time zone that the event ends. By default, the end time is in China Standard Time. */
  end?: InputMaybe<DateTimeTimeZone>;
  /** Set to true if the event lasts all day. */
  isAllDay?: Scalars["Boolean"]["input"];
  /** The location of the event. */
  location?: InputMaybe<Location>;
  /** The recurrence pattern for the event. */
  recurrence?: InputMaybe<PatternedRecurrence>;
  /** The date, time, and time zone that the event starts. By default, the start time is in China Standard Time. */
  start?: InputMaybe<DateTimeTimeZone>;
  /** The text of the event's subject line. */
  subject?: InputMaybe<Scalars["String"]["input"]>;
};

export type CreateSubscriptionInput = {
  applicationId?: InputMaybe<Scalars["String"]["input"]>;
  changeType: Scalars["String"]["input"];
  clientState?: InputMaybe<Scalars["String"]["input"]>;
  creatorId?: InputMaybe<Scalars["String"]["input"]>;
  expirationDateTime: Scalars["String"]["input"];
  id?: InputMaybe<Scalars["String"]["input"]>;
  latestSupportedTlsVersion?: InputMaybe<Scalars["String"]["input"]>;
  notificationUrl: Scalars["String"]["input"];
  resource: Scalars["String"]["input"];
};

export type DateTimeTimeZone = {
  /** ISO 8601 time string */
  dateTime: Scalars["String"]["input"];
  /** By default, it is "China Standard Time". Please refer to https://docs.microsoft.com/en-us/graph/api/resources/datetimetimezone?view=graph-rest-1.0 */
  timeZone?: Scalars["String"]["input"];
};

export type EmailAddress = {
  /** The email address of the person or entity. */
  address: Scalars["String"]["input"];
  /** The display name of the person or entity. */
  name?: InputMaybe<Scalars["String"]["input"]>;
};

export type FileAttachment = {
  /** The base64-encoded contents of the file. */
  contentBytes: Scalars["String"]["input"];
  /** The name representing the text that is displayed below the icon representing the embedded attachment.This does not need to be the actual file name. */
  name: Scalars["String"]["input"];
};

export type GetEventInput = {
  fields: Scalars["String"]["input"];
  resourceId: Scalars["String"]["input"];
};

export type Group = {
  displayName?: Maybe<Scalars["String"]["output"]>;
  groupType: Scalars["String"]["output"];
  id: Scalars["String"]["output"];
};

export type Groups = {
  nextLink?: Maybe<Scalars["String"]["output"]>;
  value: Array<Group>;
};

export type ItemBody = {
  /** The content of the item. */
  content: Scalars["String"]["input"];
  /** The type of the content. Possible values are text and html. By default, it is "html" */
  contentType?: Scalars["String"]["input"];
};

export type Location = {
  /** The name associated with the location. */
  displayName: Scalars["String"]["input"];
};

export type Mutation = {
  createEvent: Scalars["String"]["output"];
  createEventSubscription: Scalars["String"]["output"];
  createSubscription: Scalars["String"]["output"];
  deleteAllEmailSubscription: Scalars["String"]["output"];
  deleteAllEventSubscription: Scalars["String"]["output"];
  deleteAllSubscriptions: Scalars["String"]["output"];
  deleteEvent: Scalars["String"]["output"];
  deleteSubscription: Scalars["String"]["output"];
  sendEmail: Scalars["String"]["output"];
  snoozeReminder: Scalars["String"]["output"];
  subscribeNewEmail: Scalars["String"]["output"];
  updateEvent: Scalars["String"]["output"];
  updateSubscription: Scalars["String"]["output"];
  uploadFilesToPDF: Scalars["String"]["output"];
};

export type MutationCreateEventArgs = {
  createEventData: CreateEventInput;
};

export type MutationCreateSubscriptionArgs = {
  createSubscriptionData: CreateSubscriptionInput;
};

export type MutationDeleteAllSubscriptionsArgs = {
  resourceType: Scalars["String"]["input"];
};

export type MutationDeleteEventArgs = {
  Id: Scalars["String"]["input"];
};

export type MutationDeleteSubscriptionArgs = {
  id: Scalars["String"]["input"];
};

export type MutationSendEmailArgs = {
  sendEmailData: SendEmailInput;
};

export type MutationSnoozeReminderArgs = {
  creator: Scalars["String"]["input"];
  snoozeReminderInput: SnoozeReminderInput;
};

export type MutationUpdateEventArgs = {
  creator: Scalars["String"]["input"];
  eventId: Scalars["String"]["input"];
  updateEventData: UpdateEventInput;
};

export type MutationUpdateSubscriptionArgs = {
  updateSubscriptionData: UpdateSubscriptionInput;
};

export type MutationUploadFilesToPdfArgs = {
  uploadedFile: Scalars["Upload"]["input"];
};

export type PatternedRecurrence = {
  /** The frequency of an event. https://docs.microsoft.com/en-us/graph/api/resources/recurrencepattern?view=graph-rest-1.0 */
  pattern: RecurrencePattern;
  /** https://docs.microsoft.com/en-us/graph/api/resources/recurrencerange?view=graph-rest-1.0 */
  range: RecurrenceRange;
};

export type Query = {
  calendars: Array<CalendarObject>;
  getAllSubscriptions: Scalars["String"]["output"];
  getEventById: Scalars["String"]["output"];
  getSubscriptionById: Scalars["String"]["output"];
  groupMembers: Users;
  groups: Groups;
  hello: Scalars["String"]["output"];
  listAllEvents: Scalars["String"]["output"];
  listEventSubscriptions: Scalars["String"]["output"];
  memberOf: Groups;
  user: User;
  users: Users;
};

export type QueryCalendarsArgs = {
  data: CalendarsInput;
};

export type QueryGetEventByIdArgs = {
  getEventInput: GetEventInput;
};

export type QueryGetSubscriptionByIdArgs = {
  id: Scalars["String"]["input"];
};

export type QueryGroupMembersArgs = {
  id: Scalars["String"]["input"];
  nextLink?: InputMaybe<Scalars["String"]["input"]>;
  top?: InputMaybe<Scalars["Int"]["input"]>;
};

export type QueryGroupsArgs = {
  nextLink?: InputMaybe<Scalars["String"]["input"]>;
  top?: InputMaybe<Scalars["Int"]["input"]>;
};

export type QueryListAllEventsArgs = {
  Id: Scalars["String"]["input"];
};

export type QueryMemberOfArgs = {
  nextLink?: InputMaybe<Scalars["String"]["input"]>;
  top?: InputMaybe<Scalars["Int"]["input"]>;
  userPrincipalName: Scalars["String"]["input"];
};

export type QueryUserArgs = {
  userPrincipalName: Scalars["String"]["input"];
};

export type QueryUsersArgs = {
  nextLink?: InputMaybe<Scalars["String"]["input"]>;
  top?: InputMaybe<Scalars["Int"]["input"]>;
};

export type Recipient = {
  /** The recipient's email address. */
  emailAddress: EmailAddress;
};

export type RecurrencePattern = {
  /** The day of the month on which the event occurs. Required if type is absoluteMonthly or absoluteYearly. */
  dayOfMonth?: InputMaybe<Scalars["Int"]["input"]>;
  /** A collection of the days of the week on which the event occurs. The possible values are: sunday, monday, tuesday, wednesday, thursday, friday, saturday. If type is relativeMonthly or relativeYearly, and daysOfWeek specifies more than one day, the event falls on the first day that satisfies the pattern. Required if type is weekly, relativeMonthly, or relativeYearly. */
  daysOfWeek?: InputMaybe<Array<Scalars["String"]["input"]>>;
  /** The first day of the week. The possible values are: sunday, monday, tuesday, wednesday, thursday, friday, saturday. Default is sunday. Required if type is weekly. */
  firstDayOfWeek?: Scalars["String"]["input"];
  /** Specifies on which instance of the allowed days specified in daysOfsWeek the event occurs, counted from the first instance in the month. The possible values are: first, second, third, fourth, last. Default is first. Optional and used if type is relativeMonthly or relativeYearly. */
  index?: Scalars["String"]["input"];
  /** The number of units between occurrences, where units can be in days, weeks, months, or years, depending on the type. Required. */
  interval: Scalars["Int"]["input"];
  /** The month in which the event occurs. This is a number from 1 to 12. */
  month?: InputMaybe<Scalars["Int"]["input"]>;
  /** The recurrence pattern type: daily, weekly, absoluteMonthly, relativeMonthly, absoluteYearly, relativeYearly. Required. */
  type: Scalars["String"]["input"];
};

export type RecurrenceRange = {
  /** The date to stop applying the recurrence pattern. Depending on the recurrence pattern of the event, the last occurrence of the meeting may not be this date. Required if type is endDate. */
  endDate?: InputMaybe<Scalars["String"]["input"]>;
  /** The number of times to repeat the event. Required and must be positive if type is numbered. */
  numberOfOccurrences?: InputMaybe<Scalars["Int"]["input"]>;
  /** The date to start applying the recurrence pattern. The first occurrence of the meeting may be this date or later, depending on the recurrence pattern of the event. Must be the same value as the start property of the recurring event. Required. */
  startDate: Scalars["String"]["input"];
  /** The recurrence range. The possible values are: endDate, noEnd, numbered. Required. */
  type: Scalars["String"]["input"];
};

export type SendEmailInput = {
  /** The Bcc: recipients for the message. */
  bccRecipients?: InputMaybe<Array<InputMaybe<Recipient>>>;
  /** The body of the message. It can be in HTML or text format. */
  body: ItemBody;
  /** The Cc: recipients for the message. */
  ccRecipients?: InputMaybe<Array<InputMaybe<Recipient>>>;
  /** The FileAttachment */
  fileAttachments?: InputMaybe<Array<InputMaybe<FileAttachment>>>;
  from?: InputMaybe<Scalars["String"]["input"]>;
  /** The importance of the message: low, normal, high. By default, it is "Normal" */
  importance?: Scalars["String"]["input"];
  /** Whether the message should be saved to the Sent Items folder. */
  saveToSentItems: Scalars["Boolean"]["input"];
  sender: Scalars["String"]["input"];
  /** The subject of the message. */
  subject: Scalars["String"]["input"];
  /** The To: recipients for the message. */
  toRecipients: Array<Recipient>;
};

export type SnoozeReminderInput = {
  dateTime: Scalars["String"]["input"];
  eventId: Scalars["String"]["input"];
  timeZone?: Scalars["String"]["input"];
};

export type UpdateEventInput = {
  /** The collection of attendees for the event. */
  attendees?: InputMaybe<Array<InputMaybe<Attendee>>>;
  /** The body of the message associated with the event. It can be in HTML or text format. */
  body?: InputMaybe<ItemBody>;
  calendarID?: InputMaybe<Scalars["String"]["input"]>;
  creator?: InputMaybe<Scalars["String"]["input"]>;
  /** The date, time, and time zone that the event ends. By default, the end time is in China Standard Time. */
  end?: InputMaybe<DateTimeTimeZone>;
  isAllDay?: InputMaybe<Scalars["Boolean"]["input"]>;
  isReminderOn?: Scalars["Boolean"]["input"];
  /** The location of the event. */
  location?: InputMaybe<Location>;
  /** The recurrence pattern for the event. */
  recurrence?: InputMaybe<PatternedRecurrence>;
  /** The date, time, and time zone that the event starts. By default, the start time is in China Standard Time. */
  start?: InputMaybe<DateTimeTimeZone>;
  /** The text of the event's subject line. */
  subject?: InputMaybe<Scalars["String"]["input"]>;
};

export type UpdateSubscriptionInput = {
  applicationId?: InputMaybe<Scalars["String"]["input"]>;
  changeType?: InputMaybe<Scalars["String"]["input"]>;
  clientState?: InputMaybe<Scalars["String"]["input"]>;
  creatorId?: InputMaybe<Scalars["String"]["input"]>;
  expirationDateTime?: InputMaybe<Scalars["String"]["input"]>;
  id: Scalars["String"]["input"];
  latestSupportedTlsVersion?: InputMaybe<Scalars["String"]["input"]>;
  notificationUrl?: InputMaybe<Scalars["String"]["input"]>;
  resource?: InputMaybe<Scalars["String"]["input"]>;
};

export type User = {
  displayName?: Maybe<Scalars["String"]["output"]>;
  givenName?: Maybe<Scalars["String"]["output"]>;
  id?: Maybe<Scalars["String"]["output"]>;
  mail?: Maybe<Scalars["String"]["output"]>;
  surname?: Maybe<Scalars["String"]["output"]>;
  userPrincipalName?: Maybe<Scalars["String"]["output"]>;
};

export type Users = {
  nextLink?: Maybe<Scalars["String"]["output"]>;
  value: Array<User>;
};

export type SendEmailMutationVariables = Exact<{
  sendEmailData: SendEmailInput;
}>;

export type SendEmailMutation = { sendEmail: string };

export const SendEmailDocument = gql`
  mutation SendEmail($sendEmailData: SendEmailInput!) {
    sendEmail(sendEmailData: $sendEmailData)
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
    SendEmail(
      variables: SendEmailMutationVariables,
      requestHeaders?: GraphQLClientRequestHeaders,
    ): Promise<SendEmailMutation> {
      return withWrapper(
        (wrappedRequestHeaders) =>
          client.request<SendEmailMutation>(SendEmailDocument, variables, {
            ...requestHeaders,
            ...wrappedRequestHeaders,
          }),
        "SendEmail",
        "mutation",
        variables,
      );
    },
  };
}
export type Sdk = ReturnType<typeof getSdk>;
