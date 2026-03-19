import { ImageStyle, TextStyle, ViewStyle } from "react-native";
interface ButtonProps {
  onPress?: () => void;
  isLoading?: boolean;
  indicatorColor?: string;
  disabled?: boolean;
  icon?: _SourceUri;
  showIcon?: boolean;
  style?: ViewStyle;
  title?: string | null;
  titleStyle?: TextStyle;
  buttonColor?: string;
  leftIcon?: _SourceUri;
  letfIconStyle?: ImageStyle;
}
export default ButtonProps;
