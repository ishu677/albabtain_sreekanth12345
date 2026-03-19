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
  walletView: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(34),
  },
  walletTile: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    backgroundColor: Colors.white,
    width: moderateScale(24),
    height: moderateScale(24),
    marginHorizontal: moderateScale(2),
  },
  walletText: {
    marginLeft: moderateScale(8),
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    fontWeight: "500",
    color: Colors.textColor3,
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
  cartList: {
    alignItems: "center",
    marginTop: moderateScale(20),
  },
  tileBillTitle: {
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(37),
  },
  acceptTile: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: moderateScale(20),
  },
  acceptText: {
    marginLeft: moderateScale(8),
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    fontWeight: "500",
    color: Colors.textColor3,
  },
  termText: {
    marginLeft: moderateScale(8),
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    fontWeight: "500",
    color: Colors.primaryColor,
    textDecorationLine: "underline",
  },
  bottom: {
    position: "absolute",
    bottom: moderateScale(50),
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
