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
import { TextView } from "../../../../components";
import { Images } from "../../../../constants";

const UploadCard = (props: any) => {
  const { t } = useTranslation();
  const { subTotal, charges, total, onPress } = props;
  return (
    <View style={styles.main}>
      <TextView style={styles.titleText}>{t("aa_upload_image")}</TextView>
      <TouchableOpacity
        onPress={() => onPress && onPress?.()}
        style={styles.uploadView}
      >
        <TextView style={styles.uploadText}>{t("aa_upload")}</TextView>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.white,
    paddingHorizontal: moderateScale(15),
    borderRadius: scale(20),
    marginBottom: moderateScale(18),
    height: hp(6.5),
    width: wp(90),
  },
  uploadView: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.primaryColor,
    borderRadius: moderateScale(8),
    paddingHorizontal: moderateScale(10),
    height: hp(4.2),
  },
  titleText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.black,
    lineHeight: moderateScale(20),
  },
  uploadText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.white,

    lineHeight: moderateScale(20),
  },
});

export default UploadCard;
