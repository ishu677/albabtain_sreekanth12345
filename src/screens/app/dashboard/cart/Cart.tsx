import React, { FC, useEffect, useState, useRef } from "react";
import { View, Text, Image, FlatList, ScrollView, Alert, SafeAreaView } from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Toast from "react-native-toast-message";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import { Header, TextView, Button } from "../../../../components";
import {
  CartCard,
  BillCard,
  ServiceCart,
  DeliveryTypeModal,
} from "../templates";
import styles from "./Cart.styles";
import { cartAction } from "../../../../services/appServices";
import { useAppDispatch } from "../../../../store/dispatchHooks";
import { getCartList } from "../../../../store/slices/commonSlice";
import { getUserProfile } from "../../../../store/slices/accountSlice";
import { AppEventsLogger } from "react-native-fbsdk-next";


type CartScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Cart
>;

const Cart: FC = () => {
  const navigation = useNavigation<CartScreenNavigationType>();
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { cartList } = useSelector((state: any) => state?.common);
  // console.log('cartList===>',cartList?.data);
  const [loading, setLoading] = useState<boolean>(false);
  const [dataLoading, setDataLoading] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<any>("");
  const [actionType, setActionType] = useState<any>("");
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedDeliveyItem, setSelectedDeliveryItem] = useState<number>(cartList?.data?.delivery_type_value);
  const { userProfile } = useSelector((state: any) => state?.account);


  useFocusEffect(
    React.useCallback(() => {
      cartListData()
      let token = "";
      dispatch(getUserProfile(token));
    }, [])
  );

  const cartListData = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    dispatch(getCartList(lang));
  }
  const onItemDeleteAction = (item: any) => {
    let type = "del_product";
    setActionType(type);
    handleDelete(item, type);
  };
  const onServiceDeleteAction = (item: any) => {
    let type = "del_service";
    setActionType(type);
    handleDelete(item, type);
  };

  const onSubtractAction = (item: any) => {
    if (item && item.cart_qty && item.cart_qty > 1) {
      let qty = parseInt(item.cart_qty) - 1;
      setActionType("dec");
      handleCart(item, qty);
    }
  };

  const onAddAction = (item: any) => {
    if (item && item.cart_qty && item.cart_qty < 8) {
      let qty = parseInt(item.cart_qty) + 1;
      setActionType("inc");
      handleCart(item, qty);
    }
  };

  const handleSubmit = () => {
    if (
      !userProfile?.data?.email ||
      userProfile?.data?.email === 'null' ||
      !userProfile?.data?.gender ||
      !userProfile?.data?.title
    ) {
      Alert.alert(
        t("Profile Incomplete"),
        t("Please update your profile before proceed"),
        [
          {
            text: t("cancel"),
            style: "cancel",
          },
          {
            text: t("yes"),
            onPress: () => navigation.navigate(NavigationScreens.MyAccount),
          },
        ]
      );
    } else {
      handleDeliveryType();
    }
  };

  const handleDeliveryType = () => {
    AppEventsLogger.logEvent('fb_mobile_initiated_checkout', {
      fb_value: cartList?.data?.total_amount,
    });
    
    if (selectedDeliveyItem === 1) {
      // navigation.navigate(NavigationScreens.TimeSlot, {
      //   selectedBranch: {},
      //   deliveryType: selectedDeliveyItem,
      //   branchId: 0,
      // });

      navigation.navigate('VehicleList', {
        selectedBranch: {},
        deliveryType: selectedDeliveyItem,
        branchId: 0,
        type: 'ourBranch'
      });
    } else {
      navigation.navigate(NavigationScreens.Branches, {
        type: "services",
        deliveryType: selectedDeliveyItem,
      });
    }
  };

  const onPressDeliveryType = (item: any) => {
    setSelectedDeliveryItem(item);
  };

  const handleClose = () => {
    setIsModalVisible(false);
  };

  const goToHome = () => {
    navigation.navigate(NavigationScreens.Home);
  };

  const goBack = () => {
    navigation.goBack();
  };

  const handleCart = async (item: any, quantity: number) => {
    setSelectedItem(item?.id);
    setLoading(true);
    let formData: any = {
      fld_action_type: 1,
      product_id: item?.id,
      qty: quantity,
    };
    const lang = await AsyncStorage.getItem("@Language");
    cartAction(formData, lang).then((response) => {
 
      
      setLoading(false);
      if (response.status === true) {
        dispatch(getCartList(lang));

        // Toast.show({
        //   type: "success",
        //   text1: t("success"),
        //   text2: response?.msg,
        // });
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.msg,
        });
      }
    });
  };

  const handleDelete = async (item: any, type: string) => {
    setLoading(true);
    let formData: any = {};
    if (type == "del_product") {
      setSelectedItem(item?.id);
      formData = {
        fld_action_type: 2,
        product_id: item?.id,
      };
    } else {
      setSelectedItem(item?.service_id);
      formData = {
        fld_action_type: 4,
        product_id: item?.service_id,
      };
    }

    const lang = await AsyncStorage.getItem("@Language");
    cartAction(formData, lang).then((response) => {
      setLoading(false);
      if (response.status === true) {
        dispatch(getCartList(lang));
        // Toast.show({
        //   type: "success",
        //   text1: t("success"),
        //   text2: response?.msg,
        // });
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.msg,
        });
      }
    });
  };

  const _renderProductItem = (item: any) => {
    return (
      <CartCard
        onItemDeleteAction={onItemDeleteAction}
        onSubtractAction={onSubtractAction}
        onAddAction={onAddAction}
        item={item}
        loading={loading}
        actionType={actionType}
        selectedItem={selectedItem}
      />
    );
  };

  const _renderServiceItem = (item: any) => {
    return (
      <ServiceCart
        onServiceDeleteAction={onServiceDeleteAction}
        item={item}
        loading={loading}
        actionType={actionType}
        selectedItem={selectedItem}
      />
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("crt_cart")}
        onPress={goBack}
      />
      {(cartList &&
        cartList.data &&
        cartList.data.cart_products &&
        cartList.data.cart_products.length > 0) ||
        (cartList &&
          cartList.data &&
          cartList.data.cart_servies &&
          cartList.data.cart_servies.length > 0) ? (
        <>
          <ScrollView
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            style={{ flex: 1, backgroundColor: '#FFFFFF' }}
          >
            {cartList &&
              cartList.data &&
              cartList.data.cart_products &&
              cartList.data.cart_products.length > 0 ? (
              <View>
                <View style={styles.tileProducts}>
                  <TextView style={styles.title}>{t("crt_products")}</TextView>
                </View>
                <FlatList
                  contentContainerStyle={styles.cartList}
                  data={cartList?.data?.cart_products}
                  renderItem={({ item }) => _renderProductItem(item)}
                  showsHorizontalScrollIndicator={false}
                  showsVerticalScrollIndicator={false}
                />
              </View>
            ) : null}

            {cartList &&
              cartList.data &&
              cartList.data.cart_servies &&
              cartList.data.cart_servies.length > 0 ? (
              <View style={styles.tileProducts}>
                <View>
                  <TextView style={styles.title}>{t("crt_services")}</TextView>
                </View>

                <FlatList
                  contentContainerStyle={styles.cartList}
                  data={cartList?.data?.cart_servies}
                  renderItem={({ item }) => _renderServiceItem(item)}
                  showsHorizontalScrollIndicator={false}
                  showsVerticalScrollIndicator={false}
                />
              </View>
            ) : null}

            <View style={styles.tileBillTitle}>
              <TextView style={styles.titleBill}>
                {`${t("bk_delivery_type")}` + " " + cartList?.data?.delivery_type}
              </TextView>
            </View>

            <View style={styles.tileBillTitle}>
              <TextView style={styles.titleBill}>
                {t("crt_bill_details")}
              </TextView>
            </View>
            <BillCard
              subTotal={
                cartList && cartList.data && cartList.data.sub_total
                  ? parseFloat(cartList.data.sub_total).toFixed(3)
                  : 0.0
              }
              total={
                cartList && cartList.data && cartList.data.total_amount
                  ? parseFloat(cartList.data.total_amount).toFixed(3)
                  : 0.0
              }
              tax={
                cartList && cartList.data && cartList.data.tax
                  ? parseFloat(cartList.data.tax).toFixed(3)
                  : 0.0
              }
              discount={
                cartList && cartList.data && cartList.data.discount
                  ? parseFloat(cartList.data.discount).toFixed(3)
                  : 0.0
              }
              deliveryCharge={
                cartList && cartList.data && cartList?.data?.total_delivery_charges
                  ? parseFloat(cartList?.data?.total_delivery_charges).toFixed(3)
                  : 0.0
              }
            />
          </ScrollView>
          <View style={styles.bottom}>
            <Button
              onPress={handleSubmit}
              style={styles.btn}
              titleStyle={styles.btnTxt}
              title={t("crt_checkout")}
            />
          </View>
        </>
      ) : (
        <View style={styles.emptyView}>
          <Text style={styles.emptyHeadingText}>{t("crt_cart_empty")}</Text>
          <Text style={styles.emptyText}>{t("crt_no_product_added")}</Text>
          <Button
            onPress={goToHome}
            style={styles.btn1}
            titleStyle={styles.btnTxt1}
            title={t("crt_continue_to_service")}
          />
        </View>
      )}
      <DeliveryTypeModal
        isModalVisible={isModalVisible}
        handleDeliveryType={handleDeliveryType}
        handleClose={handleClose}
        onPress={onPressDeliveryType}
        selectedDeliveyItem={selectedDeliveyItem}
      />
    </SafeAreaView>
  );
};

export default Cart;
