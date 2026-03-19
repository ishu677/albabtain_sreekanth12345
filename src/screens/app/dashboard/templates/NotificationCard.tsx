import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ImageBackground,
  I18nManager,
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

const NotificationCard = (props: any) => {
  const { item, onPressCategoryItem } = props;
  const formatDateTime = (dateTimeString: any) => {
    const options:any = { 
      hour: "2-digit", 
      minute: "2-digit", 
      day: "2-digit", 
      month: "2-digit", 
      year: "numeric"
  };
    const formattedDate = new Date(dateTimeString).toLocaleString("en-GB",options);
    return formattedDate;
  };


  return (
    <TouchableOpacity
      onPress={() => onPressCategoryItem && onPressCategoryItem?.(item)}
    >
      <View style={styles.tile}>
        <View>
          <TextView style={styles.title}>{item?.title}</TextView>
          <TextView style={styles.desc}>{item?.body}</TextView>

          {item?.image == '' ? null :
            <View style={{ width: '100%', height: 100, }}>
              <Image source={{ uri: item?.image }} resizeMode={'stretch'} style={{ width: '100%', height: 100, top: 5 }} />
            </View>
          }

        </View>

        <TextView style={styles.dateText}>{formatDateTime(item?.date)}</TextView>
      </View>
      <View style={styles.line} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  tile: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    width: wp(90),
  },
  title: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(13),
    color: Colors.black,
    width: wp(55),
    textAlign: "left",
  },
  desc: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(11),
    color: Colors.black,
    width: wp(55),
    textAlign: "left",
    // backgroundColor:"red"
  },
  dateText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.black,
  },
  line: {
    height: 1,
    backgroundColor: Colors.borderColor3,
    marginVertical: moderateScale(20),
  },
});

export default NotificationCard;
