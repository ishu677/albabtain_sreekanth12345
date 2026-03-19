import React, {FC, useRef} from 'react';
import {
  TextInput,
  View,
  Image,
  TouchableWithoutFeedback,
  Animated,
  Text,
} from 'react-native';
import styles from './TextInput.styles';
import TextInputProps from './TextInputProps.interface';
import {Images} from '../../constants';
import TouchableOpacity from '../TouchableOpacity/touchableOpacity';
import {widthPercentageToDP as wp} from '../../constants/Dimentions';
import {Colors} from '../../constants';

const InputText: FC<TextInputProps> = ({
  inputRef,
  label,
  value,
  onChangeText,
  inputStyle,
  isDisabled,
  returnKeyType,
  onSubmitEditing,
  isSecure,
  isMultine,
  tileStyle,
  leftIcon,
  rightIcon,
  placeholder,
  keyboardType,
  onSecureTextPress,
  isRequired,
  touched,
  error,
}) => {
  const animatedValue = useRef(new Animated.Value(0));
  const returnAnimatedTitleStyles = {
    transform: [
      {
        translateY: animatedValue?.current?.interpolate({
          inputRange: [0, 1],
          outputRange: [value ? 3 : 22, 0],
          extrapolate: 'clamp',
        }),
      },
    ],
  };

  return (
    // <View style={[styles.inputContainer, tileStyle]}>
    <View
      style={[
        styles.inputContainer,
        tileStyle,
        {
          borderColor:
            error && touched ? Colors.ERROR[100] : Colors.borderColor1,
        },
      ]}>
      <TouchableWithoutFeedback onPress={() => inputRef?.current?.focus()}>
        <Animated.View
          style={[styles.labelContainer, returnAnimatedTitleStyles]}>
          <Text
            style={[
              styles.label,
              {
                color:
                  error && touched ? Colors.ERROR[600] : Colors.NEUTRAL[600],
              },
            ]}>
            {label}
            {isRequired && '*'}
          </Text>
        </Animated.View>
      </TouchableWithoutFeedback>
      {leftIcon && (
        <Image source={leftIcon} style={styles.leftIcon} resizeMode="contain" />
      )}
      <TextInput
        ref={inputRef}
        onSubmitEditing={onSubmitEditing}
        onChangeText={onChangeText}
        style={[
          styles.textInputStyle,
          inputStyle,
          onSecureTextPress && {width: wp(75)},
        ]}
        secureTextEntry={isSecure}
        editable={isDisabled}
        value={value}
        multiline={isMultine}
        returnKeyType={returnKeyType}
        placeholder={placeholder}
        keyboardType={keyboardType}
        placeholderTextColor={Colors.textColor1}
      />
      {rightIcon && (
        <Image
          source={rightIcon}
          style={styles.rightIcon}
          resizeMode="contain"
        />
      )}
      {onSecureTextPress && (
        <TouchableOpacity
          style={styles.eyeStyle}
          onPress={() => onSecureTextPress()}>
          <Image
            source={isSecure ? Images.eye_close : Images.eye_open}
            style={styles.eyeStyle}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default InputText;
