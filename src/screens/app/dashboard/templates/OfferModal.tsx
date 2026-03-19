import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ImageBackground,
  Platform,
} from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { useTranslation } from "react-i18next";
import HTML from "react-native-render-html";
import Modal from "react-native-modal";
import { Fonts, Colors } from "../../../../constants";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../../constants/Dimentions";
import { TextView, Button, ProgressImage } from "../../../../components";
import { Images } from "../../../../constants";
import { useSelector } from 'react-redux';
import AsyncStorage from "@react-native-async-storage/async-storage";

const OfferModal = (props: any) => {
  const { isModalVisible, handleClose, handlePromo, data, userName } = props;
  const { t } = useTranslation();
  const { userProfile } = useSelector((state: any) => state?.account);
  const htmlContent = data?.description;
  const [lang, setLang] = useState('en');

  useEffect(() => {
    const getLang = async () => {
      const storedLang = await AsyncStorage.getItem('@Language');
      setLang(storedLang || 'en');
    };
    getLang();
  }, []);
  
  var cutHtmlContent = htmlContent && htmlContent.slice(6);
  var finalHtmlContent = `<p>Hey, ${userProfile?.data?.name} ` + cutHtmlContent;
  return (
    <Modal isVisible={isModalVisible}>
      <View style={styles.modal}>
        {/* <TextView style={styles.newText}>{`Hey! ${userName}`}</TextView> */}
        <Image
          source={{
            uri: lang === 'en' ? data.banner_image : data.banner_image_ar
          }}
          style={{ flex: 1, resizeMode: 'contain', marginHorizontal: 20, marginTop: 100 }}
        />
        {/* <View style={styles.promoCodeView}>
          <TextView style={styles.promoCodeText}>
            {`${t("promo_code")} ${data && data.coupon_code ? data.coupon_code : ""}`}
          </TextView>
        </View> */}
        <View style={styles.productImageView}>
          {/* <ProgressImage
            source={{ uri: data?.banner_image }}
            style={styles.productImage}
            resizeMode="contain"
          /> */}
          {/* <Image
            source={{ uri: data?.banner_image }}
            // source={Images.tyres}
            style={styles.productImage}
            resizeMode="contain"
          /> */}
        </View>

        <View style={styles.headerViewModal}>
          <View style={styles.headerTile}>
            <Text style={styles.headingText}>
              {t("Welcome to Albabtain Auto App")}
            </Text>
            <TouchableOpacity onPress={handleClose} style={styles.buttonClose}>
              <Image
                source={Images.close_icon}
                style={styles.closeIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
          <View style={styles.line} />
        </View>
        <View style={styles.bottomModal}>
          <Button
            onPress={handlePromo}
            style={styles.btnModal}
            titleStyle={styles.btnTxtModal}
            title={t("Save The Gift")}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    justifyContent: "center",
    alignSelf: "center",
    height: hp(100),
    width: wp(100),
    paddingBottom: hp(5),
    backgroundColor: Colors.backgroundColor,
  },
  titleModal: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(22),
    color: Colors.primaryColor,
  },
  descView: {
    marginHorizontal: moderateScale(32),
    // marginTop: moderateScale(45),
  },
  newText: {
    //fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(16),
    color: Colors.primaryColor,
    fontWeight: "600",
    textAlign: "center",
    lineHeight: moderateScale(30),
    marginHorizontal: moderateScale(15),
    // marginTop: moderateScale(20),
  },
  promoCodeView: {
    height: hp(6),
    width: wp(90),
    backgroundColor: Colors.backgroundColor1,
    marginHorizontal: moderateScale(20),
    borderRadius: moderateScale(20),
    alignItems: "center",
    justifyContent: "center",
    marginTop: moderateScale(20),
  },
  promoCodeText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(18),
    color: Colors.white,
    fontWeight: "600",
    textAlign: "center",
  },
  productImageView: {
    //flex: 0.1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: hp(10),
  },
  productImage: {
    height: hp(26),
    width: wp(70),
  },

  promoText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(18),
    color: Colors.textColor13,
    fontWeight: "500",
    textAlign: "center",
    lineHeight: moderateScale(39),
  },
  btnModal: {
    width: wp(90),
    height: hp(7),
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
    top: Platform.OS == "android" ? hp(4.5) : hp(7),
    right: moderateScale(0),
  },
  headerTile: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: wp(90),
  },
  headingText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.textColor3,
    fontWeight: "bold",
    textAlign: "center",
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
    backgroundColor: Colors.textColor13,
    width: wp(100),
  },
});

export default OfferModal;
