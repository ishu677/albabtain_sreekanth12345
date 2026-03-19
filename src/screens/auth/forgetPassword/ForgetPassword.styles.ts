import { StyleSheet, Platform, I18nManager } from "react-native";
import { moderateScale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { Fonts, Colors } from "../../../constants";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../constants/Dimentions";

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
    marginTop: moderateScale(20),
  },
  textInput: { width: wp(90), marginBottom: moderateScale(20) },
  textInputContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: moderateScale(16),
    borderWidth: 1,
    borderColor: Colors.NEUTRAL[300],
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  phoneInputContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: moderateScale(16),
    borderWidth: 1,
    borderColor: Colors.NEUTRAL[300],
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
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
    borderRadius: moderateScale(16),
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.NEUTRAL[300],
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
    paddingHorizontal: moderateScale(12),
  },
  phoneText: {
    fontFamily: Fonts.Montserrat_Regular,
    color: Colors.black,
    fontSize: RFValue(14),
  },
  textInput1: {
    fontSize: RFValue(14),
    width: wp(53),
    //marginLeft: moderateScale(16),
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
});

export default Styles;
