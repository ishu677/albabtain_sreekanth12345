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
import { Header, CommonLoader } from "../../../../components";
import { ConnectCard, ServiceCard } from "../templates";
import {
  getAppInfo,
  getCategories,
} from "../../../../store/slices/commonSlice";
import styles from "./Products.styles";
import Sound from "react-native-sound";
// import lub from "../../../../../assets/audio/lub.mp3";
// import battery from "../../../../../assets/audio/bat.mp3";
// import tire from "../../../../../assets/audio/tire.mp3";
type ProductsScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Products
>;

const Products: FC = () => {
  const navigation = useNavigation<ProductsScreenNavigationType>();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const { appInfo, categories } = useSelector((state: any) => state?.common);


  const [refreshing, setRefreshing] = useState<boolean>(false);

  // var soundBattery = new Sound(battery, Sound.MAIN_BUNDLE, (error) => {
  //   if (error) {
  //     //console.log("failed to load the sound", error);
  //   } else {
  //   }
  // });

  // var soundTire = new Sound(tire, Sound.MAIN_BUNDLE, (error) => {
  //   if (error) {
  //     // console.log("failed to load the sound", error);
  //   } else {
  //   }
  // });

  // var soundLubricant = new Sound(lub, Sound.MAIN_BUNDLE, (error) => {
  //   if (error) {
  //     // console.log("failed to load the sound", error);
  //   } else {
  //   }
  // });

  useEffect(() => {
    Sound.setCategory("Playback");
    // if (categories && categories.data && categories.data.length == 0) {
    fetchCategories();
    // }
    if (appInfo && appInfo.data) {
      fetchInfo();
    } else {
      fetchInfo();
    }
  }, [isFocused]);

  useEffect(() => {
    if (categories && !categories.isLoading) {
      setRefreshing(false);
    }
  }, [categories?.isLoading]);

  const fetchInfo = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    dispatch(getAppInfo(lang));
  };

  const fetchCategories = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    dispatch(getCategories(lang));
  };

  const fetchData = async () => {
    setRefreshing(true);
    const lang = await AsyncStorage.getItem("@Language");
    dispatch(getCategories(lang));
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

  const onPressItem = (item: any) => {
    if (item) {
      // if (item?.name == "TIRES") {
      //   soundTire.play();
      // } else if (item?.name == "LUBRICANTS") {
      //   soundLubricant.play();
      // } else if (item?.name == "BATTERIES") {
      //   soundBattery.play();
      // }
      navigation.navigate(NavigationScreens.ServiceType, {
        serviceType: item,
      });
    }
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

  const _renderItem = (item: any) => {
    return <ServiceCard onPressItem={onPressItem} item={item} />;
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("sr_our_products")}
        onPress={goBack}
        isCart={true}
        onPressRight={onCartAction}
      />
      <View style={styles.listView}>
        <FlatList
          contentContainerStyle={styles.serviceList}
          numColumns={2}
          data={categories && categories?.data}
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
      {categories && categories.isLoading ? (
        <CommonLoader loading={true} />
      ) : null}
    </View>
  );
};

export default Products;
