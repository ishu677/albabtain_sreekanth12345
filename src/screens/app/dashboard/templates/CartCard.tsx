import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  ActivityIndicator,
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

const CartCard = (props: any) => {
  const {
    item,
    onAddAction,
    onSubtractAction,
    onItemDeleteAction,
    selectedItem,
    loading,
    actionType,
  } = props;
  const { t } = useTranslation();
  console.log('response==>',item);
  return (
    <View style={styles.main}>
      <View style={styles.tile}>
        <View style={styles.imageTile}>
          <View style={styles.cartImageView}>
            {item.default_image ? (
              <Image
                source={{ uri: item?.default_image }}
                style={styles.cartImage}
                resizeMode="contain"
              />
            ) : null}
          </View>
        </View>
        <View style={styles.descView}>
          <TextView style={styles.title}>{item?.name}</TextView>
          <TextView style={styles.subTitle1}>{item?.sku}</TextView>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <TextView style={styles.subTitle2}>KWD</TextView>
            {item && item.mrp_price && item.mrp_price > 0 ? (
              <TextView style={styles.descText1}>
                {parseFloat(item.mrp_price).toFixed(3)}
              </TextView>
            ) : null}
            <TextView style={styles.subTitle2}>{`${
              item && item.price ? parseFloat(item.price).toFixed(3) : 0.0
            }`}</TextView>
          </View>
          {item.offer_qty &&
            item.offer_qty > 0 &&
            item.offer_percent &&
            item.offer_percent > 0 ? (
            <TextView
              style={styles.offerText1}
            >{`Buy ${item.offer_qty} and get offer ${item.offer_percent}% off`}</TextView>
          ) : null}
        </View>
        <View style={styles.rightTile}>
          {loading &&
          selectedItem == item?.id &&
          actionType == "del_product" ? (
            <View style={styles.indicatorStyleD}>
              <ActivityIndicator color={Colors.primaryColor} />
            </View>
          ) : (
            <TouchableOpacity
              onPress={() => onItemDeleteAction && onItemDeleteAction?.(item)}
              style={styles.deleteIcon}
            >
              <Image
                source={Images.delete_icon}
                style={styles.deleteIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          )}

          <View style={styles.cart}>
            {loading && selectedItem == item?.id && actionType == "dec" ? (
              <View style={styles.indicatorStyleL}>
                <ActivityIndicator color={Colors.primaryColor} />
              </View>
            ) : (
              <TouchableOpacity
                onPress={() => onSubtractAction && onSubtractAction?.(item)}
              >
                <Image
                  source={Images.minus_icon}
                  style={styles.cartIcon1}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            )}
            <TextView style={styles.subTitle1}>{item?.cart_qty}</TextView>
            {loading && selectedItem == item?.id && actionType == "inc" ? (
              <View style={styles.indicatorStyleR}>
                <ActivityIndicator color={Colors.primaryColor} />
              </View>
            ) : (
              <TouchableOpacity
                onPress={() => onAddAction && onAddAction?.(item)}
              >
                <Image
                  source={Images.add_icon}
                  style={styles.cartIcon2}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            )}
          </View>
          
        </View>
        
      </View>
      
      <View style={styles.line} />
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    marginHorizontal: moderateScale(20),
  },
  cartImage: {
    width: moderateScale(36),
    height: moderateScale(38),
  },

  cartImageView: {
    width: moderateScale(52),
    height: moderateScale(50),
    backgroundColor: Colors.backgroundColor8,
    alignItems: "center",
    justifyContent: "center",
  },

  imageTile: {
    backgroundColor: Colors.white,
    borderRadius: scale(5),
    padding: moderateScale(8),
  },
  descView: {
    marginLeft: moderateScale(10),
    width: wp(48),
  },
  rightTile: {
    alignItems: "flex-end",
    width: wp(22),
  },
  tile: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: wp(90),
  },
  title: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(12),
    color: Colors.textColor3,
  },
  subTitle1: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(10),
    color: Colors.textColor3,
  },
  subTitle2: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(12),
    color: Colors.textColor3,
  },
  descText1: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(12),
    color: Colors.textColor10,
    marginHorizontal: moderateScale(3),
    textDecorationLine: "line-through",
  },
  cart: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.white,
    borderRadius: moderateScale(15),
    paddingHorizontal: moderateScale(8),
    paddingVertical: moderateScale(5),
    marginTop: moderateScale(20),
  },
  cartIcon1: {
    width: moderateScale(16),
    height: moderateScale(16),
    marginRight: moderateScale(5),
  },
  cartIcon2: {
    width: moderateScale(16),
    height: moderateScale(16),
    marginLeft: moderateScale(5),
  },
  deleteIcon: {
    width: moderateScale(20),
    height: moderateScale(20),
    marginRight: moderateScale(4),
  },
  line: {
    height: 1,
    backgroundColor: Colors.borderColor3,
    marginVertical: moderateScale(20),
  },
  indicatorStyleR: {
    width: moderateScale(16),
    height: moderateScale(16),
    marginLeft: moderateScale(5),
    justifyContent: "center",
  },
  indicatorStyleL: {
    width: moderateScale(16),
    height: moderateScale(16),
    marginRight: moderateScale(5),
    justifyContent: "center",
  },
  indicatorStyleD: {
    width: moderateScale(20),
    height: moderateScale(20),
    justifyContent: "center",
  },
  offerText1: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(8),
    color: Colors.primaryColor,
    lineHeight: moderateScale(15),
    marginTop: moderateScale(8),
  },
});

export default CartCard;
