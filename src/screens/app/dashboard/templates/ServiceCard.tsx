import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
} from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { Fonts, Colors } from "../../../../constants";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../../constants/Dimentions";
import { ProgressImage, TextView } from "../../../../components";

const ServiceCard = (props: any) => {
  const { item, onPressItem, style } = props;
  return (
    <TouchableOpacity
      onPress={() => onPressItem && onPressItem?.(item)}
      style={[styles.main, style]}
    >
      <ProgressImage
        source={{ uri: item && item.logo ? item?.logo : item?.logo_icon }}
        style={styles.serviceIcon}
        resizeMode="contain"
      />
      <TextView style={styles.title}>{item?.name}</TextView>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  main: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.white,
    width: wp(43),
    // height: wp(31),
    borderRadius: scale(10),
    margin: 8,
    elevation: 3,
    shadowColor: Colors.backgroundColor1,
    shadowOffset: { height: 1, width: 1 },
    shadowRadius: 2,
    shadowOpacity: 0.3,
    paddingVertical:15
  },
  serviceIcon: {
    height: moderateScale(60),
    width: moderateScale(60),
    overflow: "hidden",
    resizeMode: "contain",
  },
  title: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(13),
    color: Colors.textColor3,
    fontWeight: "500",
    // lineHeight: moderateScale(15),
    marginTop: moderateScale(5),
    width: wp(40),
  },
});

export default ServiceCard;
