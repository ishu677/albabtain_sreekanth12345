import React, { FC, useEffect, useState, useRef } from "react";
import {
  View,
  FlatList,
  Alert,
  TouchableOpacity,
  Text,
  Image,
} from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import { Header, TextView, Button, CommonLoader } from "../../../../components";
import { ProductCard, BillDetails, ServiceCard } from "../templates";
import styles from "./OrderDetail.styles";
import { cancelOrder, orderDetails, submitRatingApi } from "../../../../services/appServices";
import FontAwesome from 'react-native-vector-icons/FontAwesome'; 
type OrderDetailScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.OrderDetail
>;

const OrderDetail: FC = (props: any) => {
  const navigation = useNavigation<OrderDetailScreenNavigationType>();
  const data = props?.route?.params;
console.log('data==>',data.data?.service_station_default_image);

  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const [bookingData, setBookingData] = useState<any>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [loading1, setLoading1] = useState<boolean>(false);
  const [defaultRating, setDefaultRating] = React.useState<any>(3);
  const [maxRating, setMaxRating] = React.useState<[]>([1, 2, 3, 4, 5]);

  useEffect(() => {
    fetchOrderDetails();
  }, [isFocused]);

  const fetchOrderDetails = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    let reqData = {
      lang: lang,
      fld_order_id: data?.data?.fld_order_id,
    };
    setLoading(true);
    orderDetails(reqData, lang).then((response: any) => {      
      setLoading(false);
      if (response.status === true) {
        if (response.data) {
          console.log('Booking details:-', response.data)
          setBookingData(response.data);
        } else {
          setBookingData([]);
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

  const submitReview = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    let reqData = {
      order_id: data?.data?.fld_order_id,
      rating: defaultRating,
      review: ""
    };
    setLoading(true);
    submitRatingApi(reqData, lang).then((response: any) => {
    //   debugger;
      setLoading(false);
      if (response.status === true) {
         navigation.goBack();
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

  const goBack = () => {
    navigation.goBack();
  };

  const onPressChat = () => {
    navigation.navigate(NavigationScreens.NewChat, {
      orderID: bookingData?.info?.fld_order_id,
      serviceStationID: bookingData?.info?.service_station_id,
    });
  };
  const handleCancel = () => {
    if (bookingData && bookingData.info) {
      navigation.navigate(NavigationScreens.CancelOrder, {
        orderData: bookingData?.info,
      });
    }
  };

  const _renderProductItem = (item: any,index:number) => {
    return <ProductCard item={item} index={index} img={item?.default_image}/>;
  };

  const _renderServiceItem = (item: any) => {
    return <ServiceCard item={item}  img={item?.default_image}/>;
  };

  const formatDateTime = (dateTimeString: any) => {
    const options: any = { day: "2-digit", month: "2-digit", year: "numeric" };
    const formattedDate = new Date(dateTimeString).toLocaleDateString(
      "en-GB",
      options
    );
    return formattedDate;
  };

  const formatServiceDate = (dateString: any) => {
    const options: any = { day: "2-digit", month: "2-digit", year: "numeric" };
    const formattedDate = new Date(dateString).toLocaleDateString(
      "en-GB",
      options
    );
    return formattedDate;
  };

  const formatServiceTime = (timeString: any) => {
    const options: any = { hour: "2-digit", minute: "2-digit", hour12: true };
    const formattedTime = new Date(
      `2000-01-01T${timeString}`
    ).toLocaleTimeString("en-US", options);
    return formattedTime;
  };

  const CustomRatingBar = () => {
    return (
      <View style={styles.customRatingBarStyle}>
        <View style={{flex:1,flexDirection:'row'}}>
        {maxRating.map((item, key) => {
          return (
            <TouchableOpacity
              activeOpacity={0.7}
              key={item}
              disabled={data?.data?.rating==0?false:true}
              onPress={() =>{
                setDefaultRating(item)
                }}>
              <FontAwesome name="star" style={{color:item <= defaultRating?'#FFD633':'#C1C1C1',fontSize:40,marginRight:7}} />
            </TouchableOpacity>
          );
        })}
      </View>
  {data?.data?.rating==0?
        <TouchableOpacity 
            onPress={()=>{
              submitReview();
            }}
            style={{backgroundColor:'#ED1C24',borderRadius:20,alignSelf:'center',paddingHorizontal:16,paddingVertical:8}}>
           <Text style={{color:'white',fontSize:12,}}>Submit</Text>
        </TouchableOpacity>:null}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("od_order_detail")}
        onPress={goBack}
      />
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        <View style={styles.main}>
          <View style={styles.orderMain}>
            <View style={styles.orderView}>
              <TextView style={styles.orderText}>
                {`${t("bk_master_order_id")} ${
                  bookingData &&
                  bookingData.info &&
                  bookingData.info.fld_order_id
                    ? bookingData.info.fld_order_id
                    : ""
                }`}
              </TextView>
              <TextView style={styles.orderText}>
                {`${t("bk_order_date")} ${
                  bookingData &&
                  bookingData.info &&
                  bookingData.info.fld_order_date
                    ? formatDateTime(bookingData.info.fld_order_date)
                    : ""
                }`}
              </TextView>
            </View>
    {bookingData?.info?.delivery_type && bookingData.info.delivery_type=="Door to Door"?null:
            <TouchableOpacity style={styles.chatView} onPress={onPressChat}>
              <Image
                source={Images.chat_online}
                style={styles.chatIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>}
          </View>
          <View style={styles.line} />
          {/* <View style={styles.servicesView}>
            <TextView style={styles.servicesHeadingText}>
              Services: Battery
            </TextView>
          </View> */}
          {bookingData &&
          bookingData.productData &&
          bookingData.productData.length > 0 ? (
            <>
              <View style={styles.titleView}>
                <TextView style={styles.titleText}>
                  {t("crt_products")}
                </TextView>
              </View>
              <FlatList
                contentContainerStyle={styles.productList}
                data={bookingData.productData}
                renderItem={({ item,index }) => _renderProductItem(item,index)}
                showsHorizontalScrollIndicator={false}
                showsVerticalScrollIndicator={false}
              />
            </>
          ) : null}
          {bookingData &&
          bookingData.serviceData &&
          bookingData.serviceData.length > 0 ? (
            <>
              <View style={styles.titleView}>
                <TextView style={styles.titleText}>
                  {t("crt_services")}
                </TextView>
              </View>
              <FlatList
                contentContainerStyle={styles.productList}
                data={bookingData.serviceData}
                renderItem={({ item }) => _renderServiceItem(item)}
                showsHorizontalScrollIndicator={false}
                showsVerticalScrollIndicator={false}
              />
            </>
          ) : null}

          <View style={styles.line} />
          <View style={styles.serviceView}>
            <TextView style={styles.serviceText}>{`${t("bk_delivery_type")} ${
              bookingData && bookingData.info && bookingData.info.delivery_type
                ? bookingData.info.delivery_type
                : ""
            }`}</TextView>
          </View>
          {/* <View style={styles.servicesView}>
            <TextView style={styles.servicesHeadingText}>
              {t("od_station_details")}
            </TextView>
          </View> */}
          {bookingData &&
          bookingData.info &&
          bookingData.info.delivery_type == "Service Station" ? (
            <>
              <View style={styles.titleView}>
                <TextView style={styles.titleText1}>
                  {`${t("od_service_date")} ${
                    bookingData &&
                    bookingData.info &&
                    bookingData.info.selected_date
                      ? formatServiceDate(bookingData.info.selected_date)
                      : ""
                  }`}
                </TextView>
                <TextView style={styles.titleText1}>
                  {`${t("od_service_time")} ${
                    bookingData &&
                    bookingData.info &&
                    bookingData.info.selected_slots
                      ? formatServiceTime(bookingData.info.selected_slots)
                      : ""
                  }`}
                </TextView>
              </View>

              <View style={styles.serviceStationDetailtile}>
                <View style={styles.serviceStationImageTile}>
                <Image source={{uri:bookingData?.info?.service_station_default_image}} style={{width:44,height:44, borderRadius:5}}/>
                </View>
                <View style={styles.serviceStationDescView}>
                  <TextView style={styles.serviceStationDescTitle}>
                    {bookingData &&
                    bookingData.info &&
                    bookingData.info.order_shipping_name
                      ? bookingData.info.order_shipping_name
                      : ""}
                  </TextView>
                  <TextView style={styles.serviceStationDescText}>
                    {bookingData &&
                    bookingData.info &&
                    bookingData.info.order_shipping_address
                      ? bookingData.info.order_shipping_address
                      : ""}
                  </TextView>
                </View>
              </View>
            </>
          ) : bookingData &&
            bookingData.info &&
            bookingData.info.delivery_type == "Door to Door" ? (
            <View style={styles.serviceStationTile}>
              <TextView style={styles.serviceStationDescTitle}>
                {bookingData?.info?.order_shipping_name}
              </TextView>
              <View style={styles.serviceStationDetailtile}>
                {/* <View style={styles.DoorToDoorImageTile}>
                  <TextView style={styles.serviceStationTitle}></TextView>
                </View> */}
                    <View style={styles.serviceStationImageTile}>
                      <Image source={bookingData?.info?.service_station_id == 0 ? { uri: bookingData?.info?.mobile_van_default_image } : { uri: bookingData?.info?.service_station_default_image }} style={{ width: 44, height: 44, borderRadius: 5 }} />
                    </View>

                <View style={styles.serviceStationDescView}>
                  <TextView style={styles.serviceStationDescText}>
                    {bookingData?.info?.order_shipping_phone}
                  </TextView>
                  <TextView style={styles.serviceStationDescText}>
                    {bookingData?.info?.order_shipping_address}
                  </TextView>
                  <TextView style={styles.serviceStationDescText}>
                    {bookingData?.info?.order_shipping_state}
                  </TextView>
                  <TextView style={styles.serviceStationDescText}>
                    {`${t("rb_address_type")} ${
                      bookingData?.info?.shipping_address_type
                    }`}
                  </TextView>
                </View>
              </View>
            </View>
          ) : null}

          <View style={styles.line} />
          <View style={styles.paymentView}>
            <TextView style={styles.paymentHeadingText}>
              {`${t("bk_payment_method")} ${
                bookingData &&
                bookingData.info &&
                bookingData.info.payment_mode &&
                bookingData.info.payment_mode == "COD"
                ? t("COD")
                  : t("bk_online")
              }`}
            </TextView>
            {bookingData &&
            bookingData.info &&
            bookingData.info.payment_mode &&
            bookingData.info.payment_mode == "COD" ? (
              <View style={styles.paymentPending}>
                <TextView style={styles.paymentText}>{t("bk_unpaid")}</TextView>
              </View>
            ) : (
              <View style={styles.paymentSucess}>
                <TextView style={styles.paymentText}>{t("bk_paid")}</TextView>
              </View>
            )}
          </View>
          <View style={styles.line} />
          {data?.type == "upcoming" || data?.type == "completed" ? (
            <>
              <View style={styles.servicesView}>
                <TextView style={styles.servicesHeadingText}>
                  {t("od_billing_details")}
                </TextView>
              </View>
              <BillDetails
                subTotal={
                  bookingData && bookingData.info && bookingData.info.sub_total
                    ? parseFloat(bookingData.info.sub_total).toFixed(3)
                    : 0.0
                }
                tax={
                  bookingData && bookingData.info && bookingData.info.tax
                    ? parseFloat(bookingData.info.tax).toFixed(3)
                    : 0.0
                }
                discount={
                  bookingData && bookingData.info && bookingData.info.discount
                    ? parseFloat(bookingData.info.discount).toFixed(3)
                    : 0.0
                }
                total={
                  bookingData &&
                  bookingData.info &&
                  bookingData.info.grand_total
                    ? parseFloat(bookingData.info.grand_total).toFixed(3)
                    : 0.0
                }
                deliveryCharge={
                  bookingData && bookingData.info && bookingData?.info?.total_delivery_charges
                  ? parseFloat(bookingData?.info?.total_delivery_charges).toFixed(3)
                  : 0.0
                }
              />
            </>
          ) : (
            <View style={styles.cancelView}>
              <TextView style={styles.cancelOnText}>
                {`${t("bk_cancelled_on")} ${
                  bookingData &&
                  bookingData.info &&
                  bookingData.info.cancel_date
                    ? formatServiceDate(bookingData.info.cancel_date)
                    : ""
                }`}
              </TextView>
              <TextView style={styles.cancelText}>
                {`${t("bk_cancel_reason")} ${
                  bookingData &&
                  bookingData.info &&
                  bookingData.info.cancel_reason
                    ? bookingData.info.cancel_reason
                    : ""
                }`}
              </TextView>
              {bookingData &&
              bookingData.info &&
              bookingData.info.payment_mode &&
              bookingData.info.payment_mode == "COD" ? null : (
                <TextView style={styles.cancelOnText}>
                  {`${t("od_refund_amount")} KWD ${
                    bookingData &&
                    bookingData.info &&
                    bookingData.info.grand_total
                      ? parseFloat(bookingData.info.grand_total).toFixed(3)
                      : 0.0
                  }`}
                </TextView>
              )}
            </View>
          )}
          {data?.type == "upcoming" ? (
            <View style={styles.bottom}>
              <Button
                onPress={handleCancel}
                style={styles.btn}
                titleStyle={styles.btnTxt}
                title={t("bk_cancel")}
                isLoading={loading1}
                indicatorColor={Colors.primaryColor}
              />
            </View>
          ) : (
            <View style={styles.bottom}></View>
          )}
       {data?.type == "completed" && (
        <View style={styles.ratingBox}>
            <Text style={styles.rateText}>Rate Our Service</Text>
           {CustomRatingBar()}
        </View>)}
        </View>
      </KeyboardAwareScrollView>
      <CommonLoader loading={loading} />
    </View>
  );
};

export default OrderDetail;
