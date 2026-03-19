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
import { useTranslation } from "react-i18next";
import { Fonts, Colors } from "../../../../constants";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../../constants/Dimentions";
import { TextView, Button } from "../../../../components";
import { Images } from "../../../../constants";

const CustomCheckbox = (props: any) => {
  const { t } = useTranslation();

  const {
    label,
    isChecked,
    onPress,
    bordered,
    rounded,
    selectedStyle,
    unselectedStyle,
    checkedColor,
    disabled,
    style,
    isCheckedVehicle
  } = props;
  return (
    <TouchableOpacity
      disabled={disabled}
      style={styles.checkboxContainer}
      onPress={onPress}
    >
      {rounded ? (
        <>
          {isChecked ? (
            <View style={[styles.radioSelected, selectedStyle]}>
              <View
                style={[
                  styles.radioChecked,
                  {

                    borderColor: checkedColor
                      ? checkedColor
                      : Colors.primaryColor2,
                    backgroundColor: checkedColor
                      ? checkedColor
                      : Colors.primaryColor2,
                  },
                ]}
              ></View>
            </View>
          ) : isCheckedVehicle ? (
            <View style={[styles.radioSelected1]}>
              <View
                style={[
                  styles.radioChecked,
                  {

                    width: moderateScale(15),
                    height: moderateScale(15),
                    borderRadius: moderateScale(12),
                    borderColor: checkedColor
                      ? checkedColor
                      : Colors.primaryColor2,
                    backgroundColor: Colors.primaryColor2,
                  },
                ]}
              ></View>
            </View>
          ) : (
            <View style={[styles.radioUnselected, unselectedStyle]}></View>
          )}
        </>

      ) : (
        <View
          style={[
            styles.checkbox,
            isChecked && styles.checkedCheckbox,
            bordered && {
              borderColor: Colors.placeHolderColor1,
              borderWidth: moderateScale(1),
            },
            style,
          ]}
        >
          {isChecked && (
            <Image
              source={Images.tick}
              style={[styles.tickIcon, selectedStyle]}
              resizeMode="contain"
              tintColor={checkedColor ? checkedColor : Colors.textColor3}
            />
          )}

        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: moderateScale(24),
    height: moderateScale(24),
    borderRadius: moderateScale(3),
    justifyContent: "center",
    alignItems: "center",
    //borderWidth: 2,
    borderColor: "black",
    marginRight: moderateScale(5),
    backgroundColor: Colors.white,
  },
  checkedCheckbox: {
    backgroundColor: Colors.white,
    borderColor: Colors.placeHolderColor1,
    borderWidth: moderateScale(1),
  },
  tickIcon: {
    height: moderateScale(15),
    width: moderateScale(15),
  },
  label: {
    fontSize: 16,
  },
  radioUnselected: {
    backgroundColor: Colors.white,
    borderColor: Colors.borderColor3,
    borderWidth: moderateScale(2),
    width: moderateScale(22),
    height: moderateScale(22),
    borderRadius: moderateScale(12),
  },
  radioSelected: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.white,
    borderColor: Colors.textColor3,
    borderWidth: moderateScale(2),
    width: moderateScale(22),
    height: moderateScale(22),
    borderRadius: moderateScale(12),
  },
  radioSelected1: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.white,
    borderColor: Colors.borderColor3,
    borderWidth: moderateScale(2),
    width: moderateScale(22),
    height: moderateScale(22),
    borderRadius: moderateScale(12),
  },
  radioChecked: {
    backgroundColor: Colors.textColor3,
    borderColor: Colors.textColor3,
    borderWidth: moderateScale(2),
    width: moderateScale(10),
    height: moderateScale(10),
    borderRadius: moderateScale(5),
  },
});

export default CustomCheckbox;
