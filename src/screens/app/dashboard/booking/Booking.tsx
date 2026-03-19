import React, { FC, useEffect, useState, useRef } from "react";
import {
  View,
  TouchableOpacity,
  Image,
  FlatList,
  ImageBackground,
  StyleSheet,
  Pressable,
  Alert,
} from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Modal from "react-native-modal";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import {
  Header,
  TextView,
  FloatingTextInput,
  Button,
} from "../../../../components";
import {
  ProductCard,
  AddressCard,
  BranchesCard,
  EditSlotCard,
  BillDetails,
  BookingServiceCard,
} from "../templates";
import styles from "./Booking.styles";
import {
  checkoutReview,
  applyCoupon,
  getNewUserPromotionApi,
  getGiftDataApi,
  updateaAdressstatusAction,
  notifyStatusAction,
} from "../../../../services/appServices";
import { useAppDispatch } from "../../../../store/dispatchHooks";
import { getAddresses } from "../../../../store/slices/accountSlice";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";

type BookingScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Booking
>;

const Booking: FC = (props: any) => {
  const navigation = useNavigation<BookingScreenNavigationType>();
  const { t } = useTranslation();
  const data:any = props?.route?.params;
 

  const isFocused = useIsFocused();
  const dispatch = useAppDispatch();
  const { addresses } = useSelector((state: any) => state?.account);
  const { cartList } = useSelector((state: any) => state?.common);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedAddressItem, setSelectedAddressItem] = useState<number>(1);
  const [addressType, setaddressType] = useState<number>(1);
  const [reviewData, setReviewData] = useState<any>([]);
  const [promoCode, setPromoCode] = useState<any>("");
  const [giftData, setGiftData] = useState<any>([]);
  const [status, setStatus] = useState<boolean>(false)
  const [promoDisable, setPromoDisable] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {

    fetchReview("");
    fetchAddresses();
  }, [isFocused]);

  useEffect(() => {
    if (promoCode == "") {
      fetchReview("");
    }
  }, [promoCode]);

  const onPromoForNewUser = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    let reqData = {
      lang: lang,
    };
    setLoading(true);
    getGiftDataApi(reqData).then((response) => {
      setLoading(false);
      if (
        response.status === true &&
        response.data &&
        response.data.length > 0
      ) {
        setGiftData(response.data);
        setIsModalVisible(true);
      } else {
      }
    });
    // getNewUserPromotionApi(reqData).then((response) => {
    //   setLoading(false);
    //   if (
    //     response.status === true &&
    //     response.data &&
    //     response.data.is_promotion === true
    //   ) {
    //     setCouponCode(
    //       response.data.promotion_data &&
    //         response.data.promotion_data.coupon_code
    //         ? response.data.promotion_data.coupon_code
    //         : ""
    //     );
    //     setIsModalVisible(true);
    //   } else {
    //   }
    // });
  };

  const fetchAddresses = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    dispatch(getAddresses(lang));
  };

  const formatDate = (dateString: any) => {
    const options: any = { weekday: "short", day: "2-digit", month: "short" };
    const formattedDate = new Date(dateString).toLocaleDateString(
      "en-US",
      options
    );
    return formattedDate;
  };

  const formatTime = (timeString: any) => {
    const options: any = { hour: "2-digit", minute: "2-digit", hour12: true };
    const formattedTime = new Date(
      `2000-01-01T${timeString}`
    ).toLocaleTimeString("en-US", options);
    return formattedTime;
  };

  const fetchReview = async (walletApply: any) => {
    const lang = await AsyncStorage.getItem("@Language");
    let reqData = {
      ...data?.data,
      wallet_apply: walletApply,
      coupon_code: promoCode,
    };
    console.log('checkoutReview===>',reqData);
    setLoading(true);
    checkoutReview(reqData, lang).then((response: any) => {
      // console.log('checkoutReview===>',response.data);
      setLoading(false);
      if (response.status === true) {
        if (response.data) {
          setReviewData(response.data);
          setStatus(false)
        } else {
          setReviewData([]);
        }
      } else {
        setReviewData([]);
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

  const onTimeSlotUpdate = () => {
    navigation.navigate(NavigationScreens.TimeSlot, {
      deliveryType: data?.deliveryType,
      selectedBranch: data?.selectedBranch,
      branchId: data?.branchId,
      vehicleSelectItem: data.vehicleSelectItem
    });
  };

  const onBranchUpdate = () => {
    navigation.navigate(NavigationScreens.Branches, {
      type: "services",
      deliveryType: data?.deliveryType,
    });
  };

  const onCouponsAction = () => {
    const isStringEmpty = promoCode.length === 0;
    if (isStringEmpty) {
      Toast.show({
        type: "error",
        // text1: t("error"),
        text2: t("rb_enter_coupon_code"),
      });
    } else {
      applyCouponAction();
    }
    // navigation.navigate(NavigationScreens.Coupons);
  };

  const onCouponRemoveAction = async () => {
    setPromoCode("");
    setPromoDisable(false);
  };

  const applyCouponAction = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    let reqData = {
      lang: lang,
      coupon_code: promoCode,
    };
    setLoading(true);
    applyCoupon(reqData, lang).then((response: any) => {
      setLoading(false);
      if (response.status === true) {
        fetchReview("");
        Toast.show({
          type: "success",
          // text1: t("success"),
          text2: response?.msg,
        });
        setPromoDisable(true);
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.msg,
        });
      }
    });
  };

  const onAddAddressAction = () => {
    navigation.navigate(NavigationScreens.AddAddress, { data: {} });
  };
  const handlePromo = () => {
    setIsModalVisible(false);
    //setPromoCode(couponCode);
  };
  const handleClose = () => {
    setIsModalVisible(false);
  };

  const onSelectedAddressItem = async (item: any) => {
    setaddressType(item.address_default)
    setSelectedAddressItem(item?.id);
    updateaddressstatus(item)
  };

  const updateaddressstatus = async (itemData: any) => {
    const lang = await AsyncStorage.getItem("@Language");
    const bodyData = {
      address_id: itemData.id,
      lang: lang,
      address_status: 1
    }
    setLoading(true);
    updateaAdressstatusAction(bodyData).then((response: any) => {
      setLoading(false);
      if (response.status === true) {
        fetchAddresses();
      }
    })
  };

  const handleSubmit = () => {
    if(reviewData.cart_products.length == 0 && reviewData.cart_servies.length == 0){
      Toast.show({
        type: "error",
        text2: t("You have not added any items"),
      });
    }else{
    if(status == true){
      Toast.show({
        type: "error",
        text2: t("some items is not available so please click on notify button to proceed further"),
      });
    }else{
      if (data && data.deliveryType && data.deliveryType == 1) {
        if (selectedAddressItem == 0 || addresses.data.length == 0) {
          Toast.show({
            type: "error",
            text2: t("py_select_delivery_address"),
          });
          return false;
        }
        navigation.navigate(NavigationScreens.Payment, {
          deliveryType: data?.deliveryType,
          selectedBranch: data?.selectedBranch,
          totalAmount: reviewData?.total_amount,
          addressId: selectedAddressItem,
          selectedDate: reviewData?.selected_date,
          selectedSlot: reviewData.selected_slots,
          reviewData: reviewData,
          promoCode: promoCode,
          vehicleSelectItem: data.vehicleSelectItem
        });
      
      } else if (data && data.deliveryType && data.deliveryType == 2) {
        navigation.navigate(NavigationScreens.Payment, {
          deliveryType: data?.deliveryType,
          selectedBranch: data?.selectedBranch,
          totalAmount: reviewData?.total_amount,
          addressId: "",
          selectedDate: reviewData?.selected_date,
          selectedSlot: reviewData.selected_slots,
          reviewData: reviewData,
          promoCode: promoCode,
          vehicleSelectItem: data.vehicleSelectItem
        });
      }
    }
  }
  };

  const handleChange = (value: any) => {
    setPromoCode(value);
  };

  const setHandleCoupon = (coupon: any) => {
    setPromoCode(coupon);
  };

  const onCouponChangeAction = async () => {
    navigation.navigate(NavigationScreens.Coupons, {
      setHandleCoupon: (coupon: any) => setHandleCoupon(coupon),
    });
  };

  const notifyHandle =async(clickData:any)=>{
    // console.log('clickData==>',clickData);
    if(reviewData.cart_products?.length ==1){
      const lang = await AsyncStorage.getItem("@Language");
      const bodyData = {
        product_id: clickData.product_id,
        service_station_id:reviewData?.selected_branch?.id
      }
      setLoading(true);
      notifyStatusAction(bodyData,lang).then((response: any) => {
        setLoading(false);
        if (response.status === true) {
          fetchReview("")
          setTimeout(() => {
             navigation.navigate(NavigationScreens.Cart);
          }, 1000);
        }
      })
    }else{
   const lang = await AsyncStorage.getItem("@Language");
    const bodyData = {
      product_id: clickData.product_id,
      service_station_id:reviewData?.selected_branch?.id
    }
    setLoading(true);
    notifyStatusAction(bodyData,lang).then((response: any) => {
      console.log('clickData==>',response);
      setLoading(false);
      if (response.status === true) {
        fetchReview("")
      }
    })
    }

  }

  const _renderProductItem = (item: any) => {
    if(item?.cart_qty > item?.service_station_stock_qty){
      setStatus(true)
    }
    return <ProductCard item={item} notifyButton onPress={(clickData:any)=>notifyHandle(clickData)}/>;
  };

  const _renderServiceItem = (item: any) => {
    return <BookingServiceCard item={item}  />;
  };

  const _renderAddressItem = (item: any) => {
    if (item?.address_status == 1) {
      setSelectedAddressItem(item?.id)
    }
    return (
      <AddressCard
        item={item}
        selectedItem={selectedAddressItem}
        onPress={() => onSelectedAddressItem(item)}
        dataLength={addresses && addresses.data ? addresses.data.length : 0}
        onEdit={(item: any) => {
          navigation.navigate(NavigationScreens.AddAddress, { data: item });
        }}
      />
    );
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("rb_review_booking")}
        onPress={goBack}
      />
      <KeyboardAwareScrollView
        enableOnAndroid={true}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        <View style={styles.main}>
          {reviewData &&
            reviewData.cart_products &&
            reviewData.cart_products.length > 0 ? (
            <>
              <View style={styles.tileTile}>
                <TextView style={styles.titleText}>{t("rb_products")}</TextView>
              </View>
              <FlatList
                //contentContainerStyle={styles.productList}
                data={reviewData.cart_products}
                renderItem={({ item }) => _renderProductItem(item)}
                showsHorizontalScrollIndicator={false}
                showsVerticalScrollIndicator={false}
              />
            </>
          ) : null}
          {reviewData &&
            reviewData.cart_servies &&
            reviewData.cart_servies.length > 0 ? (
            <>
              <View style={styles.tileTile}>
                <TextView style={styles.titleText}>{t("rb_services")}</TextView>
              </View>
              <FlatList
                //contentContainerStyle={styles.productList}
                data={reviewData.cart_servies}
                renderItem={({ item }) => _renderServiceItem(item)}
                showsHorizontalScrollIndicator={false}
                showsVerticalScrollIndicator={false}
              />
            </>
          ) : null}
          {data && data.deliveryType && data.deliveryType == 1 ? (
            <>
              <View style={styles.addressTile}>
                <TextView style={styles.titleText}>{t("rb_address")}</TextView>
                <TouchableOpacity onPress={onAddAddressAction}>
                  <TextView style={styles.addressText}>
                    {t("rb_add_new_address")}
                  </TextView>
                </TouchableOpacity>
              </View>
              {addresses && addresses.data && addresses.data.length > 0 ? (
                <FlatList
                  contentContainerStyle={styles.addressList}
                  data={addresses.data}
                  renderItem={({ item }) => _renderAddressItem(item)}
                  showsHorizontalScrollIndicator={false}
                  showsVerticalScrollIndicator={false}
                  horizontal
                />
              ) : null}
            </>
          ) : null}
          <View style={styles.tileBillTitle}>
            <TextView style={styles.titleBill}>
              {`${t("bk_delivery_type")}` + " " + cartList?.data?.delivery_type}
            </TextView>
          </View>
          {reviewData && reviewData.selected_branch ? (
            <>
              <View style={styles.tileTile}>
                <TextView style={styles.titleText}>
                  {t("rb_selected_branch")}
                </TextView>
              </View>
              <BranchesCard
                open={
                  reviewData &&
                    reviewData.selected_branch &&
                    reviewData.selected_branch.from_time
                    ? formatTime(reviewData.selected_branch.from_time)
                    : ""
                }
                close={
                  reviewData &&
                    reviewData.selected_branch &&
                    reviewData.selected_branch.to_time
                    ? formatTime(reviewData.selected_branch.to_time)
                    : ""
                }
                distance="3km"
                heading={
                  reviewData &&
                    reviewData.selected_branch &&
                    reviewData.selected_branch.comapny
                    ? reviewData.selected_branch.comapny
                    : ""
                }
                address={
                  reviewData &&
                    reviewData.selected_branch &&
                    reviewData.selected_branch.address
                    ? reviewData.selected_branch.address
                    : ""
                }
                isEdit={true}
                onEdit={onBranchUpdate}
              />
            </>
          ) : null}


          <>
            <View style={styles.tileTile}>
              <TextView style={styles.titleText}>
                {t("rb_selected_vehicle")}
              </TextView>
            </View>
            <View style={[style.main]}>
              <View style={style.addressDescTile}>
                <Pressable onPress={() => {
                   navigation.navigate('VehicleList', {
                    deliveryType: data?.deliveryType,
                    selectedBranch: data?.selectedBranch,
                    branchId: data.data.address_id,
                    vehicleSelectItem: data.vehicleSelectItem
                  })
                }}>
                  <Image source={Images.edit} style={style.editIcon} resizeMode="contain" />
                </Pressable>
                <View>
                  <View style={{ flexDirection: "row",alignItems:'center'}}>
                      <TextView style={style.subTitle1}>{t('plate_number')}</TextView>
                  <TextView style={[style.subTitle2, { color: Colors.black, fontFamily: Fonts.Montserrat_SemiBold }]}>{data.vehicleSelectItem?.plate_no}</TextView>
                    </View>
                </View>
                <View style={style.descView}>
                  {data.vehicleSelectItem?.vehicle_model == null || data.vehicleSelectItem?.vehicle_model == undefined || data.vehicleSelectItem?.vehicle_model == '' ? null :
                    <View style={{ flexDirection: "row",alignItems:'center'}}>
                      <TextView style={style.subTitle1}>{t('ModelYear')}: </TextView>
                      <TextView style={[style.subTitle1, { color: Colors.black, fontFamily: Fonts.HelveticaNeueLTArabic_Bold  }]}>{data.vehicleSelectItem?.vehicle_model}</TextView>
                    </View>
                  }
                  <View style={{ flexDirection: "row"}}>
                    <TextView style={[style.subTitle1,{ }]}>{t('Vehicle_Brand')}</TextView>
                    <TextView style={[style.subTitle1, {color: Colors.black, fontFamily: Fonts.HelveticaNeueLTArabic_Bold }]}>{data.vehicleSelectItem?.name}</TextView>
                  </View>
                  <View style={{ flexDirection: "row"}}>
                    <TextView style={[style.subTitle1,{ }]}>{t('VehicleModel')}</TextView>
                    <TextView style={[style.subTitle1, {color: Colors.black, fontFamily: Fonts.HelveticaNeueLTArabic_Bold }]}>{data.vehicleSelectItem?.vehicle_brand}</TextView>
                  </View>
                </View>
              </View>

            </View>
          </>

          <View style={styles.tileTile}>
            <TextView style={styles.titleText}>{t("ts_time_slot")}</TextView>
          </View>
          <EditSlotCard
            time={`${reviewData && reviewData.selected_date
              ? formatDate(reviewData?.selected_date)
              : ""
              } | ${reviewData && reviewData.selected_slots
                ? formatTime(reviewData.selected_slots)
                : ""
              }`}
            onPress={onTimeSlotUpdate}
          />
          <View style={styles.tileTile}>
            <TextView style={styles.titleText}>{t("rb_apply_coupon")}</TextView>
          </View>
          <FloatingTextInput
            style={styles.textInput}
            value={promoCode}
            keyboardType="default"
            placeholder={t("rb_coupon_code")}
            isRequired
            onChangeText={handleChange}
            coupon={
              promoDisable
                ? t("rb_applield")
                : promoCode && promoCode.length > 0
                  ? t("rb_apply")
                  : t("rb_change")
            }
            containerStyle={styles.containerStyle}
            onCouponsPress={onCouponsAction}
            isloading={loading}
            isDisabled={promoDisable}
            onCouponRemovePress={onCouponRemoveAction}
            onCouponsChangePress={onCouponChangeAction}
          />
          <View style={styles.tileTile}>
            <TextView style={styles.titleText}>{t("rb_bill_details")}</TextView>
          </View>
          <BillDetails
            subTotal={
              reviewData && reviewData.mrp_total
                ? parseFloat(reviewData.mrp_total).toFixed(3)
                : 0.0
            }
            cupondiscount={
              reviewData && reviewData.discount
                ? parseFloat(reviewData.discount).toFixed(3)
                : 0.0
            }
            discount={
              reviewData && reviewData.product_discount
                ? parseFloat(reviewData.product_discount).toFixed(3)
                : 0.0
            }
            tax={
              reviewData && reviewData.tax
                ? parseFloat(reviewData.tax).toFixed(3)
                : 0.0
            }
            total={
              reviewData && reviewData.total_amount
                ? reviewData.total_amount
                : 0.0
            }
            deliveryCharge={
              reviewData && reviewData.total_delivery_charges
                ? reviewData.total_delivery_charges
                : 0.0
            }
          />
          <View style={styles.bottom}>
            <Button
              onPress={handleSubmit}
              style={styles.btn}
              titleStyle={styles.btnTxt}
              title={t("rb_make_payment")}
            />
          </View>
        </View>
      </KeyboardAwareScrollView>

      <Modal isVisible={isModalVisible}>
        <ImageBackground
          source={Images.promo_bg}
          resizeMode="stretch"
          style={styles.modal}
        >

          {giftData &&
            giftData.map((data: any) => (
              <TextView style={styles.promoText}>{data}</TextView>
            ))}
          <TouchableOpacity onPress={handleClose} style={styles.buttonClose}>
            <Image
              source={Images.close_icon}
              style={styles.closeIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <View style={styles.bottomModal}>
            <Button
              onPress={handlePromo}
              style={styles.btnModal}
              titleStyle={styles.btnTxtModal}
              title={t("add")}
            />
          </View>
        </ImageBackground>
      </Modal>
    </View>
  );
};

export default Booking;

const style = StyleSheet.create({
  main: {
    backgroundColor: Colors.white,
    borderRadius: scale(10),
    padding: moderateScale(15),
    // height: moderateScale(105),
    marginHorizontal: 5,
    justifyContent: "center",
  },
  addressDescTile: {
  },
  headingTile: {
    flexDirection: "row",
    justifyContent: "space-between",
    // alignItems: "center",
  },
  address: {
    flexDirection: "row",
    
    // alignItems: "center",
  },
  descView: {
    width:'67%',
  },
  subTitle1: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.textColor7,
    // alignSelf: "center"

  },
  subTitle2: {
    fontSize: RFValue(15),

  },
  editIcon: {
    width: moderateScale(24),
    height: moderateScale(24),
    marginRight: 5,
    alignSelf: "flex-end"
  },
}
)
