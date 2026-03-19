import { StyleSheet } from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { Fonts, Colors } from "../../../../constants";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../../constants/Dimentions";

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: "center",
    justifyContent: "center",
  },
  bg: {
    flex: 2,
    width: wp(100),
    alignItems: "center",
    justifyContent: "center",
  },
  titleView: {
    flex: 1,
    width: wp(90),
    alignItems: "center",
    marginTop: moderateScale(34),
  },
  title: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(16),
    color: Colors.textColor4,
    textAlign: "center",
  },
  inviteView: {
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    width: wp(90),
    height: hp(6.5),
    backgroundColor: Colors.white,
    borderRadius: scale(20),
    paddingHorizontal: moderateScale(20),
  },
  inviteText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(20),
    fontWeight: "500",
    color: Colors.textColor4,
    textAlign: "center",
    lineHeight: moderateScale(29),
  },
  copy: {
    height: moderateScale(24),
    width: moderateScale(24),
  },
  success: {
    height: hp(20),
    width: wp(70),
    resizeMode: "contain",
    marginBottom: moderateScale(20),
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
