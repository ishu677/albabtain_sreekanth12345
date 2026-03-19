import { StyleSheet } from "react-native";
//import Colors from '../../constants/Colors';
//import Fonts from '../../constants/Fonts';
//import Typography from "../../constants/fontSize";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../constants/Dimentions";
import { moderateScale } from "react-native-size-matters";

const styles = StyleSheet.create({
  buttonContainer: {
    borderRadius: 40,
    height: hp(6.5),
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  disabledButtonContainer: {
    borderRadius: 40,
    paddingVertical: 15,
    justifyContent: "center",
    width: "100%",
    borderWidth: 1,
  },

  linearGradientStyle: {
    borderRadius: 7,
  },

  buttonView: {
    //paddingBottom: moderateScale(5),
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
  },
  buttonText: {
    // color: Colors.NEUTRAL[100],
    // ...Typography.BodyBold14,
  },
  disabledBtnText: {
    // color: Colors.NEUTRAL[400],
    // ...Typography.BodyBold14,
  },
  disabledBtnIcon: {
    // tintColor: Colors.NEUTRAL[400],
  },
  indicatorStyle: {
    width: "100%",
    justifyContent: "center",
  },
  disabledStyle: {
    width: "100%",
    //backgroundColor: Colors.lightGray,
  },
  touchableOpacityStyle: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  iconStyle: {
    width: 30,
    height: 27,
    marginLeft: 15,
    resizeMode: "contain",
  },
});

export default styles;
