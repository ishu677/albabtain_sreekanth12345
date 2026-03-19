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
  contentContainer: {},
  main: {
    marginHorizontal: moderateScale(16),
    marginTop: moderateScale(6),
  },
  tileTile: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: moderateScale(9),
    marginTop: moderateScale(20),
  },
  titleText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(16),
    color: Colors.black,
    fontWeight: "500",
    lineHeight: moderateScale(20),
  },
  addressTile: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: moderateScale(9),
    marginTop: moderateScale(12),
  },
  addressText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.primaryColor,
    fontWeight: "500",
  },
  service: { marginLeft: 0, marginTop: 0 },
  addressList: {
    alignItems: "center",
  },
  textInput: {
    width: wp(91),
    marginHorizontal: moderateScale(2),
  },
  containerStyle: {
    borderRadius: moderateScale(10),
    paddingHorizontal: moderateScale(4),
  },
  bottom: { marginTop: moderateScale(40), marginBottom: moderateScale(50) },
  btn: {
    width: wp(91),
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
  modal: {
    justifyContent: "center",
    alignSelf: "center",
    height: hp(68),
    width: wp(90),
    paddingBottom: hp(15),
  },
  titleModal: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(22),
    color: Colors.primaryColor,
  },
  promoHeadingText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(24),
    color: Colors.textColor13,
    fontWeight: "500",
    textAlign: "center",
    lineHeight: moderateScale(39),
  },
  promoText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(18),
    color: Colors.textColor13,
    fontWeight: "500",
    textAlign: "center",
    lineHeight: moderateScale(39),
  },
  btnModal: {
    width: wp(79),
    height: hp(6),
    alignSelf: "center",
    backgroundColor: Colors.textColor13,
    borderColor: Colors.borderLight,
    borderRadius: moderateScale(20),
    marginTop: moderateScale(22),
  },
  btnTxtModal: {
    color: Colors.primaryColor,
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(18),
    textAlign: "center",
    fontWeight: "500",
  },
  bottomModal: {
    position: "absolute",
    marginHorizontal: moderateScale(20),
    bottom: moderateScale(12),
  },
  buttonClose: {
    position: "absolute",
    top: moderateScale(10),
    right: moderateScale(10),
  },
  closeIcon: {
    height: moderateScale(30),
    width: moderateScale(30),
  },
});

export default Styles;
