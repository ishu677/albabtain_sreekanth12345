import React, { FC, useEffect, useState, useRef, useMemo } from "react";
import {
  View,
  Dimensions,
  Platform,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  FlatList,
  Linking,
  RefreshControl,
  Alert,
  SafeAreaView
} from "react-native";
import {
  useFocusEffect,
  useNavigation,
  useIsFocused,
} from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Carousel, { Pagination } from "react-native-snap-carousel";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import styles from "./Home.styles";
import {
  TextView,
  HeaderMain,
  Button,
  CommonLoader,
  FloatingTextInput,
} from "../../../../components";
import { LocalStorage } from "../../../../helpers/localstorage";
import { useAppDispatch } from "../../../../store/dispatchHooks";
import { checkAppVersion } from "../../../../constants/versionCheck";
import {
  CategoryCard,
  AppointmentCard,
  ContactCard,
  ConnectCard,
  OfferModal,
  PromoModal,
  ServiceCard,
} from "../templates";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../../constants/Dimentions";
import { getAppInfo, getCartList, getCategories } from "../../../../store/slices/commonSlice";
import {
  getNewUserPromotionApi,
  getPromoDataApi,
  sendGiftAction,
} from "../../../../services/appServices";
import { ContactTypeModal } from "../../myAccount/templates";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { moderateScale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import Toast from "react-native-toast-message";
import FastImage from "react-native-fast-image";

type HomeScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Home
>;

const Home: FC = () => {
  const navigation = useNavigation<HomeScreenNavigationType>();
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const dispatch = useAppDispatch();
  const carouselRef = React.useRef(null);
  const { appInfo, cartList, categories } = useSelector((state: any) => state?.common);
  const { userProfile } = useSelector((state: any) => state?.account);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isModalPromoVisible, setIsModalPromoVisible] = useState(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [promoData, setPromoData] = useState<any>([]);
  const [selectedType, setSelectedType] = useState<number>(1);
  const [isContactModalVisible, setIsContactModalVisible] = useState(false);
  const [languageSel, setLanguage] = useState<string>("");
  const [carouselItems, setCarouselItems] = useState<[]>([]);


  const categoryData = [
    {
      name: t("hm_our_products"),
      image: Images.products_icon,
      id: 1,
      value: "Our Products",
    },
    {
      name: t("hm_branches"),
      image: Images.branches,
      id: 2,
      value: "Branches",
    },
    {
      name: t("hm_our_services"),
      image: Images.services,
      id: 3,
      value: "Our Services",
    },
    {
      name: t("hm_our_customer_service"),
      image: Images.support_icon,
      id: 4,
      value: "Our Customer Service",
    },
    {
      name: t("hm_rewarding_system"),
      image: Images.rewards,
      id: 5,
      value: "Rewarding System",
    },
    {
      name: t("hm_special_offers"),
      image: Images.offers_icon,
      id: 6,
      value: "Special Offers",
    },
  ];

  useEffect(() => {
    console.log('Function run for app version check')
    checkAppVersion(t);
  }, []);

  useEffect(() => {
    // onPromoForNewUser();
    getLanguageAction();
    getPromoData();
    isPromo();
    if (appInfo && appInfo.data) {
      fetchInfo();
    } else {
      fetchInfo();
    }
    if (cartList && cartList.data.length > 0) {
    } else {
      fetchCart();
    }
    setSelectedType(1);
  }, [isFocused]);

  const getLanguageAction = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    if (lang !== null && lang !== undefined) {
      setLanguage(lang);
    } else {
      setLanguage("en");
    }
  };

  useEffect(() => {
    if (appInfo && !appInfo.isLoading) {
      setRefreshing(false);
    }
  }, [appInfo?.isLoading]);

  const fetchData = async () => {
    setRefreshing(true);
    fetchInfo();
  };

  const getPromoData = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    let reqData = {
      lang: lang,
    };
    setLoading(true);
    getPromoDataApi(reqData).then((response: any) => {
      //  debugger;
      setLoading(false);
      if (response.status === true) {
        setCarouselItems(response?.data);
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.msg,
        });
      }
    });
  };

  const fetchInfo = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    dispatch(getAppInfo(lang));
  };

  const fetchCart = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    dispatch(getCartList(lang));
  };
  const isPromo = async () => {
    let val = await AsyncStorage.getItem("@promo");
    if (!val) {
      onPromoForNewUser();
    }
  };
  // useEffect(() => {
  //   setIsModalPromoVisible(true);
  // }, [isModalVisible]);

  const notificationAction = () => {
    navigation.navigate(NavigationScreens.Notifications);
  };
  const cartAction = () => {
    navigation.navigate(NavigationScreens.Cart);
  };
  const enquiryAction = () => {
    navigation.navigate(NavigationScreens.ContactUs);
  };
  const viewAllPromotionAction = () => {
    navigation.navigate(NavigationScreens.Promotions);
  };
  const onPressCategoryItem = (item: any) => {
    if (item?.value == "Our Products") {
      navigation.navigate(NavigationScreens.Products);
    } else if (item?.value == "Our Services") {
      navigation.navigate(NavigationScreens.Services);
    } else if (item?.value == "Branches") {
      navigation.navigate(NavigationScreens.Branches, {
        type: "home",
        deliveryType: 0,
      });
    } else if (item?.value == "Rewarding System") {
      navigation.navigate(NavigationScreens.rewardsSystem);
    } else if (item?.value == "Our Customer Service") {
      setIsContactModalVisible(true);
      // navigation.navigate(NavigationScreens.ContactUs);
    } else if (item?.value == "Special Offers") {
      viewAllPromotionAction();
    }
  };
  const appointmentAction = () => {
    navigation.navigate(NavigationScreens.Products);
  };
  const smsAction = () => {
    let numberWithCode = "9651822500";
    let message = "Hello " + "Test" + ", ";
    openSmsUrl(numberWithCode, message);
  };

  const callAction = () => {
    const phoneNumber = "+9651822500";
    // Construct the phone dialer URL with the phone number
    const phoneDialerUrl = `tel:${phoneNumber}`;

    // Check if the phone dialer app is available on the device
    Linking.canOpenURL(phoneDialerUrl)
      .then((supported) => {
        if (supported) {
          // Open the phone dialer with the provided phone number
          return Linking.openURL(phoneDialerUrl);
        } else {
          Alert.alert("Phone dialer is not available on this device.");
        }
      })
      .catch((err) => console.error("An error occurred", err));
  };

  const chatAction = () => {
    // Construct the WhatsApp URL with the phone number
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

  const twitterAction = () => {
    const linkedinLink = "https://x.com/AlbabtainAuto";
    if (linkedinLink) {
      Linking.openURL(linkedinLink).catch((err) =>
        console.error("An error occurred", err)
      );
    }
  };

  const openUrl = (url: any) => {
    return Linking.openURL(url);
  };

  const openSmsUrl = (phone: any, body: any) => {
    return openUrl(`sms:${phone}${smsCenter()}body=${body}`);
  };

  const smsCenter = () => {
    return Platform.OS === "ios" ? "&" : "?";
  };

  const handlePromo = () => {
    setIsModalVisible(false);
    setIsModalPromoVisible(false);
    LocalStorage.save("@promo", true);
    sendGift();
    navigation.navigate(NavigationScreens.Products);
  };
  const handleClose = () => {
    setIsModalVisible(false);
    LocalStorage.save("@promo", true);
    setIsModalPromoVisible(false);
  };
  const handleOffer = () => {
    setIsModalPromoVisible(false);
  };
  const handlePromoClose = () => {
    setIsModalPromoVisible(false);
  };

  const sendGift = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    let reqData = {
      coupon_id: promoData?.id,
      coupon_name: promoData?.coupon_code,
      banner: promoData?.banner_image,
      banner_ar: promoData?.banner_image_ar,
      description: promoData?.description,
      description_ar: promoData?.description_ar
    };
    setLoading(true);
    sendGiftAction(reqData, lang).then((response: any) => {
      setLoading(false);
      if (response.status === true) {
        Toast.show({
          type: "success",
          text2: response?.msg,
        });
      } else {
        Toast.show({
          type: "error",
          text2: response?.msg,
        });
      }
    });
  };

  const onPromoForNewUser = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    let reqData = {
      lang: lang,
    };
    setLoading(true);
    getNewUserPromotionApi(reqData).then((response) => {
      setLoading(false);
      if (
        response.status === true &&
        response.data &&
        response.data.is_promotion === true
      ) {
        setPromoData(response?.data?.promotion_data);
        setIsModalVisible(true);
      } else {
      }
      setIsModalPromoVisible(response.data.is_promotion);
    });
  };

  const handleContactType = () => {
    setIsContactModalVisible(false);
    if (selectedType == 1) {
      navigation.navigate(NavigationScreens.ContactUs);
    } else if (selectedType == 2) {
      // navigation.navigate("Chat");
      navigation.navigate(NavigationScreens.LiveChat);
    } else if (selectedType == 3) {
      chatAction();
    } else if (selectedType == 4) {
      callAction();
    }
  };
  const onPressContactType = (item: any) => {
    setSelectedType(item);
  };

  const handleContactClose = () => {
    setIsContactModalVisible(false);
  };

  const _pagination = () => {
    return (
      <Pagination
        dotsLength={carouselItems.length}
        activeDotIndex={activeIndex}
        dotStyle={styles.pageDot}
        inactiveDotStyle={styles.inactiveDot}
        inactiveDotOpacity={0.4}
        inactiveDotScale={0.6}
      />
    );
  };
  const _renderCarouselItem = ({ item, index }: any) => {
    if (!item || !item?.default_image) {
      return <View style={styles.carouselItems} />;
    }
    return (
      <FastImage
        source={{ uri: item?.default_image }}
        resizeMode={FastImage.resizeMode.cover}
        style={styles.carouselItems}
      />
    );
  };
  const _renderCategoryItem = (item: any) => {
    return (
      <CategoryCard onPressCategoryItem={onPressCategoryItem} item={item} />
    );
  };

  const _renderItem = (item: any) => {
    return <CategoryCard onPressCategoryItem={onPressItem} item={item} />;
  };

  useEffect(() => {
    fetchCategories();
  }, [isFocused]);

  useEffect(() => {
    if (categories && !categories.isLoading) {
      console.log('Categories:-', categories?.data)
      setRefreshing(false);
    }
  }, [categories?.isLoading]);

  const fetchCategories = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    dispatch(getCategories(lang));
  };

  const onPressItem = (item: any) => {
    if (item) {
      console.log('========================================');
      console.log('🏠 HOME SCREEN - Category Clicked');
      console.log('========================================');
      console.log('📋 Selected Category Item:', JSON.stringify(item, null, 2));
      console.log('📋 Category ID:', item?.id);
      console.log('📋 Category Name:', item?.name);
      console.log('📋 Category category_id:', item?.category_id);
      console.log('========================================');

      if (item?.id == 2) {
        console.log('🚗 Navigating to TyreSearch');
        const navParams = {
          serviceData: { data: item, brands: "" },
        };
        console.log('📤 Navigation Parameters:', JSON.stringify(navParams, null, 2));
        navigation.navigate(NavigationScreens.TyreSearch, navParams);
      } else {
        console.log('📦 Navigating to ServiceSearch');
        const navParams = {
          serviceData: { data: item, brands: "" },
          filterData: {},
        };
        console.log('📤 Navigation Parameters:', JSON.stringify(navParams, null, 2));
        navigation.navigate(NavigationScreens.ServiceSearch, navParams);
      }
    }
  };

  const filteredCategories = categories?.data?.filter(
    (item: { id: number }) =>
      [2, 3, 4].includes(item.id)
  );


  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        <HeaderMain
          leftIcon={Images.logo_dark}
          isCart={true}
          rightIcon1={Images.cart_icon}
          rightIcon2={Images.notification_icon}
          onPressRight1={cartAction}
          onPressRight2={notificationAction}
        />
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={styles.scrollView}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
          }
        >
          <View style={styles.titleView}>
            <TextView style={styles.title}>
              Hey, {userProfile?.data?.name}
            </TextView>
            <TouchableOpacity
              onPress={() => navigation.navigate('GlobalHomeSearch')}
              style={styles.searchButton}
              activeOpacity={0.7}
            >
              <Image
                source={Images.search_icon}
                style={styles.searchIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>

          <View style={styles.promotionView}>
            <TextView style={styles.promotionText}>{t("hm_Promotions")}</TextView>
            <TouchableOpacity onPress={viewAllPromotionAction}>
              <TextView style={styles.allText}>{t("hm_view_all")}</TextView>
            </TouchableOpacity>
          </View>
          {carouselItems && carouselItems.length > 0 && (
            <View style={styles.carousalMain}>
              <Carousel
                layout="default"
                ref={carouselRef}
                data={carouselItems}
                renderItem={_renderCarouselItem}
                sliderWidth={wp(100)}
                itemWidth={wp(90)}
                loop
                autoplay
                autoplayDelay={1000}
                autoplayInterval={3000}
                inactiveSlideOpacity={1}
                inactiveSlideScale={0.9}
                enableMomentum={false}
                lockScrollWhileSnapping={true}
                useScrollView={true}
                activeSlideAlignment="center"
                containerCustomStyle={{ paddingHorizontal: 0 }}
                contentContainerCustomStyle={{ alignItems: 'center' }}
                onSnapToItem={(index) => setActiveIndex(index)}
              />
              {carouselItems.length > 1 && (
                <View style={styles.paginationView}>{_pagination()}</View>
              )}
            </View>
          )}

          <FlatList
            style={{ marginBottom: moderateScale(12), marginTop: moderateScale(4) }}
            contentContainerStyle={styles.serviceList}
            numColumns={3}
            data={filteredCategories}
            renderItem={({ item }) => _renderItem(item)}
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
            }
          />

          <View style={styles.actionButtonsContainer}>
            <TouchableOpacity
              onPress={enquiryAction}
              style={styles.actionBtn}
              activeOpacity={0.8}
            >
              <TextView style={styles.actionBtnTxt}>
                {t("hm_enquiry")}
              </TextView>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={appointmentAction}
              style={styles.actionBtn}
              activeOpacity={0.8}
            >
              <TextView style={styles.actionBtnTxt}>
                {t("hm_book_appointment")}
              </TextView>
            </TouchableOpacity>
          </View>
          <FlatList
            contentContainerStyle={[styles.serviceList, { marginBottom: moderateScale(4) }]}
            numColumns={3}
            data={categoryData}
            renderItem={({ item }) => _renderCategoryItem(item)}
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
          />

          <ConnectCard
            callAction={callAction}
            smsAction={smsAction}
            chatAction={chatAction}
            fbAction={fbAction}
            instaAction={instaAction}
            youtubeAction={youtubeAction}
            threadAction={threadAction}
            tiktokAction={tiktokAction}
            twitterAction={twitterAction}
          />
        </ScrollView>

        <OfferModal
          isModalVisible={isModalPromoVisible}
          handlePromo={handlePromo}
          handleClose={handleClose}
          data={promoData}
          userName={userProfile?.data?.name}
        />
        <ContactTypeModal
          isModalVisible={isContactModalVisible}
          handleDeliveryType={handleContactType}
          handleClose={handleContactClose}
          onPress={onPressContactType}
          selectedType={selectedType}
        />
        {/* <PromoModal
        isModalVisible={isModalPromoVisible}
        handlePromo={handleOffer}
        handleClose={handlePromoClose}
      /> */}
        {appInfo && appInfo.isLoading && <CommonLoader loading={true} />}
      </View>
    </SafeAreaView>
  );
};

export default Home;
