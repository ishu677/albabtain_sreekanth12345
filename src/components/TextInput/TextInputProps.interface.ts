import {
  TextInput,
  ReturnKeyTypeOptions,
  TextStyle,
  ViewStyle,
  KeyboardTypeOptions,
} from 'react-native';

interface FormikErrorsAndTouched {
  [key: string]: string | boolean;
}

interface TextInputProps {
  inputRef?: React.RefObject<TextInput>;
  label?: string | null;
  value?: string;
  onChangeText?: (text: string) => void;
  inputStyle?: TextStyle;
  tileStyle?: ViewStyle;
  inputLabel?: string;
  isDisabled?: boolean;
  returnKeyType?: ReturnKeyTypeOptions;
  onSubmitEditing?: () => void;
  isSecure?: boolean;
  isMultine?: boolean;
  rightIcon?: _SourceUri;
  leftIcon?: _SourceUri;
  placeholder?: string | undefined;
  keyboardType?: KeyboardTypeOptions | undefined;
  onSecureTextPress?: () => void;
  error?: FormikErrorsAndTouched | any;
  touched?: FormikErrorsAndTouched | any;
  isRequired?: boolean;
}

export default TextInputProps;
