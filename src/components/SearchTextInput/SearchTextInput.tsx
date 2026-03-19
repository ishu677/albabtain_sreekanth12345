import React, { FC } from "react";
import {
  TextInput,
  View,
  Image,
  Touchable,
  TouchableOpacity,
} from "react-native";
import { Fonts } from "../../constants";
import { TextView } from "../index";
import Styles from "./SearchTextInput.styles";
import SearchTextInputProps from "./SearchTextInputProps.interface";
import styles from "./SearchTextInput.styles";
const SearchTextInput: FC<SearchTextInputProps> = ({
  refs,
  value,
  onChangeText,
  inputStyle,
  searchTileStyle,
  isDisabled,
  returnKeyType,
  textOnSubmit,
  onPressRight,
  isSecure,
  isMultine,
  placholderText,
  rightIcon,
  leftIcon,
}) => {
  return (
    <View style={[Styles.searchContainer, searchTileStyle]}>
      <View style={styles.searchTile}>
        {leftIcon && <Image source={leftIcon} style={Styles.leftIconStyle} />}
        <TextInput
          ref={refs}
          onChangeText={(text: string) => onChangeText(text)}
          style={[Styles.textInputStyle, inputStyle]}
          secureTextEntry={isSecure}
          editable={isDisabled}
          value={value}
          placeholder={placholderText}
          multiline={isMultine}
          returnKeyType={returnKeyType}
        />
      </View>
      {rightIcon && (
        <TouchableOpacity onPress={() => onPressRight && onPressRight?.()}>
          <Image source={rightIcon} style={Styles.righIconStyle} />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default SearchTextInput;
