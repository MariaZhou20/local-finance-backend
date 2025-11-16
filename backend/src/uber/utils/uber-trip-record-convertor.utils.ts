import moment from "moment";
import { UberDailyTripRecord } from "../types/daily-trip.type.js";

export const convertUberTripRecordToUberTripRecordRaw = (tripRecord: UberDailyTripRecord) => {
  const {
    requestDateUtc,
    requestTimeUtc,
    requestDateLocal,
    requestTimeLocal,
    dropOffDateUtc,
    dropOffTimeUtc,
    dropOffDateLocal,
    dropOffTimeLocal,
    timezoneOffset,
    ...restDailyTrip
  } = tripRecord;
  const dateFormat = "MM/DD/YYYY";
  const timeFormat = "h:mmA";
  const requestTimeString = `${moment(requestDateLocal).format(dateFormat)} ${requestTimeLocal}`;
  const dropOffTimeString = `${moment(dropOffDateLocal).format(dateFormat)} ${dropOffTimeLocal}`;
  const requestTime = moment(requestTimeString, `${dateFormat} ${timeFormat}`)
    .utcOffset(timezoneOffset)
    .toDate();
  const dropOffTime = moment(dropOffTimeString, `${dateFormat} ${timeFormat}`)
    .utcOffset(timezoneOffset)
    .toDate();
  return {
    ...restDailyTrip,
    requestTime,
    dropOffTime,
  };
};
