import React, { FC, useEffect, useState, useRef } from "react";
import { View, ActivityIndicator, Dimensions, SafeAreaView } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { WebView } from "react-native-webview";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useDispatch, useSelector } from "react-redux";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import { Header, TextView, Button, CommonLoader } from "../../../../components";
import styles from "./PaymentProcessing.styles";
import { useAppDispatch } from "../../../../store/dispatchHooks";
import { getCartList } from "../../../../store/slices/commonSlice";

type PaymentProcessingScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.PaymentProcessing
>;

const PaymentProcessing: FC = (props: any) => {
  const navigation = useNavigation<PaymentProcessingScreenNavigationType>();
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const data = props?.route?.params;
  const wvRef = useRef();
  const dispatch = useAppDispatch();
  const { userProfile } = useSelector((state: any) => state?.account);
  const [loading, setLoading] = useState<boolean>(true);
  const { height, width } = Dimensions.get("window");
  const goBack = () => {
    navigation.goBack();
  };

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 4000);
  }, [isFocused]);
  const placeOrderSuccess = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    dispatch(getCartList(lang));
    setTimeout(() => {
      navigation.navigate(NavigationScreens.Home);
    }, 2000);
  };
  const onNavigationStateChange = (navState: any) => {
    if (navState && navState.title && navState.title === "success") {
      placeOrderSuccess();
    }
    if (navState && navState.title && navState.title === "failed") {
      setTimeout(() => {
        navigation.navigate(NavigationScreens.Payment, {
          deliveryType: data?.deliveryType,
          selectedBranch: data?.selectedBranch,
          totalAmount: data?.totalAmount,
          addressId: data?.addressId,
          selectedDate: data?.selectedDate,
          selectedSlot: data?.selectedSlot,
          reviewData: data?.reviewData,
          promoCode: data?.promoCode,
        });
      }, 2000);
    }
  };

  const onMessageReceived = (data: any) => {
    // const gameDetails = JSON.parse(data);
  };

  const INJECTEDJAVASCRIPT = `const meta = document.createElement('meta'); meta.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=0.99, user-scalable=0'); meta.setAttribute('name', 'viewport'); document.getElementsByTagName('head')[0].appendChild(meta); `;
  // const injectedJavaScript = "window.postMessage(document.title)";
  return (
    <SafeAreaView style={styles.container}>
      {/* <Header
        leftIcon={Images.arrow_left}
        title={t("py_payment")}
        onPress={goBack}
      /> */}

      <WebView
        // //   onLoadStart={navState =>
        // //     this.setState({
        // //       url: navState.nativeEvent.url + "?status=app&&userid=" + userid
        // //     })
        // //   }
        // userAgent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/78.0.3904.97 Safari/537.36"
        //originWhitelist={["*"]}
        showsVerticalScrollIndicator={false}
        scalesPageToFit={true}
        bounces={false}
        scrollEnabled={true}
        ref={wvRef}
        domStorageEnabled={true}
        javaScriptEnabled
        onMessage={(event) => {
          onMessageReceived(event.nativeEvent.data);
        }}
        injectedJavaScript={INJECTEDJAVASCRIPT}
        onNavigationStateChange={onNavigationStateChange}
        source={{
          uri: data?.url,
        }}
        style={{ width: width, height: height }}
      />
      <CommonLoader loading={loading} />
    </SafeAreaView>
  );
};

export default PaymentProcessing;
