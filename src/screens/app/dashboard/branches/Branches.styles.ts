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
  branchIcon: {
    height: moderateScale(35),
    width: moderateScale(22),
  },
  branchIcon2: {
    height: moderateScale(44),
    width: moderateScale(30),
    // tintColor:Colors.textColor3
  },
  bottom: {
    position: "absolute",
    bottom: moderateScale(50),
    width: wp(90),
    marginHorizontal: moderateScale(20),
  },
});

export default Styles;
