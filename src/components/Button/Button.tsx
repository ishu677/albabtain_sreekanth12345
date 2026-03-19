import { FC } from "react";
import { ActivityIndicator, Image, View } from "react-native";
import Colors from "../../constants/Colors";
import TextView from "../TextView/TextView";
import _ from "lodash";
import TouchableOpacity from "../TouchableOpacity/touchableOpacity";
import { Images } from "../../constants";
import ButtonProps from "./ButtonProps.interface";
import styles from "./Styles";

const Button: FC<ButtonProps> = ({
  onPress,
  isLoading,
  indicatorColor,
  disabled,
  icon,
  showIcon,
  style,
  title,
  titleStyle,
  leftIcon,
  letfIconStyle,
}) => {
  const handleClick = () => {
    try {
      if (onPress) {
        _.debounce(onPress, 500)();
      }
    } catch (error) {
      console.warn("handleClick", error);
    }
  };

  return (
    <TouchableOpacity
      style={style}
      onPress={() => handleClick()}
      disabled={isLoading === true ? true : disabled}
    >
      <View
        style={
          disabled ? styles.disabledButtonContainer : styles.buttonContainer
        }
      >
        <View style={styles.touchableOpacityStyle}>
          {isLoading === true ? (
            <View style={styles.buttonView}>
              <View style={styles.indicatorStyle}>
                <ActivityIndicator color={indicatorColor} />
              </View>
            </View>
          ) : (
            <View style={styles.buttonView}>
              {leftIcon && (
                <Image
                  source={leftIcon}
                  style={[styles.iconStyle, letfIconStyle]}
                />
              )}
              <TextView
                style={[
                  disabled ? styles.disabledBtnText : styles.buttonText,
                  titleStyle,
                ]}
              >
                {title}
              </TextView>
              {icon && (
                <Image
                  source={icon}
                  style={[styles.iconStyle, disabled && styles.disabledBtnIcon]}
                />
              )}
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

Button.defaultProps = {
  title: "label",
  isLoading: false,
  indicatorColor: Colors.white,
  disabled: false,
  showIcon: false,
  icon: Images.arrow_right,
};

export default Button;
