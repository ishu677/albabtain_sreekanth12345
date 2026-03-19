import {
  TextInput,
  ReturnKeyTypeOptions,
  TextStyle,
  ViewStyle,
  KeyboardTypeOptions,
  TextInputProps,
} from "react-native";

interface FormikErrorsAndTouched {
  [key: string]: string | boolean;
}

interface CustomTextInput {
  label?: string | null;
  labelStyle?: TextStyle;
  textInputViewStyle?: ViewStyle;
  placeHolder?: string;
  placeHolderColor?: string;
  textInputRef?: React.RefObject<TextInput>;
  onSubmitEditing?: (event: any) => void;
  inputMenthod?: (text: string) => void;
  textValue?: string;
  onChangeText: (text: string) => void;
  onSecureTextPress?: () => void;
  onPress?: () => void;
  multiline?: boolean;
  keyboardType?: KeyboardTypeOptions;
  returnKeyType?: ReturnKeyTypeOptions;
  textInputStyle?: ViewStyle;
  secureTextEntry?: boolean;
  icon?: ViewStyle;
  rightIcon?: _SourceUri;
  leftIcon?: _SourceUri;
  iconViewStyle?: ViewStyle;
  autoCapitalize?: string | null | undefined;
  props?: TextInputProps;
}

export default CustomTextInput;
