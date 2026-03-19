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
import styles from "./MyWallet.styles";
import {
  LoyalityDetails,
  redeemPoints,
  walletHistoryApi,
} from "../../../../services/appServices";
import { useSelector } from "react-redux";

type MyWalletScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.MyWallet
>;

const MyWallet: FC = () => {
  const navigation = useNavigation<MyWalletScreenNavigationType>();
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const [location, setLocation] = useState(null);
  const [historyData, setHistoryData] = useState<any>([]);
  const [selectedIndex, setSelectedIndex] = useState<Number>(0);
  const [selectedTab, setSelectedTab] = useState<string>();
  const [page, setPageNo] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const { userProfile } = useSelector((state: any) => state?.account);
  const [total_points, setTotal_points] = useState<number>(0);
  console.log(userProfile.data?.id, "this is userProfile");

  const tabArray = [
    {
      id: 0,
      tabName: t("mw_earning_history"),
    },
    {
      id: 1,
      tabName: t("mw_spend_history"),
    },
  ];
  useEffect(() => {
    fetchHistory();
  }, [isFocused, selectedIndex]);

  const fetchHistory = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    let reqData = {
      lang: lang,
      type: selectedIndex == 0 ? 1 : selectedIndex == 1 ? 0 : 1,
      page: page,
    };
    setLoading(true);
    walletHistoryApi(reqData).then((response: any) => {
      // console.log(JSON.stringify(response.data))

      setLoading(false);
      if (response.status === true) {
        console.log(response.data.total_available_amount, "this is data");

        if (response.data) {
          fetchLoyality(response.data.total_available_amount);

          setHistoryData(response.data);
          setTotal_points(response.data.total_available_amount);
        } else {
          setHistoryData([]);
        }
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.msg,
        });
      }
    });
  };
  const fetchLoyality = async (item) => {
    console.log("44444444444444444444444444444");

    const lang = await AsyncStorage.getItem("@Language");
    let reqData = {
      lang: lang,
      user_id: userProfile.data?.id,
      points: item,
    };
    // setLoading(true);
    LoyalityDetails(reqData).then((response: any) => {
      console.log(response, "this is data122");

      setLoading(false);
      // if (response.status === true) {
      //   if (response.data) {
      //     setHistoryData(response.data);
      //   } else {
      //     setHistoryData([]);
      //   }
      // } else {
      //   Toast.show({
      //     type: "error",
      //     // text1: t("error"),
      //     text2: response?.msg,
      //   });
      // }
    });
  };
  const RedeemPoints = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    let otpData = {
      user_id: userProfile.data?.id,
      points: Number(total_points),
    };
    setLoading(true);
    redeemPoints(otpData, lang).then((response) => {
      console.log(response, "sssssssssssssssssssssss");

      setLoading(false);
    });
  };

  const onItemDeleteAction = () => {};
  const onSubtractAction = () => {};
  const onAddAction = () => {};
  const goBack = () => {
    navigation.goBack();
  };

  const onTabPress = (item: any) => {
    setSelectedIndex(item?.id);
    setSelectedTab(item?.tabName);
  };

  const _renderItemEarning = (item: any) => {
    return <WalletCardEarning item={item} />;
  };

  const _renderItemSpent = (item: any) => {
    return <WalletCardSpent item={item} />;
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("mw_my_wallet")}
        onPress={goBack}
      />
      <MyWalletCard
        earnedAmount={
          historyData && historyData.total_earn_amount
            ? parseFloat(historyData.total_earn_amount).toFixed(3)
            : 0.0
        }
        availableAmount={
          historyData && historyData.total_available_amount
            ? parseFloat(historyData.total_available_amount).toFixed(3)
            : 0.0
        }
      />

      {/* <View style={{flexDirection:"row",paddingHorizontal:20}}>
       <TouchableOpacity 
       onPress={()=>{
        RedeemPoints()
       }}
      style={{height:40,backgroundColor:'red',width:'40%',marginLeft:20,marginTop:10,justifyContent:"center",alignItems:"center"}}>
        <Text>RedeemPoint</Text>
      </TouchableOpacity>
      <TouchableOpacity 
       onPress={()=>{
        navigation.navigate('rewardsHistory')
       }}
      style={{height:40,backgroundColor:'red',width:'40%',marginLeft:20,marginTop:10,justifyContent:"center",alignItems:"center"}}>
        <Text>History</Text>
      </TouchableOpacity>

       </View> */}
      {/* 
      <TouchableOpacity 
       onPress={()=>{
        RedeemPoints()
       }}
      style={{height:40,backgroundColor:'red',width:'40%',marginLeft:20,marginTop:10,justifyContent:"center",alignItems:"center"}}>
        <Text>RedeemPoint</Text>
      </TouchableOpacity> */}
      <View style={styles.tabTile}>
        <TabView
          tabArray={tabArray}
          style={styles.tabView}
          onPressTab={(item: any) => onTabPress(item)}
          selectedColor={Colors.white}
          unselectedColor={Colors.textColor4}
          selectedBackgroundColor={Colors.backgroundColor1}
          unselectedBackgroundColor={Colors.white}
          textStyle={styles.tabTextStyle}
          selectedBorderColor={Colors.textColor4}
          unselectedBorderColor={Colors.white}
        />
      </View>
      <View style={styles.walletList}>
        {selectedIndex === 0 ? (
          <FlatList
            // contentContainerStyle={styles.MyWalletList}
            data={
              historyData &&
              historyData.wallet_history &&
              historyData.wallet_history.data
                ? historyData.wallet_history.data
                : []
            }
            renderItem={({ item }) => _renderItemEarning(item)}
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
          />
        ) : selectedIndex === 1 ? (
          <FlatList
            // contentContainerStyle={styles.MyWalletList}
            data={
              historyData &&
              historyData.wallet_history &&
              historyData.wallet_history.data
                ? historyData.wallet_history.data
                : []
            }
            renderItem={({ item }) => _renderItemSpent(item)}
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
          />
        ) : null}
      </View>
    </View>
  );
};

export default MyWallet;
