import React from "react";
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
import Modal from "react-native-modal";
import { Fonts, Colors } from "../../../../constants";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../../constants/Dimentions";
import { TextView, Button } from "../../../../components";
import { Images } from "../../../../constants";
import CustomCheckbox from "./CustomCheckbox";
import { useSelector } from 'react-redux';
import Toast from "react-native-toast-message";

const ProductImageModal = (props: any) => {
  const {
    isModalVisible,
    handleClose,
    selectedProductImage
  } = props;
  const { t } = useTranslation();

  return (
    <Modal isVisible={isModalVisible}>
      <View style={[styles.modal,{height:400}]}>
        <View style={{height:50,width:'100%',justifyContent:'center',alignItems:'flex-end'}}>
          {/* <Text style={styles.headingText}>{t("crt_delivery_type")}</Text> */}
          <TouchableOpacity onPress={handleClose} style={{height:50,width:50,justifyContent:'center',alignItems:'center'}}>
            <Image
              source={Images.close_icon}
              style={styles.closeIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
        <View style={{flex:1}}>
            <Image
                source={{uri:selectedProductImage}}
                style={{height:'100%',width:'80%',alignSelf:'center'}}
                resizeMode="contain"
                />
        </View>
        <View style={{height:50,width:'100%'}}/>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    justifyContent: "center",
    alignSelf: "center",
    height: hp(40),
    width: wp(90),
    backgroundColor: Colors.white,
    borderRadius: moderateScale(10),
  },
  headerView: {
    position: "absolute",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    top: moderateScale(10),
    width: "100%",
    paddingHorizontal: moderateScale(10),
  },
  headingText: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(18),
    color: Colors.black,
  },
  buttonClose: { height: moderateScale(24), width: moderateScale(24) },
  closeIcon: {
    height: moderateScale(20),
    width: moderateScale(20),
    tintColor: Colors.textColor3,
  },
  itemMain: {
    flexDirection: "row",
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(30),
    justifyContent:'center'
  },
  itemView: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.backgroundColor3,
    width: wp(38),
    height: hp(20),
    padding: moderateScale(10),
    borderRadius: moderateScale(5),
  },
  itemIcon: {
    height: moderateScale(60),
    width: moderateScale(60),
  },
  itemText: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(14),
    color: Colors.textColor3,
    marginTop: moderateScale(15),
  },
  btnModal: {
    width: wp(70),
    alignSelf: "center",
    backgroundColor: Colors.primaryColor,
    borderColor: Colors.borderLight,
    borderRadius: moderateScale(60),
    marginTop: moderateScale(26),
  },
  btnTxtModal: {
    color: Colors.white,
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(18),
    textAlign: "center",
  },
  radio: {
    position: "absolute",
    top: moderateScale(8),
    left: moderateScale(8),
  },
  radioSelected: {
    borderColor: Colors.primaryColor,
  },
});

export default ProductImageModal;
