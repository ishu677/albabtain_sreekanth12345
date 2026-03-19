import {StyleSheet} from 'react-native';
import Colors from '../../constants/Colors';
//import Typography from '../../constants/fontSize';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from '../../constants/Dimentions';

const styles = StyleSheet.create<any>({
  container: {
    width: '100%',
    borderRadius: 12,
    alignSelf: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    height: hp(6),
    // backgroundColor: Colors.PRIMARY[100],
    top: hp(7),
  },
  selectButtonStyle: {
    width: '50%',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    // borderColor: Colors.PRIMARY[300],
    // backgroundColor: Colors.PRIMARY[600],
    height: hp(6),
  },
  unSelectButtonStyle: {
    width: '50%',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    //borderColor: Colors.PRIMARY[300],
    // backgroundColor: Colors.PRIMARY[100],
    height: hp(6),
  },
  buttonTextStyle: {
    // color: Colors.PRIMARY[800],
    // ...Typography.H6Semibold13,
  },
});

export default styles;
