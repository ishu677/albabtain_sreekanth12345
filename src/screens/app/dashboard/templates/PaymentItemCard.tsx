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
import CustomCheckbox from "./CustomCheckbox";

const PaymentItemCard = (props: any) => {
  const { t } = useTranslation();
  const { heading, image, onPress, selectedItem, type } = props;
  return (
    <View style={styles.branchesMain}>
      <CustomCheckbox
        isChecked={selectedItem == type ? true : false}
        onPress={() => onPress(type)}
        bordered={true}
        rounded={true}
        selectedStyle={styles.radioSelected}
        checkedColor={Colors.primaryColor}
      />

      <TextView style={styles.headingText}>{heading}</TextView>
    </View>
  );
};

const styles = StyleSheet.create({
  branchesMain: {
    backgroundColor: Colors.white,
    height: hp(6),
    width: wp(90),
    borderRadius: moderateScale(16),
    marginBottom: moderateScale(20),
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(10),
    padding: moderateScale(10),
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
  },

  headingText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.textColor6,
    fontWeight: "500",
    marginLeft: moderateScale(10),
  },

  radioSelected: {
    borderColor: Colors.primaryColor,
  },
});

export default PaymentItemCard;
