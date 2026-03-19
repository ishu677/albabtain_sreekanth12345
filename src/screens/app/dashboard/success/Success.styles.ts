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
    backgroundColor: Colors.borderColor4,
    alignItems: "center",
    justifyContent: "center",
  },
  bg: {
    flex: 5,
    width: wp(100),
    alignItems: "center",
    justifyContent: "center",
  },
  titleView: {
    flex: 2,
    width: wp(90),
    alignItems: "center",
  },
  title: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(20),
    fontWeight: "600",
    color: Colors.black,
    textAlign: "center",
  },
  subTitle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(16),
    color: Colors.textColor4,
    marginTop: moderateScale(10),
    width: wp(90),
    fontWeight: "400",
    lineHeight: moderateScale(21),
    textAlign: "center",
  },

  success: {
    height: hp(20),
    width: wp(70),
    resizeMode: "contain",
    marginBottom: moderateScale(20),
  },
});

export default Styles;
