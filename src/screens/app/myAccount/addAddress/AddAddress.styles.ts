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
  contentContainer: { alignItems: "center", flexGrow: 1 },
  main: {
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(35),
  },
  textInput: {
    width: wp(90),
    marginHorizontal: moderateScale(2),
    marginBottom: moderateScale(20),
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

  logoPhone: {
    height: moderateScale(20),
    width: moderateScale(20),
    marginLeft: moderateScale(10),
  },
  picker: {
    marginBottom: hp(2),
    width: wp(90),
  },
  textInput1: {
    fontSize: RFValue(14),
    width: wp(53),
    marginLeft: moderateScale(16),
  },
  error: {
    width: "87%",
    marginLeft: 12,
    bottom: hp(1.5),
    color: Colors.ERROR[600],
    maxWidth: wp(90),
  },

  dropdown: {
    width: wp(90),
    minHeight: hp(6.5),
    marginBottom: moderateScale(20),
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
  dropDownContainerStyle: {},

  tileHeading: {
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(35),
    marginBottom: moderateScale(20),
  },
  title: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(20),
    color: Colors.black,
    fontWeight: "600",
  },
  dropdownTile: {
    flexDirection: "row",
    alignItems: "center",
    height: hp(6.5), // Size of input box
  },
  icon: { height: moderateScale(20), width: moderateScale(20) },
  locationView: {
    width: wp(90),
    minHeight: hp(6.5),
    marginBottom: moderateScale(20),
  },
  textLocation: {
    width: wp(90),
    justifyContent: "center",
    borderRadius: moderateScale(20),
    borderColor: Colors.NEUTRAL[300],
    backgroundColor: Colors.white,
    paddingLeft: moderateScale(10),
    minHeight: hp(6.5),
  },
  textStyle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    marginLeft: moderateScale(10),
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
  },
  textStyle1: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    marginLeft: moderateScale(10),
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
  },

  // textInput: {
  //   width: wp(90),
  //   marginBottom: moderateScale(20),
  //   marginHorizontal: moderateScale(20),
  // },
  fittingTile: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: moderateScale(20),
    marginBottom: moderateScale(20),
    marginTop: moderateScale(5),
  },
  fittingText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.textColor8,
    fontWeight: "400",
  },
  thumButton: {
    width: moderateScale(28),
    height: moderateScale(28),
    radius: moderateScale(25),
  },
  bottom: {
    marginBottom: moderateScale(50),
    marginTop: moderateScale(40),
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
  defaultView: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    backgroundColor: "#FFFFFF",
    width: moderateScale(24),
    height: moderateScale(24),
    marginHorizontal: moderateScale(2),
    borderWidth: 2,
    borderColor: Colors.black,
    borderRadius: moderateScale(4),
  },
  defaultText: {
    marginLeft: moderateScale(8),
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    fontWeight: "500",
    color: Colors.textColor3,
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
  image: {
    width: moderateScale(80),
    height: moderateScale(80),
    marginBottom: moderateScale(20),
    borderRadius: 15,
  },

  textView: {
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(30),
  },
  addressMain: { zIndex: 1 },

  addressContainer: {
    alignItems: "center",
    flexDirection: "row",
    width: wp(90),
    height: hp(6.5),
    backgroundColor: "#FFFFFF",
    borderRadius: moderateScale(10),
    paddingHorizontal: moderateScale(15),
    marginBottom: moderateScale(20),
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },

  addressContainer1: {
    alignItems: "center",
    flexDirection: "row",
    width: wp(91),
    height: hp(6.5),
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: moderateScale(10),
    borderTopRightRadius: moderateScale(10),
    paddingHorizontal: moderateScale(15),
    marginBottom: moderateScale(20),
    borderWidth: 1,
    borderColor: "#F0F0F0",
    borderBottomWidth: 0,
  },

  textInputStyle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    width: wp(73),
    backgroundColor: Colors.white,
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
    textAlign: I18nManager.isRTL ? "right" : "left",
    marginRight: moderateScale(20),
  },
  rightView: {
    width: moderateScale(22),
    height: moderateScale(22),
  },
  rightIcon: {
    width: moderateScale(22),
    height: moderateScale(22),
  },
  closeView: {
    width: moderateScale(18),
    height: moderateScale(18),
  },
  closeIcon: {
    width: moderateScale(18),
    height: moderateScale(18),
  },
  suggestion: {
    position: "absolute",
    top: hp(5),
    zIndex: 1,
    backgroundColor: Colors.white,
    width: wp(91),
    maxHeight: hp(30),
    borderBottomLeftRadius: moderateScale(20),
    borderBottomRightRadius: moderateScale(20),
    borderBottomColor: Colors.white,
    borderLeftColor: Colors.white,
    borderRightColor: Colors.white,
    borderTopColor: Colors.borderColor4,
    borderTopWidth: 1,
    marginTop: 10,
  },
  addressItem: {
    borderBottomWidth: 0.5,
    borderColor: Colors.borderColor4,
  },
  addressItemText: {
    marginHorizontal: moderateScale(15),
    marginVertical: moderateScale(14),
    color: Colors.black,
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
  },
});

export default Styles;
