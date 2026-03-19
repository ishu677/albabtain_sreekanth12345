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

const MembershipPrivilegesHistory: FC = ({ route }) => {
  const navigation = useNavigation<MyWalletScreenNavigationType>();
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<any>([]);
  const moment = require("moment");
  const { userProfile } = useSelector((state: any) => state?.account);
  const { viewAllData, HeaderData } = route.params;

  const fetchLoyality = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    let reqData = {
      lang: lang,
      membership_category_id: viewAllData,
    };
    // setLoading(true);
    getHistoryDataView(reqData).then((response: any) => {
      console.log(JSON.stringify(response), "this is data122");
      setData(response.data);
      setLoading(false);
    });
  };

  const goBack = () => {
    navigation.goBack();
  };

  const RedeemPoints = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    let otpData = {
      user_id: userProfile.data?.id,
      points: Number(500),
    };
    setLoading(true);
    redeemPoints(otpData, lang).then((response) => {
      setLoading(false);
    });
  };
  useEffect(() => {
    fetchLoyality();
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

      {data.length > 0 ? (
        <View style={{ paddingHorizontal: 10 }}>
          <FlatList
            data={data}
            keyExtractor={(item) => item.id}
            columnWrapperStyle={{ gap: 10 }}
            numColumns={2}
            renderItem={({ item }) => {
              return (
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate("MembershipPrivilegesDeatils", {
                      item: item,
                      HeaderData: item.category_name,
                    });
                  }}
                >
                  <Text style={{ marginTop: 10 }}>{item.name}</Text>

                  <View
                    style={{
                      height: 100,
                      width: "auto",
                      backgroundColor: Colors.white,
                      borderRadius: 10,
                      alignItems: "center",
                      justifyContent: "center",
                      marginTop: 5,
                      // flex: 1,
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
                </TouchableOpacity>
              );
            }}
          />
        </View>
      ) : (
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
            marginTop: -20,
          }}
        >
          <Text
            style={{ marginTop: 10 }}
          >{`No ${HeaderData} is Avaliable`}</Text>
        </View>
      )}
    </View>
  );
};

export default MembershipPrivilegesHistory;
