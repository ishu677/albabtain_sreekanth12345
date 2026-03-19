import { StyleSheet, Platform } from "react-native";
import { moderateScale } from "react-native-size-matters";
import { Fonts, Colors } from "../../../../constants";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../../constants/Dimentions";
import { RFValue } from "react-native-responsive-fontsize";

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  tileHeading: {
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(20),
  },
  title: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(24),
    color: Colors.black,
    fontWeight: "600",
  },
  serviceList: {
    marginTop: moderateScale(15),
    paddingBottom: moderateScale(120),
  },
  listView: {
    flex: 1,
    marginHorizontal: moderateScale(12),
  },
  bottom: {
    position: "absolute",
    bottom: moderateScale(80),
    marginHorizontal: moderateScale(20),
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
