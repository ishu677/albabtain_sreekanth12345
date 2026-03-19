import { StyleSheet } from "react-native";
import { Fonts } from "../../constants";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../constants/Dimentions";
import { moderateScale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { Colors } from "react-native/Libraries/NewAppScreen";

const Styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "transparent",
    marginHorizontal: moderateScale(20),
  },
  tabButtons: {
    // paddingHorizontal: moderateScale(30),
    paddingVertical: moderateScale(8),
    alignItems: "center",
    justifyContent: "center",
  },
  buttonTextStyle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
  },
  dotStyle: {
    height: moderateScale(5),
    width: moderateScale(5),
    marginTop: moderateScale(4),
    borderRadius: 3,
    backgroundColor: Colors.primaryColor,
  },
});

export default Styles;
