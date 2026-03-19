import { parsePhoneNumber } from "awesome-phonenumber";
import { DateTime } from "luxon";
import moment from "moment-timezone";
import { LocalStorage } from "../helpers/localstorage";
//Gernerate Random TimeStamp
export const getRandomTimeStamp = () => {
  const maxDate = Date.now();
  const timestamp = Math.floor(Math.random() * maxDate);
  return timestamp;
};

//Generate Random US Mobile Numbers
export const getRandomMobileNumber = () => {
  let randomNumber = Math.floor(Math.random() * 10000000);
  if (randomNumber < 1000000) {
    randomNumber += 1000000;
  }
  let lastDigit = Math.floor(Math.random() * 5);
  const phoneNum = `+120${randomNumber}${lastDigit}`;
  const formatedNum = parsePhoneNumber(phoneNum, { regionCode: "US" });
  return formatedNum;
};

//get current date and time in 'Tues 06/27/22 @ 4:10pm' format
export const getCurrentDateAndTime = (date: string) => {
  return DateTime.fromISO(date).toFormat("EEE MM/dd/yy @ h:mma");
};

//For Split Mobile Number & Country Code
export const getFormattedNumber = (mobile: string, country: string) => {
  const formatedNum = parsePhoneNumber(mobile, { regionCode: country });
  return formatedNum?.number?.significant;
};

//For Get Country Code From Country Array
export const getCountryCode = (arr: any, regionCode: string) => {
  let countryCode = "";
  arr.map((item: any) => {
    if (item.value === regionCode) {
      countryCode = item.testID;
    }
  });
  return countryCode;
};
//For Get Country Name From Country Array
export const getCountryName = (arr: any, regionCode: string) => {
  let countryCode = "";
  arr.map((item: any) => {
    if (item.value === regionCode) {
      countryCode = item.label;
    }
  });
  return countryCode;
};

export const formatPhoneNumber = (countryCode: string, value: string) => {
  const pn = parsePhoneNumber(value, { regionCode: countryCode });
  if (pn) {
    return pn;
  }
};

// Get Time Zone
export const getTimeZone = () => {
  const now = DateTime.local();
  const timezone = now.zoneName;
  if (timezone) {
    return timezone;
  }
};

//Get Date From Server TimeStamp
export const getDateAsForment = (inputDate: string) => {
  if (inputDate) {
    const formattedDate = DateTime.fromISO(inputDate).toFormat("yyyy-MM-dd");
    return formattedDate;
  }
};

//Convert Timestamp With Current TimeZone
export const convertTimestampWithTimezone = (
  timstamp: string,
  timeZone: string
) => {
  const convertedTime = moment.tz(timstamp, timeZone);

  if (convertedTime.isValid()) {
    return convertedTime;
  }
};

//To Sigout of User
export const handleSignout = (setIsLoggedIn: (isLoggedIn: boolean) => void) => {
  setTimeout(() => {
    setIsLoggedIn(false);
    LocalStorage.save("@login", false);
  }, 700);
};
