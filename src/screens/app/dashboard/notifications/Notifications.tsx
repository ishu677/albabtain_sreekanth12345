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
import MapView, { Callout, Marker } from "react-native-maps";
import { request, PERMISSIONS } from "react-native-permissions";
import { DrawerActions, CommonActions } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import { CommonLoader, Header } from "../../../../components";
import { NotificationCard } from "../templates";
import styles from "./Notifications.styles";
import { getNotificationApi } from "../../../../services/appServices";
import { Bookings } from "../../myBookings";

type NotificationsScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Notifications
>;

const Notifications: FC = () => {
  const navigation = useNavigation<NotificationsScreenNavigationType>();
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const mapRef = React.useRef<MapView>(null);
  const [location, setLocation] = useState(null);
  const [listData, setListData] = useState<any>([]);

  const [page, setPageNo] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);

  const promoData = [
    {
      name: "Our Products & Services",
      image: Images.services,
      id: 1,
    },
    {
      name: "Branches",
      image: Images.branches,
      id: 2,
    },
    {
      name: "Rewarding System",
      image: Images.rewards,
      id: 3,
    },
    {
      name: "Our Products & Services",
      image: Images.services,
      id: 4,
    },
    {
      name: "Branches",
      image: Images.branches,
      id: 5,
    },
    {
      name: "Rewarding System",
      image: Images.rewards,
      id: 6,
    },
  ];

  useEffect(() => {
    getNotifications();
  }, [isFocused]);

  const getNotifications = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    let reqData = {
      lang: lang,
    };
    setLoading(true);
    getNotificationApi(reqData, page).then((response) => {
      setLoading(false);
      if (response.status === true && response.data) {
        // console.log(response?.data?.data, "response?.data?.data");

        setListData(response?.data?.data);
      } else {
        // Toast.show({
        //   type: "error",
        //   text1: t("error"),
        //   text2: response?.msg,
        // });
      }
    });
  };

  const goBack = () => {
    navigation.goBack();
  };

  const onPressItem = (item: any) => {
    console.log('item==>', item);
    if (item.title == "Booking") {
      navigation.navigate("My Bookings");
    } else if (item.title == "Exclusive Offer!") {
      navigation.navigate(NavigationScreens.Promotions);
    }else if (item.title == "Redeem Points") {
      navigation.navigate(NavigationScreens.MyWallet);
    }

  };

  const _renderItem = (item: any) => {
    return <NotificationCard onPressCategoryItem={onPressItem} item={item} />;
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("nt_notifications")}
        onPress={goBack}
      />
      <FlatList
        contentContainerStyle={styles.notificationList}
        data={listData}
        renderItem={({ item }) => _renderItem(item)}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
      />
      <CommonLoader loading={loading} />
    </View>
  );
};

export default Notifications;
