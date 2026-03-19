import {StyleSheet} from 'react-native';

import Colors from '../../constants/Colors';
//import {Typography} from '../../constants';

const styles = StyleSheet.create<any>({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  checkBoxImageView: {
    width: 24,
    height: 24,
  },
  title: {
    //color: Colors.PRIMARY[800],
    // ...Typography.BodyRegular12,
    left: 6,
  },
});

export default styles;
