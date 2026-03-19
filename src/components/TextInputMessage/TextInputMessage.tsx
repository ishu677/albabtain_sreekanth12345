import React, { FC, useRef } from "react";
import {
  TextInput,
  View,
  Image,
  TouchableWithoutFeedback,
  Animated,
  Text,
} from "react-native";
import styles from "./TextInputMessage.styles";
import TextInputMessageProps from "./TextInputMessageProps.interface";
import { Images } from "../../constants";
import TouchableOpacity from "../TouchableOpacity/touchableOpacity";

import { Colors } from "../../constants";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../constants/Dimentions";
const TextInputMessage: FC<TextInputMessageProps> = ({
  inputRef,
  inputHeight,
  onPressSend,
  viewTextStyle,
  leftIcon,
  rightIcon,
  leftIconBackground,
  textInputStyle,
  placeholder,
  onChangeText,
  props,
}) => {
  return (
    <View style={[styles.mainTile, viewTextStyle]}>
      {/********************* Left Icon  ************/}
      {/* {leftIcon ? (
        <View
          style={[
            styles.leftIconView,
            {
              backgroundColor: leftIconBackground
                ? leftIconBackground
                : Colors.white,
            },
          ]}
        >
          {<Image source={leftIcon} />}
        </View>
      ) : null} */}
      {/*********************  Textinput  ************/}
      <View style={styles.titleView}>
        <TextInput
          multiline={true}
          placeholder={placeholder}
          placeholderTextColor={Colors.black}
          style={[
            styles.textInput,
            textInputStyle,
            { height: Math.max(hp(4), inputHeight) },
          ]}
          selectionColor={"#22243a"}
          ref={inputRef}
          onChangeText={onChangeText}
          {...props}
        />
      </View>

      {rightIcon ? (
        // &&
        // Math.max(30, inputHeight) < 38 &&
        // messageLenght < 25
        <TouchableOpacity onPress={() => onPressSend && onPressSend()}>
          <View style={styles.rightView}>
            <Image style={styles.sendIcon} source={Images.send} />
          </View>
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

export default TextInputMessage;
