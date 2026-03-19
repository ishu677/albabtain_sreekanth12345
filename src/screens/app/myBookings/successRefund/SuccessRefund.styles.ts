import { StyleSheet } from "react-native";
import { moderateScale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { Fonts, Colors } from "../../../../constants";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../../constants/Dimentions";

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: "center",
    justifyContent: "center",
  },
  titleView: {
    width: wp(90),
    alignItems: "center",
  },
  title: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(24),
    fontWeight: "600",
    color: Colors.textColor3,
    textAlign: "center",
    lineHeight: moderateScale(31),
  },

  success: {
    height: hp(22),
    width: wp(70),
    resizeMode: "contain",
    marginBottom: moderateScale(20),
  },
});

export default Styles;
