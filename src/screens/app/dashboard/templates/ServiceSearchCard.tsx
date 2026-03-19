import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ActivityIndicator,
  Pressable
} from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import LinearGradient from "react-native-linear-gradient";
import { deg } from "react-native-linear-gradient-degree";
import { useTranslation } from "react-i18next";
import { Fonts, Colors } from "../../../../constants";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../../constants/Dimentions";
import { TextView, ProgressImage } from "../../../../components";
import { Images } from "../../../../constants";

const ServiceSearchCard = (props: any) => {
  const { t } = useTranslation();
  const { item, handleSubmit, type, loading, selectedItem, onImagePress } = props;
  const [quantity, setQuantity] = useState<number>(type == "tyre" ? 4 : 1);

  const incrementQuantity = () => {
    if (quantity < 8) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  var decreased = item?.mrp_price - item?.price;
  const percentage_off = Math.round((decreased / item?.mrp_price) * 100);

  return (
    <View
      //onPress={() => onPressItem && onPressItem?.(item)}
      style={[styles.main]}
    >
      <LinearGradient
        colors={["#000", "rgba(37, 37, 37, 0.94)", "#494A4C"]}
        {...deg(180)}
        style={styles.header}
        locations={[0.0, 0.8094, 1]}
      >
        <Image
          source={Images?.down}
          style={styles.downIcon}
          resizeMode="contain"
        />
        <TextView style={styles.headerText}>{t("ssr_special_offer")}</TextView>
        <Image
          source={Images?.down}
          style={styles.downIcon}
          resizeMode="contain"
        />
      </LinearGradient>
      <View style={styles.mainView}>
        <View style={styles.imageView}>
          <Pressable onPress={onImagePress}>
              <ProgressImage
                source={{ uri: item?.default_image }}
                style={styles.serviceIcon}
                resizeMode="contain"
              />
          </Pressable>
          {item?.warranty ? (
            <View style={styles.warrantyTile}>
              <TextView style={styles.yearText}>
                {item?.warranty + " " + t("ssr_year")}
              </TextView>
              <TextView style={styles.warrantyText}>
                {t("ssr_warranty")}
              </TextView>
            </View>
          ) : null}
          {item.qty && item.qty > 0 ? null : (
            <View style={styles.stockTile}>
              <TextView style={styles.stockText}>
                {t("ssr_out_of_stock")}
              </TextView>
            </View>
          )}
          {/* <View style={styles.countryTile}>
            <Image
              source={Images.japan_icon}
              style={styles.countryIcon}
              resizeMode="contain"
            />
          </View> */}
          {percentage_off > 0 ? (
            <View style={styles.offerTile}>
              <TextView
                style={[styles.offText]}
              >{`${percentage_off}%`}</TextView>
              <TextView style={[styles.offText]}>{t("ss_off")}</TextView>
            </View>
          ) : null}
        </View>
        <View style={styles.descriptionTile}>
          <View style={styles.brand}>
            {item.brand_image ? (
              <Image
                source={{ uri: item.brand_image }}
                style={styles.brandIcon}
                resizeMode="contain"
              />
            ) : null}
          </View>
          <View style={styles.brandTile}>
            <TextView style={styles.brandText}>{item?.name}</TextView>
          </View>

          {type == "tyre" ? (
            <TextView style={styles.descriptionText}>
              {`${item?.width}/${item?.aspect_ratio} ${
                item.rf ? item.rf : ""
              } ${item.rim_size ? item.rim_size : ""} ${
                item.load_index ? item.load_index : ""
              } ${item.speed_rating ? item.speed_rating : ""}`}
            </TextView>
          ) : (
            <TextView style={styles.descriptionText}>{`${item?.sku}`}</TextView>
          )}
          <View style={styles.descriptionView}>
            <TextView style={styles.descriptionText}>KWD</TextView>
            {item && item.mrp_price && item.mrp_price > 0 ? (
              <TextView style={styles.descText1}>
                {parseFloat(item.mrp_price).toFixed(3)}
              </TextView>
            ) : null}

            <TextView style={styles.offerText}>
              {item && item.price ? parseFloat(item.price).toFixed(3) : 0.0}
            </TextView>
          </View>
          {type == "tyre" ? (
            <TextView style={styles.subText}>{t("ss_price_per_tyre")}</TextView>
          ) : null}
        </View>
      </View>
      {item.offer_qty &&
      item.offer_qty > 0 &&
      item.offer_percent &&
      item.offer_percent > 0 ? (
        <TextView
          style={styles.offerText1}
        >{`Buy ${item.offer_qty} and get offer ${item.offer_percent}% off`}</TextView>
      ) : null}

      {item.qty && item.qty > 0 ? (
        <View
          style={{
            flexGrow: 1,
            justifyContent: "flex-end",
          }}
        >
          <View style={styles.cartTile}>
            <View style={styles.cart}>
              <TouchableOpacity
                onPress={() => decrementQuantity && decrementQuantity?.()}
              >
                <Image
                  source={Images.minus_icon}
                  style={styles.cartIcon1}
                  resizeMode="contain"
                />
              </TouchableOpacity>
              <TextView style={styles.cartText}>{quantity}</TextView>
              <TouchableOpacity
                onPress={() => incrementQuantity && incrementQuantity?.()}
              >
                <Image
                  source={Images.add_icon}
                  style={styles.cartIcon2}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              style={styles.btn}
              onPress={() => handleSubmit && handleSubmit?.(item, quantity)}
              disabled={loading}
            >
              {loading && selectedItem == item?.id ? (
                <View style={styles.indicatorStyle}>
                  <ActivityIndicator color={Colors.white} />
                </View>
              ) : (
                <TextView style={styles.addCartText}>
                  {t("ssr_add_to_cart")}
                </TextView>
              )}
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.notAvailableView}>
          <TextView style={styles.notAvailableText}>
            {t("ssr_not_available")}
          </TextView>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    alignItems: "center",
    backgroundColor: Colors.white,
    width: wp(44),
    borderRadius: scale(8),
    margin: 7,
    elevation: 3,
    shadowColor: Colors.backgroundColor1,
    shadowOffset: { height: 1, width: 1 },
    shadowRadius: 2,
    shadowOpacity: 0.3,
    paddingBottom: moderateScale(3),
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    height: moderateScale(45),
    paddingHorizontal: moderateScale(10),
    width: wp(44),
    paddingTop: moderateScale(10),
    borderTopLeftRadius: scale(8),
    borderTopRightRadius: scale(8),
  },
  headerText: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.white,
    fontWeight: "700",
    lineHeight: moderateScale(15),
    textTransform: "uppercase",
  },
  mainView: {
    width: wp(44),
    borderTopRightRadius: moderateScale(10),
    borderTopLeftRadius: moderateScale(10),
    borderRadius: moderateScale(10),
    marginTop: moderateScale(-10),
    backgroundColor: Colors.white,
  },
  imageView: {
    borderWidth: scale(1),
    borderRadius: scale(5),
    borderColor: "rgba(0, 0, 0, 0.10)",
    width: "90%",
    alignItems: "center",
    justifyContent: "center",
    margin: moderateScale(8),
    padding: moderateScale(10),
    paddingBottom: moderateScale(35),
  },
  warrantyTile: {
    flexDirection: "row",
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    borderTopLeftRadius: scale(8),
    borderBottomLeftRadius: scale(8),
    paddingVertical: moderateScale(2),
    paddingHorizontal: moderateScale(8),
    bottom: moderateScale(8),
    left: moderateScale(-8),
  },
  stockTile: {
    flexDirection: "row",
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    borderTopLeftRadius: scale(8),
    borderBottomLeftRadius: scale(8),
    paddingVertical: moderateScale(2),
    paddingHorizontal: moderateScale(8),
    bottom: moderateScale(8),
    right: moderateScale(-8),
  },
  stockText: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(6),
    color: Colors.white,
    fontWeight: "500",
    lineHeight: moderateScale(15),
    backgroundColor: Colors.backgroundColor1,
    paddingHorizontal: moderateScale(5),
  },
  yearText: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(6),
    color: Colors.white,
    fontWeight: "500",
    lineHeight: moderateScale(15),
    backgroundColor: Colors.primaryColor,
    paddingHorizontal: moderateScale(5),
    textTransform: "uppercase",
  },
  warrantyText: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(6),
    color: Colors.textColor7,
    fontWeight: "500",
    lineHeight: moderateScale(15),
    backgroundColor: Colors.backgroundColor3,
    paddingHorizontal: moderateScale(5),
  },

  addCartText: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(9),
    color: Colors.white,
    paddingHorizontal: moderateScale(3),
  },
  notAvailableView: {
    height: moderateScale(28),
    alignItems: "center",
    justifyContent: "center",
    marginTop: moderateScale(15),
    marginBottom: moderateScale(8),
  },
  notAvailableText: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(10),
    color: Colors.primaryColor,
    paddingHorizontal: moderateScale(5),
  },
  countryTile: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: moderateScale(3),
    paddingHorizontal: moderateScale(3),
    top: moderateScale(0),
    left: 0,
  },
  offerTile: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    width: moderateScale(26),
    height: moderateScale(26),
    backgroundColor: Colors.primaryColor2,
    borderRadius: moderateScale(13),
    right: moderateScale(5),
    top: moderateScale(5),
  },
  offText: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(8),
    color: Colors.white,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: moderateScale(8),
  },
  offText1: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(6),
    color: Colors.white,
    fontWeight: "500",
    textAlign: "center",
  },
  serviceIcon: { height: moderateScale(75), width: moderateScale(70) },
  countryIcon: { height: moderateScale(28), width: moderateScale(20) },
  downIcon: { height: moderateScale(16), width: moderateScale(16) },
  descriptionTile: {
    paddingHorizontal: moderateScale(8),
    width: wp(44),
  },
  brandTile: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  brand: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    width: "100%",
    marginBottom: moderateScale(5),
  },
  brandIcon: { height: moderateScale(11), width: moderateScale(73) },
  brandText: {
    fontFamily: Fonts.HelveticaNeueLTArabic_Bold,
    fontSize: RFValue(14),
    color: Colors.textColor6,
  },
  descriptionText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(9),
    color: Colors.textColor7,
    fontWeight: "500",
    lineHeight: moderateScale(15),
  },
  subText: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(8),
    color: Colors.textColor7,
    fontWeight: "500",
    lineHeight: moderateScale(15),
  },
  offerText1: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(8),
    color: Colors.primaryColor,
    lineHeight: moderateScale(15),
    marginTop: moderateScale(8),
  },
  descText1: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(9),
    color: Colors.textColor7,
    fontWeight: "500",
    lineHeight: moderateScale(15),
    marginHorizontal: moderateScale(3),
    textDecorationLine: "line-through",
  },
  offerText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(11),
    color: Colors.textColor7,
    fontWeight: "700",
    lineHeight: moderateScale(15),
  },
  descriptionView: {
    flexDirection: "row",
    alignItems: "center",
  },
  offTile: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: Colors.backgroundColor1,
    paddingHorizontal: moderateScale(2),
    marginLeft: moderateScale(5),
  },

  cartTile: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: moderateScale(15),
    marginBottom: moderateScale(8),
    width: wp(39.5),
    alignSelf: "center",
  },
  cartText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(9),
    color: Colors.textColor7,
    fontWeight: "500",
  },
  btn: {
    height: moderateScale(28),
    paddingHorizontal: moderateScale(4),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.primaryColor,
    borderColor: Colors.borderLight,
    borderRadius: moderateScale(8),
    width: wp(20.5),
  },

  cart: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.backgroundColor3,
    borderRadius: moderateScale(15),
    paddingHorizontal: moderateScale(6),
    height: moderateScale(28),
    width: wp(18),
  },
  cartIcon1: {
    width: moderateScale(20),
    height: moderateScale(20),
    marginRight: moderateScale(5),
  },
  cartIcon2: {
    width: moderateScale(16),
    height: moderateScale(16),
    marginLeft: moderateScale(5),
  },
  indicatorStyle: {
    width: "100%",
    justifyContent: "center",
  },
});

export default ServiceSearchCard;
