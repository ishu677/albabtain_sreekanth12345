import React, { FC, useEffect, useState } from "react";
import { View, Image, SafeAreaView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AuthStackProps } from "../../../@types";
import { Images } from "../../../constants";
import { NavigationScreens } from "../../../navigations/NavigationScreens";
import { Button, TextView, TouchableOpacity } from "../../../components";
import { LocalStorage } from "../../../helpers/localstorage";
import * as Animatable from 'react-native-animatable';
import styles from "./Splash.styles";

type SplashScreenNavigationType = NativeStackNavigationProp<
  AuthStackProps,
  NavigationScreens.Splash
>;

const Splash: FC = () => {
  const navigation = useNavigation<SplashScreenNavigationType>();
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

  useEffect(() => {
    checkIfFirstTime();
    setTimeout(() => {
        navigation.navigate(isFirstTime ? "Welcome":"Login")
    }, 1800);
  }, [isFirstTime]);

  return (
    <SafeAreaView style={{flex:1,justifyContent:'center',alignItems:'center'}}>
        <View style={{height:"100%",width:'100%',alignSelf:'center'}}>
            <Image 
                source={require('../../../../assets/images/logoGif.gif')}
                style={{ height:'100%',width:'100%'}} />
        </View>
    </SafeAreaView>
  );
};

export default Splash;
