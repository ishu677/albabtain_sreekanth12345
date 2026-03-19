import {
  Image,
  View,
  Text,
  Platform,
  FlatList,
  TouchableOpacity,
} from "react-native";
import Styles from "./DateComponent.style";
import { FC, useState, useRef, useEffect } from "react";
import CalendarStrip from "react-native-calendar-strip";
import { useTranslation } from "react-i18next";
import moment from "moment";
import { Images, Colors, Fonts } from "../../constants";
import DateComponentProps from "./DateComponentProps.interface";
import styles from "./DateComponent.style";
import TextView from "../TextView/TextView";

import localeEnGb from 'moment/locale/en-gb';
import localeDeCh from 'moment/locale/de-ch';
import localeFrCh from 'moment/locale/fr-ch';

const DateComponent: FC<DateComponentProps> = ({
  onDateSelected,
  selectedDate,
  customDatesStyles,
  currentMonth,
  handleNextMonth,
  handlePrevMonth,
}) => {
  const { t } = useTranslation();

  const datesBlacklistFunc = (date: any) => {
    return moment().diff(date, "days") > 0;
  };

  const _renderCustomHeader = () => {
    return (
      <View style={styles.headerRightTile}>
        <TouchableOpacity
          onPress={() => handlePrevMonth && handlePrevMonth?.()}
        >
          <Image source={Images.cal_left} style={styles.arrowIcon} />
        </TouchableOpacity>
        <Text style={styles.currentMonthText}>
          {currentMonth.format("MMM YYYY")}
        </Text>
        <TouchableOpacity
          onPress={() => handleNextMonth && handleNextMonth?.()}
        >
          <Image source={Images.cal_right} style={styles.arrowIcon} />
        </TouchableOpacity>
      </View>
    );
  };
  return (
    <>
      <View style={styles.main}>
        <View style={styles.dateHeader}>
          <TextView style={styles.dateText}>{t("calendar")}</TextView>
          {_renderCustomHeader()}
        </View>
        <CalendarStrip
          locale={{name: 'en', config: localeEnGb }}
          scrollable
          calendarAnimation={{ type: "sequence", duration: 30 }}
          daySelectionAnimation={{
            type: "background",
            duration: 300,
            highlightColor: "#9265DC",
          }}
          startingDate={currentMonth}
          style={styles.calander}
          calendarHeaderStyle={styles.calanderHeader}
          dayContainerStyle={styles.dayContainer}
          minDayComponentSize={65}
          // innerStyle={styles.innerStyle}
          // dateNameStyle={styles.dateName}
          // dateNumberStyle={styles.dateNumber}
          //iconContainer={{ flex: 0.1 }}
          customDatesStyles={customDatesStyles}
          highlightDateNameStyle={styles.highlightDateName}
          highlightDateNumberStyle={styles.highlightDateNumber}
          highlightDateContainerStyle={{
            backgroundColor: Colors.backgroundColor1,
          }}
          showMonth={false}
          upperCaseDays={false}
          onDateSelected={onDateSelected}
          datesBlacklist={datesBlacklistFunc}
          selectedDate={selectedDate}
          useIsoWeekday={false}
          iconContainer={{ flex: 0 }}
          iconStyle={styles.iconStyle}
          //responsiveSizingOffset={3}

          // maxDate={moment().add(3, "months")}
        />
      </View>
    </>
  );
};

export default DateComponent;
