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
import LinearGradient from "react-native-linear-gradient";
import { deg } from "react-native-linear-gradient-degree";
import { Fonts, Colors } from "../../../../constants";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../../constants/Dimentions";
import { TextView } from "../../../../components";
import { Images } from "../../../../constants";

const MyWalletCard = (props: any) => {
  const { earnedAmount, availableAmount } = props;
  const { t } = useTranslation();

  return (
    <View style={styles.main}>
      <LinearGradient
        colors={["#000", "rgba(37, 37, 37, 0.94)", "#494A4C"]}
        {...deg(173)}
        style={styles.availableView}
        // locations={[0.0524, 1, 1]}
      >
        <TextView style={styles.headingText}>
          {`KWD ${availableAmount ? availableAmount : 0.0}`}
        </TextView>
        <TextView style={styles.descText}>{t("mw_available")}</TextView>
      </LinearGradient>

      <LinearGradient
        colors={["#FF2127", "#901727"]}
        {...deg(122)}
        style={styles.earnedView}
        //locations={[0.0208, 1]}
      >
        <TextView style={styles.headingText}>
          {" "}
          {`KWD ${earnedAmount ? earnedAmount : 0.0}`}{" "}
        </TextView>
        <TextView style={styles.descText}>{t("mw_earned")}</TextView>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(24),
  },
  availableView: {
    alignItems: "center",
    justifyContent: "center",
    width: wp(44),
    paddingVertical: moderateScale(15),
    borderRadius: moderateScale(12),
  },
  earnedView: {
    alignItems: "center",
    justifyContent: "center",
    width: wp(44),
    paddingVertical: moderateScale(15),
    borderRadius: moderateScale(12),
  },
  headingText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.white,
    fontWeight: "600",
  },

  descText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(11),
    color: Colors.white,
    fontWeight: "500",
  },
});

export default MyWalletCard;
