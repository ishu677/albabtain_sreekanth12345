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
  contentContainer: { flexGrow: 1 },
  main: {
    flex: 1,
    marginTop: moderateScale(30),
    marginHorizontal: moderateScale(20),
  },
  dropdownTile: {
    flexDirection: I18nManager.isRTL ? "row-reverse" : "row",
    alignItems: "center",
    justifyContent: I18nManager.isRTL ? "flex-end" : "flex-start",
    height: hp(6.5), // Size of input box
    width: "100%",
  },
  icon: { height: moderateScale(20), width: moderateScale(20) },
  textInput: {
    width: wp(90),
    marginBottom: moderateScale(20),
    verticalAlign: "top",
  },
  textInputMultiline: {
    width: wp(90),
    marginBottom: moderateScale(20),
    marginTop: moderateScale(20),
    verticalAlign: "top",
  },
  multiContainer: { paddingTop: 5, paddingLeft: 10 },
  textInputMessage: {
    paddingTop: moderateScale(10),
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
  dropdown: {
    marginBottom: moderateScale(20),
    marginTop: moderateScale(4),
    width: wp(90),
    minHeight: hp(6.5),
  },
  textInputContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: moderateScale(10),
    borderWidth: 1,
    borderColor: "#F0F0F0",
    height: moderateScale(48),
  },
  phoneInputContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: moderateScale(10),
    borderWidth: 1,
    borderColor: "#F0F0F0",
    height: moderateScale(48),
  },
  textOptional: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(10),
    marginLeft: moderateScale(10),
    color: Colors.textColor14,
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
    marginTop: moderateScale(44),
    marginBottom: moderateScale(50),
  },
  btnTxt: {
    color: Colors.white,
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(18),
    textAlign: "center",
    fontWeight: "500",
  },
  headingView: {
    marginTop: moderateScale(19),
    marginHorizontal: moderateScale(20),
  },
  headingText: {
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(16),
    color: Colors.black,
    fontWeight: "500",
  },
  contactUsView: {
    flexDirection: "row",
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(13),
    width: wp(80),
  },
  contactUsMain: {
    marginTop: moderateScale(17),
  },
  contactText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.textColor7,
    fontWeight: "500",
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
  },
  contactIcon: {
    height: moderateScale(20),
    width: moderateScale(20),
    marginRight: moderateScale(10),
  },

  dropdownContainer: {
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
  },
  checkboxItem: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: "#333",
    marginLeft: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxMark: {
    width: 14,
    height: 14,
    backgroundColor: "#333",
  },
});

export default Styles;
