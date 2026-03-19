import { StyleSheet, Platform, I18nManager } from "react-native";
import { Fonts, Colors } from "../../../constants";
import { moderateScale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../constants/Dimentions";
import { useTranslation } from "react-i18next";

console.log('I18nManager.isRTL=>',I18nManager.isRTL);


const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  contentContainer: { alignItems: "center" },
  imageView: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: hp(8),
  },
  logo: {
    height: moderateScale(53),
    width: moderateScale(192),
    resizeMode: "contain",
  },
  titleView: {
    flexDirection: "column",
    alignItems: "center",
    marginTop: moderateScale(19),
  },
  title: {
    textAlign: "left",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(24),
    color: Colors.black,
    fontWeight: "600",
  },
  dropdownTile: {
    flexDirection: I18nManager.isRTL === true ? "row-reverse" : "row",
    alignItems: "center",
    justifyContent:Platform.OS == 'ios' ? I18nManager.isRTL === true ? 'flex-end' : "flex-start"  : null,
    // height: hp(6.5), // Size of input box
    width:wp(74),
    // backgroundColor:"red"
  },
  icon: { height: moderateScale(20), width: moderateScale(20) },
  textInput: { width: wp(90), marginBottom: moderateScale(20),alignSelf:"center" },
  textInputContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: moderateScale(16),
    borderWidth: 1,
    borderColor: Colors.NEUTRAL[300],
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  phoneInputContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: moderateScale(16),
    borderWidth: 1,
    borderColor: Colors.NEUTRAL[300],
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  phoneView: {
    flexDirection: "row",
    width: wp(90),
    marginBottom: moderateScale(20),
    alignSelf:"center"
  },
  pickerView: {
    flexDirection: "row",
    width: wp(32),
    justifyContent: "center",
    height: hp(6.5),
    alignItems: "center",
    borderRadius: moderateScale(16),
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.NEUTRAL[300],
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
    paddingHorizontal: moderateScale(12),
  },
  phoneText: {
    fontFamily: Fonts.Montserrat_Regular,
    color: Colors.black,
    fontSize: RFValue(14),
  },
  textInput1: {
    fontSize: RFValue(14),
    width: wp(53),
    marginLeft: moderateScale(16),
  },
  dropdown: {
    marginBottom: moderateScale(20),
    width: wp(90),
    minHeight: hp(6.5),
    // justifyContent:"flex-start" ,
    // backgroundColor:"pink",
    // justifyContent:"flex-end"

  },
  textStyle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    marginLeft: moderateScale(10),
    color: Colors.black,
    
  },
  textOptional: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(10),
    marginLeft: moderateScale(10),
    color: Colors.textColor14,
  },
  // dropdownContainer: {
  //   minHeight: hp(6.5),
  // },
  acceptMain: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignSelf: "flex-start",
    alignItems: "center",
  },

  acceptText: {
    marginLeft: moderateScale(8),
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(12),
    fontWeight: "500",
    color: Colors.textColor3,
  },
  termText: {
    marginLeft: moderateScale(8),
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(12),
    fontWeight: "600",
    color: Colors.primaryColor,
    textDecorationLine: "underline",
  },
  accountView: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: moderateScale(30),
    marginBottom: moderateScale(60),
  },
  alreadyText: {
    color: Colors.textColor3,
    fontSize: RFValue(16),
    fontFamily: Fonts.Montserrat_Regular,
    fontWeight: "500",
  },
  loginText: {
    color: Colors.primaryColor,
    fontSize: RFValue(16),
    fontFamily: Fonts.Montserrat_Regular,
    fontWeight: "500",
  },

  main: {
    marginTop: moderateScale(20),
    marginHorizontal: moderateScale(20),
  },

  subTitle: {
    textAlign: "left",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(16),
    color: Colors.textColor2,
  },

  logoPhone: {
    height: moderateScale(20),
    width: moderateScale(20),
    marginLeft: moderateScale(10),
  },

  picker: {
    marginBottom: hp(2),
    width: wp(90),
  },
  dropdownStyle: {
    backgroundColor: Colors.backgroundColor,
    borderWidth: 1,
    borderColor: Colors.backgroundColor,
    borderRadius: moderateScale(15),
  },

  error: {
    width: "87%",
    marginLeft: 12,
    bottom: hp(1.5),
    color: Colors.ERROR[600],
    maxWidth: wp(90),
    fontSize: RFValue(13),
  },

  btn: {
    width: wp(90),
    alignSelf: "center",
    backgroundColor: Colors.primaryColor,
    borderColor: Colors.borderLight,
    borderRadius: moderateScale(20),
    marginTop: moderateScale(34),
  },
  btnTxt: {
    color: Colors.white,
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(18),
    textAlign: "center",
    fontWeight: "500",
  },
  lngView: {
    position:'absolute',
    alignSelf:'flex-end',
    paddingHorizontal: moderateScale(10),
    marginTop: moderateScale(30),
    right:10,
    flexDirection:'row',
    alignItems:'center'
  }
});

export default Styles;
