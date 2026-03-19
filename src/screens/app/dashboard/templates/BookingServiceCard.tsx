import React from "react";
import { StyleSheet, View, Image } from "react-native";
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

const BookingServiceCard = (props: any) => {
  const { item } = props;
  const { t } = useTranslation();
  return (
    <View style={styles.main}>
      <View style={styles.imageTile}>
        <View style={styles.cartImageView}>
          {item.logo_icon ? (
            <Image
              source={{ uri: item.logo_icon }}
              style={styles.cartImage}
              resizeMode="contain"
            />
          ) : null}
        </View>
      </View>

      <View style={styles.descView}>
        <TextView style={styles.title}>{item?.name}</TextView>
        <TextView style={styles.subTitle1}>{`${t("rb_amount")} KWD ${
          item && item.price ? parseFloat(item.price).toFixed(3) : 0.0
        }`}</TextView>
      </View>
      
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.white,
    borderRadius: scale(10),
    padding: moderateScale(10),
    marginBottom: moderateScale(13),
  },
  imageTile: {
    backgroundColor: Colors.white,
    padding: moderateScale(5),
    width: "20%",
  },
  cartImageView: {
    width: moderateScale(52),
    height: moderateScale(50),
    backgroundColor: Colors.backgroundColor8,
    alignItems: "center",
    justifyContent: "center",
  },
  cartImage: {
    width: moderateScale(36),
    height: moderateScale(38),
  },
  productImage: {
    width: moderateScale(51),
    height: moderateScale(56),
  },

  descView: {
    marginLeft: moderateScale(10),
    width: "77%",
  },

  title: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.textColor6,
    fontWeight: "700",
  },
  subTitle1: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(10),
    color: Colors.textColor7,
    fontWeight: "500",
    lineHeight: scale(15),
  },
});

export default BookingServiceCard;
