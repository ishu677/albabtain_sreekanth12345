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

const CouponCard = (props: any) => {
  const { item, onPressItem, style, onPressApply } = props;
  const { t } = useTranslation();
  return (
    <View
      style={styles.main}
      // onPress={() => onPressItem && onPressItem?.(item)}
    >
      <View style={styles.couponContainer}>
        <View>
          <TextView style={styles.title}>{t("cp_get_upto")}</TextView>
          <View style={styles.off1}>
            <TextView style={styles.offerText}>{item?.discount_value}</TextView>
            <View style={styles.off2}>
              <TextView style={styles.offerText1}>{t("cp_off")}</TextView>
            </View>
          </View>
          <TextView style={styles.desc}>{item?.coupon_name}</TextView>
          <TextView style={styles.desc}>{item?.coupon_code}</TextView>
          {/* <TextView style={styles.desc}>{item?.description}</TextView> */}
        </View>
        <Image
          source={item?.image}
          style={styles.serviceIcon}
          resizeMode="contain"
        />
      </View>
      <View style={styles.line} />
      <TouchableOpacity onPress={() => onPressApply && onPressApply?.(item)}>
        <TextView style={styles.apply}>{t("apply")}</TextView>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    alignItems: "center",
    backgroundColor: Colors.white,

    borderRadius: scale(10),
    padding: moderateScale(15),
    elevation: 3,
    shadowColor: Colors.backgroundColor1,
    shadowOffset: { height: 1, width: 1 },
    shadowRadius: 2,
    shadowOpacity: 0.3,
    marginBottom: moderateScale(20),
  },
  couponContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: wp(80),
  },
  apply: {
    //  textAlign: "center",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(16),
    color: Colors.textColor2,
    fontWeight: "500",
  },
  title: {
    //  textAlign: "center",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(24),
    color: Colors.textColor3,
    fontWeight: "500",
  },
  off1: {
    backgroundColor: Colors.primaryColor,
    flexDirection: "row",
    justifyContent: "center",
    width: wp(35),
  },
  off2: { justifyContent: "flex-end" },
  offerText: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(32),
    color: Colors.white,
    fontWeight: "600",
  },
  offerText1: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(20),
    color: Colors.white,
    fontWeight: "500",
    marginBottom: moderateScale(5),
  },
  desc: {
    //  textAlign: "center",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.textColor3,
    fontWeight: "500",
    lineHeight: moderateScale(17),
    marginTop: moderateScale(5),
  },
  serviceIcon: { height: moderateScale(92), width: moderateScale(101) },
  line: {
    height: 1,
    width: wp(80),
    backgroundColor: Colors.borderColor3,
    marginVertical: moderateScale(5),
  },
});

export default CouponCard;
