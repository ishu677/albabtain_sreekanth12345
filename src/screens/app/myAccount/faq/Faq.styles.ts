import { StyleSheet } from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { Fonts, Colors } from "../../../../constants";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../../constants/Dimentions";

const Styles = StyleSheet.create({
  mainView: { flex: 1, justifyContent: "center" },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  tabContainer: {
    justifyContent: "space-around",
    alignItems: "center",
    marginLeft: moderateScale(20),
    marginHorizontal: moderateScale(0),
  },
  tabView: {
    borderRadius: scale(0),
    paddingHorizontal: wp(3),
    marginHorizontal: wp(1),
    borderBottomWidth: 0,
  },
  tabTextStyle: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(14),
    textTransform: "uppercase",
  },
  list: {
    alignItems: "center",
    marginTop: moderateScale(27),
    paddingBottom: moderateScale(50),
  },
});
export default Styles;
