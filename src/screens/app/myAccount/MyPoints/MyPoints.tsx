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
import { useSelector } from "react-redux";

type MyWalletScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.MyWallet
>;

const MyPoints: FC = () => {
  const navigation = useNavigation<MyWalletScreenNavigationType>();
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<any>([]);

  const moment = require("moment");
  const { userProfile } = useSelector((state: any) => state?.account);

  const fetchLoyality = async () => {


    const lang = await AsyncStorage.getItem("@Language");
    let reqData = {
      lang: lang,
      user_id: userProfile.data?.id,
    };
    // setLoading(true);
    LoyalityDetails(reqData).then((response: any) => {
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
        title={"My Points"}
        onPress={goBack}
        rightIcon={Images.wallet11}
        // hidelng={null}
      />

      <View style={{ paddingHorizontal: 20 }}>
        <View
          style={{
            width: "100%",
            backgroundColor: Colors.white,
            borderRadius: 10,
            padding: 20,
            marginTop: 20,
          }}
        >
          <View
            style={{
              height: 52,
              backgroundColor: "#F8FCFF",
              borderRadius: 9,
              alignItems: "center",
              justifyContent: "space-between",
              flexDirection: "row",
              paddingHorizontal: 10,
            }}
          >
            <Text
              style={{
                alignSelf: "center",
                marginLeft: 15,
                fontSize: 13,
                fontWeight: "500",
                fontFamily: Fonts.Montserrat_SemiBold,
              }}
            >
              Total Rewards Points
            </Text>
            <View style={{ flexDirection: "row" }}>
              <Image
                style={{ height: 30, width: 30 }}
                source={Images.star1}
                resizeMode="contain"
              />
              <Text
                style={{
                  alignSelf: "center",
                  marginLeft: 5,
                  fontSize: 16,
                  fontWeight: "600",
                  fontFamily: Fonts.Montserrat_SemiBold,
                  color: "#FF8C04",
                }}
              >
                {data?.master_points}
              </Text>
            </View>
          </View>

          <View
            style={{
              height: 5,
              width: "100%",
              backgroundColor: "#F2F2F2",
              borderRadius: 5,
              marginTop: 20,
            }}
          ></View>
          {data?.loyalityInfo && (
            <View
              style={{
                height: 5,
                width: `${Math.round(
                  (data?.loyalityInfo[0]?.id * 100) / data.loyalityList.length
                )}%`,
                backgroundColor: "red",
                borderRadius: 5,
                // marginTop: 20,
                marginTop: -5,
              }}
            ></View>
          )}

          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            {data?.loyalityList?.map((item, index) => {
              return (
                <View
                  style={{
                    marginTop: 10,
                    flex: 1,
                    alignItems: "flex-end",
                  }}
                >
                  <Image
                    style={{ height: 30, width: 30 }}
                    source={{ uri: item.icon }}
                    resizeMode="contain"
                  />
                  <Text
                    style={{
                      //   alignSelf: "center",
                      //   marginLeft: 15,
                      fontSize: 13,
                      fontWeight: "500",
                      fontFamily: Fonts.Montserrat_SemiBold,
                      color: "#707070",
                      // width: "100%",
                    }}
                  >
                    {item.name}
                  </Text>
                </View>
              );
            })}
          </View>

          <TouchableOpacity
            onPress={() => {
              navigation.navigate("RedeemNow", { points: data?.master_points });
              // RedeemPoints();
            }}
            style={{
              height: 42,
              backgroundColor: "#ED1C24",
              borderRadius: 20,
              width: "100%",
              alignItems: "center",
              justifyContent: "center",
              marginTop: 20,
            }}
          >
            <Text
              style={{
                alignSelf: "center",
                marginLeft: 10,
                fontSize: 16,
                fontWeight: "600",
                fontFamily: Fonts.Montserrat_SemiBold,
                color: "#FFFFFF",
              }}
            >
              Redeem Now
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default MyPoints;
