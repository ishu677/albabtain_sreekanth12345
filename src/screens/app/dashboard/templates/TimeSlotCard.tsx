import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ImageBackground,
} from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { Fonts, Colors } from "../../../../constants";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../../constants/Dimentions";
import { TextView } from "../../../../components";
import { Images } from "../../../../constants";

const TimeSlotCard = (props: any) => {
  const { item, onPress, selectedItem, selectedDate } = props;

  function isPastOrFutureDateTime(inputDate: any, inputTime: any) {
    // Parse input date
    const [year, month, day] = inputDate.split("-");
    const [hours, minutes] = inputTime.split(":");

    // Create Date objects
    const inputDateTime = new Date(year, month - 1, day, hours, minutes);
    const currentDateTime = new Date();

    //find day
    const currentSelectedDate = new Date(selectedDate);
    let cuurentSelectedDay = currentSelectedDate.getDay();

    if(cuurentSelectedDay==5)
    {
      return false;
    }else{
        // Compare dates
        if (inputDateTime < currentDateTime) {
          return false;
        } else if (inputDateTime > currentDateTime) {
          return true;
        } else {
          return true;
        }
    }
  }
  const isActive = isPastOrFutureDateTime(selectedDate, item);
  return isActive ? (
    <TouchableOpacity
      style={
        selectedItem == item
          ? [styles.tile, { backgroundColor: Colors.backgroundColor1 }]
          : styles.tile
      }
      onPress={() => onPress && onPress?.(item)}
    >
      <TextView
        style={
          selectedItem == item
            ? [styles.dateText, { color: Colors.white }]
            : styles.dateText
        }
      >
        {item}
      </TextView>
    </TouchableOpacity>
  ) : (
    <View style={styles.tileInactive}>
      <TextView style={styles.dateTextInactive}>{item}</TextView>
    </View>
  );
};

const styles = StyleSheet.create({
  tile: {
    alignItems: "center",
    paddingVertical: moderateScale(8),
    borderRadius: scale(8),
    minWidth: wp(24),
    margin: moderateScale(8),
    height: moderateScale(38),
    backgroundColor: Colors.backgroundColor4,
  },
  tileInactive: {
    alignItems: "center",
    paddingVertical: moderateScale(8),
    borderRadius: scale(8),
    minWidth: wp(24),
    margin: moderateScale(8),
    height: moderateScale(38),
    backgroundColor: Colors.primaryColor,
  },
  dateText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(13),
    color: Colors.textColor9,
    fontWeight: "400",
  },
  dateTextInactive: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(13),
    color: Colors.white,
    fontWeight: "400",
  },
});

export default TimeSlotCard;
