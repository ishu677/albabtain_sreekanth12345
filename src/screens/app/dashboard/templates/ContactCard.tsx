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

const ContactCard = (props: any) => {
  const { t } = useTranslation();
  const { onPressCall, onPressChat } = props;
  return (
    <View style={styles.main}>
      <TouchableOpacity onPress={() => onPressCall && onPressCall?.()}>
        <Image
          source={Images.call}
          style={styles.contactIcon}
          resizeMode="contain"
        />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => onPressChat && onPressChat?.()}>
        <Image
          source={Images.chat}
          style={styles.contactIcon}
          resizeMode="contain"
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: moderateScale(25),
    marginHorizontal: moderateScale(20),
    marginBottom: moderateScale(50),
  },
  contactIcon: { width: moderateScale(54), height: moderateScale(54) },
});

export default ContactCard;
