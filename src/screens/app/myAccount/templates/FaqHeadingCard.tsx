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

const FaqHeadingCard = (props: any) => {
  const { t } = useTranslation();
  const { onPressAppointment } = props;
  return (
    <View style={styles.main}>
      <TextView style={styles.title}>{t("faq_frequently_asked")}</TextView>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    justifyContent: "center",
    backgroundColor: Colors.primaryColor,
    borderRadius: scale(10),
    padding: moderateScale(25),
    width: wp(90),
    marginTop: moderateScale(27),
    marginBottom: moderateScale(27),
  },

  title: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(20),
    color: Colors.white,
    textTransform: "uppercase",
  },
});

export default FaqHeadingCard;
