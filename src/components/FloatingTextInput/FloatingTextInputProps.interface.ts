import {
  ReturnKeyTypeOptions,
  KeyboardTypeOptions,
  ViewStyle,
} from "react-native";
interface FloatingTextInputProps {
  value?: string;
  onChangeText: (text: string) => void;
  label?: string | null;
  isDisabled?: boolean;
  returnKeyType?: ReturnKeyTypeOptions;
  isSecure?: boolean;
  pointerEvents?: "box-none" | "none" | "box-only" | "auto" | undefined;
  style?: ViewStyle;
  isRequired?: boolean;
  onSecureTextPress?: () => void;
  onCouponsPress?: () => void;
  onCouponRemovePress?: () => void;
  onPhoneEditPress?: () => void;
  onCouponsChangePress?: () => void;
  error?: FormikErrorsAndTouched | any;
  touched?: FormikErrorsAndTouched | any;
  keyboardType?: KeyboardTypeOptions | undefined;
  multiline?: boolean;
  placeholder?: string | undefined;
  leftIcon?: _SourceUri;
  rightIcon?: _SourceUri;
  coupon?: string | null;
  containerStyle?: ViewStyle;
  isPhone?: boolean;
  inputStyle?: ViewStyle;
  textAlignVertical?: any;
  maxLength?: number;
  isloading?: boolean;
}
interface FormikErrorsAndTouched {
  [key: string]: string | boolean;
}

export default FloatingTextInputProps;
