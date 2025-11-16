import moment from "moment";

export const generateTripRecordCode = (requestDateLocal: Date, tripId: string): string => {
  const formattedRequestDateLocal = moment(requestDateLocal).format("YYYYMMDD");
  const tripIdPrefix = tripId.split("-")[0];
  return `${formattedRequestDateLocal}-${tripIdPrefix}`;
};
