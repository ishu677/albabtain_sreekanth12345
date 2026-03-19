import React, { FC, useEffect, useState } from "react";
import { View, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AuthStackProps } from "../../../@types";
import { Images } from "../../../constants";
import { NavigationScreens } from "../../../navigations/NavigationScreens";
import { Button, TextView, TouchableOpacity } from "../../../components";
import { LocalStorage } from "../../../helpers/localstorage";

import styles from "./Welcome.styles";

type WelcomeScreenNavigationType = NativeStackNavigationProp<
  AuthStackProps,
  NavigationScreens.Welcome
>;

const Welcome: FC = () => {
  const navigation = useNavigation<WelcomeScreenNavigationType>();
  const { t } = useTranslation();
  const [isFirstTime, setIsFirstTime] = useState<boolean>(true);

  useEffect(() => {
    checkIfFirstTime();
  }, []);

  const checkIfFirstTime = async () => {
    try {
      const value = await LocalStorage.read("@app:isFirstTime");
      if (value == null || value == false) {
        // First time opening the app
        setIsFirstTime(true);
      } else {
        // App has been opened before
        setIsFirstTime(false);
      }
    } catch (error) {
      console.error("Error reading from AsyncStorage:", error);
    }
  };

  const handleSubmit = () => {
    LocalStorage.save("@app:isFirstTime", true);
    navigation.navigate(NavigationScreens.Login);
  };

  return (
    <>
      {isFirstTime ? (
        <View style={styles.container}>
          <View style={styles.imageView}>
            <Image
              source={Images.logo_light}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
          <View style={styles.welcomeView}>
            <Image
              source={Images.welcome}
              style={styles.welcome}
              resizeMode="contain"
            />
          </View>
          <View style={styles.bottom}>
            <Button
              onPress={() => {
                handleSubmit();
              }}
              style={styles.btn}
              titleStyle={styles.btnTxt}
              title={t("wl_get_started")}
            />
          </View>
        </View>
      ) : null}
    </>
  );
};

export default Welcome;
