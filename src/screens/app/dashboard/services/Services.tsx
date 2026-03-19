import React, { FC, useEffect, useState, useRef } from "react";
import { View, FlatList, RefreshControl, Linking, Alert } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import { Header, TextView, CommonLoader } from "../../../../components";
import { ConnectCard, ServiceCard } from "../templates";
import { getAppInfo, getServices } from "../../../../store/slices/commonSlice";
import styles from "./Services.styles";

type ServicesScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Services
>;

const Services: FC = () => {
  const navigation = useNavigation<ServicesScreenNavigationType>();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const { appInfo, services } = useSelector((state: any) => state?.common);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  useEffect(() => {
    // if (services && services.data && services.data.length == 0) {
    getdata();
    // }
    if (appInfo && appInfo.data) {
      fetchInfo();
    } else {
      fetchInfo();
    }
  }, [isFocused]);

  const fetchInfo = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    dispatch(getAppInfo(lang));
  };

  const getdata = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    dispatch(getServices(lang));
  };
  useEffect(() => {
    if (services && !services.isLoading) {
      setRefreshing(false);
    }
  }, [services?.isLoading]);

  const fetchData = () => {
    setRefreshing(true);
    let lang = "en";
    dispatch(getServices(lang));
  };
  const goBack = () => {
    navigation.goBack();
  };
  const onCartAction = () => {
    navigation.navigate(NavigationScreens.Cart);
  };

  const openSmsUrl = (phoneNumber: string, message: string) => {
    const smsUrl = `sms:${phoneNumber}?body=${encodeURIComponent(message)}`;
    Linking.openURL(smsUrl).catch((err) =>
      console.error("An error occurred", err)
    );
  };

  const smsAction = () => {
    let numberWithCode = "9651822500";
    let message = "Hello " + "Test" + ", ";
    openSmsUrl(numberWithCode, message);
  };

  const callAction = () => {
    const phoneNumber = "+9651822500";
    const phoneDialerUrl = `tel:${phoneNumber}`;
    Linking.canOpenURL(phoneDialerUrl)
      .then((supported) => {
        if (supported) {
          return Linking.openURL(phoneDialerUrl);
        } else {
          Alert.alert("Phone dialer is not available on this device.");
        }
      })
      .catch((err) => console.error("An error occurred", err));
  };

  const chatAction = () => {
    const phoneNumber = "9651822500";
    const whatsAppMsg = "";
    const whatsappUrl = `whatsapp://send?phone=${phoneNumber}&text=${whatsAppMsg}&type=phone_number&app_absent=0`;
    Linking.openURL(whatsappUrl)
      .then((data) => {
        console.log("WhatsApp Opened");
      })
      .catch(() => {
        Alert.alert("Make sure Whatsapp installed on your device");
      });
  };

  /***************************** Social actions *********************************/
  const fbAction = () => {
    const facebookPageUrl = appInfo?.data?.facebook_link;
    if (facebookPageUrl) {
      Linking.openURL(facebookPageUrl).catch((err) =>
        console.error("An error occurred", err)
      );
    }
  };
  const instaAction = () => {
    const instaLink = appInfo?.data?.insta_link;
    if (instaLink) {
      Linking.openURL(instaLink).catch((err) =>
        console.error("An error occurred", err)
      );
    }
  };

  const youtubeAction = () => {
    const youtubeLink = appInfo?.data?.youtube_link;
    if (youtubeLink) {
      Linking.openURL(youtubeLink).catch((err) =>
        console.error("An error occurred", err)
      );
    }
  };

  const snapAction = () => {
    const linkedinLink = appInfo?.data?.snapchat_link;
    if (linkedinLink) {
      Linking.openURL(linkedinLink).catch((err) =>
        console.error("An error occurred", err)
      );
    }
  };

  const threadAction = () => {
    const linkedinLink = appInfo?.data?.thread_url;
    if (linkedinLink) {
      Linking.openURL(linkedinLink).catch((err) =>
        console.error("An error occurred", err)
      );
    }
  };

  const tiktokAction = () => {
    const linkedinLink = appInfo?.data?.tiktok_url;
    if (linkedinLink) {
      Linking.openURL(linkedinLink).catch((err) =>
        console.error("An error occurred", err)
      );
    }
  };

  const onPressItem = (item: any) => {
    if (item) {
      navigation.navigate(NavigationScreens.ServiceDetails, {
        serviceData: item,
      });
    }
  };

  const _renderItem = (item: any) => {
    return <ServiceCard onPressItem={onPressItem} item={item} />;
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("sr_our_services")}
        onPress={goBack}
        isCart={true}
        onPressRight={onCartAction}
      />
      <View style={styles.listView}>
        <FlatList
          contentContainerStyle={styles.serviceList}
          numColumns={2}
          data={services && services?.data}
          renderItem={({ item }) => _renderItem(item)}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
          }
        />
      </View>
      <ConnectCard
        callAction={callAction}
        smsAction={smsAction}
        chatAction={chatAction}
        fbAction={fbAction}
        instaAction={instaAction}
        youtubeAction={youtubeAction}
        threadAction={threadAction}
        tiktokAction={tiktokAction}
        twitterAction={() => {}}
      />
      {services && services.isLoading ? <CommonLoader loading={true} /> : null}
    </View>
  );
};

export default Services;
