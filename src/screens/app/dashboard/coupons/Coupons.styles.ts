import { StyleSheet, Platform } from "react-native";
import { moderateScale } from "react-native-size-matters";
import { Fonts, Colors } from "../../../../constants";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../../constants/Dimentions";

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  notificationList: {
    alignItems: "center",
    marginTop: moderateScale(20),
    paddingBottom: moderateScale(50),
  },
});

export default Styles;
