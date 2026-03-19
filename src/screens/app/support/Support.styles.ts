import {StyleSheet} from 'react-native';
import {Fonts, Colors} from '../../../constants';
import {moderateScale} from 'react-native-size-matters';
import {RFValue} from 'react-native-responsive-fontsize';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from '../../../constants/Dimentions';

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  main: {
    marginTop: moderateScale(20),
    marginHorizontal: moderateScale(20),
  },
  textInput: {
    marginBottom: moderateScale(20),
    color: Colors.black,
    fontFamily: Fonts.Roboto_Light,
    fontSize: RFValue(16),
  },
  textInputMulti: {
    marginBottom: moderateScale(20),
    color: Colors.black,
    fontFamily: Fonts.Roboto_Light,
    fontSize: RFValue(16),
    height: moderateScale(130),
  },
  supportTile: {marginBottom: 20},
  supportText: {
    fontFamily: Fonts.Roboto_Light,
    fontSize: RFValue(15),
    color: Colors.black,
  },
  bottom: {
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(30),
  },
  btn: {
    width: wp(90),
    backgroundColor: Colors.primaryColor,
    borderColor: Colors.borderLight,
    borderRadius: moderateScale(15),
    marginBottom: moderateScale(10),
  },
  btnTxt: {
    color: Colors.white,
    fontFamily: Fonts.Roboto_Bold,
    fontSize: RFValue(16),
  },
});

export default Styles;
