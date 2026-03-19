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
import { useTranslation } from "react-i18next";
import { Fonts, Colors } from "../../../../constants";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../../constants/Dimentions";
import { TextView } from "../../../../components";
import { Images } from "../../../../constants";

const GenderCard = (props: any) => {
  const { item, onPress, selectedItem } = props;
  const { t } = useTranslation();

  return (
    <TouchableOpacity
      onPress={() => onPress(item)}
      style={[
        styles.main,
        {
          backgroundColor:
            selectedItem == item?.id ? Colors.backgroundColor1 : Colors.white,
        },
      ]}
    >
      <TextView
        style={[
          styles.title,
          {
            color: selectedItem == item?.id ? Colors.white : Colors.textColor7,
          },
        ]}
      >
        {item?.name}
      </TextView>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  main: {
    backgroundColor: Colors.white,
    marginRight: moderateScale(10),
    paddingVertical: moderateScale(15),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: scale(20),
    width: wp(28),
  },
  title: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(13),
    color: Colors.textColor7,
    fontWeight: "500",
  },
});

export default GenderCard;
