import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  I18nManager,
  Touchable,
} from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { useTranslation } from "react-i18next";
import { Fonts, Colors } from "../../../../constants";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../../constants/Dimentions";
import { TextView, Button } from "../../../../components";
import { Images } from "../../../../constants";

const UpcomingCard = (props: any) => {
  const { item, onPressItem, onPressCancel, trackOrderAction,onPressReschedule } = props;
  const { t } = useTranslation();
  // console.log('item==>',item);
  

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
  // const total =
  //   item && item.grand_total ? item && parseFloat(item.grand_total) : 0;
  // const tax = item && item.tax_amount ? parseFloat(item.tax_amount) : 0;
  // const grandTotal = total + tax;

  

  return (
    <TouchableOpacity
      onPress={() => onPressItem && onPressItem?.(item)}
      style={styles.main}
    >
      <View style={styles.orderView}>
        <TextView style={styles.orderText}>
          {`${t("bk_master_order_id")} ${
            item.fld_order_id ? item.fld_order_id : ""
          }`}
        </TextView>
        <TextView style={styles.orderDate}>
          {`${t("bk_order_date")} ${
            item.fld_order_date ? formatDateTime(item.fld_order_date) : ""
          }`}
        </TextView>
      </View>
      <View style={styles.line} />

      <View style={styles.serviceView}>
        <TextView style={styles.serviceText}>{`${t("bk_delivery_type")} ${
          item.delivery_type ? item.delivery_type : ""
        }`}</TextView>
  {item &&
        item.delivery_type &&
        item.delivery_type === "Door to Door" ?
        <TouchableOpacity

            onPress={() =>{
               props?.goToTrackStep();
            }}
            style={styles.trackOrder}
          >
            <TextView style={styles.trackText}>{t("tracker")}</TextView>
        </TouchableOpacity>:null}
        {/* {item &&

          onPress={() => {
            props?.goToTrackStep();
          }}
          style={styles.trackOrder}
        >
          <TextView style={styles.trackText}>{t("tracker")}</TextView>
        </TouchableOpacity>
        {item &&

        item.delivery_type &&
        item.delivery_type === "Door to Door" &&
        item.order_status &&
        item.order_status === 2 ? (
          <TouchableOpacity
            onPress={() => trackOrderAction && trackOrderAction?.(item)}
            style={styles.trackOrder}
          >
            <TextView style={styles.trackText}>{t("bk_track_order")}</TextView>
          </TouchableOpacity>
        ) : null} */}
      </View>
      {item.delivery_type && item.delivery_type == "Service Station" ? (
        <View style={styles.serviceStationTile}>
          <View style={styles.orderView}>
            <TextView style={styles.serviceTimeText}>
              {`${t("od_service_date")} ${
                item.selected_date ? formatServiceDate(item.selected_date) : ""
              }`}
            </TextView>
            <TextView style={styles.serviceTimeText}>
              {`${t("od_service_time")} ${
                item.selected_slots
                  ? formatServiceTime(item.selected_slots)
                  : ""
              }`}
            </TextView>
          </View>
          <View style={styles.serviceStationDetailtile}>
            <View style={styles.serviceStationImageTile}>
              {/* <TextView style={styles.serviceStationTitle}>SSN</TextView> */}
              <Image source={{uri:item?.service_station_default_image}} style={{width:44,height:44, borderRadius:5}}/>
            </View>
            <View style={styles.serviceStationDescView}>
              <TextView style={styles.serviceStationDescTitle}>
                {item.order_shipping_name ? item.order_shipping_name : ""}
              </TextView>
              <TextView style={styles.serviceStationDescText}>
                {item.order_shipping_address ? item.order_shipping_address : ""}
              </TextView>
            </View>
          </View>
        </View>
      ) : (
        <View style={styles.serviceStationTile}>
          <TextView style={styles.serviceStationDescTitle}>
            {item?.order_shipping_name}
          </TextView>
          <View style={styles.serviceStationDetailtile}>
          <View style={styles.serviceStationImageTile}>
              <Image source={item?.service_station_id == 0? {uri:item?.mobile_van_default_image} :  {uri:item?.service_station_default_image}} style={{width:44,height:44, borderRadius:5}}/>
            </View>

            <View style={styles.serviceStationDescView}>
              <TextView style={styles.serviceStationDescText}>
                {item?.order_shipping_phone}
              </TextView>
              <TextView style={styles.serviceStationDescText}>
                {item?.order_shipping_address}
              </TextView>
              <TextView style={styles.serviceStationDescText}>
                {item?.order_shipping_state}
              </TextView>
              <TextView style={styles.serviceStationDescText}>
                {`${t("rb_address_type")} ${item?.shipping_address_type}`}
              </TextView>
            </View>
          </View>
        </View>
      )}
      <View style={styles.paymentView}>
        <TextView style={styles.paymentHeadingText}>
          {`${t("bk_payment_method")} ${
            item && item.payment_mode && item.payment_mode == "COD"
              ? t("COD")
              : t("bk_online")
          }`}
        </TextView>
        {item.payment_mode && item.payment_mode == "COD" ? (
          <View style={styles.paymentPending}>
            <TextView style={styles.paymentText}>{t("bk_unpaid")}</TextView>
          </View>
        ) : (
          <View style={styles.paymentSucess}>
            <TextView style={styles.paymentText}>{t("bk_paid")}</TextView>
          </View>
        )}
      </View>
      <View style={styles.orderViewTotal}>
        <TextView style={styles.orderText}>
          {`${t("bk_total_amount")} KWD ${parseFloat(item.grand_total).toFixed(
            3
          )}`}
        </TextView>
      </View>
      <Button
        onPress={() => onPressCancel && onPressCancel?.(item)}
        style={styles.btn}
        titleStyle={styles.btnTxt}
        title={t("bk_cancel")}
      />
      {item.payment_mode == "COD" ? null :
        <Button
          onPress={() => onPressReschedule && onPressReschedule?.(item)}
          style={styles.btn}
          titleStyle={styles.btnTxt}
          title={t("reschedule")}
        />
      }
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  main: {
    //  marginHorizontal: moderateScale(20),
    borderRadius: scale(5),
    backgroundColor: Colors.white,
    padding: moderateScale(14),
    marginBottom: moderateScale(20),
    width: wp(90),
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
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: moderateScale(10),
    alignItems: "center",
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
    width: wp(63),
  },
  serviceStationDescTitle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(10),
    color: Colors.black,
    fontWeight: "600",
    textAlign: "left",
  },
  serviceStationDescText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(10),
    color: Colors.textColor3,
    fontWeight: "500",
    textAlign: "left",
    width: wp(63),
  },
  orderViewTotal: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: moderateScale(15),
  },
  btn: {
    width: wp(83),
    alignSelf: "center",
    backgroundColor: Colors.backgroundColor5,
    borderColor: Colors.borderLight,
    borderRadius: moderateScale(10),
    marginTop: moderateScale(15),
  },
  btnTxt: {
    color: Colors.primaryColor,
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    textAlign: "center",
    fontWeight: "500",
  },
  line: {
    height: 1,
    backgroundColor: Colors.borderColor4,
    marginVertical: moderateScale(10),
    opacity: 0.7,
  },
  trackOrder: {
    borderColor: Colors.primaryColor,
    borderWidth: 1,
    borderRadius: scale(4),
  },
  trackText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.primaryColor,
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(5),
  },
});

export default UpcomingCard;
