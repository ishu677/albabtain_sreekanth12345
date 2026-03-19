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

const BillDetails = (props: any) => {
  const { t } = useTranslation();
  const { subTotal, cupondiscount, discount, tax, total, deliveryCharge } = props;
  const totalDiscount = discount + cupondiscount

  var num1 = parseInt(discount);
  var num2 = parseInt(cupondiscount);
  const sum: any = num1 + num2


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
      {cupondiscount == 0 ? null :
        <View style={styles.billView}>
          <TextView style={styles.billText}>{t("crt_cupon_discount")}</TextView>
          <TextView style={styles.billText}>{`-KWD ${cupondiscount}`}</TextView>
        </View>
      }
      {tax == 0 ? null :
        <View style={styles.billView}>
          <TextView style={styles.billText}>{t("rb_tax")}</TextView>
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

      {discount > 0 ? (
        <View style={styles.saveView}>
          <TextView style={styles.saveText}>
            {`${t("rb_you_have_saved")} KWD ${parseFloat(sum).toFixed(3)}`}
          </TextView>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  tileBillDetail: {
    backgroundColor: Colors.backgroundColor2,
    padding: moderateScale(15),
    borderRadius: scale(10),
  },
  billView: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: moderateScale(6),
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
  saveView: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: moderateScale(6),
    marginTop: moderateScale(10),
  },
  saveText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(16),
    color: Colors.textColor2,
    fontWeight: "500",
    lineHeight: moderateScale(24),
  },
  line: {
    height: 1,
    backgroundColor: Colors.borderColor3,
    marginTop: moderateScale(10),
  },
});

export default BillDetails;
