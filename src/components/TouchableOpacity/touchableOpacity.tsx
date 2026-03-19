import {FC} from 'react';
import PropTypes from 'prop-types';
import {
  TouchableOpacity as TouchableOpacityButton,
  ViewStyle,
} from 'react-native';
interface TouchableOpacityProps {
  style?: ViewStyle;
  children?: React.ReactNode;
  onPress?: () => void;
  disabled?: boolean;
}

const TouchableOpacity: FC<TouchableOpacityProps> = ({
  style,
  children,
  onPress,
  disabled,
}) => {
  return (
    <TouchableOpacityButton
      onPress={onPress}
      style={style}
      disabled={disabled}
      activeOpacity={disabled ? 0 : 0.7}>
      {children}
    </TouchableOpacityButton>
  );
};

TouchableOpacity.propTypes = {
  children: PropTypes.node,
  style: PropTypes.object,
  onPress: PropTypes.func,
  disabled: PropTypes.bool,
};

TouchableOpacity.defaultProps = {
  disabled: false,
};

export default TouchableOpacity;
