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
  contentContainer: { alignItems: "center" },

  tileProducts: {
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(30),
  },
  title: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(18),
    color: Colors.black,
    fontWeight: "500",
  },
  reasonView: {
    backgroundColor: Colors.white,
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(11),
    borderRadius: scale(10),
    padding: moderateScale(17),
  },
  spicifyView: {
    marginHorizontal: moderateScale(8),
    marginTop: moderateScale(18),
  },
  spicifyText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.black,
    fontWeight: "500",
  },
  textInput: {
    width: wp(77),
    marginHorizontal: moderateScale(5),
    marginTop: moderateScale(6),
    marginBottom: moderateScale(10),
    borderColor: Colors.borderColor3,
    borderWidth: 1,
    borderRadius: scale(10),
  },
  inputStyle: { paddingRight: moderateScale(20) },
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
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(18),
    textAlign: "center",
  },
  list: {
    height: hp(40),
  },
});

export default Styles;
