import React, { FC, useRef } from "react";
import {
  TextInput,
  View,
  Image,
  TouchableWithoutFeedback,
  Animated,
  Text,
} from "react-native";
import styles from "./CustomTextInput.styles";
import CustomTextInputProps from "./CustomTextInputProps.interface";
import { Images } from "../../constants";
import TouchableOpacity from "../TouchableOpacity/touchableOpacity";
import { widthPercentageToDP as wp } from "../../constants/Dimentions";
import { Colors } from "../../constants";
import { moderateScale } from "react-native-size-matters";

const CustomTextInput: FC<CustomTextInputProps> = ({
  label,
  labelStyle,
  textInputViewStyle,
  placeHolder,
  placeHolderColor,
  textInputRef,
  onSubmitEditing,
  textValue,
  onChangeText,
  onSecureTextPress,
  onPress,
  multiline,
  keyboardType,
  returnKeyType,
  textInputStyle,
  secureTextEntry,
  inputMenthod,
  autoCapitalize,
  icon,
  iconViewStyle,
  rightIcon,
  leftIcon,
  props,
}) => {
  return (
    <View>
      {/******************** Label Textinput ***********/}
      {label ? (
        <View>
          <Text style={[styles.labelContainer, labelStyle]}>{label}</Text>
        </View>
      ) : null}

      {/*********************  Textinput  ************/}
      <TouchableOpacity
        onPress={() => (onPress ? onPress() : null)}
        style={textInputViewStyle}
      >
        <TextInput
          placeholder={placeHolder}
          placeholderTextColor={
            placeHolderColor ? placeHolderColor : Colors.placeHolderColor
          }
          ref={textInputRef}
          onSubmitEditing={onSubmitEditing}
          value={textValue}
          onChangeText={(text) => onChangeText(text)}
          multiline={multiline}
          keyboardType={keyboardType}
          returnKeyType={returnKeyType}
          textAlignVertical={multiline ? "top" : "center"}
          style={[
            {
              height: multiline ? moderateScale(90) : moderateScale(50),
            },
            textInputStyle,
          ]}
          secureTextEntry={secureTextEntry}
          {...props}
          // autoCapitalize={autoCapitalize || false}
        />
        {/* {icon ? <View style={[{}, { ...iconViewStyle }]}>{icon}</View> : null} */}
      </TouchableOpacity>
    </View>
  );
};

export default CustomTextInput;
