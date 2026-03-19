import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ImageBackground,
} from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { useTranslation } from "react-i18next";
import { Fonts, Colors } from "../../../../constants";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../../constants/Dimentions";
import { ProgressImage, TextView } from "../../../../components";
import { Images } from "../../../../constants";

const ProductCard = (props: any) => {
  const { item, img, index } = props;
  const { t } = useTranslation();

  return (
    <View style={styles.main}>
      <View style={styles.imageTile}>
        <ProgressImage
          source={{ uri: item?.default_image }}
          style={styles.productImage}
          resizeMode="contain"
        />
      </View>
      <View style={styles.descView}>
        {/* <TextView style={styles.title}>{item?.name}</TextView> */}
        <View style={styles.titleView}>
          <TextView style={styles.title}>
            {`${t("Item")} ${index + 1}`}
          </TextView>
        </View>

        <TextView style={styles.subTitleName}>{`${item.name}`}</TextView>

        <View style={styles.tileBillDetail}>
          <View style={{ flexDirection: 'row', }}>
            <TextView style={styles.billText}>{`KWD `}</TextView>
            {item.spcl_price == item.price ? null :
              <View style={styles.billView}>
                <TextView style={[styles.billText, { textDecorationLine: 'line-through' }]}>{`${item && item.price ? parseFloat(item.price).toFixed(3) : 0.0}`}</TextView>
              </View>
            }
            <View style={styles.billView}>
              <TextView style={styles.billText}>{` ${item && item.spcl_price ? parseFloat(item.spcl_price).toFixed(3) : 0.0}`}</TextView>
            </View>
          </View>
          <View style={styles.billView}>
            <TextView style={styles.subTitle1}>{`${t("rb_qty")} ${item.fld_order_qty}`}</TextView>
            <TextView style={styles.billText}>{`KWD ${item && item.subPrice ? parseFloat(item.subPrice).toFixed(3) : 0.0}`}</TextView>
          </View>


        </View>
        {item && item.gift_name ? (
          <TextView style={styles.subTitle}>
            {`${t("gift")} ${item.gift_name}`}
          </TextView>
        ) : null}
        {/* <TextView style={styles.subTitle}>{`${item.sku}`}</TextView> */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: moderateScale(14),
    width: wp(90),
  },
  imageTile: {
    backgroundColor: Colors.white,
    padding: moderateScale(5),
    borderRadius: scale(5),
  },
  productImage: {
    width: moderateScale(33),
    height: moderateScale(33),
  },
  descView: {
    // marginLeft: moderateScale(10),
    width: wp(75),
  },
  titleView: { flexDirection: "row", justifyContent: "space-between" },
  title: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(12),
    color: Colors.textColor3,
  },
  subTitleName: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(12),
    color: Colors.textColor3,
  },
  subTitle: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(12),
    color: Colors.primaryColor,
    textAlign: "right",
  },
  subTitle1: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(12),
    color: Colors.textColor3,
  },
  tileBillDetail: {
    borderRadius: scale(10),
    // marginTop: moderateScale(11),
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
});

export default ProductCard;
