import React, { FC, useState, useEffect } from "react";
import { View, Image, ImageBackground } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AppStackProps } from "../../../../@types";
import { Images } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import { TextView, TouchableOpacity } from "../../../../components";
import styles from "./SuccessRefund.styles";

type SuccessRefundScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.SuccessRefund
>;

const SuccessRefund: FC = (props: any) => {
  const { t } = useTranslation();

  const navigation = useNavigation<SuccessRefundScreenNavigationType>();

  useEffect(() => {
    let focusListener = navigation.addListener("focus", async () => {
      setTimeout(() => {
        navigation.navigate("My Bookings");
      }, 3000);
    });
    return focusListener;
  }, [navigation]);

  const goToHome = () => {
    navigation.navigate("My Bookings");
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={goToHome}>
        <Image
          source={Images.success}
          style={styles.success}
          resizeMode="contain"
        />
      </TouchableOpacity>
      <View style={styles.titleView}>
        <TextView style={styles.title}>{t("rf_refund_request")}</TextView>
      </View>
    </View>
  );
};

export default SuccessRefund;
