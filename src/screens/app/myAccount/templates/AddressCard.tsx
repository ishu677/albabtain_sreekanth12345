import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  I18nManager,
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

const AddressCard = (props: any) => {
  const { item, onPressEdit, onPressDelete, loading, selectedItem } = props;
  const { t } = useTranslation();
  return (
    <View style={styles.main}>
      <View style={styles.headingTile}>
        <View style={styles.address}>
          <TextView style={styles.title}>
            {item && item.address_type && item.address_type == 1
              ? t("home")
              : item && item.address_type && item.address_type == 2
              ? t("office")
              : t("chalet")}{" "}
          </TextView>
          {item?.address_default == 1 ? (
            <View style={styles.default}>
              <TextView style={styles.addressText}>{t("rb_default")} </TextView>
            </View>
          ) : null}
        </View>

        <View style={styles.editView}>
          <TouchableOpacity onPress={() => onPressEdit && onPressEdit?.(item)}>
            <Image
              source={Images?.edit}
              style={styles.icon}
              resizeMode="contain"
            />
          </TouchableOpacity>

          {selectedItem && selectedItem.id == item.id && loading ? (
            <View style={styles.icon}>
              <ActivityIndicator size="small" color={Colors.primaryColor} />
            </View>
          ) : (
            <TouchableOpacity
              onPress={() => onPressDelete && onPressDelete?.(item)}
            >
              <Image
                source={Images?.delete_icon}
                style={styles.icon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
      <View style={styles.addressDescTile}>
        <View style={styles.descView}>
          <TextView style={styles.subTitle1}>
            {item.mobile_number ? item?.country_code + item?.mobile_number : ""}
          </TextView>
          <TextView style={styles.subTitle1}>{item?.block}</TextView>
          {/* <TextView style={styles.subTitle1}>
            {t("rb_address_type")}{" "}
            {item && item.address_type && item.address_type == 1
              ? t("home")
              : item && item.address_type && item.address_type == 2
              ? t("office")
              : t("chalet")}
          </TextView> */}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    marginHorizontal: moderateScale(20),
  },
  headingTile: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: moderateScale(25),
  },
  editView: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  address: {
    flexDirection: "row",
    alignItems: "center",
  },
  addressText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(10),
    color: Colors.white,
    fontWeight: "500",
    textTransform: "uppercase",
    paddingHorizontal: moderateScale(4),
    paddingVertical: moderateScale(1),
    textAlign: "center",
  },

  default: {
    borderRadius: moderateScale(3),
    backgroundColor: Colors.primaryColor,
  },

  icon: {
    width: moderateScale(20),
    height: moderateScale(20),
    marginLeft: moderateScale(15),
  },
  addressDescTile: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: moderateScale(12),
  },
  descView: {
    width: wp(70),
  },

  title: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.textColor6,
    fontWeight: "700",
    textTransform: "capitalize",
  },
  subTitle1: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(10),
    color: Colors.textColor7,
    fontWeight: "500",
    lineHeight: scale(15),
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
  },
});

export default AddressCard;
