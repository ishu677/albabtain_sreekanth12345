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
import { TextView } from "../../../../components";
import { Images } from "../../../../constants";

const WalletCardSpent = (props: any) => {
  const { item, isChecked, onPress, selectedItem } = props;
  const { t } = useTranslation();
  const formatDate = (dateString: any) => {
    const options: any = { day: "2-digit", month: "2-digit", year: "numeric" };
    const formattedDate = new Date(dateString).toLocaleDateString(
      "en-GB",
      options
    );
    return formattedDate;
  };

  return (
    <View style={styles.main}>
      <View style={styles.dateView}>
        <TextView style={styles.dateText}>{`#${item?.id}`}</TextView>
        <TextView style={styles.dateText}>
          {`${item.date ? formatDate(item.date) : ""}`}
        </TextView>
      </View>
      <View style={styles.amountView}>
        <View>
          <TextView style={styles.amountText}>
            {`${t("mw_amount_spent")}`}
          </TextView>
          <TextView style={styles.amountText}>
            {`KWD: ${
              item && item.amount ? parseFloat(item.amount).toFixed(3) : 0.0
            }`}
          </TextView>
        </View>
        <View style={{ flexDirection: "column", alignItems: "flex-end" }}>
          <TextView style={styles.amountText}>
            {`${t("mw_closing_amount")}`}
          </TextView>
          <TextView style={styles.amountText}>
            {`KWD: ${
              item && item.closing_amount
                ? parseFloat(item.closing_amount).toFixed(3)
                : 0.0
            }`}
          </TextView>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    backgroundColor: Colors.white,
    borderRadius: scale(10),
    padding: moderateScale(10),
    width: wp(90),
    marginHorizontal: moderateScale(20),
    marginBottom: moderateScale(18),
  },
  dateView: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dateText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(11),
    color: Colors.textColor3,
    fontWeight: "500",
  },
  amountView: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: moderateScale(11),
  },
  amountText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(10),
    color: Colors.textColor3,
    fontWeight: "400",
  },
});

export default WalletCardSpent;
