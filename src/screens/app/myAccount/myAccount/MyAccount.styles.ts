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
  },
  contentContainer: { alignItems: "center" },
  main: {
    flex: 1,
    marginTop: moderateScale(30),
    marginHorizontal: moderateScale(20),
  },
  profileMain: {
    alignItems: "center",
    justifyContent: "center",
  },
  profileView: {
    height: moderateScale(160),
    width: moderateScale(160),
    borderRadius: scale(80),
    borderWidth: moderateScale(4),
    marginTop: moderateScale(28),
    borderColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  profileImage: {
    height: moderateScale(155),
    width: moderateScale(155),
    borderRadius: scale(80),
    overflow: "hidden",
    resizeMode: "contain",
  },
  uploadView: {
    position: "absolute",
    height: moderateScale(40),
    width: moderateScale(40),
    borderRadius: scale(20),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.textColor2,
    bottom: moderateScale(2),
    right: moderateScale(0),
  },
  uploadImage: {
    height: moderateScale(30),
    width: moderateScale(30),
  },
  headingView: {
    marginTop: moderateScale(19),
  },
  headingText: {
    textAlign: "left",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(16),
    color: Colors.black,
    fontWeight: "500",
    left: 3
  },
  dropdownTile: {
    flexDirection: I18nManager.isRTL ? "row-reverse" : "row",
    alignItems: "center",
    justifyContent: I18nManager.isRTL ? "flex-end" : "flex-start",
    height: hp(6.5), // Size of input box
    width: "100%",
  },
  icon: { height: moderateScale(20), width: moderateScale(20) },
  textInput: { width: wp(90), marginBottom: moderateScale(20) },
  textInputContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: moderateScale(10),
    borderWidth: 1,
    borderColor: "#F0F0F0",
    height: moderateScale(48),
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
    borderRadius: moderateScale(10),
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },
  phoneInputContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: moderateScale(10),
    borderWidth: 1,
    borderColor: "#F0F0F0",
    height: moderateScale(48),
  },
  phoneText: {
    fontFamily: Fonts.Montserrat_Regular,
    color: Colors.black,
    fontSize: RFValue(14),
  },
  textInput1: {
    fontSize: RFValue(14),
    width: wp(55),
    marginLeft: moderateScale(10),
  },
  dropdown: {
    marginBottom: moderateScale(20),
    width: wp(90),
    minHeight: hp(6.5),

  },
  textStyle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    marginLeft: moderateScale(10),

  },

  logoPhone: {
    height: moderateScale(20),
    width: moderateScale(20),
    marginLeft: moderateScale(10),
  },
  picker: {
    marginBottom: hp(2),
    width: wp(90),
  },
  dropdownStyle: {
    backgroundColor: Colors.backgroundColor,
    borderWidth: 1,
    borderColor: Colors.backgroundColor,
    borderRadius: moderateScale(15),
  },
  textOptional: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(10),
    marginLeft: moderateScale(10),
    color: Colors.textColor14,
  },
  error: {
    width: "87%",
    marginLeft: 12,
    bottom: hp(1.5),
    color: Colors.ERROR[600],
    maxWidth: wp(90),
  },
  gendertList: {
    alignItems: "center",
    marginTop: moderateScale(7),
  },
  btn: {
    width: wp(90),
    alignSelf: "center",
    backgroundColor: Colors.primaryColor,
    borderColor: Colors.borderLight,
    borderRadius: moderateScale(20),
    marginTop: moderateScale(36),
    marginBottom: moderateScale(50),
  },
  btnTxt: {
    color: Colors.white,
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(18),
    textAlign: "center",
    fontWeight: "500",
  },
  bottomSheetContainer: {
    justifyContent: "center",
    alignItems: "center",
    borderTopLeftRadius: moderateScale(12),
    borderTopRightRadius: moderateScale(12),
  },
  draggableIconStyle: {
    width: wp(20),
    backgroundColor: Colors.primaryColor,
    height: moderateScale(2),
    top: hp(1),
    marginBottom: hp(2),
  },
});

export default Styles;
