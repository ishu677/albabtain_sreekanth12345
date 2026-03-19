import React, { FC, useEffect, useState } from "react";
import { Image, View, Text } from "react-native";
import styles from "./HeaderMain.styles";
import { Images, Colors } from "../../constants";
import { useTranslation } from "react-i18next";
import TouchableOpacity from "../TouchableOpacity/touchableOpacity";
import HeaderMainProps from "./HeaderMainProps.interface";
import CartBadge from "../CartBadge/CartBadge";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { NavigationScreens } from "../../navigations/NavigationScreens";

const HeaderMain: FC<HeaderMainProps> = ({
  onPressRight1,
  onPressRight2,
  title,
  rightIcon1,
  rightIcon2,
  leftIcon,
  isCart,
}) => {
  const { t } = useTranslation();
  const [languageSel, setLanguage] = useState<string>("");
  const navigation = useNavigation();

  useEffect(()=>{
    getLanguageAction();
  },[]);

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
      {leftIcon && <Image source={leftIcon} style={styles.leftIcon} />}
      <Text style={styles.titleText}>{title}</Text>
      <View style={styles.rightTile}>
          <TouchableOpacity
                  onPress={()=>{
                    navigation.navigate(NavigationScreens.ChangeLanguage);
                  }}
                  style={{alignItems:'center',flexDirection:'row',marginHorizontal:12}}>
                  <Text style={{marginRight:3,color:Colors.black,fontSize:18,fontWeight:'600'}}>
                    {languageSel.toUpperCase()}
                  </Text>
                  <FontAwesome name="angle-down" style={{fontSize:20,color:Colors.black}}/>
          </TouchableOpacity>
        {isCart ? (
          <CartBadge onPress={() => onPressRight1 && onPressRight1?.()} />
        ) : (
          rightIcon1 && (
            <TouchableOpacity
              onPress={() => (onPressRight1 ? onPressRight1() : null)}
            >
              <Image
                source={rightIcon1}
                style={[styles.rightIcon1, { tintColor: Colors.black }]}
                resizeMode="contain"
              />
            </TouchableOpacity>
          )
        )}
        {rightIcon2 && (
          <TouchableOpacity
            onPress={() => (onPressRight2 ? onPressRight2() : null)}
          >
            <Image
              source={rightIcon2}
              style={[styles.rightIcon2, { tintColor: Colors.black }]}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default HeaderMain;
