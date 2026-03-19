import { StyleSheet } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import colors from "../../constants/Colors";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../constants/Dimentions";
import { moderateScale } from "react-native-size-matters";
import { Fonts, Colors } from "../../constants";

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: moderateScale(15),
    borderRadius: moderateScale(15),
    backgroundColor: Colors.backgroundColor,
  },
  textInputStyle: {
    height: moderateScale(55),
    fontSize: RFValue(14),
    //width: '100%',
  },
  labelContainer: {
    position: "absolute",
    paddingHorizontal: hp(1),
  },
  label: {
    color: Colors.NEUTRAL[600],
    fontFamily: Fonts.Montserrat_Regular,
  },
  eyeStyle: {
    height: wp(6),
    width: wp(6),
    resizeMode: "contain",
  },
  errorTextStyle: {
    fontSize: RFValue(12),
    color: colors.primaryColor,
    fontFamily: Fonts.Montserrat_Regular,
  },
  leftIcon: {
    height: moderateScale(25),
    width: moderateScale(25),
    marginRight: moderateScale(15),
  },
  rightIcon: {
    height: moderateScale(25),
    width: moderateScale(25),
    marginLeft: moderateScale(15),
  },
});

export default styles;
