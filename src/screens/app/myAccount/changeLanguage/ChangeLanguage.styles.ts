import { StyleSheet, I18nManager } from "react-native";
import { Fonts, Colors } from "../../../../constants";
import { moderateScale } from "react-native-size-matters";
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
  main: {
    marginTop: moderateScale(40),
    marginHorizontal: moderateScale(20),
  },
  title: {
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(30),
    alignItems: "center",
  },
  titleText: {
    color: Colors.black,
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    textAlign: "center",
  },
  dropdownTile: {
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(60),
  },
  languageText: {
    color: Colors.black,
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
  },
  dropdown: { 
    marginTop: moderateScale(20),
    backgroundColor: Colors.white,
    borderRadius: moderateScale(10),
    borderWidth: 1,
    borderColor: "#F0F0F0",
  },
  bottom: {
    position: "absolute",
    bottom: 50,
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
