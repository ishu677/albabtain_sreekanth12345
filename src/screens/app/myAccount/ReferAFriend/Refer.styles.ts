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
    // alignItems: "center",
    // justifyContent: "center",
  },
  bg: {
    flex: 2,
    width: wp(100),
    alignItems: "center",
    justifyContent: "center",
  },

});

export default Styles;
