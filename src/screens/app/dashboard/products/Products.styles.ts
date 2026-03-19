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
  listView: { marginHorizontal: moderateScale(12), flex: 1 },
});

export default Styles;
