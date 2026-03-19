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
    width: wp(100),
    flexDirection: "column",
    marginTop: moderateScale(20),
    paddingHorizontal: moderateScale(20),
  },
  tileTile: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: moderateScale(9),
  },
  titleText: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(16),
    color: Colors.black,
    fontWeight: "500",
    lineHeight: moderateScale(20),
  },
  title: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(18),
    color: Colors.textColor1,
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
  webView: {
    flex: 1,
    width: wp(90),
    paddingBottom: moderateScale(80),
    marginHorizontal: 20,
    backgroundColor: Colors.backgroundColor,
  },
  bottomSheetContainer: {
    justifyContent: "center",
    alignItems: "center",
    borderTopLeftRadius: moderateScale(12),
    borderTopRightRadius: moderateScale(12),
  },
  draggableIconStyle: {
    width: wp(20),
    backgroundColor: Colors.primaryColor,
    height: moderateScale(2),
    top: hp(1),
    marginBottom: hp(2),
  },
});
export default Styles;
