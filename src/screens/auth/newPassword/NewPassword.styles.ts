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
    marginTop: moderateScale(26),
    width: wp(90),
  },
  title: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(20),
    fontWeight: "600",
    color: Colors.textColor4,
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
  },
  subTitle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(16),
    color: Colors.textColor4,
    marginTop: moderateScale(5),
    width: wp(70),
    fontWeight: "400",
    lineHeight: moderateScale(21),
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
  },
  mainView: {
    marginTop: moderateScale(20),
  },
  textInput: { width: wp(90), marginBottom: moderateScale(23) },
  bottom: {
    position: "absolute",
    bottom: moderateScale(50),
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
