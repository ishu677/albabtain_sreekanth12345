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
  Alert,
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
  getGiftRedeem,
  LoyalityDetails,
  redeemHistoryData,
  redeemPoints,
  walletHistoryApi,
} from "../../../../services/appServices";
import { useSelector } from "react-redux";
import { Item } from "react-native-paper/lib/typescript/components/Drawer/Drawer";

type MyWalletScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.MyWallet
>;

const RedeemNow: FC = ({ route }) => {
  const navigation = useNavigation<MyWalletScreenNavigationType>();
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<any>([]);
  const moment = require("moment");
  const { userProfile } = useSelector((state: any) => state?.account);
  const { points } = route.params;
  const { width } = useWindowDimensions();
  console.log(points, "points");

  const fetchLoyality = async () => {
    console.log("44444444444444444444444444444");

    const lang = await AsyncStorage.getItem("@Language");
    let reqData = {
      lang: lang,
      user_id: userProfile.data?.id,
    };
    // setLoading(true);
    getGiftRedeem(reqData).then((response: any) => {
      console.log(JSON.stringify(response), "this is data122");
      setData(response.data);
      setLoading(false);
    });
  };

  const goBack = () => {
    navigation.goBack();
  };

  const RedeemPointsData = async (item) => {
    const lang = await AsyncStorage.getItem("@Language");
    let otpData = {
      user_id: userProfile.data?.id,
      loyality_gift_id: item.id,
      points: Number(item.discount_point),
      loyality_id: item.loyality_id,
    };
    setLoading(true);
    redeemPoints(otpData, lang).then((response) => {
      console.log(response, "-------------------->>>>>>>>>>>>>>>>>>>");
      Alert.alert("albabtain", "Your Redeem Points Sucessful", [
        { text: "OK", onPress: () => navigation.navigate("rewardsHistory") },
      ]);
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
        title={"Redeem Now"}
        onPress={goBack}
        rightIcon={Images.wallet11}
        // hidelng={null}
      />

      <View style={{ paddingHorizontal: 10, marginBottom: 80 }}>
        {data.length == 0 ? (
          <Text
            style={{
              color: Colors.black,
              fontSize: 18,
              fontWeight: "700",
              fontFamily: Fonts.HelveticaNeueLTArabic_Bold,
              alignSelf: "center",
              marginTop: 20,
            }}
          >
            No Report Found
          </Text>
        ) : (
          <FlatList
            data={data}
            keyExtractor={(item) => item.id}
            columnWrapperStyle={{ gap: 10 }}
            numColumns={2}
            renderItem={({ item }) => {
              return (
                <View
                  style={{
                    borderRadius: 10,
                    backgroundColor: Colors.white,
                    width: "48%",
                    marginTop: 10,
                  }}
                >
                  <View
                    style={{
                      height: 30,
                      backgroundColor: "rgba(37, 37, 37, 0.94)",
                      borderTopRightRadius: 10,
                      borderTopLeftRadius: 10,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 12,
                        fontWeight: "700",
                        color: Colors.white,
                        fontFamily: Fonts.HelveticaNeueLTArabic_Bold,
                      }}
                    >
                      SPECIAL OFFERS
                    </Text>
                  </View>
                  <View
                    style={{
                      backgroundColor: Colors.white,
                      paddingHorizontal: 10,
                      borderBottomRightRadius: 10,
                      borderBottomLeftRadius: 10,
                    }}
                  >
                    <View
                      style={{
                        width: "100%",
                        // backgroundColor: "red",
                        borderRadius: 10,
                        height: 100,
                        marginVertical: 10,
                      }}
                    >
                      <Image
                        style={{ height: "100%", width: "100%" }}
                        source={{ uri: item.icon }}
                        resizeMode="cover"
                      />
                    </View>
                    <Text
                      style={{
                        // marginLeft: 5,
                        fontSize: 14,
                        fontWeight: "700",
                        color: Colors.black,
                        fontFamily: Fonts.HelveticaNeueLTArabic_Bold,
                        height: 50,
                        marginBottom: 5,
                      }}
                    >
                      {item.name}
                    </Text>

                    <View style={{ height: 60 }}>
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
                  ${item.description ? item.description : ""}
                </body>
              </html>`,
                        }}
                      />
                    </View>

                    {/* <Text
                      style={{
                        // textDecorationLine: "line-through",
                        fontSize: 12,
                        fontWeight: "500",
                        color: "#333333",
                        fontFamily: Fonts.Montserrat_Medium,
                        marginTop: 5,
                      }}
                    >
                      {item.description}
                    </Text> */}
                    <View style={{ flexDirection: "row", marginTop: 5 }}>
                      <Text
                        style={{
                          textDecorationLine: "line-through",
                          fontSize: 12,
                          fontWeight: "500",
                          color: "#333333",
                          fontFamily: Fonts.Montserrat_Medium,
                        }}
                      >
                        {item.main_point}
                      </Text>
                      <Text
                        style={{
                          marginLeft: 5,
                          fontSize: 12,
                          fontWeight: "700",
                          color: Colors.black,
                          fontFamily: Fonts.HelveticaNeueLTArabic_Bold,
                        }}
                      >
                        {item.discount_point}pts
                      </Text>
                      <View
                        style={{
                          backgroundColor: "#494A4C",
                          paddingHorizontal: 5,
                          marginLeft: 10,
                        }}
                      >
                        <Text
                          style={{
                            marginLeft: 5,
                            fontSize: 12,
                            fontWeight: "700",
                            color: Colors.white,
                            fontFamily: Fonts.HelveticaNeueLTArabic_Bold,
                          }}
                        >
                          {(item.discount_point / item.main_point) * 100}% OFF
                        </Text>
                      </View>
                    </View>
                    {item.discount_point <= points ? (
                      <TouchableOpacity
                        onPress={() => {
                          RedeemPointsData(item);
                        }}
                        style={{
                          alignItems: "center",
                          justifyContent: "center",
                          borderRadius: 10,
                          backgroundColor: "#ED1C24",
                          height: 40,
                          marginVertical: 10,
                        }}
                      >
                        <Text
                          style={{
                            marginLeft: 5,
                            fontSize: 14,
                            fontWeight: "500",
                            color: Colors.white,
                            fontFamily: Fonts.Montserrat_Medium,
                          }}
                        >
                          Redeem Now
                        </Text>
                      </TouchableOpacity>
                    ) : (
                      <TouchableOpacity
                        // disabled
                        onPress={() => {
                          Alert.alert(
                            "You have insufficient Balance to Redeem this gift"
                          );
                        }}
                        style={{
                          alignItems: "center",
                          justifyContent: "center",
                          borderRadius: 10,
                          backgroundColor: "#ED1C24",
                          height: 40,
                          marginVertical: 10,
                        }}
                      >
                        <Text
                          style={{
                            marginLeft: 5,
                            fontSize: 14,
                            fontWeight: "500",
                            color: Colors.white,
                            fontFamily: Fonts.Montserrat_Medium,
                            alignSelf: "center",
                          }}
                        >
                          Redeem Now
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              );
            }}
          />
        )}
      </View>
    </View>
  );
};

export default RedeemNow;
