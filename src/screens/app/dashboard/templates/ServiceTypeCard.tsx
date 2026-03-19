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
import { Images } from "../../../../constants";

const ServiceTypeCard = (props: any) => {
  const { item, onPressItem, selectedItems } = props;
  const isSelected = selectedItems.includes(item?.id);

  return (
    <TouchableOpacity
      onPress={() => onPressItem && onPressItem?.(item)}
      style={[styles.main, isSelected ? styles.selected : styles.unselected]}
    >
      {item && item.logo ? (
        <ProgressImage
          source={{ uri: item.logo }}
          style={styles.brandIcon}
          resizeMode="contain"
        />
      ) : null}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  main: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.white,
    width: wp(43.6),
    height: wp(25),
    borderRadius: scale(10),
    margin: 6,
    elevation: 3,
    shadowColor: Colors.backgroundColor1,
    shadowOffset: { height: 1, width: 1 },
    shadowRadius: 2,
    shadowOpacity: 0.2,
  },
  selected: {
    borderColor: Colors.primaryColor,
    borderWidth: moderateScale(2),
  },
  unselected: {
    borderColor: Colors.white,
    borderWidth: 0,
  },
  brandIcon: { width: wp(25), height: wp(24) },
  title: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.textColor3,
    fontWeight: "500",
    lineHeight: moderateScale(15),
    marginTop: moderateScale(12),
  },
});

export default ServiceTypeCard;
