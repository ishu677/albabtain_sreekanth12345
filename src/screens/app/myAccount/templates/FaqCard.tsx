import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ImageBackground,
  I18nManager,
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

const FaqCard = (props: any) => {
  const { item, onPressItem, selectedItem, index, catItemIndex } = props;
  const { t } = useTranslation();
  return (
    <View style={styles.main}>
      <View style={styles.questionView}>
        <TouchableOpacity
          style={{ width: wp(10) }}
          onPress={() => onPressItem && onPressItem?.(index)}
        >
          {catItemIndex == index && selectedItem ? (
            <Image
              source={Images.hide_icon}
              style={styles.iconStyle}
              resizeMode="contain"
            />
          ) : (
            <Image
              source={Images.show_icon}
              style={styles.iconStyle}
              resizeMode="contain"
            />
          )}
        </TouchableOpacity>
        <TextView style={styles.questionText}>
          {item?.fld_faq_question}
        </TextView>
      </View>
      {catItemIndex == index && selectedItem ? (
        <View style={styles.answerView}>
          <View style={{ width: wp(10) }} />
          <TextView style={styles.answerText}>{item?.fld_faq_answer}</TextView>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    borderRadius: scale(16),
    backgroundColor: Colors.white,
    padding: moderateScale(15),
    marginBottom: moderateScale(14),
    width: wp(90),
  },
  questionView: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  questionText: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(14),
    color: Colors.black,
    width: wp(72),
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
  },
  iconStyle: {
    height: moderateScale(20),
    width: moderateScale(20),
    marginRight: moderateScale(18),
    marginTop: moderateScale(3),
  },
  answerView: {
    flexDirection: "row",
    marginTop: moderateScale(12),
  },
  answerText: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(12),
    color: Colors.black,
    width: wp(72),
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
  },
});

export default FaqCard;
