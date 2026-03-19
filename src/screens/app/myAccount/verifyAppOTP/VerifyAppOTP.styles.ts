import { StyleSheet, I18nManager } from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { Fonts, Colors } from "../../../../constants";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../../constants/Dimentions";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: "center",
  },
  titleView: {
    marginTop: moderateScale(26),
    width: wp(90),
  },
  title: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(16),
    color: Colors.textColor4,
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
  },
  subTitle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(16),
    color: Colors.textColor4,
    marginTop: moderateScale(5),
    width: wp(70),
    fontWeight: "400",
    lineHeight: moderateScale(21),
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
  },
  otpTitle: {
    alignItems: "center",
    textAlign: "center",
    width: wp(80),
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(15),
    color: Colors.textColor4,
    marginBottom: moderateScale(15),
  },
  otpVerifyView: { alignItems: "center" },
  codeContainer: {
    marginTop: moderateScale(17),
    width: wp(90),
  },
  cell: {
    width: moderateScale(49),
    height: moderateScale(56),
    borderRadius: scale(10),
    backgroundColor: Colors.white,
  },
  tile: {
    width: moderateScale(49),
    height: moderateScale(56),
    lineHeight: moderateScale(55),
    fontSize: RFValue(14),
    fontFamily: Fonts.Montserrat_Regular,
    textAlign: "center",
  },
  focusTile: { borderColor: "#000" },
  resendView: {
    marginTop: moderateScale(10),
    width: wp(90),
  },
  resendTitle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.textColor4,
    fontWeight: "400",
    lineHeight: moderateScale(21),
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
  },
  resendOtp: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.textColor5,
    fontWeight: "700",
    lineHeight: moderateScale(21),
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
  },
  resendOtp1: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.textColor3,
    fontWeight: "700",
    lineHeight: moderateScale(21),
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
  },
  subResend: {
    flexDirection: "row",
  },
  bottom: {
    position: "absolute",
    bottom: 50,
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

export default styles;
