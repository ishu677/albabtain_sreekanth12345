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
  slotList: {
    alignItems: "center",
    marginTop: moderateScale(8),
    marginBottom: moderateScale(8),
  },
  listView: {
    //marginHorizontal: moderateScale(10),
    //flex: 1,
    marginHorizontal: moderateScale(20),
    backgroundColor: Colors.white,
    borderRadius: moderateScale(10),
  },
  tileTile: {
    marginHorizontal: moderateScale(20),
    marginBottom: moderateScale(12),
    // marginTop: moderateScale(-15),
  },
  titleText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(16),
    color: Colors.black,
    fontWeight: "500",
    lineHeight: moderateScale(20),
  },

  noteTile: {
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(14),
  },
  noteText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.black,
    fontWeight: "500",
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
  emptyText: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(14),
    color: Colors.primaryColor,
  },
  emptyView: {
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginVertical: moderateScale(60),
  },
});

export default Styles;
