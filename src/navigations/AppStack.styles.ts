import { StyleSheet, Platform } from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { Fonts, Colors } from "../constants";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../constants/Dimentions";

const Styles = StyleSheet.create({
  barMain: {
    backgroundColor: '#FFFFFF',
    //width: wp(100),
  },
  barStyle: {
    justifyContent: "space-between",
    width: wp(100),
    alignSelf: "center",
    borderTopLeftRadius: scale(17),
    borderTopRightRadius: scale(17),
    height: Platform.OS == "ios" ? moderateScale(85) : moderateScale(80),
    backgroundColor: '#FFFFFF',
    borderColor: '#FFFFFF',
    elevation: 3,
    shadowColor: Colors.primaryColor,
    shadowOffset: { height: 1, width: 1 },
    shadowRadius: 5,
    shadowOpacity: 0.3,
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(2),
    minHeight: Platform.OS == "ios" ? moderateScale(130) : moderateScale(80),
    marginBottom: Platform.OS == "ios" ? moderateScale(20) : 0,
  },
  tabBarIcon: {
    alignSelf: "center",
    height: moderateScale(25),
    width: moderateScale(25),
    resizeMode: "contain",
  },
});

export default Styles;
