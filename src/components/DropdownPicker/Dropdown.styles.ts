import { StyleSheet, I18nManager } from "react-native";
import { moderateScale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../constants/Dimentions";
import { Fonts, Colors } from "../../constants";

const Styles = StyleSheet.create({
  container: {
    zIndex: 999,
  },
  // labelStyle: { textAlign: I18nManager.isRTL ? "right" : "left" },
  dropdwn: {
    // textAlign: I18nManager.isRTL ? "right" : "left",
    paddingStart: moderateScale(15),
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    borderRadius: moderateScale(10),
    minHeight: moderateScale(48),
    // flexDirection: "row",
    // justifyContent: "space-between",
  },
  placeholderStyle: {},
  arrowIconStyle: {
    marginHorizontal: moderateScale(5),
  },
  dropDownContainerStyle: {
    // backgroundColor: Colors.backgroundColor,
    //textAlign: I18nManager.isRTL ? "right" : "left",

    width: wp(90),
    borderWidth: 1,
    borderColor: Colors.backgroundColor,
    borderRadius: moderateScale(20),
    borderBottomColor: Colors.white,
    borderLeftColor: Colors.white,
    borderRightColor: Colors.white,
    paddingLeft: moderateScale(5),
  },
  listItemLabelStyle: {},
  textStyle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
  },
  searchContainerStyle: {
    borderBottomColor: Colors.borderColor4,
    borderBottomWidth: 0.5,
  },
  searchTextInputStyle: {
    color: Colors.black,
    borderColor: Colors.borderColor4,
    borderWidth: 0.3,
    height: hp(5),
  },
});

export default Styles;
