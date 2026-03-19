import { StyleSheet } from "react-native";
import Colors from "../../constants/Colors";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../constants/Dimentions";
import { Fonts } from "../../constants";
import { moderateScale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
//import Typography from '../../constants/fontSize';

const styles = StyleSheet.create({
  modalViewContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalView: {
    width: wp(95),
    backgroundColor: Colors.backgroundColor,
    borderRadius: 20,
    alignItems: "center",
    padding: hp(2),
  },
  modalTitleText: {
    color: Colors.primaryColor,
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(16),

    // ...Typography.H4Semibold20,
  },
  modalText: {
    marginTop: hp(2),
    color: Colors.textColor3,
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
  },
  actionButtonView: {
    marginTop: hp(3),
    alignSelf: "center",
    marginBottom: hp(1),
    alignItems: "center",
  },
  cancelButtonView: {
    marginTop: hp(2),
    alignSelf: "center",
    marginBottom: hp(2),
    alignItems: "center",
  },
  cancelButton: {
    borderRadius: 40,
    alignItems: "center",
    paddingVertical: hp(2),
    width: wp(45),
    backgroundColor: Colors.primaryColor,
  },
  caneclButtonText: {
    color: Colors.NEUTRAL[100],
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
  },
  button: {
    width: wp(35),
    height: hp(6),
    backgroundColor: Colors.primaryColor,
    borderRadius: moderateScale(15),
  },
  btnTxt: {
    color: Colors.white,
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    textAlign: "center",
    marginBottom: moderateScale(2),
  },
});

export default styles;
