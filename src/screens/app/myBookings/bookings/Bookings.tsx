import React, { FC, useEffect, useState, useRef } from "react";
import { View, FlatList, Text } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { WebView } from "react-native-webview";
import Toast from "react-native-toast-message";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import { CommonLoader, HeaderMain, TabView } from "../../../../components";
import styles from "./Bookings.styles";
import { UpcomingCard, CompletedCard, CancelledCard } from "../templates";
import {
  orderDetails,
  orderList,
  trackOrderApi,
} from "../../../../services/appServices";
type BookingsScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Bookings
>;

const Bookings: FC = () => {
  const navigation = useNavigation<BookingsScreenNavigationType>();
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const [selectedIndex, setSelectedIndex] = useState<Number>(0);
  const [selectedTab, setSelectedTab] = useState<string>();
  const [page, setPageNo] = useState<number>(1);
  const [bookingData, setBookingData] = useState<any>([]);

  const [loading, setLoading] = useState<boolean>(true);

  const tabArray = [
    {
      id: 0,
      tabName: t("bk_upcoming"),
    },
    {
      id: 1,
      tabName: t("bk_completed"),
    },
    {
      id: 2,
      tabName: t("bk_cancelled"),
    },
  ];

  useEffect(() => {
    fetchOrders();
  }, [isFocused, selectedIndex]);

  const fetchOrders = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    let reqData = {
      lang: lang,
      list_type:
        selectedIndex == 0
          ? 0
          : selectedIndex == 1
          ? 3
          : selectedIndex == 2
          ? 4
          : 0,
      page: page,
    };
    setLoading(true);
    orderList(reqData, lang).then((response: any) => {
      setLoading(false);
      if (response.status === true) {
        if (
          response.data &&
          response.data.orders &&
          response.data.orders.length > 0
        ) {
          setBookingData(response.data.orders);
        } else {
          setBookingData([]);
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

  const goBack = () => {
    navigation.goBack();
  };

  const notificationAction = () => {
    navigation.navigate(NavigationScreens.Notifications);
  };
  const cartAction = () => {
    navigation.navigate(NavigationScreens.Cart);
  };

  const onPresUncomingItem = (item: any) => {
    navigation.navigate(NavigationScreens.OrderDetail, {
      type: "upcoming",
      data: item,
    });
  };
  const onPresCompletedItem = (item: any) => {
    navigation.navigate(NavigationScreens.OrderDetail, {
      type: "completed",
      data: item,
    });
  };
  const onPresCancelledCard = (item: any) => {
    navigation.navigate(NavigationScreens.OrderDetail, {
      type: "cancelled",
      data: item,
    });
  };

  const onCancelAction = (item: any) => {
    if (item) {
      navigation.navigate(NavigationScreens.CancelOrder, { orderData: item });
    }
  };

  const onPressReschedule = (item: any) => {
    if (item) {
      navigation.navigate(NavigationScreens.TimeSlot, { deliveryType: item, rescheduleData:'Reschedule'});
    }
  };

  const onTrackOrderAction = async (item: any) => {
    if (item && item.fld_order_id) {
      const lang = await AsyncStorage.getItem("@Language");
      let reqData = {
        lang: lang,
        order_id: item.fld_order_id,
      };
      setLoading(true);
      trackOrderApi(reqData).then((response) => {
        setLoading(false);
        if (response.status === true) {
          let tractData = response.data;
          navigation.navigate(NavigationScreens.TrackOrder, {
            data: tractData,
          });
        } else {
          Toast.show({
            type: "error",
            // text1: t("error"),
            text2: response?.msg,
          });
        }
      });
    }
  };

  const onTabPress = (item: any) => {
    setSelectedIndex(item?.id);
    setSelectedTab(item?.tabName);
  };
  const _upcomingRenderItem = (item: any) => {
    return (
      <UpcomingCard
        onPressItem={onPresUncomingItem}
        item={item}
        onPressCancel={onCancelAction}
        onPressReschedule={onPressReschedule}
        trackOrderAction={onTrackOrderAction}
        goToTrackStep={() => {
          navigation.navigate(NavigationScreens.OrderTrackStep, { data: item });
        }}
      />
    );
  };
  const _completedRenderItem = (item: any) => {
    return <CompletedCard onPressItem={onPresCompletedItem} item={item} />;
  };
  const _cancelledRenderItem = (item: any) => {
    return <CancelledCard onPressItem={onPresCancelledCard} item={item} />;
  };

  const _listEmptyView = () => {
    return (
      <View style={styles.emptyView}>
        {loading?null:
        <Text style={styles.emptyText}>{t("no_data_found")}</Text>}
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <HeaderMain
        leftIcon={Images.logo_dark}
        isCart={true}
        rightIcon2={Images.notification_icon}
        onPressRight1={cartAction}
        onPressRight2={notificationAction}
      />
      <TabView
        containerStyle={styles.tabContainer}
        tabArray={tabArray}
        style={styles.tabView}
        onPressTab={(item: any) => onTabPress(item)}
        selectedColor={Colors.primaryColor}
        unselectedColor={Colors.textColor12}
        selectedBorderColor={Colors.primaryColor}
        unselectedBorderColor={Colors.borderColor3}
        textStyle={styles.tabTextStyle}
      />
      {selectedIndex == 0 ? (
        <FlatList
          contentContainerStyle={styles.Bookings}
          data={bookingData}
          renderItem={({ item }) => _upcomingRenderItem(item)}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={() => _listEmptyView()}
        />
      ) : selectedIndex == 1 ? (
        <FlatList
          contentContainerStyle={styles.Bookings}
          data={bookingData}
          renderItem={({ item }) => _completedRenderItem(item)}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={() => _listEmptyView()}
        />
      ) : selectedIndex == 2 ? (
        <FlatList
          contentContainerStyle={styles.Bookings}
          data={bookingData}
          renderItem={({ item }) => _cancelledRenderItem(item)}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={() => _listEmptyView()}
        />
      ) : loading?null: (
        <View style={styles.emptyView}>
          <Text style={styles.emptyText}>{t("no_data_found")}</Text>
        </View>
      )}
      <CommonLoader loading={loading} />
    </View>
  );
};

export default Bookings;
