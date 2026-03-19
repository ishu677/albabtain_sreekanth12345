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

const EditSlotCard = (props: any) => {
  const { t } = useTranslation();
  const { time, onPress } = props;
  return (
    <View style={styles.branchesMain}>
      <View style={styles.headingTile}>
        <TextView style={styles.headingText}>{time}</TextView>
        <TouchableOpacity onPress={() => onPress && onPress?.()}>
          <Image
            source={Images.edit}
            style={styles.editIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  branchesMain: {
    backgroundColor: Colors.white,
    padding: moderateScale(10),
    paddingHorizontal: moderateScale(12),
    borderRadius: moderateScale(10),
    width: "100%",
  },
  headingTile: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: moderateScale(3),
  },
  headingText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.textColor6,
    fontWeight: "500",
  },
  editIcon: {
    width: moderateScale(24),
    height: moderateScale(24),
  },
  distanceTile: {
    backgroundColor: Colors.backgroundColor1,
    justifyContent: "center",
    paddingHorizontal: moderateScale(7),
    borderRadius: moderateScale(3),
  },
  distanceText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(10),
    color: Colors.white,
    fontWeight: "500",
  },
});

export default EditSlotCard;
