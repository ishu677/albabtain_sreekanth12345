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
import { ProgressImage, TextView } from "../../../../components";
import { Images } from "../../../../constants";
import ProfileUtil from "./ProfileUtil";

const ProfileCard = (props: any) => {
  const { t } = useTranslation();
  const {
    onPressEdit,
    onPressContactUs,
    onPressAddressBook,
    onPressWallet,
    onPressRefer,
    userData,
  } = props;

  return (
    <>
      <View style={styles.main}>
        <View style={styles.editTile}>
          <TextView style={styles.profileText}>{t("pr_profile")}</TextView>
          <TouchableOpacity onPress={() => onPressEdit && onPressEdit?.()}>
            <Image
              source={Images.edit}
              style={styles.editIcon}
              resizeMode="contain"
              tintColor="#FFFFFF"
            />
          </TouchableOpacity>
        </View>
        <View style={styles.profieView}>
          {userData && userData.profile_image ? (
            <ProgressImage
              source={{ uri: userData?.profile_image }}
              style={styles.avatarView}
            />
          ) : (
            <View style={styles.avatarView} />
          )}

          <View style={styles.profieDesc}>
            <TextView style={styles.profileName}>
              {(userData?.title ?? "") + " " + (userData?.name ?? "")}
            </TextView>
            <TextView style={styles.profileEmail}>{userData?.email}</TextView>
          </View>
        </View>
        <ProfileUtil
          onPressContactUs={onPressContactUs}
          onPressAddressBook={onPressAddressBook}
          onPressWallet={onPressWallet}
          onPressRefer={onPressRefer}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  main: {
    backgroundColor: Colors.primaryColor,
    padding: 20,
    width: wp(100),
  },
  editTile: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  editIcon: { width: moderateScale(28), height: moderateScale(28) },
  profileText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(18),
    color: Colors.white,
    fontWeight: "500",
    lineHeight: moderateScale(28),
  },
  avatarView: {
    height: moderateScale(71),
    width: moderateScale(71),
    borderRadius: moderateScale(40),
    backgroundColor: Colors.white,
    overflow: "hidden",
  },
  profieDesc: {
    marginLeft: moderateScale(18),
  },
  profieView: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: moderateScale(10),
    marginBottom: hp(8.5),
  },
  profileName: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(16),
    color: Colors.white,
    fontWeight: "600",
    lineHeight: moderateScale(24),
    textTransform: "capitalize",
  },
  profileEmail: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.white,
    fontWeight: "500",
    lineHeight: moderateScale(20),
  },
});

export default ProfileCard;
