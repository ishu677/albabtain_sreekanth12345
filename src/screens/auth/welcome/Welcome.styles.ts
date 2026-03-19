import {StyleSheet, Platform} from 'react-native';
import {moderateScale} from 'react-native-size-matters';
import {RFValue} from 'react-native-responsive-fontsize';
import {Fonts, Colors} from '../../../constants';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from '../../../constants/Dimentions';

const Styles = StyleSheet.create({
  mainView: {flex: 1, justifyContent: 'center'},
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: Colors.primaryColor,
  },
  imageView: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Platform.OS === 'ios' ? hp(6) : hp(1),
  },
  logo: {
    height: moderateScale(87),
    width: wp(75),
    resizeMode: 'contain',
    marginVertical: moderateScale(30),
  },

  welcomeView: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcome: {
    height: hp(55),
    width: wp(75),
  },
  bottom: {
    position: 'absolute',
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: moderateScale(20),
    bottom: moderateScale(40),
  },
  btn: {
    width: '100%',
    alignSelf: 'center',
    backgroundColor: Colors.white,
    borderColor: Colors.borderLight,
    borderRadius: moderateScale(20),
  },
  btnTxt: {
    color: Colors.primaryColor,
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(18),
    textAlign: 'center',
  },
});

export default Styles;
