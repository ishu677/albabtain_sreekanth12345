import { Image, View } from "react-native";
import styles from "./styles";
import { FC } from "react";
import { Images } from "../../constants";
//Custom Component
import TouchableOpacity from "../TouchableOpacity/touchableOpacity";
import TextView from "../TextView/TextView";

interface CheckBoxProps {
  isChecked?: boolean;
  onPress?: () => void;
  boxTitle?: string | null;
}

const CheckBox: FC<CheckBoxProps> = ({ isChecked, onPress, boxTitle }) => {
  const { container, checkBoxImageView, title } = styles;
  const iconName = isChecked
    ? Images.square_checkbox_checked
    : Images.square_checkbox_unchecked;

  return (
    <View style={container}>
      <TouchableOpacity onPress={onPress}>
        <Image source={iconName} style={checkBoxImageView} />
      </TouchableOpacity>
      <TextView style={title}>{boxTitle}</TextView>
    </View>
  );
};

export default CheckBox;
