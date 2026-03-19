import React from "react";
import { Text, TextStyle } from "react-native";
import { FC } from "react";

interface ITextProps {
  style?: TextStyle | Array<TextStyle>;
  children?: React.ReactNode;
  onPress?: () => void;
}

const TextView: FC<ITextProps> = ({ style, children, onPress }) => {
  return (
    <Text style={style} allowFontScaling={false} onPress={onPress}>
      {children}
    </Text>
  );
};

TextView.defaultProps = {};

export default TextView;
