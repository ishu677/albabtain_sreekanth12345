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
import { TextView } from "../../../../components";
import { Images } from "../../../../constants";

const SearchUploadCard = (props: any) => {
  const { t } = useTranslation();
  const { subTotal, charges, total, onPress, uri, onPressClose } = props;
  return (
    <View style={styles.main}>
      {uri ? (
        <View>
          <Image source={{ uri: uri }} style={styles.image} />
          <View
            style={{
              backgroundColor: Colors.primaryColor,
              height: moderateScale(30),
              width: moderateScale(30),
              borderRadius: moderateScale(15),
              alignItems: "center",
              justifyContent: "center",
              position: "absolute",
              right: moderateScale(-6),
              top: moderateScale(-6),
            }}
          >
            <TouchableOpacity onPress={() => onPressClose && onPressClose?.()}>
              <Image source={Images.close_icon} style={styles.closeIcon} />
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <>
          <TouchableOpacity
            onPress={() => onPress && onPress?.()}
            style={styles.uploadView}
          >
            <Image
              source={Images.show_icon}
              style={styles.uploadImage}
              resizeMode="contain"
            ></Image>
          </TouchableOpacity>
          <TextView style={styles.titleText}>{t("aa_upload_image")}</TextView>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.white,
    paddingHorizontal: moderateScale(15),
    borderRadius: scale(20),
    marginBottom: moderateScale(20),
    height: hp(20),
    width: wp(90),
    marginHorizontal: moderateScale(20),
  },
  uploadView: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.primaryColor,
    borderRadius: moderateScale(18),
    height: moderateScale(35),
    width: moderateScale(35),
    marginBottom: moderateScale(10),
  },
  uploadImage: {
    height: moderateScale(25),
    width: moderateScale(25),
  },
  titleText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.black,
    lineHeight: moderateScale(20),
  },
  uploadText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.white,

    lineHeight: moderateScale(20),
  },
  image: {
    width: moderateScale(150),
    height: moderateScale(120),
    borderRadius: moderateScale(10),
  },
  closeIcon: {
    width: moderateScale(20),
    height: moderateScale(20),
  },
});

export default SearchUploadCard;
