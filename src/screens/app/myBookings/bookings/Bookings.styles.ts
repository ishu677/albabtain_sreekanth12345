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
  tabContainer: {
    justifyContent: "space-around",
    alignItems: "center",
    width: wp(100),
    marginHorizontal: 0,
    marginTop: moderateScale(35),
  },
  tabView: {
    borderRadius: scale(0),
    paddingHorizontal: wp(6),
  },
  tabTextStyle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    fontWeight: "600",
    lineHeight: moderateScale(20),
  },

  Bookings: {
    alignItems: "center",
    marginTop: moderateScale(20),
    paddingBottom: moderateScale(50),
  },
  emptyText: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(18),
    color: Colors.textColor3,
  },
  emptyView: {
    // flex: 1,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginTop: moderateScale(80),
  },
});

export default Styles;
