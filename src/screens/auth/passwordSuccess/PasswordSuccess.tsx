import React, { FC, useState, useEffect } from "react";
import { View, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AuthStackProps } from "../../../@types";
import { Images } from "../../../constants";
import { NavigationScreens } from "../../../navigations/NavigationScreens";
import { TextView, TouchableOpacity } from "../../../components";
import styles from "./PasswordSuccess.styles";

type PasswordSuccessScreenNavigationType = NativeStackNavigationProp<
  AuthStackProps,
  NavigationScreens.PasswordSuccess
>;

const PasswordSuccess: FC = (props: any) => {
  const { t } = useTranslation();
  const data = props?.route?.params;
  const navigation = useNavigation<PasswordSuccessScreenNavigationType>();

  useEffect(() => {
    let focusListener = navigation.addListener("focus", async () => {
      setTimeout(() => {
        navigation.navigate(NavigationScreens.Login);
      }, 4000);
    });
    return focusListener;
  }, [navigation]);

  const goToLogin = () => {
    navigation.navigate(NavigationScreens.Login);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={goToLogin}>
        <Image
          source={Images.success}
          style={styles.success}
          resizeMode="contain"
        />
      </TouchableOpacity>
      <View style={styles.titleView}>
        <TextView style={styles.title}>{data?.data.title}</TextView>
        <TextView style={styles.subTitle}>{data?.data.subTitle}</TextView>
      </View>
    </View>
  );
};

export default PasswordSuccess;
