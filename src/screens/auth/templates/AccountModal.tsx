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
  ActivityIndicator,
} from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { useTranslation } from "react-i18next";
import Modal from "react-native-modal";
import { Fonts, Colors } from "../../../constants";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../constants/Dimentions";
import { TextView, Button } from "../../../components";
import { Images } from "../../../constants";
// import CustomCheckbox from "../dashboard/templates/CustomCheckbox";

const AccountModal = (props: any) => {
  const { isModalVisible, handleClose, onPress, data, isLoading } = props;
  const { t } = useTranslation();

  const _renderItem = (item: any, index: any) => {
    return (
      <TouchableOpacity
        onPress={() => onPress && onPress?.(item)}
        key={index}
        style={styles.item}
      >
        <Text style={styles.itemText}>{item?.name}</Text>
        <Text style={styles.itemText1}>{item?.email}</Text>
      </TouchableOpacity>
    );
  };
  return (
    <Modal isVisible={isModalVisible}>
      <View style={styles.modal}>
        {isLoading ? (
          <View style={styles.indicatorStyle}>
            <ActivityIndicator color={Colors.primaryColor} />
          </View>
        ) : (
          <>
            <View style={styles.headerView}>
              <Text style={styles.headingText}>{t("ln_select_account")}</Text>
              <TouchableOpacity
                onPress={handleClose}
                style={styles.buttonClose}
              >
                <Image
                  source={Images.close_icon}
                  style={styles.closeIcon}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
            <View style={styles.itemMain}>
              <FlatList
                //contentContainerStyle={styles.list}
                data={data}
                renderItem={({ item, index }) => _renderItem(item, index)}
                showsHorizontalScrollIndicator={false}
                showsVerticalScrollIndicator={false}
                scrollEnabled={false}
              />
            </View>
          </>
        )}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    justifyContent: "center",
    alignSelf: "center",
    maxHeight: hp(60),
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
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(70),
    marginBottom: moderateScale(30),
  },
  item: {
    marginBottom: moderateScale(10),
    backgroundColor: Colors.backgroundColor9,
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(10),
    borderRadius: moderateScale(10),
  },
  itemText: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(14),
    color: Colors.textColor3,
    textTransform: "capitalize",
  },
  itemText1: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.textColor3,
  },
  indicatorStyle: {
    width: "100%",
    height: hp(30),
    justifyContent: "center",
  },
});

export default AccountModal;
