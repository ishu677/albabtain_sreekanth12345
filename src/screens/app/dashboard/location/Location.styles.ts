import { StyleSheet, Platform, I18nManager } from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { Fonts, Colors } from "../../../../constants";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../../constants/Dimentions";
import { RFValue } from "react-native-responsive-fontsize";

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  textView: {
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(30),
  },
  textContainer: {
    alignItems: "center",
    flexDirection: "row",
    // flexDirection: I18nManager.isRTL ? "row-reverse" : "row",
    // justifyContent: I18nManager.isRTL ? "flex-end" : "flex-start",
    width: wp(90),
    height: moderateScale(50),
    backgroundColor: Colors.white,
    borderRadius: moderateScale(20),
    paddingHorizontal: moderateScale(15),
  },
  textInputStyle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: moderateScale(14),
    width: wp(70),
    backgroundColor: Colors.white,
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
    textAlign: I18nManager.isRTL ? "right" : "left",
    marginRight: moderateScale(20),
  },
  rightView: {
    alignItems: "center",
    justifyContent: "center",
    width: moderateScale(30),
    height: moderateScale(30),
  },
  rightIcon: {
    padding: moderateScale(10),
    width: moderateScale(18),
    height: moderateScale(18),
  },
  suggestion: {
    position: "absolute",
    height: "auto",
    width: wp(90),
    backgroundColor: Colors.white,
    borderLeftWidth: 0.5,
    borderRightWidth: 0.5,
    borderBottomWidth: 0.5,
    borderBottomLeftRadius: scale(8),
    borderBottomRightRadius: scale(8),
    top: hp(8),
    borderColor: "grey",
  },
  bottom: {
    position: "absolute",
    bottom: moderateScale(50),
    marginHorizontal: moderateScale(20),
  },
  btn: {
    width: wp(90),
    alignSelf: "center",
    backgroundColor: Colors.primaryColor,
    borderColor: Colors.borderLight,
    borderRadius: moderateScale(20),
    marginTop: moderateScale(22),
  },
  btnTxt: {
    color: Colors.white,
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(18),
    textAlign: "center",
    fontWeight: "500",
  },
});

export default Styles;
