interface HeaderProps {
  onPress?: Function;
  title?: string | null;
  headerFontSize?: number;
  headerMain?: boolean;
  leftIcon?: _SourceUri;
  rightIcon?: _SourceUri;
  onPressRight?: () => void;
  isCart?: boolean;
}

export default HeaderProps;
