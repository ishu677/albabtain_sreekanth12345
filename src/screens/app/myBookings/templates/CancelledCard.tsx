import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ImageBackground,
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

const CancelledCard = (props: any) => {
  const { item, onPressItem, onPressCancel } = props;
  const { t } = useTranslation();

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
          {" "}
          {`${t("bk_master_order_id")} ${
            item.fld_order_id ? item.fld_order_id : ""
          }`}
        </TextView>
        <TextView style={styles.orderText}>
          {" "}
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

      <View style={styles.line} />
      <View style={styles.cancelView}>
        <TextView style={styles.cancelOnText}>
          {`${t("bk_cancelled_on")} ${
            item && item.cancel_date ? formatDateTime(item.cancel_date) : ""
          }`}
        </TextView>
        <TextView style={styles.cancelText}>
          {`${t("bk_cancel_reason")} ${
            item && item.cancel_reason ? item.cancel_reason : ""
          }`}
        </TextView>
      </View>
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
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(11),
    color: Colors.textColor3,
    fontWeight: "600",
  },
  serviceView: {
    marginTop: moderateScale(10),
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
  line: {
    height: 1,
    backgroundColor: Colors.borderColor3,
    marginTop: moderateScale(14),
    marginBottom: moderateScale(11),
  },
  cancelView: {},
  cancelOnText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.textColor3,
    fontWeight: "500",
  },
  cancelText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.primaryColor,
    fontWeight: "500",
    marginTop: moderateScale(5),
  },
  line: {
    height: 1,
    backgroundColor: Colors.borderColor4,
    marginVertical: moderateScale(10),
    opacity: 0.7,
  },
});

export default CancelledCard;
