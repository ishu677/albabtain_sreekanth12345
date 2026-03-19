import { StyleSheet, I18nManager } from "react-native";
import { moderateScale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../constants/Dimentions";
import { Fonts, Colors } from "../../constants";

const Styles = StyleSheet.create({
  dropdownContainer: {
    // paddingStart: moderateScale(10),
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F0F0F0",
    borderRadius: moderateScale(10),
    zIndex: 1,
    width: wp(90),
    minHeight: moderateScale(48),
  },
  dropdownContainer1: {
    // paddingStart: moderateScale(10),
    backgroundColor: Colors.white,
    //borderWidth: 0,
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
    // borderBottomLeftRadius: moderateScale(20),
    // borderBottomRightRadius: moderateScale(20),
    zIndex: 1,
    width: wp(90),
    //height: hp(50),
    borderBottomWidth: 1,
    borderColor: Colors.borderColor4,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: moderateScale(15),
    paddingVertical: moderateScale(10),
  },
  itemContainer: {
    position: "absolute",
    top: hp(6.5),
    //maxHeight: moderateScale(200),
    zIndex: 1,
    backgroundColor: Colors.white,
    width: wp(90),
    maxHeight: hp(70),
    borderColor: Colors.backgroundColor,
    borderBottomLeftRadius: moderateScale(20),
    borderBottomRightRadius: moderateScale(20),
    borderBottomColor: Colors.white,
    borderLeftColor: Colors.white,
    borderRightColor: Colors.white,
    paddingLeft: moderateScale(5),
  },
  checkboxItem: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: moderateScale(10),
  },
  checkbox: {
    width: moderateScale(20),
    height: moderateScale(20),
    borderWidth: 1,
    borderColor: Colors.backgroundColor9,
    backgroundColor: Colors.backgroundColor9,
    marginLeft: moderateScale(10),
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxMark: {
    width: moderateScale(15),
    height: moderateScale(15),
    backgroundColor: Colors.textColor3,
    opacity: 0.7,
  },
  rightIcon: {
    height: moderateScale(18),
    width: moderateScale(18),
    tintColor: Colors.black,
    // marginLeft: moderateScale(15),
  },
  dropdownTile: {
    flexDirection: I18nManager.isRTL ? "row-reverse" : "row",
    alignItems: "center",
    justifyContent: I18nManager.isRTL ? "flex-end" : "flex-start",
    height: hp(4.8), // Size of input box

    ///width: "100%",
  },
  icon: { height: moderateScale(20), width: moderateScale(20) },
  textStyle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    marginLeft: moderateScale(10),
  },
  scrollView: {
    //maxHeight: 180,
    flexGrow: 1,
  },
  checkboxSelected: { heigth: moderateScale(12), width: moderateScale(12) },
});

export default Styles;
