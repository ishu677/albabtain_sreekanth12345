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

const PaymentCard = (props: any) => {
  const { t } = useTranslation();
  const { total } = props;
  return (
    <View style={styles.tileBillDetail}>
      <View style={styles.billView}>
        <TextView style={styles.billText}>{t("py_amount_to_pay")}</TextView>
        <TextView style={styles.billTextAmount}>{total}</TextView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  tileBillDetail: {
    backgroundColor: Colors.backgroundColor1,
    marginHorizontal: moderateScale(20),
    padding: moderateScale(10),
    borderRadius: scale(20),
    marginTop: moderateScale(28),
  },
  billView: {
    alignItems: "center",
  },
  billText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(16),
    color: Colors.white,
    fontWeight: "500",
    lineHeight: moderateScale(20),
    marginBottom: moderateScale(2),
  },
  billTextAmount: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(24),
    color: Colors.white,
    fontWeight: "600",
    lineHeight: moderateScale(34),
  },
  billTotalText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.black,
    fontWeight: "500",
    lineHeight: moderateScale(20),
    marginTop: moderateScale(16),
  },
});

export default PaymentCard;
