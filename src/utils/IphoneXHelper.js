import {Dimensions, Platform, StatusBar} from 'react-native';

export function isIphoneX() {
  const dimensionValue = Dimensions.get('window');
  return (
    Platform.OS === 'ios' &&
    !Platform.isPad &&
    !Platform.isTVOS &&
    (dimensionValue.height === 780 ||
      dimensionValue.width === 780 ||
      dimensionValue.height === 812 ||
      dimensionValue.width === 812 ||
      dimensionValue.height === 844 ||
      dimensionValue.width === 844 ||
      dimensionValue.height === 896 ||
      dimensionValue.width === 896 ||
      dimensionValue.height === 926 ||
      dimensionValue.width === 926)
  );
}

export function ifIphoneX(iphoneXStyle, regularStyle) {
  if (isIphoneX()) {
    return iphoneXStyle;
  }
  return regularStyle;
}

export function getStatusBarHeight(safe) {
  return Platform.select({
    ios: ifIphoneX(safe ? 44 : 30, 20),
    android: StatusBar.currentHeight,
    default: 0,
  });
}

export function getBottomSpace() {
  return isIphoneX() ? 34 : 0;
}
