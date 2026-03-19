import { StyleSheet, Platform } from "react-native";
import Colors from "../../constants/Colors";
//import Typography from '../../constants/FontSize';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../constants/Dimentions";
import { Fonts } from "../../constants";
import { moderateScale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";

const styles = StyleSheet.create({
  headerContainer: {
    width: wp(100),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: moderateScale(20),
    marginTop: Platform.OS === "ios" ? hp(9) : hp(3),
    borderBottomColor: Colors.borderColor3,
    borderBottomWidth: 1,
    paddingBottom: moderateScale(14),
  },
  rightTile: { flexDirection: "row" },
  leftIcon: {
    width: moderateScale(109),
    height: moderateScale(30),
    resizeMode: "contain",
  },
  logo: {
    height: moderateScale(74),
    width: moderateScale(200),
    resizeMode: "contain",
  },
  rightIcon1: {
    height: moderateScale(26),
    width: moderateScale(26),
    resizeMode: "contain",
  },
  rightIcon2: {
    height: moderateScale(26),
    width: moderateScale(26),
    resizeMode: "contain",
    marginLeft: moderateScale(20),
  },
  titleText: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(20),
    fontWeight: "600",
    color: Colors.textColor4,
  },
});

export default styles;
