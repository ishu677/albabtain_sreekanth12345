import {StyleSheet} from 'react-native';

const styles = StyleSheet.create<any>({
  loaderView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: `rgba(0,0,0,${0.4})`,
  },
  loader: {height: 70, width: 70},
});

export default styles;
