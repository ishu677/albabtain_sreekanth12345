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
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(20),
    color: Colors.textColor3,
  },
  titleBill: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(16),
    color: Colors.textColor3,
  },
  cartList: {
    alignItems: "center",
    marginTop: moderateScale(20),
  },
  tileBillTitle: {
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(10),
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
  emptyView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginTop: moderateScale(-40),
  },
  emptyHeadingText: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(26),
    color: Colors.textColor3,
    marginBottom: moderateScale(15),
  },
  emptyText: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(18),
    color: Colors.textColor3,
    marginBottom: moderateScale(28),
  },
  btn1: {
    width: wp(60),

    alignSelf: "center",
    alignItems: "center",
    backgroundColor: Colors.primaryColor,
    borderColor: Colors.borderLight,
    borderRadius: moderateScale(60),
  },
  btnTxt1: {
    color: Colors.white,
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(16),
    textAlign: "center",
    fontWeight: "500",
  },
});

export default Styles;
