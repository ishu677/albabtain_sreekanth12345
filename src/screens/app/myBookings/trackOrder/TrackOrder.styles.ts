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
  // container: {
  //   ...StyleSheet.absoluteFillObject,
  //   justifyContent: "flex-end",
  //   alignItems: "center",
  // },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  markerIcon: {
    height: moderateScale(40),
    width: moderateScale(40),
  },
  bottom: {
    position: "absolute",
    bottom: moderateScale(50),
    width: wp(90),
    marginHorizontal: moderateScale(20),
  },
});

export default Styles;
