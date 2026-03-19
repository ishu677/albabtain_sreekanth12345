import React from "react";
import { StyleSheet, View } from "react-native";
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

const ServiceCard = (props: any) => {
  const { item,img } = props;
console.log('item===>',item);

  const { t } = useTranslation();
  return (
    <View style={styles.main}>
      <View style={styles.imageTile}>
        <ProgressImage
          source={{ uri: img }}
          style={styles.productImage}
          resizeMode="contain"
        />
      </View>
      <View style={styles.descView}>
        <View style={styles.titleView}>
          <TextView style={styles.title}>
            {`${t("bk_order_id")} ${
              item.sub_order_id ? item.sub_order_id : ""
            }`}
          </TextView>

          <TextView style={styles.subTitle1}>
            {`KWD ${
              item && item.price ? parseFloat(item.price).toFixed(3) : 0.0
            }`}
          </TextView>
        </View>

        <TextView style={styles.subTitle}>{item?.name}</TextView>
        {/* <TextView style={styles.subTitle}>
          {item && item.fld_order_qty ? item.fld_order_qty : ""}
        </TextView> */}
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
  subTitle: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(12),
    color: Colors.textColor3,
  },
  subTitle1: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(12),
    color: Colors.textColor3,
  },
});

export default ServiceCard;
