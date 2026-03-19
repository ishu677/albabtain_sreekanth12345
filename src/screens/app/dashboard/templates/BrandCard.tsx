import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  Pressable
} from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { useTranslation } from "react-i18next";
import { Fonts, Colors } from "../../../../constants";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../../constants/Dimentions";
import { ProgressImage, TextView } from "../../../../components";
import { Images } from "../../../../constants";

const BrandCard = (props: any) => {
  const { t } = useTranslation();
  const { onPress, brandImage, brandName } = props;
  console.log('brandName===>',brandName);
  
  return (
    <Pressable
      // onPress={() => onPress && onPress?.()}
      style={styles.main}
      onPress={onPress}
    >
      {brandImage ? (
        <ProgressImage
          source={{ uri: brandImage }}
          style={styles.brandIcon}
          resizeMode="contain"
        />
      ) : null}

      <TextView style={styles.title}>
        {brandName
          ? `${t("st_all").toUpperCase() + " " + t("st_brands").toUpperCase() + " " + brandName.toUpperCase() }`
          : `${t("st_all").toUpperCase() + t("st_brands").toUpperCase()}`}
      </TextView>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  main: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    backgroundColor: Colors.white,
    borderRadius: scale(15),
    width: wp(90),
    padding: moderateScale(20),
  },
  brandIcon: { width: moderateScale(55), height: moderateScale(55) },
  title: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(20),
    color: Colors.textColor3,
    fontWeight: "600",
    width: wp(60),
    marginLeft: moderateScale(10),
    textAlign: "center",
  },
});

export default BrandCard;
