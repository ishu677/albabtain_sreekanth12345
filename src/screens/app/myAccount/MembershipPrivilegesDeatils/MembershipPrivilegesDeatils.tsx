import React, { FC, useEffect, useState, useRef } from "react";
import {
  View,
  Dimensions,
  Platform,
  Text,
  PermissionsAndroid,
  TouchableOpacity,
  Image,
  FlatList,
  useWindowDimensions,
} from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import { Header, TextView, Button, TabView } from "../../../../components";
import { WalletCardSpent, WalletCardEarning, MyWalletCard } from "../templates";
import RenderHtml, { RenderHTML } from "react-native-render-html";

// import styles from "./MyWallet.styles";
import {
  getHistoryDataView,
  LoyalityDetails,
  redeemHistoryData,
  redeemPoints,
  walletHistoryApi,
} from "../../../../services/appServices";
import { useSelector } from "react-redux";

type MyWalletScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.MyWallet
>;

const MembershipPrivilegesDeatils: FC = ({ route }) => {
  const navigation = useNavigation<MyWalletScreenNavigationType>();
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<any>([]);
  const moment = require("moment");
  const { userProfile } = useSelector((state: any) => state?.account);
  const { item, HeaderData } = route.params;
  const { width } = useWindowDimensions();
  const [language, setLanguage] = useState("en");


  const goBack = () => {
    navigation.goBack();
  };


  useEffect(() => {
    const loadLanguage = async () => {
      const lang = await AsyncStorage.getItem("@Language") || "ar";
      setLanguage(lang);
    };

    loadLanguage();
  }, []);


  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <Header
        leftIcon={Images.arrow_left}
        title={HeaderData}
        onPress={goBack}
        rightIcon={Images.wallet11}
      // hidelng={null}
      />
      <View style={{ paddingHorizontal: 10 }}>
        <Text style={{ alignSelf: "center", marginTop: 10 }}>{language === 'en' ? item?.name : item?.name_ar ?? "-"}</Text>
        <View
          style={{
            height: 140,
            width: "60%",
            borderRadius: 20,
            backgroundColor: "white",
            alignSelf: "center",
            marginTop: 10,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Image
            style={{
              height: "100%",
              width: "100%",
              paddingHorizontal: 80,
            }}
            source={{ uri: item.logo }}
            resizeMode="contain"
          />
        </View>
        <View style={{ alignSelf: "center" }}>
          <RenderHTML
            contentWidth={width}
            source={{
              html: `<!DOCTYPE html>
              <html lang="en">
                <head>
                <meta charset="UTF-8">
                <meta http-equiv="X-UA-Compatible" content="IE=edge">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Document</title>
                </head>
                <body style="color: black;">
                  ${language === 'en' ? item.description : item.description_ar ?? "-"}
                </body>
              </html>`,
            }}
          />
        </View>
      </View>
    </View>
  );
};

export default MembershipPrivilegesDeatils;
