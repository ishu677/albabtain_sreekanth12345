import { StyleSheet, Platform } from "react-native";
import Colors from "../../constants/Colors";
//import Typography from '../../constants/FontSize';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../constants/Dimentions";
import { Fonts } from "../../constants";
import { moderateScale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: '#FFFFFF',
    height: Platform.OS == "android" ? hp(8) : hp(8),
    marginTop: Platform.OS === "android" ? moderateScale(10) : 0,
    marginBottom: Platform.OS === "android" ? moderateScale(10) : 0,
    paddingHorizontal: moderateScale(20),
    paddingBottom: moderateScale(10),
    borderBottomWidth: 1,
    borderBottomColor: Colors.textColor13,
  },
  leftTile: {
    alignSelf: "center",
    marginLeft: moderateScale(-10),
  },
  leftIcon: {
    width: moderateScale(30),
    height: moderateScale(30),
    resizeMode: "contain",
  },
  titleTile: { flexDirection: "row", alignSelf: "center" },
  dataView: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginLeft: moderateScale(20),
  },
  avatar: {
    margin: 3,
    height: moderateScale(35),
    width: moderateScale(35),
    borderRadius: moderateScale(20),
  },
  avatarCountTile: { alignItems: "center" },
  avatarCount: {
    width: moderateScale(35),
    height: moderateScale(35),
    borderRadius: moderateScale(25),
    justifyContent: "center",
    alignItems: "center",
    marginRight: moderateScale(5),
    backgroundColor: "#485CD2",
  },
  avatarInitials: {
    color: Colors.white,
    fontSize: RFValue(12),
    fontFamily: Fonts.Montserrat_Regular,
  },
  titleText: {
    fontSize: RFValue(15),
    textTransform: "capitalize",
  },
});

export default styles;
