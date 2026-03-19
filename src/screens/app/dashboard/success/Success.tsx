import React, { FC, useState, useEffect } from "react";
import { View, Image, ImageBackground } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AppStackProps } from "../../../../@types";
import { Images } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import { TextView, TouchableOpacity } from "../../../../components";
import styles from "./Success.styles";

type SuccessScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Success
>;

const Success: FC = (props: any) => {
  const { t } = useTranslation();

  const navigation = useNavigation<SuccessScreenNavigationType>();

  useEffect(() => {
    let focusListener = navigation.addListener("focus", async () => {
      setTimeout(() => {
        navigation.navigate(NavigationScreens.Home);
      }, 3000);
    });
    return focusListener;
  }, [navigation]);

  const goToLogin = () => {
    navigation.navigate(NavigationScreens.Home);
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        style={styles.bg}
        source={Images.success_bg}
        resizeMode="contain"
      >
        <TouchableOpacity onPress={goToLogin}>
          <Image
            source={Images.success}
            style={styles.success}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </ImageBackground>
      <View style={styles.titleView}>
        <TextView style={styles.title}>{t("ss_thanks_for_booking")}</TextView>
        <TextView style={styles.subTitle}>{t("ss_details_shared")}</TextView>
      </View>
    </View>
  );
};

export default Success;
