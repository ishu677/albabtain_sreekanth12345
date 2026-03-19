import { ViewStyle, TextStyle } from "react-native";

interface MessageHeaderProps {
  textColor?: string | null;
  style?: ViewStyle;
  textStyle?: TextStyle;
  title?: string | null;
  headerFontSize?: number;
  headerMain?: boolean;
  leftIcon?: _SourceUri;
  rightIcon?: _SourceUri;
  data?: any;
  onPressRight?: () => void;
  onPressLeft?: () => void;
}

export default MessageHeaderProps;
