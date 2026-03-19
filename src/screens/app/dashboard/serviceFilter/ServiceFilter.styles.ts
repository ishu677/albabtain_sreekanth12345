import { StyleSheet, Platform } from "react-native";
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
  contentContainer: {},
  tileHeading: {
    marginBottom: moderateScale(25),
  },
  dropdownTile: {
    flexDirection: "row",
    alignItems: "center",
    height: hp(6.5), // Size of input box
  },
  icon: { height: moderateScale(20), width: moderateScale(20) },
  dropdown: {
    width: wp(90),
    minHeight: hp(6.5),
    marginHorizontal: moderateScale(20),
    marginBottom: moderateScale(20),
  },
  textStyle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    marginLeft: moderateScale(10),
  },
  dropDownContainerStyle: {
    marginHorizontal: moderateScale(20),
  },
  textInput: {
    width: wp(90),
    marginBottom: moderateScale(20),
    marginHorizontal: moderateScale(20),
  },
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
