import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
} from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { useTranslation } from "react-i18next";
import { Fonts, Colors } from "../../../../constants";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../../constants/Dimentions";
import { TextView } from "../../../../components";
import { Images } from "../../../../constants";

const AppointmentCard = (props: any) => {
  const { t } = useTranslation();
  const { onPressAppointment } = props;
  return (
    <TouchableOpacity
      onPress={() => onPressAppointment && onPressAppointment?.()}
      style={styles.main}
    >
      <Image
        source={Images.booking_icon}
        style={styles.appointmentIcon}
        resizeMode="contain"
      />
      <TextView style={styles.title}>{t("hm_book_appointment")}</TextView>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  main: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    backgroundColor: Colors.primaryColor,
    borderRadius: scale(20),
    padding: 20,
    width: wp(90),
    marginTop: moderateScale(20),
  },
  appointmentIcon: { width: moderateScale(79), height: moderateScale(79) },
  title: {
    //textAlign: "center",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(20),
    color: Colors.white,
    fontWeight: "600",
    width: wp(50),
  },
});

export default AppointmentCard;
