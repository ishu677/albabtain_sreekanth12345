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
import Modal from "react-native-modal";
import { Fonts, Colors } from "../../../../constants";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../../constants/Dimentions";
import { TextView, Button } from "../../../../components";
import { Images } from "../../../../constants";
const PromoModal = (props: any) => {
  const { isModalVisible, handleClose, handlePromo } = props;
  const { t } = useTranslation();

  return (
    <Modal isVisible={isModalVisible}>
      <ImageBackground
        source={Images.offer_bg}
        resizeMethod="scale"
        style={styles.modal}
      >
        <TextView style={styles.promoText}>Check out our</TextView>
        <TextView style={styles.promoHeadingText}>LATEST PROMOTIONS</TextView>
        <TextView style={styles.promoText}>
          on all our services & products!
        </TextView>

        <View style={styles.headerViewModal}>
          <View style={styles.headerTile}>
            <Text style={styles.headingText}>Promotional Offers</Text>
            <TouchableOpacity onPress={handleClose} style={styles.buttonClose}>
              <Image
                source={Images.close_icon}
                style={styles.closeIcon}
                resizeMode="contain"
                tintColor={Colors.textColor13}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.line} />
        </View>
      </ImageBackground>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    justifyContent: "center",
    alignSelf: "center",
    height: hp(102),
    width: wp(100),
    paddingTop: hp(4),
    backgroundColor: Colors.backgroundColor,
  },
  titleModal: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(22),
    color: Colors.primaryColor,
  },
  headingText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(16),
    color: Colors.textColor13,
    fontWeight: "600",
    textAlign: "center",
  },
  promoHeadingText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(24),
    color: Colors.textColor13,
    fontWeight: "500",
    textAlign: "center",
    lineHeight: moderateScale(39),
    marginHorizontal: moderateScale(60),
  },
  promoText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(18),
    color: Colors.textColor13,
    fontWeight: "500",
    textAlign: "center",
    lineHeight: moderateScale(39),
    marginHorizontal: moderateScale(90),
  },
  btnModal: {
    width: wp(90),
    height: hp(6.5),
    alignSelf: "center",
    backgroundColor: Colors.primaryColor,
    borderColor: Colors.borderLight,
    borderRadius: moderateScale(20),
    marginTop: moderateScale(22),
  },
  btnTxtModal: {
    color: Colors.white,
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(18),
    textAlign: "center",
    fontWeight: "500",
  },
  bottomModal: {
    position: "absolute",
    marginHorizontal: moderateScale(20),
    bottom: moderateScale(40),
  },
  headerViewModal: {
    position: "absolute",
    alignItems: "center",
    top: hp(7),
    right: moderateScale(0),
  },
  headerTile: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: wp(90),
  },
  buttonClose: {},
  closeIcon: {
    height: moderateScale(20),
    width: moderateScale(20),
    tintColor: Colors.textColor3,
  },
  line: {
    height: 1,
    marginTop: moderateScale(15),
    backgroundColor: Colors.borderColor3,
    width: wp(100),
  },
});

export default PromoModal;
