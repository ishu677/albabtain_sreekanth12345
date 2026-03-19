import { StyleSheet } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import colors from "../../constants/Colors";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../constants/Dimentions";
import { moderateScale } from "react-native-size-matters";
import { Fonts, Colors } from "../../constants";

const styles = StyleSheet.create({
  mainContainer: {
    //marginHorizontal: moderateScale(10),
    // width: wp(100),
  },
  mainTile: {
    flex: 1,
    borderRadius: moderateScale(15),
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    backgroundColor: Colors.white,
    paddingHorizontal: moderateScale(5),
    marginHorizontal: moderateScale(10),
  },
  leftIconView: {
    flex: 0.1,
    justifyContent: "center",
    alignItems: "center",
  },
  titleView: {
    flex: 1,
    paddingLeft: moderateScale(8),
  },
  textInput: {
    fontSize: RFValue(14),
    // textAlign: isRTL ? "right" : "left",
    color: Colors.black,
    marginTop: moderateScale(5),
  },

  rightView: {
    marginLeft: moderateScale(5),
    alignSelf: "center",
    tintColor: "white",
    backgroundColor: Colors.primaryColor,
    padding: moderateScale(8),
    // marginRight: moderateScale(20),
    borderRadius: moderateScale(8),
  },
  sendIcon: {
    height: moderateScale(20),
    width: moderateScale(20),
  },
});

export default styles;
