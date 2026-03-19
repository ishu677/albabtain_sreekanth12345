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
import CustomCheckbox from "../../dashboard/templates/CustomCheckbox";

const ContactTypeModal = (props: any) => {
  const {
    isModalVisible,
    handleClose,
    handleDeliveryType,
    onPress,
    selectedType,
  } = props;
  const { t } = useTranslation();

  return (
    <Modal isVisible={isModalVisible}>
      <View style={styles.modal}>
        <View style={styles.headerView}>
          <Text style={styles.headingText}>{t("pr_contact_us")}</Text>
          <TouchableOpacity onPress={handleClose} style={styles.buttonClose}>
            <Image
              source={Images.close_icon}
              style={styles.closeIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
        <View style={styles.itemMain}>
          <View style={styles.itemView}>
            <Image
              source={Images.enquiry}
              style={styles.itemIcon}
              resizeMode="contain"
            />
            <Text style={styles.itemText}>{t("pr_fill_form")}</Text>
            <View style={styles.radio}>
              <CustomCheckbox
                isChecked={selectedType == 1 ? true : false}
                onPress={() => onPress(1)}
                bordered={true}
                rounded={true}
                selectedStyle={styles.radioSelected}
                checkedColor={Colors.primaryColor}
              />
            </View>
          </View>
          <View style={[styles.itemView, { marginLeft: moderateScale(12) }]}>
            <Image
              source={Images.live_chat}
              style={styles.itemIcon}
              resizeMode="contain"
            />
            <Text style={styles.itemText}>{t("pr_live_chat")}</Text>
            <View style={styles.radio}>
              <CustomCheckbox
                isChecked={selectedType == 2 ? true : false}
                onPress={() => onPress(2)}
                bordered={true}
                rounded={true}
                selectedStyle={styles.radioSelected}
                checkedColor={Colors.primaryColor}
                unselectedStyle
              />
            </View>
          </View>
        </View>
        <View style={styles.itemMain1}>
          <View style={styles.itemView}>
            <Image
              source={Images.whatsapp_icon}
              style={styles.itemIcon}
              resizeMode="contain"
            />
            <Text style={styles.itemText}>{t("WhatsApp")}</Text>
            <View style={styles.radio}>
              <CustomCheckbox
                isChecked={selectedType == 3 ? true : false}
                onPress={() => onPress(3)}
                bordered={true}
                rounded={true}
                selectedStyle={styles.radioSelected}
                checkedColor={Colors.primaryColor}
              />
            </View>
          </View>
          <View style={[styles.itemView, { marginLeft: moderateScale(12) }]}>
            <Image
              source={Images.call_dialler_icon}
              style={styles.itemIcon}
              resizeMode="contain"
            />
            <Text style={styles.itemText}>{t("call")}</Text>
            <View style={styles.radio}>
              <CustomCheckbox
                isChecked={selectedType == 4 ? true : false}
                onPress={() => onPress(4)}
                bordered={true}
                rounded={true}
                selectedStyle={styles.radioSelected}
                checkedColor={Colors.primaryColor}
                unselectedStyle
              />
            </View>
          </View>
        </View>
        <Button
          onPress={handleDeliveryType}
          style={styles.btnModal}
          titleStyle={styles.btnTxtModal}
          title={t("continue")}
        />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    justifyContent: "center",
    alignSelf: "center",
    minHeight: hp(40),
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
    marginTop: moderateScale(60),
  },
  itemMain1: {
    flexDirection: "row",
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(12),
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
    marginBottom: moderateScale(30),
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

export default ContactTypeModal;
