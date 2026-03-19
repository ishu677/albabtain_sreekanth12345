import { StyleSheet, Platform } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import { moderateScale, scale } from "react-native-size-matters";
import { Fonts, Colors } from "../../../../constants";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../../constants/Dimentions";

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  tileProducts: {
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(20),
  },
  title: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(16),
    color: Colors.textColor3,
    fontWeight: "600",
  },
  walletList: { flex: 1, marginTop: moderateScale(22) },
  tabTile: {
    backgroundColor: Colors.white,
    alignItems: "center",
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(30),
    borderRadius: scale(15),
    paddingVertical: moderateScale(4),
  },
  tabView: {
    borderRadius: scale(15),
    width: wp(43.5),
    paddingVertical: moderateScale(14),
    paddingHorizontal: moderateScale(0),
  },
  tabTextStyle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
  },
});

export default Styles;
