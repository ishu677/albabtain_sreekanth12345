import React from "react";
import { StyleSheet, View, Image, TouchableOpacity } from "react-native";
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
import { Text } from "react-native";

const ProductCard = (props: any) => {
  const { item } = props;
  const { t } = useTranslation();

  return (
    <View style={styles.main}>
      <View style={styles.imageTile}>
        <Image source={{ uri: item?.default_image }} style={styles.productImage} resizeMode="contain"/>
      </View>
      <View style={styles.descView}>
        <TextView style={styles.title}>{item?.name}</TextView>
        <TextView style={styles.subTitle1}>{item?.sku}</TextView>
        <View style={styles.qtyTile}>
          <TextView style={styles.subTitle2}>
            {t("rb_qty") + " " + item?.cart_qty}
          </TextView>
          <TextView style={styles.subTitle2}>
            {`${t("rb_amount")} KWD ${
              item && item.price ? parseFloat(item.price).toFixed(3) : 0.0
            }`}
          </TextView>
        </View>
        {props?.notifyButton &&
          item?.cart_qty > item?.service_station_stock_qty ?
          <View style={{ flexDirection: "row", height: 40, marginVertical: 5, justifyContent: 'space-between' }}>
            <TouchableOpacity onPress={() => props.onPress(item)} style={{ height: 40, marginVertical: 5, justifyContent: "center", backgroundColor: Colors.primaryColor2, width: 100, borderRadius: 10, top: 5 }}>
              <Text style={{ color: Colors.white, fontSize: 16, fontWeight: "700", textAlign: "center" }}>{'Notify me'}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => props.onPress(item)} style={{ height: 40, marginVertical: 5, justifyContent: "center", top: 5 }}>
              <Text style={{ color: Colors.black, fontSize: 16, fontWeight: "700", textAlign: "center" }}>{t('Product is out of stock')}</Text>
            </TouchableOpacity>
          </View>
          :
          null}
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
  qtyTile: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: moderateScale(5),
  },
  subTitle2: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.textColor7,
    fontWeight: "500",
  },
});

export default ProductCard;
