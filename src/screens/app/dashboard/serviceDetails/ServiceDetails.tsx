import React, { FC, useState, useEffect } from "react";
import { View, ScrollView, TouchableOpacity, ActivityIndicator, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import HTML from "react-native-render-html";
import { useDispatch, useSelector } from "react-redux";
import Toast from "react-native-toast-message";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppStackProps } from "../../../../@types";
import { Images } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import {
  Header,
  TextView,
  ProgressImage,
  Button,
} from "../../../../components";
import styles from "./ServiceDetails.styles";
import { useAppDispatch } from "../../../../store/dispatchHooks";
import { cartAction, getServicesApi } from "../../../../services/appServices";
import { getCartList } from "../../../../store/slices/commonSlice";
import { Fonts, Colors } from "../../../../constants";
import appsFlyer from "react-native-appsflyer";
import { AppEventsLogger } from "react-native-fbsdk-next";
type ServiceDetailsScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.ServiceDetails
>;

const ServiceDetails: FC = (props: any) => {
  const navigation = useNavigation<ServiceDetailsScreenNavigationType>();
  const { t } = useTranslation();
  const data = props?.route?.params;
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<string>("");
  const [serviceList, setServiceList] = useState<[]>([]);

  useEffect(() => {
    getServiceList();
  }, []);

  const goBack = () => {
    navigation.goBack();
  };

  const onCartAction = () => {
    navigation.navigate(NavigationScreens.Cart);
  };

  const getServiceList = async () => {
    setLoading(true);
    let formData: any = {
      cat_id: data?.serviceData?.id
    };
    const lang = await AsyncStorage.getItem("@Language");
    getServicesApi(formData, lang).then((response) => {
      setLoading(false);
      console.log('getServices-resp-->', response);
      if (response.status === true) {
        setServiceList(response?.data);
      } else {
        Toast.show({
          type: "error",
          text2: t('no service available'),
        });
        setServiceList([])
      }
    });
  }

  const onAddToCart = async (id: any) => {
    try {
      await appsFlyer.logEvent("add_to_cart", {
        product_id: id, // ✅ small fix: rename to product_id (remove extra "_id")
      });
      AppEventsLogger.logEvent('fb_mobile_add_to_cart', {
        fb_content_id: id,
      });
      console.log("AppsFlyer event logged: add_to_cart with ID:", id);
    } catch (error) {
      console.error("AppsFlyer event error:", error);
    }
  };


  const handleSubmit = async (eleId: any) => {
    setLoading(true);
    let formData: any = {
      fld_action_type: 3,
      product_id: eleId,
      qty: 1,
      delivery_type: data?.serviceData?.delivery_type,
      userDevice: Platform.OS == 'android' ? "Android" : "Ios"
    };
    console.log('formData--->', formData)
    const lang = await AsyncStorage.getItem("@Language");
    cartAction(formData, lang).then(async (response) => {
      setLoading(false);
      await onAddToCart(eleId);
      if (response.status === true) {
        dispatch(getCartList(lang));
        Toast.show({
          type: "success",
          // text1: t("success"),
          text2: response?.msg,
        });
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.msg,
        });
      }
    });
  };

  const htmlContent = data?.serviceData?.description;

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={data?.serviceData?.name}
        onPress={goBack}
        onPressRight={onCartAction}
        isCart={true}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
      >
        <View style={styles.DetailView}>
          {serviceList.map((ele, ind) => {
            return (
              <>
                <View style={[styles.main]}>
                  <ProgressImage
                    source={{ uri: ele?.logo_icon }}
                    style={styles.serviceIcon}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.tileTile}>
                  <TextView style={styles.titleText}>
                    {ele?.name}
                  </TextView>
                </View>
                <View style={{}}>
                  <HTML source={{ html: ele?.description }} />
                </View>
                <View style={styles.abovePriceView}>
                  <View style={styles.priceTile}>
                    <TextView style={styles.priceText}>{`KWD ${ele && ele.price
                        ? ele.price.toFixed(3)
                        : 0.0
                      }`}</TextView>
                  </View>
                  <TouchableOpacity
                    style={styles.btn}
                    onPress={() => {
                      handleSubmit && handleSubmit?.(ele?.id)
                      console.log(ele)
                    }}
                    disabled={loading}
                  >
                    {loading && selectedItem == ele?.id ? (
                      <View style={styles.indicatorStyle}>
                        <ActivityIndicator color={Colors.white} />
                      </View>
                    ) : (
                      <TextView style={styles.addCartText}>
                        {t("ssr_add_to_cart")}
                      </TextView>
                    )}
                  </TouchableOpacity>
                </View>
              </>
            )
          })}

        </View>
      </ScrollView>
      {/* <View style={styles.bottom}>
        <Button
          onPress={handleSubmit}
          style={styles.btn}
          titleStyle={styles.btnTxt}
          title={t("ssr_add_to_cart")}
          isLoading={loading}
        />
      </View> */}
    </View>
  );
};

export default ServiceDetails;
