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
import Toast from "react-native-toast-message";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import { Header } from "../../../../components";
import { CouponCard } from "../templates";
import styles from "./Coupons.styles";
import { couponList } from "../../../../services/appServices";

type CouponsScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Coupons
>;

const Coupons: FC = (props: any) => {
  const navigation = useNavigation<CouponsScreenNavigationType>();
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const [loading, setLoading] = useState<boolean>(false);
  const [couponsData, setCouponsData] = useState<any>([]);

  useEffect(() => {
    fetchHistory();
  }, [isFocused]);

  const fetchHistory = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    setLoading(true);
    couponList(lang).then((response: any) => {
      setLoading(false);
      if (response.status === true) {
        if (response.data && response.data.data) {
          setCouponsData(response.data.data);
        } else {
          setCouponsData([]);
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

  const onPressItem = () => {
    navigation.goBack();
  };

  const onApplyAction = (item: any) => {
    if (item && item.coupon_code) {
      if (props.route.params && props.route.params.setHandleCoupon) {
        let { setHandleCoupon } = props.route.params;
        setHandleCoupon(item.coupon_code);
        navigation.goBack();
      }
    }
  };

  const _renderItem = (item: any) => {
    return (
      <CouponCard
        onPressItem={onPressItem}
        item={item}
        onPressApply={onApplyAction}
      />
    );
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("cp_coupons")}
        onPress={goBack}
      />
      <FlatList
        contentContainerStyle={styles.notificationList}
        data={couponsData}
        renderItem={({ item }) => _renderItem(item)}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default Coupons;
