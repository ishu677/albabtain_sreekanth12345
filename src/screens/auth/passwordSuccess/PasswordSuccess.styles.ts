import { StyleSheet } from "react-native";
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
    justifyContent: "center",
  },
  titleView: {
    marginTop: moderateScale(10),
    width: wp(90),
    alignItems: "center",
  },
  title: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(18),
    fontWeight: "600",
    color: Colors.textColor4,
    textAlign: "center",
  },
  subTitle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(16),
    color: Colors.textColor4,
    marginTop: moderateScale(5),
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
