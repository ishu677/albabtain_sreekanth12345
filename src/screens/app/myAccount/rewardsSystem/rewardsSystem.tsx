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
// import styles from "./MyWallet.styles";
import {
  LoyalityDetails,
  redeemHistoryData,
  redeemPoints,
  walletHistoryApi,
} from "../../../../services/appServices";

type MyWalletScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.MyWallet
>;

const rewardsSystem: FC = () => {
  const navigation = useNavigation<MyWalletScreenNavigationType>();
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<any>([]);
  const moment = require("moment");

  useEffect(() => {
    fetchHistory();
  }, [isFocused]);

  const fetchHistory = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    let otpData = {
      user_id: 584,
    };
    setLoading(true);
    redeemHistoryData(otpData, lang).then((response) => {
      console.log(response.data, "sasaedddf");
      setData(response.data);
      setLoading(false);
    });
  };

  const goBack = () => {
    navigation.goBack();
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("hm_rewarding_system")}
        onPress={goBack}
        rightIcon={Images.wallet11}
        onPressRight={() => {
          navigation.navigate("MyWallet");
        }}
        // hidelng={null}
      />

      <View style={{ paddingHorizontal: 20 }}>
        <TouchableOpacity
          onPress={() => navigation.navigate("MyPoints")}
          style={{
            height: 50,
            borderRadius: 10,
            width: "100%",
            backgroundColor: Colors.white,
            marginTop: 20,
            elevation: 3,
            shadowColor: Colors.backgroundColor1,
            shadowOffset: { height: 1, width: 1 },
            shadowRadius: 2,
            shadowOpacity: 0.3,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingHorizontal: 10,
          }}
        >
          <View style={{ flexDirection: "row" }}>
            <Image
              style={{ height: 30, width: 30 }}
              source={Images.reward}
              resizeMode="contain"
            />
            <Text
              style={{
                alignSelf: "center",
                marginLeft: 15,
                fontSize: 16,
                fontWeight: "600",
                fontFamily: Fonts.Montserrat_SemiBold,
              }}
            >
           {t("MyPoints")}
            </Text>
          </View>
          <Image
            style={{
              height: 30,
              width: 30,
              transform: [{ rotateY: "180deg" }],
            }}
            source={Images.arrow_left}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate("ReferAFriend");
          }}
          style={{
            height: 50,
            borderRadius: 10,
            width: "100%",
            backgroundColor: Colors.white,
            marginTop: 20,
            elevation: 3,
            shadowColor: Colors.backgroundColor1,
            shadowOffset: { height: 1, width: 1 },
            shadowRadius: 2,
            shadowOpacity: 0.3,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingHorizontal: 10,
          }}
        >
          <View style={{ flexDirection: "row" }}>
            <Image
              style={{ height: 30, width: 30 }}
              source={Images.refer1}
              resizeMode="contain"
            />
            <Text
              style={{
                alignSelf: "center",
                marginLeft: 15,
                fontSize: 16,
                fontWeight: "600",
                fontFamily: Fonts.Montserrat_SemiBold,
              }}
            >
         {t("ReferAFriend")}
            </Text>
          </View>
          <Image
            style={{
              height: 30,
              width: 30,
              transform: [{ rotateY: "180deg" }],
            }}
            source={Images.arrow_left}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate("MembershipPrivileges");
          }}
          style={{
            height: 50,
            borderRadius: 10,
            width: "100%",
            backgroundColor: Colors.white,
            marginTop: 20,
            elevation: 3,
            shadowColor: Colors.backgroundColor1,
            shadowOffset: { height: 1, width: 1 },
            shadowRadius: 2,
            shadowOpacity: 0.3,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingHorizontal: 10,
          }}
        >
          <View style={{ flexDirection: "row" }}>
            <Image
              style={{ height: 30, width: 30 }}
              source={Images.membercard}
              resizeMode="contain"
            />
            <Text
              style={{
                alignSelf: "center",
                marginLeft: 15,
                fontSize: 16,
                fontWeight: "600",
                fontFamily: Fonts.Montserrat_SemiBold,
              }}
            >
            {t("MembershipPrivileges")}
            </Text>
          </View>
          <Image
            style={{
              height: 30,
              width: 30,
              transform: [{ rotateY: "180deg" }],
            }}
            source={Images.arrow_left}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate("rewardsHistory");
          }}
          style={{
            height: 50,
            borderRadius: 10,
            width: "100%",
            backgroundColor: Colors.white,
            marginTop: 20,
            elevation: 3,
            shadowColor: Colors.backgroundColor1,
            shadowOffset: { height: 1, width: 1 },
            shadowRadius: 2,
            shadowOpacity: 0.3,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingHorizontal: 10,
          }}
        >
          <View style={{ flexDirection: "row" }}>
            <Image
              style={{ height: 30, width: 30 }}
              source={Images.membercard1}
              resizeMode="contain"
            />
            <Text
              style={{
                alignSelf: "center",
                marginLeft: 15,
                fontSize: 16,
                fontWeight: "600",
                fontFamily: Fonts.Montserrat_SemiBold,
              }}
            >
              
              {t("GiftHistory")}
            </Text>
          </View>
          <Image
            style={{
              height: 30,
              width: 30,
              transform: [{ rotateY: "180deg" }],
            }}
            source={Images.arrow_left}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default rewardsSystem;
