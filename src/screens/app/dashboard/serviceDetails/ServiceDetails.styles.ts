import { StyleSheet, Platform } from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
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
  scrollView: { backgroundColor: '#FFFFFF' },
  main: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.white,
    width: wp(90),
    height: wp(35),
    borderRadius: scale(10),
    elevation: 3,
    shadowColor: Colors.backgroundColor1,
    shadowOffset: { height: 1, width: 1 },
    shadowRadius: 2,
    shadowOpacity: 0.3,
  },
  serviceIcon: {
    height: moderateScale(90),
    width: moderateScale(90),
    overflow: "hidden",
    resizeMode: "contain",
  },
  DetailView: {
    flex: 1,
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(20),
  },
  tileTile: {
    marginTop: moderateScale(10),
  },
  titleText: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(16),
    color: Colors.black,
  },
  priceTile: {
    // marginTop: moderateScale(10),
    // marginBottom: moderateScale(200),
  },
  priceText: {
    fontFamily: Fonts.HelveticaNeueLTArabic_Bold,
    fontSize: RFValue(16),
    color: Colors.black,
  },
  bottom: {
    position: "absolute",
    bottom: moderateScale(50),
    marginHorizontal: moderateScale(20),
  },
  btn: {
    height: moderateScale(28),
    paddingHorizontal: moderateScale(4),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.primaryColor,
    borderColor: Colors.borderLight,
    borderRadius: moderateScale(8),
    width: wp(20.5),
  },
  btnTxt: {
    color: Colors.white,
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    textAlign: "center",
    fontWeight: "500",
  },
  addCartText: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(9),
    color: Colors.white,
    paddingHorizontal: moderateScale(3),
  },
  abovePriceView:{
    marginTop: moderateScale(5),
    marginBottom: moderateScale(20),
    flexDirection:'row',
    width:'100%',
    justifyContent:'space-between',
    // alignItems:'center',
    // bottom:10
  },
  indicatorStyle: {
    width: "100%",
    justifyContent: "center",
  },
});

export default Styles;
