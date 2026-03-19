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

const AddressUploadCard = (props: any) => {
  const { t } = useTranslation();
  const { heading, onPress } = props;
  return (
    <View style={styles.branchesMain}>
      <View style={styles.headingTile}>
        <TextView style={styles.headingText}>{heading}</TextView>
        <TouchableOpacity
          style={styles.upload}
          onPress={() => onPress && onPress?.()}
        >
          <TextView style={styles.uploadText}>{t("aa_upload")}</TextView>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  branchesMain: {
    backgroundColor: Colors.white,
    padding: moderateScale(10),
    borderRadius: moderateScale(20),
    marginBottom: moderateScale(20),
    width: wp(90),
  },
  headingTile: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: moderateScale(3),
  },
  headingText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.textColor6,
    fontWeight: "500",
  },
  upload: {
    backgroundColor: Colors.primaryColor,
    padding: moderateScale(4),
    borderRadius: scale(8),
    paddingHorizontal: moderateScale(10),
  },
  uploadText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.white,
    fontWeight: "500",
  },
  distanceTile: {
    backgroundColor: Colors.backgroundColor1,
    justifyContent: "center",
    paddingHorizontal: moderateScale(7),
    borderRadius: moderateScale(3),
  },
  distanceText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(10),
    color: Colors.white,
    fontWeight: "500",
  },
});

export default AddressUploadCard;
