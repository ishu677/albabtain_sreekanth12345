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
import { RadioButton } from "react-native-paper";
import { Fonts, Colors } from "../../../../constants";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../../constants/Dimentions";
import { TextView } from "../../../../components";
import { Images } from "../../../../constants";
import { CustomCheckbox } from "../../dashboard/templates";

const RefundCard = (props: any) => {
  const { item, isChecked, onPress, selectedItem } = props;
  const { t } = useTranslation();

  return (
    <View style={styles.main}>
      <CustomCheckbox
        isChecked={selectedItem == item?.id ? true : false}
        onPress={() => onPress(item)}
        bordered={true}
        rounded={true}
      />
      <View style={styles.descView}>
        <TextView style={styles.headingText}>{item?.name} </TextView>
        <TextView style={styles.descText}>{item?.desc} </TextView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: moderateScale(20),
  },
  descView: { marginLeft: moderateScale(5) },
  headingText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.black,
    fontWeight: "400",
  },
  descText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(10),
    color: Colors.black,
    fontWeight: "400",
  },
});

export default RefundCard;
