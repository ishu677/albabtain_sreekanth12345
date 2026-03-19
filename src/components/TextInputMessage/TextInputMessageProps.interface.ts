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

interface TextInputMessageProps {
  // inputLabel?: string;
  //
  // label?: string | null;
  // value?: string;
  // onChangeText?: (text: string) => void;
  // inputStyle?: TextStyle;
  // isDisabled?: boolean;
  // returnKeyType?: ReturnKeyTypeOptions;
  // onSubmitEditing?: () => void;
  // isSecure?: boolean;
  // isMultine?: boolean;
  // tileStyle?: ViewStyle;
  // rightIcon?: _SourceUri;
  // leftIcon?: _SourceUri;
  // placeholder?: string | undefined;
  // keyboardType?: KeyboardTypeOptions | undefined;
  // onSecureTextPress?: () => void;
  // isRequired?: boolean;
  // touched?: FormikErrorsAndTouched | any;
  // error?: FormikErrorsAndTouched | any;
  inputRef?: React.RefObject<TextInput>;
  isFocused?: boolean;
  // fromNotes;
  mainContainer?: ViewStyle;
  //  darkLabel;
  customeLabelStyle?: ViewStyle;
  // fromPhone;
  // isdropDown;
  // messageLenght;
  // inputHeight;
  placeholder?: string;
  inputHeight: number;
  onPressSend?: () => void;
  viewTextStyle?: ViewStyle;
  leftIcon?: _SourceUri;
  rightIcon?: _SourceUri;
  leftIconBackground?: string;
  textInputStyle?: ViewStyle;
  props?: TextInputProps;
  onChangeText?: any;
}

export default TextInputMessageProps;
