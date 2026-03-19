import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ScrollView,
  Platform,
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

const ProfileUtil = (props: any) => {
  const { t } = useTranslation();
  const { onPressContactUs, onPressAddressBook, onPressWallet, onPressRefer } =
    props;
  return (
    <View style={styles.main}>
      <View
        style={[
          styles.utilContainer,
          {
            borderTopLeftRadius: moderateScale(10),
            borderTopRightRadius: moderateScale(10),
          },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.utilTile,
            {
              borderBottomWidth: moderateScale(1),
              borderRightWidth: scale(1),
            },
          ]}
          onPress={() => onPressAddressBook && onPressAddressBook?.()}
        >
          <Image
            source={Images.address_book}
            style={styles.utilIcon}
            resizeMode="contain"
          />
          <TextView style={styles.utilText}>{t("pr_address_book")}</TextView>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.utilTile, { borderBottomWidth: scale(1) }]}
          onPress={() => onPressWallet && onPressWallet?.()}
        >
          <Image
            source={Images.wallet}
            style={styles.utilIcon}
            resizeMode="contain"
          />
          <TextView style={styles.utilText}>{t("pr_my_wallet")}</TextView>
        </TouchableOpacity>
      </View>
      <View
        style={[
          styles.utilContainer,
          {
            borderBottomLeftRadius: moderateScale(10),
            borderBottomRightRadius: moderateScale(10),
          },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.utilTile,
            {
              borderRightWidth: scale(1),
            },
          ]}
          onPress={() => onPressContactUs && onPressContactUs?.()}
        >
          <Image
            source={Images.contact_us}
            style={styles.utilIcon}
            resizeMode="contain"
          />
          <TextView style={styles.utilText}>{t("pr_contact_us")}</TextView>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.utilTile}
          onPress={() => onPressRefer && onPressRefer?.()}
        >
          <Image
            source={Images.share_icon}
            style={styles.utilIcon}
            resizeMode="contain"
          />
          <TextView style={styles.utilText}>{t("pr_refer_earn")}</TextView>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    position: "absolute",
    alignSelf: "center",
    top: Platform.OS == "android" ? hp(21) : hp(20),
    backgroundColor: Colors.white,
    borderRadius: moderateScale(10),
    width: wp(90),
    // height: moderateScale(193),
  },
  utilContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  utilTile: {
    alignItems: "center",
    justifyContent: "center",
    width: wp(45),
    height: moderateScale(85),
    borderColor: Colors.borderColor4,
  },
  utilIcon: {
    width: moderateScale(26),
    height: moderateScale(26),
    tintColor: Colors.textColor3,
  },
  utilText: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(13),
    color: Colors.textColor3,
    fontWeight: "500",
    lineHeight: moderateScale(28),
  },

  editTile: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  avatarView: {
    height: moderateScale(71),
    width: moderateScale(71),
    borderRadius: moderateScale(40),
    backgroundColor: Colors.white,
  },
  profieDesc: {
    marginLeft: moderateScale(18),
  },
  profieView: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: moderateScale(10),
    marginBottom: hp(9.8),
  },
  profileName: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(16),
    color: Colors.white,
    fontWeight: "600",
    lineHeight: moderateScale(24),
  },
  profileEmail: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.white,
    fontWeight: "500",
    lineHeight: moderateScale(20),
  },
});

export default ProfileUtil;
