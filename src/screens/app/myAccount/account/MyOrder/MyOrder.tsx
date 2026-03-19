import React, { FC, useEffect, useState, useRef } from "react";
import { View, FlatList, Text, StyleSheet } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Images, Colors, Fonts } from "../../../../../constants";
import { NavigationScreens } from "../../../../../navigations/NavigationScreens";
import { CommonLoader, Header, TextView, TouchableOpacity, } from "../../../../../components";
import styles from '../../../myBookings/bookings/Bookings.styles';
import { AppStackProps } from "../../../../../@types";
import { myOrderList } from "../../../../../services/appServices";
import Toast from "react-native-toast-message";
import { moderateScale, scale } from "react-native-size-matters";
import { widthPercentageToDP } from "../../../../../constants/Dimentions";
import { RFValue } from "react-native-responsive-fontsize";

type BookingsScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Bookings
>;

const MyOrder: FC = (props: any) => {
  const navigation = useNavigation<BookingsScreenNavigationType>();
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const [selectedIndex, setSelectedIndex] = useState<Number>(0);
  const [page, setPageNo] = useState<number>(1);
  const [bookingData, setBookingData] = useState<any>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const data = props?.route?.params;
  // console.log('roue==>', data?.vehicleNumber?.plate_no);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    // const VecheleRegistionNumber:any = '12/99657';
    // console.log("VecheleRegistionNumber", VecheleRegistionNumber);
    setLoading(true);
    myOrderList(lang, data?.vehicleNumber?.plate_no).then((response: any) => {
      setLoading(false);
      if (response.status === true) {
        setBookingData(response.data)
      } else {
        Toast.show({
          type: "error",
          text2: t('no_data_found'),
        });
        setBookingData([])
      }
    });
  };


  const onPresCompletedItem = (item: any) => {
    // navigation.navigate(NavigationScreens.OrderDetail, {
    //   type: "completed",
    //   data: item,
    // });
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

  const _completedRenderItem = (item: any) => {
    return (
      <TouchableOpacity
        onPress={() => onPresCompletedItem?.(item)}
        style={style.main}
      >
        <View style={style.orderView}>
          <TextView style={style.orderText}>
            {`${t("REGO NO")}: ${item.REGO_NO ? item.REGO_NO : ""
              }`}
          </TextView>
          <TextView style={style.orderText}>
            {`${t("bk_order_date")} ${item.BOOKING_TIME ? formatDateTime(item.BOOKING_TIME) : ""
              }`}
          </TextView>
        </View>
        <View style={style.line} />

        <View style={style.serviceView}>
          <TextView style={[style.subTitle1, { color: Colors.black, fontFamily: Fonts.HelveticaNeueLTArabic_Bold }]}>{t('WORKSHOPNAME')}: </TextView>
          <TextView style={style.subTitle1}>{item?.WORKSHOP_NAME}</TextView>
        </View>


        <View style={style.serviceView}>
          <TextView style={[style.subTitle1, { color: Colors.black, fontFamily: Fonts.HelveticaNeueLTArabic_Bold }]}>{t('REPAIR ORDER NO')}: </TextView>
          <TextView style={style.subTitle1}>{item?.REPAIR_ORDER_NO}</TextView>
        </View>

        <View style={style.serviceView}>
          <TextView style={[style.subTitle1, { color: Colors.black, fontFamily: Fonts.HelveticaNeueLTArabic_Bold }]}>{t('CUSTOMERNAME')}: </TextView>
          <TextView style={style.subTitle1}>{item?.CUSTOMER_NAME}</TextView>
        </View>

        <View style={style.serviceView}>
          <TextView style={[style.subTitle1, { color: Colors.black, fontFamily: Fonts.HelveticaNeueLTArabic_Bold }]}>{t('INVOICE NO')}: </TextView>
          <TextView style={style.subTitle1}>{item?.INVOICE_NO}</TextView>
        </View>

        <View style={style.serviceView}>
          <TextView style={[style.subTitle1, { color: Colors.black, fontFamily: Fonts.HelveticaNeueLTArabic_Bold }]}>{t('LINE DESC')}: </TextView>
          <TextView style={style.subTitle1}>{item?.LINE_DESC}</TextView>
        </View>



        <View style={style.serviceView}>
          <TextView style={[style.subTitle1, { color: Colors.black, fontFamily: Fonts.HelveticaNeueLTArabic_Bold }]}>{t('INVOICE DESCRIPTION')}: </TextView>
          <TextView style={style.subTitle1}>{item?.INVOICE_DESCRIPTION}</TextView>
        </View>
        <View style={style.paymentView}>
          <View style={{ flexDirection: "row" }}>
            <TextView style={[style.subTitle1, { color: Colors.black, fontFamily: Fonts.HelveticaNeueLTArabic_Bold }]}>{t('bk_payment_method')} </TextView>
            <TextView style={style.subTitle1}>{
              item && item.payment_mode && item.payment_mode == "COD"
                ? t("COD")
                : t("bk_online")
            }</TextView>
          </View>

          {item.payment_mode && item.payment_mode == "COD" ? (
            <View style={style.paymentPending}>
              <TextView style={style.paymentText}>{t("bk_unpaid")}</TextView>
            </View>
          ) : (
            <View style={style.paymentSucess}>
              <TextView style={style.paymentText}>{t("bk_paid")}</TextView>
            </View>
          )}
        </View>

      </TouchableOpacity>
    );
  };


  const _listEmptyView = () => {
    return (
      <View style={[styles.emptyView, { top: 200 }]}>
        {loading ? null :
          <Text style={styles.emptyText}>{t("no_data_found")}</Text>}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("PurchaseHistory")}
        onPress={() => navigation.goBack()}
        titleStyle={{ right: 0 }}
      />
      <FlatList
        contentContainerStyle={styles.Bookings}
        data={bookingData}
        renderItem={({ item }) => _completedRenderItem(item)}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => _listEmptyView()}
      />

      <CommonLoader loading={loading} />
    </View>
  );
};

export default MyOrder;


const style = StyleSheet.create({
  subTitle1: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(10),
    color: Colors.textColor7,
    fontWeight: "500",
    lineHeight: scale(17),

  },
  main: {
    borderRadius: scale(5),
    backgroundColor: Colors.white,
    padding: moderateScale(14),
    marginBottom: moderateScale(20),
    width: widthPercentageToDP(90),
  },
  orderView: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  orderText: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(11),
    color: Colors.textColor3,
  },
  orderDate: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(11),
    color: Colors.textColor3,
  },
  serviceView: {
    marginTop: moderateScale(10),
    flexDirection: 'row'
  },
  serviceText: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(11),
    color: Colors.textColor3,
  },

  imageTile: {
    backgroundColor: Colors.white,
    borderRadius: scale(5),
    padding: moderateScale(5),
    borderColor: "rgba(0, 0, 0, 0.10)",
    borderWidth: scale(1),
  },
  serviceStationTile: {
    backgroundColor: Colors.backgroundColor5,
    borderRadius: scale(5),
    padding: moderateScale(10),
    marginTop: moderateScale(15),
  },
  serviceTimeText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(9),
    color: Colors.textColor3,
    fontWeight: "600",
  },
  paymentView: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: moderateScale(10),
  },
  paymentHeadingText: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(11),
    color: Colors.textColor3,
  },
  paymentText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(10),
    color: Colors.white,
  },
  paymentSucess: {
    backgroundColor: Colors.backgroundColor10,
    padding: moderateScale(3),
    borderRadius: scale(4),
    paddingHorizontal: moderateScale(8),
  },
  paymentPending: {
    backgroundColor: Colors.primaryColor,
    padding: moderateScale(3),
    borderRadius: scale(4),
  },
  serviceStationDetailtile: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: moderateScale(8),
  },
  serviceStationImageTile: {
    backgroundColor: Colors.white,
    borderRadius: scale(5),
    height: moderateScale(44),
    width: moderateScale(44),
    justifyContent: "center",
    alignItems: "center",
  },
  DoorToDoorImageTile: {
    backgroundColor: Colors.backgroundColor11,
    borderRadius: scale(5),
    height: moderateScale(64),
    width: moderateScale(64),
    justifyContent: "center",
    alignItems: "center",
  },
  serviceStationTitle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(11),
    color: Colors.textColor3,
    fontWeight: "700",
    lineHeight: scale(15),
  },
  serviceStationDescView: {
    marginLeft: moderateScale(15),
    width: widthPercentageToDP(63),
  },
  serviceStationDescTitle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(10),
    color: Colors.black,
    fontWeight: "600",
  },
  serviceStationDescText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(10),
    color: Colors.textColor3,
    fontWeight: "500",
    width: widthPercentageToDP(63),
    textAlign: "left",
  },
  orderViewTotal: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: moderateScale(10),
  },
  line: {
    height: 1,
    backgroundColor: Colors.borderColor4,
    marginVertical: moderateScale(10),
    opacity: 0.7,
  },
  starView: {
    flexDirection: 'row'
  }
});