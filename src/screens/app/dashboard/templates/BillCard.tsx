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
import { TextView } from "../../../../components";
import { Images } from "../../../../constants";

const BillCard = (props: any) => {
  const { t } = useTranslation();
  const { subTotal, total, tax, discount, deliveryCharge } = props;
  return (
    <View style={styles.tileBillDetail}>
      <View style={styles.billView}>
        <TextView style={styles.billText}>{t("crt_sub_total")}</TextView>
        <TextView style={styles.billText}>{`KWD ${subTotal}`}</TextView>
      </View>
      {deliveryCharge == 0 ? null :
        <View style={styles.billView}>
          <TextView style={styles.billText}>{t("deliveryCharge")}</TextView>
          <TextView style={styles.billText}>{`KWD ${deliveryCharge}`}</TextView>
        </View>}
        {discount == 0 ? null :
      <View style={styles.billView}>
        <TextView style={styles.billText}>{t("crt_discount")}</TextView>
        <TextView style={styles.billText}>{`-KWD ${discount}`}</TextView>
      </View>
}
      {tax == 0 ? null :
        <View style={styles.billView}>
          <TextView style={styles.billText}>{t("crt_tax")}</TextView>
          <TextView style={styles.billText}>{`KWD ${tax}`}</TextView>
        </View>
      }
      <View style={styles.line} />
      <View style={styles.billView}>
        <TextView style={styles.billTotalText}>
          {t("crt_total_amount")}
        </TextView>
        <TextView style={styles.billTotalText}>{`KWD ${total}`}</TextView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  tileBillDetail: {
    backgroundColor: Colors.backgroundColor,
    marginHorizontal: moderateScale(20),
    //padding: moderateScale(10),
    // borderRadius: scale(10),
    marginTop: moderateScale(8),
    marginBottom: 150,
  },
  billView: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: moderateScale(5),
  },
  billText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.textColor3,
    fontWeight: "500",
    lineHeight: moderateScale(20),
  },
  billTotalText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.black,
    fontWeight: "500",
    lineHeight: moderateScale(20),
    marginTop: moderateScale(16),
  },
  line: {
    height: 1,
    backgroundColor: Colors.borderColor3,
    marginTop: moderateScale(10),
  },
});

export default BillCard;
