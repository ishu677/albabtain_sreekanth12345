import React, { FC, useState, useEffect } from "react";
import { Image, View, Text } from "react-native";
import styles from "./Header.styles";
import { Images, Colors } from "../../constants";
import { useTranslation } from "react-i18next";
import TouchableOpacity from "../TouchableOpacity/touchableOpacity";
import HeaderProps from "./HeaderProps.interface";
import CartBadge from "../CartBadge/CartBadge";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { NavigationScreens } from "../../navigations/NavigationScreens";

const Header: FC<HeaderProps> = ({
  onPress,
  title,
  rightIcon,
  leftIcon,
  onPressRight,
  isCart,
  hideLng,
  titleStyle
}) => {
  const { t } = useTranslation();
  const [languageSel, setLanguage] = useState<string>("");
  const navigation = useNavigation();

  useEffect(() => {
    getLanguageAction();
  }, []);

  const getLanguageAction = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    if (lang !== null && lang !== undefined) {
      setLanguage(lang);
    } else {
      setLanguage("en");
    }
  };

  return (
    <View style={styles.headerContainer}>
      {leftIcon && (
        <TouchableOpacity onPress={() => (onPress ? onPress() : null)}>
          <Image source={leftIcon} style={[styles.leftIcon]} />
        </TouchableOpacity>
      )}
      <View style={{ flex: 1 }}>
        <Text numberOfLines={1} style={[styles.titleText, titleStyle]}>
          {title}
        </Text>
      </View>
      {hideLng ? null : (
        <TouchableOpacity
          onPress={() => {
            navigation.navigate(NavigationScreens.ChangeLanguage);
          }}
          style={{
            alignItems: "center",
            flexDirection: "row",
            marginHorizontal: 12,
          }}
        >
          <Text style={{ marginRight: 3, color: Colors.primaryColor }}>
            {languageSel.toUpperCase()}
          </Text>
          <FontAwesome
            name="angle-down"
            style={{ fontSize: 22, color: Colors.black }}
          />
        </TouchableOpacity>
      )}
      {isCart ? (
        <CartBadge onPress={() => onPressRight && onPressRight?.()} />
      ) : rightIcon ? (
        <TouchableOpacity onPress={() => onPressRight && onPressRight?.()}>
          <Image
            source={rightIcon}
            style={styles.rightView}
            resizeMode="contain"
          />
        </TouchableOpacity>
      ) : (
        <View />
      )}
    </View>
  );
};

export default Header;
