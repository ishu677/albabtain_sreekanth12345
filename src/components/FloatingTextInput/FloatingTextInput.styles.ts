import { StyleSheet, I18nManager } from "react-native";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../constants/Dimentions";

import { Colors, Fonts } from "../../constants";
import { moderateScale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: moderateScale(20),
    borderColor: Colors.NEUTRAL[300],
    backgroundColor: Colors.white,
    
  },
  input: {
    paddingLeft: moderateScale(10),
    color: "#000",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    width: wp(80),
    textAlign: I18nManager.isRTL ? "right" : "left",
  },
  labelContainer: {
    position: "absolute",
    paddingHorizontal: hp(2),
  },
  label: {
    color: Colors.NEUTRAL[600],
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(13),
  },
  error: {
    marginTop: moderateScale(4),
    marginLeft: moderateScale(12),
    color: Colors.ERROR[600],
    maxWidth: wp(90),
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(13),
    // justifyContent: I18nManager.isRTL === true ? 'flex-end' : "flex-start" ,
    // flexDirection: I18nManager.isRTL === true ? "row-reverse" : "row",
  },
  phoneError: {
    marginTop: moderateScale(4),
    marginLeft: wp(-33.5),
    color: Colors.ERROR[600],
    maxWidth: wp(90),
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(13),
    // alignSelf: I18nManager.isRTL === true ? 'flex-end' : "flex-start" ,
    // flexDirection: I18nManager.isRTL === true ? "row-reverse" : "row",
  },
  secureBtn: {
    position: "absolute",
    right: moderateScale(15),
    bottom: hp(1.7),
  },
  eyeStyle: {
    height: wp(5),
    width: wp(5),
    resizeMode: "contain",
  },
  leftIcon: {
    height: moderateScale(20),
    width: moderateScale(20),
    marginLeft: moderateScale(15),
  },
  rightIcon: {
    height: moderateScale(20),
    width: moderateScale(20),
    marginLeft: wp(-20),
  },
  rightIcoMobile: {
    height: moderateScale(20),
    width: moderateScale(20),
  },
  line: {
    width: 1,
    height: moderateScale(26),
    backgroundColor: Colors.textColor10,
    marginLeft: moderateScale(15),
    marginRight: moderateScale(15),
  },
  couponTile: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    alignSelf: "center",
    position: "absolute",
    right: moderateScale(15),
  },
  couponText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.primaryColor,
    fontWeight: "500",
  },
  couponChangeText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.green,
    fontWeight: "500",
  },
  appliedText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.black,
    fontWeight: "500",
  },
  indicatorStyle: {
    width: moderateScale(40),
    justifyContent: "center",
  },
  disabledStyle: {
    width: "100%",
  },
  couponAppliedView: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  deleteIcon: {
    width: moderateScale(18),
    height: moderateScale(18),
    marginLeft: moderateScale(10),
    marginBottom: 2,
  },
  phoneIconView: {
    position: "absolute",
    right: moderateScale(15),
    bottom: hp(2),
  },
});

export default styles;
