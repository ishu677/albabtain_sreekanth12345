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

const ServiceCart = (props: any) => {
  const { item, onServiceDeleteAction, selectedItem, loading, actionType } =
    props;
  const { t } = useTranslation();

  return (
    <View style={styles.main}>
      <View style={styles.tile}>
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
          <TextView style={styles.subTitle2}>{`KWD ${
            item && item.price ? parseFloat(item.price).toFixed(3) : 0.0
          }`}</TextView>
        </View>
        <View style={styles.rightTile}>
          {loading &&
          selectedItem == item?.service_id &&
          actionType == "del_service" ? (
            <View style={styles.indicatorStyleD}>
              <ActivityIndicator color={Colors.primaryColor} />
            </View>
          ) : (
            <TouchableOpacity
              onPress={() =>
                onServiceDeleteAction && onServiceDeleteAction?.(item)
              }
              style={styles.deleteIcon}
            >
              <Image
                source={Images.delete_icon}
                style={styles.deleteIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          )}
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

  cart: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.white,
    borderRadius: moderateScale(15),
    paddingHorizontal: moderateScale(8),
    paddingVertical: moderateScale(3),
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
    marginRight: moderateScale(7),
  },
  line: {
    height: 1,
    backgroundColor: Colors.borderColor3,
    marginVertical: moderateScale(20),
  },
  indicatorStyleD: {
    width: moderateScale(20),
    height: moderateScale(20),
    justifyContent: "center",
    marginRight: moderateScale(5),
  },
});

export default ServiceCart;
