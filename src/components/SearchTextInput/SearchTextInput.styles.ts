import { StyleSheet, I18nManager } from "react-native";
import { Fonts, Colors } from "../../constants";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../constants/Dimentions";
import { moderateScale } from "react-native-size-matters";
const styles = StyleSheet.create({
  searchContainer: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    width: wp(90),
    height: moderateScale(50),
    backgroundColor: Colors.white,
    borderRadius: moderateScale(20),
    paddingHorizontal: moderateScale(15),
  },
  searchTile: { flexDirection: "row", alignItems: "center" },
  textInputStyle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: moderateScale(14),
    fontWeight: "500",
    // width: wp(70),
    textAlign: I18nManager.isRTL ? "right" : "left",
  },
  righIconStyle: {
    height: moderateScale(20),
    width: moderateScale(20),
  },
  leftIconStyle: {
    height: moderateScale(20),
    width: moderateScale(20),
    marginRight: moderateScale(10),
  },
  errorTextStyle: {
    fontSize: moderateScale(12),
    color: Colors.primaryColor,
  },
});

export default styles;
