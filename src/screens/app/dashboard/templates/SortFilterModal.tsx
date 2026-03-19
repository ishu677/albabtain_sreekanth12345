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

const SortFilterModal = (props: any) => {
  const {
    isModalVisible,
    handleClose,
    handleApply,
    onPress,
    selectedFilterItem,
  } = props;
  const { t } = useTranslation();
  const { cartList } = useSelector((state: any) => state?.common);
  const isDoorToDoorDelivery = cartList?.data?.door_to_door_active;

  return (
    <Modal isVisible={isModalVisible}> 
      <View style={{flex:1}} />
      <View style={styles.modal}>
        <View style={styles.headerView}>
          <Text style={styles.headingText}>{t("SelectFilter")}</Text>
          <TouchableOpacity onPress={handleClose} style={styles.buttonClose}>
            <Image
              source={Images.close_icon}
              style={styles.closeIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
        <View style={styles.itemMain}>
          <View style={[styles.itemView, { marginLeft: moderateScale(12) }]}>
            <View style={styles.radio}>
              <CustomCheckbox
                isChecked={selectedFilterItem == 1 ? true : false}
                onPress={() => onPress(1)}
                bordered={true}
                rounded={true}
                selectedStyle={styles.radioSelected}
                checkedColor={Colors.primaryColor}
                unselectedStyle
              />
            </View>
            <Text style={styles.itemText}>{t("lowToHigh")}</Text>
          </View>
          <View style={[styles.itemView, { marginLeft: moderateScale(12) }]}>
            <View style={styles.radio}>
              <CustomCheckbox
                isChecked={selectedFilterItem == 2 ? true : false}
                onPress={() => onPress(2)}
                bordered={true}
                rounded={true}
                selectedStyle={styles.radioSelected}
                checkedColor={Colors.primaryColor}
                unselectedStyle
              />
            </View>
            <Text style={styles.itemText}>{t("highToLow")}</Text>
          </View>
          <View style={[styles.itemView, { marginLeft: moderateScale(12) }]}>
            <View style={styles.radio}>
              <CustomCheckbox
                isChecked={selectedFilterItem == 3 ? true : false}
                onPress={() => onPress(3)}
                bordered={true}
                rounded={true}
                selectedStyle={styles.radioSelected}
                checkedColor={Colors.primaryColor}
                unselectedStyle
              />
            </View>
            <Text style={styles.itemText}>{t("recommended")}</Text>
          </View>
          <View style={[styles.itemView, { marginLeft: moderateScale(12) }]}>
            <View style={styles.radio}>
              <CustomCheckbox
                isChecked={selectedFilterItem == 4 ? true : false}
                onPress={() => onPress(4)}
                bordered={true}
                rounded={true}
                selectedStyle={styles.radioSelected}
                checkedColor={Colors.primaryColor}
                unselectedStyle
              />
            </View>
            <Text style={styles.itemText}>{t("special")}</Text>
          </View>
        </View>
        <Button
          onPress={handleApply}
          style={styles.btnModal}
          titleStyle={styles.btnTxtModal}
          title={t("rb_apply")}
        />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    justifyContent: "center",
    alignSelf: "center",
    // height: hp(40),
    width: wp(100),
    backgroundColor: Colors.white,
    borderTopLeftRadius: moderateScale(10),
    borderTopRightRadius: moderateScale(10),
    paddingVertical: 15
  },
  headerView: {
    // position: "absolute",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    // top: moderateScale(10),
    width: "100%",
    paddingHorizontal: moderateScale(10),
  },
  headingText: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(18),
    color: Colors.black,
    marginBottom:20
  },
  buttonClose: { height: moderateScale(24), width: moderateScale(24) },
  closeIcon: {
    height: moderateScale(20),
    width: moderateScale(20),
    tintColor: Colors.textColor3,
  },
  itemMain: {
    // flexDirection: "row",
    // marginHorizontal: moderateScale(20),
    // marginTop: moderateScale(30),
    // justifyContent:'center'
  },
  itemView: {
    // justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.backgroundColor3,
    // width: wp(38),
    // height: hp(20),
    // padding: moderateScale(10),
    // borderRadius: moderateScale(5),
    flexDirection:'row',
    width:'90%',
    paddingVertical:10,
    paddingHorizontal:10,
    borderRadius:4,
    marginBottom:20
  },
  itemIcon: {
    height: moderateScale(60),
    width: moderateScale(60),
  },
  itemText: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(14),
    color: Colors.textColor3,
    // marginTop: moderateScale(15),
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
    // position: "absolute",
    // top: moderateScale(8),
    // left: moderateScale(8),
    marginRight:7
  },
  radioSelected: {
    borderColor: Colors.primaryColor,
  },
});

export default SortFilterModal;
