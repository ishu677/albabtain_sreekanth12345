import React, { FC, useEffect, useState, useRef } from "react";
import { View, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import {
  Header,
  TextView,
  Button,
  FloatingTextInput,
} from "../../../../components";
import { RefundCard } from "../templates";
import styles from "./Refund.styles";
import { cancelOrder } from "../../../../services/appServices";

type RefundScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Refund
>;

const Refund: FC = (props: any) => {
  const navigation = useNavigation<RefundScreenNavigationType>();
  const { t } = useTranslation();
  const data = props?.route?.params;
  const [selectedItem, setSelectedItem] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  const RefundData = [
    {
      name: "Refund to wallet",
      desc: "Payment will be refunded within 24 hours.",
      id: 1,
      val: "1",
    },
    {
      name: "Refund to Payment Method",
      desc: "Payment will be refunded within 4 - 5 days.",
      id: 2,
      val: "2",
    },
  ];

  useEffect(() => {
    let focusListener = navigation.addListener("focus", async () => {});
    return focusListener;
  }, [navigation]);

  const onPressItem = (item: any) => {
    setSelectedItem(item?.id);
  };

  const goBack = () => {
    navigation.goBack();
  };
  const handleSubmit = async () => {
    if (selectedItem == 1 || selectedItem == 2) {
      let frmData = {
        order_id: data?.data?.order_id,
        reason_id: data?.data?.reason_id,
        remarks: data?.data?.reason,
        refund_type: selectedItem,
      };

      setLoading(true);
      const lang = await AsyncStorage.getItem("@Language");
      cancelOrder(frmData, lang).then((response) => {
        setLoading(false);

        if (response.status === true) {
          Toast.show({
            type: "success",
            // text1: t("success"),
            text2: response?.msg,
          });
          navigation.navigate(NavigationScreens.SuccessRefund);
        } else {
          Toast.show({
            type: "error",
            // text1: t("error"),
            text2: response?.msg,
          });
        }
      });
    } else {
      Toast.show({
        type: "error",
        // text1: t("error"),
        text2: t("co_select_payment_mode"),
      });
    }
  };
  const _renderItem = (item: any) => {
    return (
      <RefundCard
        onPress={onPressItem}
        item={item}
        selectedItem={selectedItem}
      />
    );
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("rf_refund")}
        onPress={goBack}
      />
      <View style={styles.tileProducts}>
        <TextView style={styles.title}>{t("rf_refund_mode")}</TextView>
      </View>

      <View style={styles.refundView}>
        <FlatList
          // contentContainerStyle={styles.Bookings}
          data={RefundData}
          renderItem={({ item }) => _renderItem(item)}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
        />
      </View>

      <View style={styles.bottom}>
        <Button
          onPress={handleSubmit}
          style={styles.btn}
          titleStyle={styles.btnTxt}
          title={t("submit")}
        />
      </View>
    </View>
  );
};

export default Refund;
