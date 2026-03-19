import { each, forEach } from "lodash";
import { StyleSheet, I18nManager, Platform } from "react-native";
import { Fonts } from "../../constants";
import Colors from "../../constants/Colors";

import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../constants/Dimentions";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";

const Styles = StyleSheet.create({
  main: {
    justifyContent: "center",
    marginHorizontal: moderateScale(22),
    marginTop: moderateScale(10),
  },
  dateHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: moderateScale(15),
  },
  dateText: {
    color: Colors.textColor9,
    fontSize: RFValue(16),
    fontFamily: Fonts.Montserrat_Regular,
    fontWeight: "500",
  },
  headerRightTile: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  arrowIcon: { width: moderateScale(24), height: moderateScale(24) },
  currentMonthText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    fontWeight: "500",
    lineHeight: moderateScale(20),
    width: moderateScale(75),
    textAlign: "center",
  },
  calander: {
    height: moderateScale(120),
    paddingTop: moderateScale(5),
    paddingBottom: moderateScale(5),
  },
  calanderHeader: { color: Colors.black },
  dayContainer: {
    backgroundColor: Colors.white,
    borderRadius: moderateScale(8),
  },
  innerStyle: {
    //backgroundColor: "#F9F8FE",
    //minHeight: 100,
    marginTop: moderateScale(12),
  },
  highlightDateName: {
    color: Colors.white,
    fontSize: RFValue(14),
    fontFamily: Fonts.Montserrat_Regular,
    marginTop: moderateScale(5),
  },
  highlightDateNumber: {
    color: Colors.white,
    fontSize: RFValue(16),
    fontFamily: Fonts.Montserrat_SemiBold,
    fontWeight: "500",
    lineHeight: moderateScale(20),
    marginTop: moderateScale(5),
    marginBottom: moderateScale(5),
  },
  dateName: {
    color: Colors.textColor10,
    fontSize: RFValue(12),
    fontFamily: Fonts.Montserrat_Regular,
    marginBottom: moderateScale(5),
  },
  dateNumber: { color: Colors.textColor10, fontSize: RFValue(14) },
  iconStyle: { width: 0, height: 0 },
});

export default Styles;
