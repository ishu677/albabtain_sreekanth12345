import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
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
import { CustomCheckbox } from "../../dashboard/templates";

const CancelCard = (props: any) => {
  const { item, isChecked, onPress, selectedItem } = props;
  const { t } = useTranslation();

  return (
    <TouchableOpacity  onPress={() => onPress(item)} style={styles.main}>
      <CustomCheckbox
        isChecked={selectedItem == item?.id ? true : false}
        onPress={() => onPress(item)}
        bordered={true}
        rounded={true}
      />
      <TextView style={styles.itemText}>{item?.reason} </TextView>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  main: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: moderateScale(20),
  },
  itemText: {
    fontFamily: Fonts.Montserrat_Regular,
    marginLeft: moderateScale(5),
    fontSize: RFValue(14),
    width: wp(70),
    color: Colors.black,
  },
});

export default CancelCard;
