// src/components/Product.js
import React from "react";
import {
  StyleSheet,
  TouchableOpacity,
  Image,
  View,
  ImageBackground,
  Text,
  Dimensions,
} from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import { useTranslation } from "react-i18next";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../../constants/Dimentions";
// import dummy from "../../../assets/icons/dummyUser.png";
import { moderateScale, scale } from "react-native-size-matters";
import { Images, Colors, Fonts } from "../../../../constants";

const AddMedia = (props: any) => {
  const { TakePhoto, RecordVideo, SelectImages } = props;
  const { t } = useTranslation();

  return (
    <View style={styles.bottomSheetMainView}>
      <View style={styles.btnMainView}>
        <TouchableOpacity
          onPress={() => {
            TakePhoto();
          }}
          style={styles.btnView}
        >
          <Image source={Images.camera} style={styles.camera_ic} />
        </TouchableOpacity>
        <View>
          <Text style={styles.editText}>{t("camera")}</Text>
        </View>
      </View>
      <View style={styles.btnMainView}>
        <TouchableOpacity onPress={() => SelectImages()} style={styles.btnView}>
          <Image source={Images.gallery} style={styles.camera_ic} />
        </TouchableOpacity>
        <View>
          <Text style={styles.editText}>{t("gallery")}</Text>
        </View>
      </View>
    </View>
  );
};
export default AddMedia;

const styles = StyleSheet.create({
  bottomSheetMainView: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: wp(0),
  },
  btnMainView: {
    justifyContent: "center",
    alignItems: "center",
    margin: moderateScale(20),
  },
  btnView: {
    width: moderateScale(45),
    height: moderateScale(45),
    borderRadius: moderateScale(50),
    backgroundColor: Colors.textColor2,
    justifyContent: "center",
    alignItems: "center",
  },
  editText: {
    color: Colors.textColor2,
    fontSize: RFValue(13),
    top: moderateScale(4),
    fontFamily: Fonts.Montserrat_Regular,
    width: wp(19),
    height: hp(6),
    textAlign: "center",
  },
  camera_ic: {
    height: moderateScale(20),
    width: moderateScale(20),
    tintColor: Colors.white,
    alignSelf: "center",
  },
});
