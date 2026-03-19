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
import { TextView, Button } from "../../../../components";
import { Images } from "../../../../constants";

const TrackOrderCard = (props: any) => {
  const { t } = useTranslation();
  const { name, number } = props;
  return (
    <View style={styles.orderMain}>
      <View style={styles.imageView}>
        <Image
          source={Images.van_light}
          style={styles.profileIcon}
          resizeMode="contain"
        />
      </View>
      <View>
        <TextView style={styles.headingText}>{name}</TextView>
        <TextView style={styles.desText}>{number}</TextView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  orderMain: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    paddingHorizontal: moderateScale(15),
    paddingVertical: moderateScale(10),
    borderRadius: moderateScale(10),
    width: "100%",
  },
  headingText: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(14),
    color: Colors.textColor3,
  },
  desText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.textColor7,
    marginBottom: moderateScale(7),
  },
  imageView: {
    height: moderateScale(50),
    width: moderateScale(50),
    marginRight: moderateScale(10),
    borderRadius: moderateScale(30),
    backgroundColor: Colors.borderColor4,
    alignItems: "center",
    justifyContent: "center",
  },
  profileIcon: {
    width: moderateScale(25),
    height: moderateScale(25),
    tintColor: Colors.textColor3,
  },
});

export default TrackOrderCard;
