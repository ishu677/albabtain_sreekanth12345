import React, { FC, useEffect, useState, useRef } from "react";
import { View, Text, TouchableOpacity, Platform } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useDispatch, useSelector } from "react-redux";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import { Header, TextView, Button, CommonLoader } from "../../../../components";
import { CustomCheckbox, PaymentCard, PaymentItemCard } from "../templates";
import styles from "./Payment.styles";
import { checkoutReview, placeOrder } from "../../../../services/appServices";
import { useAppDispatch } from "../../../../store/dispatchHooks";
import { getCartList } from "../../../../store/slices/commonSlice";
import appsFlyer from "react-native-appsflyer";
import { AppEventsLogger } from "react-native-fbsdk-next";

type PaymentScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Payment
>;

const Payment: FC = (props: any) => {
  const navigation = useNavigation<PaymentScreenNavigationType>();
  const { t } = useTranslation();
  const data = props?.route?.params;
  console.log('datat==>',data.vehicleSelectItem);
  
  const dispatch = useAppDispatch();
  const { userProfile } = useSelector((state: any) => state?.account);
  const [isChecked, setChecked] = useState<boolean>(false);
  const [isCheckedAccept, setCheckedAccept] = useState<boolean>(false);
  const [payment_method_type, setPayment_metho_type] = useState<number>();
  // const [selectedItem, setSelectedItem] = useState<number>(data && data.deliveryType && data.deliveryType == 1 ? 1 : 0);
  const [selectedItem, setSelectedItem] = useState<number>(1)
  const [loading, setLoading] = useState<boolean>(false);
  const [paymentTypes, setPaymentTypes] = useState<number>(0);

  // useEffect(() => {
  //   if (isChecked) {
  //     fetchReview(1);
  //   } else {
  //     fetchReview("");
  //   }
  // }, [isChecked]);

  // const fetchReview = async (walletApply: any) => {
  //   const lang = await AsyncStorage.getItem("@Language");
  //   let reqData = {
  //     ...data?.data,
  //     wallet_apply: walletApply,
  //     coupon_code: data && data.promoCode ? data.promoCode : "",
  //   };

  //   setLoading1(true);
  //   checkoutReview(reqData, lang).then((response: any) => {
  //     setLoading(false);
  //     if (response.status === true) {
  //     } else {
  //       // Toast.show({
  //       //   type: "error",
  //       //   text1: t("error"),
  //       //   text2: response?.msg,
  //       // });
  //     }
  //   });
  // };

  const handleSubmit = () => {
    if (selectedItem != 0 && selectedItem != 2 && selectedItem != 3) {
      Toast.show({
        type: "error",
        // text1: t("error"),
        text2: t("py_payment_method"),
      });
      return false;
    } else if (!isCheckedAccept) {
      Toast.show({
        type: "error",
        // text1: t("error"),
        text2: t("reg_accept_terms_condition"),
      });
      return false;
    }
    placeOrderAction();
  };

  const onCheckout = async (data:any) => {
    try {
      await appsFlyer.logEvent("checkout_complete", {
        order: data,
      });
      AppEventsLogger.logEvent('fb_mobile_success_checkout', {
        fb_value: data,
      });
      
      console.log("AppsFlyer event logged: checkout_complete with ID:");
    } catch (error) {
      console.error("AppsFlyer event error:", error);
    }
  };

  const placeOrderAction = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    let reqData = {};
    console.log(data.deliveryType, "this is dtakdahdsk");

    if (data && data.deliveryType && data.deliveryType == 2) {
      reqData = {
        coupon_code: data && data.promoCode ? data.promoCode : "",
        payment_method:
          selectedItem == 2 || selectedItem == 3 || selectedItem == 1 ? 1 : 0,
        payment_card: selectedItem == 2 ? 1 : "",
        email: userProfile?.data?.email,
        txn_id: "",
        txn_status: selectedItem === 0 ? "success" : "",
        fitting_charges: "",
        vehicle_plate_number: data.vehicleSelectItem?.plate_no,
        vehicle_make: data.vehicleSelectItem?.vehicle_brand,
        vehicle_modal: data.vehicleSelectItem?.vehicle_model,
        vehicle_year: "",
        vehicle_mileage: "",
        description: "",
        userOS: "",
        userBrowser: "",
        userDevice: Platform.OS == "android" ? "Android" : "IOS",
        delivery_type: data?.deliveryType,
        address_id: 0,
        service_station_id: data?.selectedBranch?.id,
        selected_date: data?.selectedDate,
        selected_slots: data?.selectedSlot,
        wallet_apply: isChecked && payment_method_type == 1 ? "1" : "",
        payment_type:paymentTypes
      };
    } else if (data && data.deliveryType && data.deliveryType == 1) {
      reqData = {
        coupon_code: data && data.promoCode ? data.promoCode : "",
        payment_method:selectedItem == 2 || selectedItem == 3 || selectedItem == 1 ? 1 : 0,
        payment_card: selectedItem == 2 ? 1 : "",
        email: userProfile?.data?.email,
        txn_id: "",
        txn_status: selectedItem === 0 ? "success" : "",
        fitting_charges: "",
        vehicle_plate_number: data.vehicleSelectItem?.plate_no,
        vehicle_make: data.vehicleSelectItem?.vehicle_brand,
        vehicle_modal: data.vehicleSelectItem?.vehicle_model,
        vehicle_year: "",
        vehicle_mileage: "",
        description: "",
        userOS: "",
        userBrowser: "",
        userDevice: Platform.OS == "android" ? "Android" : "IOS",
        delivery_type: data?.deliveryType,
        address_id: data?.addressId,
        service_station_id: 23,
        selected_date: data?.selectedDate,
        selected_slots: data?.selectedSlot,
        wallet_apply: isChecked && payment_method_type == 1 ? "1" : "",
        payment_type:paymentTypes
      };
    }

    setLoading(true);
    console.log("this is data 121231",reqData);

    placeOrder(reqData, lang).then(async (response: any) => {
      console.log(response, "this is data 12123sdasdadad1");
      await onCheckout(response);
      setLoading(false);
      if (response.status === true) {
        if (selectedItem == 0) {
          const lang = await AsyncStorage.getItem("@Language");
          dispatch(getCartList(lang));
          navigation.navigate(NavigationScreens.Success);
        } else if (
          selectedItem == 1 ||
          selectedItem == 2 ||
          selectedItem == 3
        ) {
          console.log(response.data, "response.data");
          if (response.data && response.data.payment_url) {
            navigation.navigate(NavigationScreens.PaymentProcessing, {
              url: response.data.payment_url,
              deliveryType: data?.deliveryType,
              selectedBranch: data?.selectedBranch,
              totalAmount: data?.totalAmount,
              addressId: data?.addressId,
              selectedDate: data?.selectedDate,
              selectedSlot: data?.selectedSlot,
            });
          }
        }
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.msg,
        });
      }
    });
    // } else {
    //   Toast.show({
    //     type: "error",
    //     text1: t("error"),
    //     text2: "Only COD available",
    //   });
    // }
  };

  const onTermAction = () => {
    navigation.navigate(NavigationScreens.Term);
  };

  const paymentTypeAction = (type: number) => {
    console.log('type==>',type);
    
    if (type == 1) {
      setPayment_metho_type(1);
      setSelectedItem(type);
      setPaymentTypes(1)
    } else if (type == 2) {
      setPayment_metho_type(1);
      setSelectedItem(type);
      setPaymentTypes(1)
    } else if (type == 3) {
      setPayment_metho_type(1);
      setSelectedItem(type);
      setPaymentTypes(2)
    } else {
      setPayment_metho_type(0);
      setPaymentTypes(0)
      setChecked(false);
      setSelectedItem(type);
    }
  };
  const goBack = () => {
    navigation.goBack();
  };
  const handleCheckboxPress = () => {
    setChecked(!isChecked);
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("py_payment")}
        onPress={goBack}
      />
      <PaymentCard
        total={`KWD ${data && data.totalAmount ? data.totalAmount : 0.0}`}
      />
      <View style={styles.walletView}>
        <View style={styles.walletTile}>
          <CustomCheckbox isChecked={isChecked} onPress={handleCheckboxPress}  disabled={payment_method_type == 0 ? true : false}/>
          <Text style={styles.walletText}>{t("py_wallet_amount")}</Text>
        </View>
        <Text style={styles.walletText}>
          {`KWD ${
            data && data.reviewData && data.reviewData.profile_reward_points
              ? parseFloat(data.reviewData.profile_reward_points).toFixed(3)
              : 0.0
          }`}
        </Text>
       
      </View>
      <View style={styles.tileBillTitle}>
        <TextView style={styles.title}>{t("py_pay_via")}</TextView>
      </View>
      <PaymentItemCard
        heading={t("py_cod")}
        image={Images.master_card}
        type={0}
        onPress={paymentTypeAction}
        selectedItem={selectedItem}
      />
      {/* ) : null} */}
      <PaymentItemCard
        heading={t("py_online")}
        image={Images.visa_card}
        type={1}
        onPress={paymentTypeAction}
        selectedItem={selectedItem}
      />
      {(selectedItem == 1 || payment_method_type == 1) && (
        <View>
          <PaymentItemCard
            heading={t("py_online_Debitcard")}
            image={Images.visa_card}
            type={2}
            onPress={paymentTypeAction}
            selectedItem={selectedItem}
          />
          <PaymentItemCard
            heading={t("py_online_Creditcard")}
            image={Images.visa_card}
            type={3}
            onPress={paymentTypeAction}
            selectedItem={selectedItem}
          />
        </View>
      )}

      <View style={styles.acceptTile}>
        <CustomCheckbox
          isChecked={isCheckedAccept}
          onPress={() => setCheckedAccept(!isCheckedAccept)}
        />
        <TouchableOpacity onPress={onTermAction}>
          <Text style={styles.acceptText}>
            {t("py_i_accept")}

            <Text style={styles.termText}>{t("py_terms_conditions")}</Text>
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.bottom}>
        <Button
          onPress={handleSubmit}
          style={styles.btn}
          titleStyle={styles.btnTxt}
          title={payment_method_type == 1 || payment_method_type==undefined ?  t("py_pay") : t('placeorder')}
          isLoading={loading}
        />
      </View>
      {/* <CommonLoader loading={loading1} /> */}
    </View>
  );
};

export default Payment;
