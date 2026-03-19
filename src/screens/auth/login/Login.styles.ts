import { StyleSheet, Platform } from "react-native";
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
  },
  contentContainer: {
    alignItems: "center",
    paddingBottom: moderateScale(20),
  },
  imageView: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: moderateScale(120),
  },
  logo: {
    height: moderateScale(53),
    width: moderateScale(192),
    resizeMode: "contain",
  },

  titleView: {
    flexDirection: "column",
    alignItems: "center",
    marginTop: moderateScale(19),
  },
  title: {
    textAlign: "left",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(24),
    color: Colors.black,
    fontWeight: "600",
  },
  textInput: { width: wp(90), marginBottom: moderateScale(28) },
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
  loginView: {
    marginHorizontal: moderateScale(20),
    marginBottom: moderateScale(20),
    marginTop: moderateScale(28),
  },
  inputTile: { marginTop: moderateScale(20), width: wp(90) },
  rememberMain: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: moderateScale(16),
    marginBottom: moderateScale(8),
    alignItems: "center",
  },
  rememberView: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  checkbox: {
    backgroundColor: Colors.white,
    width: moderateScale(24),
    height: moderateScale(24),
    borderWidth: 2,
    borderColor: Colors.black,
    borderRadius: moderateScale(4),
  },
  rememberText: {
    marginLeft: moderateScale(10),
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    fontWeight: "500",
    color: Colors.textColor3,
  },
  fingerImage: {
    height: moderateScale(48),
    width: moderateScale(48),
    resizeMode: "contain",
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
  bottomView: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: moderateScale(24),
  },
  forgetText: {
    color: Colors.textColor3,
    fontSize: RFValue(14),
    fontFamily: Fonts.Montserrat_Regular,
    fontWeight: "500",
  },
  accountView: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: moderateScale(31),
  },
  dontText: {
    color: Colors.textColor3,
    fontSize: RFValue(16),
    fontFamily: Fonts.Montserrat_Regular,
    fontWeight: "500",
  },
  registerText: {
    color: Colors.primaryColor,
    fontSize: RFValue(16),
    fontFamily: Fonts.Montserrat_Regular,
    fontWeight: "500",
  },
  phoneView: {
    flexDirection: "row",
    width: wp(90),
    marginBottom: moderateScale(28),
    alignItems: "center",
  },
  pickerView: {
    flexDirection: "row",
    width: wp(32),
    justifyContent: "space-between",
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
    fontWeight: "500",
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
  lngView: {
    position: 'absolute',
    alignSelf: 'flex-end',
    paddingHorizontal: moderateScale(10),
    marginTop: moderateScale(30),
    right: 10,
    flexDirection: 'row',
    alignItems: 'center'
  }
});

export default Styles;
