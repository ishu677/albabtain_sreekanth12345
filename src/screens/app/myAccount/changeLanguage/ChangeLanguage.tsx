import React, { FC, useEffect, useState } from "react";
import { View, ImageBackground, Text, I18nManager } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import RNRestart from "react-native-restart";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { RFValue } from "react-native-responsive-fontsize";
import { AppStackProps } from "../../../../@types";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import styles from "./ChangeLanguage.styles";
import { DropdownPicker, Header, Button } from "../../../../components";

import { Images } from "../../../../constants";

type ChangeLanguageScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.ChangeLanguage
>;

const ChangeLanguage: FC = () => {
  const navigation = useNavigation<ChangeLanguageScreenNavigationType>();
  const { t, i18n } = useTranslation();
  const [languageSel, setLanguage] = useState<string>("");
  const isFocused = useIsFocused();
  const [loading, setLoading] = useState<boolean>(false);

  let data = [
    { label: t("english"), value: "en" },
    { label: t("arabic"), value: "ar" },
  ];

  useEffect(() => {
    getLanguageAction();
  }, [isFocused]);

  const getLanguageAction = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    if (lang !== null && lang !== undefined) {
      setLanguage(lang);
    } else {
      setLanguage("en");
    }
  };

  const setLanguageAction = async () => {
    setLoading(true);
    await AsyncStorage.setItem("@Language", languageSel);
    i18n.changeLanguage(languageSel).catch((err) => console.log(err));
    if (languageSel == "ar") {
      if (!I18nManager.isRTL) {
        I18nManager.forceRTL(true);
        setLoading(false);
        RNRestart.restart();
      } else {
        setLoading(false);
      }
    } else {
      if (I18nManager.isRTL) {
        I18nManager.forceRTL(false);
        setLoading(false);
        RNRestart.restart();
      } else {
        setLoading(false);
      }
    }
  };

  const onPressLanguage = (value: any) => {
    setLanguage(value);
  };

  const goToNotification = () => {
    //  navigation.navigate(NavigationScreens.Notification);
  };

  const goBack = () => {
    navigation.goBack();
  };

  const goToSupport = () => {
    navigation.navigate(NavigationScreens.Support);
  };
  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("pr_change_language")}
        onPress={goBack}
        hideLng
        titleStyle={{ fontSize: RFValue(22), fontWeight: '600' }}
      />
      <View style={styles.title}>
        <Text style={styles.titleText}>{t("pr_view_current")}</Text>
      </View>
      <View style={styles.dropdownTile}>
        <Text style={styles.languageText}>{t("pr_current_language")}</Text>
        <View style={styles.dropdown}>
          <DropdownPicker
            itemsData={data}
            onChangeValue={onPressLanguage}
            defaultValue={languageSel}
          />
        </View>
      </View>
      <View style={styles.bottom}>
        <Button
          onPress={() => {
            setLanguageAction();
          }}
          style={styles.btn}
          titleStyle={styles.btnTxt}
          title={t("save")}
          isLoading={loading}
        />
      </View>
    </View>
  );
};

export default ChangeLanguage;
