import { StyleSheet, Platform, I18nManager } from "react-native";
import { Fonts, Colors } from "../../../../constants";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../../constants/Dimentions";

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: "center",
  },

  titleView: {
    marginTop: moderateScale(25),
    width: wp(90),
  },
  title: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(20),
    fontWeight: "600",
    color: Colors.textColor4,
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
  },
  subTitle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(13),
    color: Colors.textColor4,
    marginTop: moderateScale(5),
    lineHeight: moderateScale(21),
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
  },
  mainView: {
    marginTop: moderateScale(30),
  },
  textInput: { width: wp(90), marginBottom: moderateScale(20) },
  bottom: {
    position: "absolute",
    bottom: 50,
  },
  orView: {
    width: wp(90),
    alignItems: "center",
    marginBottom: moderateScale(20),
  },
  orTitle: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(16),
    color: Colors.textColor4,
  },
  phoneView: {
    flexDirection: "row",
    width: wp(90),
    marginBottom: moderateScale(20),
  },
  pickerView: {
    flexDirection: "row",
    width: wp(32),
    justifyContent: "center",
    height: hp(6.5),
    alignItems: "center",
    borderRadius: moderateScale(20),
    backgroundColor: Colors.white,
  },
  phoneText: {
    fontFamily: Fonts.Montserrat_Regular,
    color: Colors.black,
    fontSize: RFValue(14),
  },
  textInput1: {
    fontSize: RFValue(14),
    width: wp(53),
    marginLeft: moderateScale(16),
  },
  logoPhone: {
    height: moderateScale(20),
    width: moderateScale(20),
    marginLeft: moderateScale(10),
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
  error: {
    width: "87%",
    marginLeft: 12,
    bottom: hp(1.5),
    color: Colors.ERROR[600],
    maxWidth: wp(90),
  },
});

export default Styles;
