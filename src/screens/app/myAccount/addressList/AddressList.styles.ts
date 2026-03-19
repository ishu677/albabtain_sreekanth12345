import { StyleSheet } from "react-native";
import { moderateScale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { Fonts, Colors } from "../../../../constants";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../../constants/Dimentions";

const Styles = StyleSheet.create({
  mainView: { flex: 1, justifyContent: "center" },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  titleView: {
    width: wp(98),
    flexDirection: "column",
    marginTop: moderateScale(20),
    paddingHorizontal: moderateScale(20),
    marginBottom: moderateScale(20),
  },
  title: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(18),
    color: Colors.textColor1,
  },
  emptyText: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(18),
    color: Colors.textColor3,
  },
  subTitle: {
    textAlign: "justify",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.textColor3,
    fontWeight: "400",
    lineHeight: moderateScale(20),
  },

  more: {
    marginTop: moderateScale(20),
    marginBottom: moderateScale(20),
  },

  moreText: {
    color: Colors.primaryColor,
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(13),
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
  addressList: {
    marginBottom: moderateScale(50),
  },
});
export default Styles;
