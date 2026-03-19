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
    marginTop: Platform.OS === "ios" ? hp(2) : hp(1),
    paddingTop: Platform.OS === "ios" ? hp(1) : hp(0.5),
    borderBottomColor: Colors.borderColor3,
    borderBottomWidth: 1,
    paddingBottom: moderateScale(14),
  },

  leftIcon: {
    width: moderateScale(30),
    height: moderateScale(30),
    resizeMode: "contain",
  },
  logo: {
    height: moderateScale(74),
    width: moderateScale(200),
    resizeMode: "contain",
  },
  titleText: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(24),
    fontWeight: "600",
    color: Colors.textColor4,
  },
  rightView: {
    width: moderateScale(24),
    height: moderateScale(24),
  },
});

export default styles;
