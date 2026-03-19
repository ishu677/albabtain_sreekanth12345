import { StyleSheet, Platform } from "react-native";
import Colors from "../../constants/Colors";
import { Fonts } from "../../constants";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";

const styles = StyleSheet.create({
  cartIconContainer: {
    position: "relative",
  },

  badgeContainer: {
    position: "absolute",
    top: moderateScale(-5),
    right: moderateScale(-5),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.primaryColor, // Customize badge background color
    borderRadius: scale(8),
    width: moderateScale(18),
    height: moderateScale(18),
  },
  badgeText: {
    color: Colors.white, // Customize badge text color
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(10),
  },
  cartIcon: {
    width: moderateScale(26),
    height: moderateScale(26),
  },
});

export default styles;
