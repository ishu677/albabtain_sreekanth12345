import React, { memo } from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ImageBackground,
  Pressable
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
import CustomCheckbox from "./CustomCheckbox";
import AntDesign from 'react-native-vector-icons/AntDesign';
const AddressCard = (props: any) => {
  const { item, isChecked, onPress, selectedItem, dataLength, onEdit, showEdit } = props;
  const { t } = useTranslation();
console.log('selectedItem==>',item.image);

  return (
    <View style={[dataLength == 1 ? styles.main1 : styles.main]}>
      <View style={styles.headingTile}>
        <View style={styles.address}>
          <TextView style={styles.title}>{item?.name} </TextView>
          <TextView style={{}}>{item.address_type == 1
                ? t("Home ")
                : item.address_type == 2
                ? t("Office ")
                : t("Chalet")}
          </TextView>
          {item?.address_default == 1 ? (
            <View style={styles.default}>
              <TextView style={styles.addressText}>{t("rb_default")} </TextView>
            </View>
          ) : null}
        </View>
        <View style={{flex:1}} />
        <Pressable 
            onPress={()=>{
              onEdit(item);
            }}>
            <Image
              source={Images.edit}
              style={styles.editIcon}
              resizeMode="contain"
            />
        </Pressable>
        <CustomCheckbox
          isChecked={selectedItem  == item?.id ? true : false}
          onPress={() => onPress(item)}
          bordered={true}
          rounded={true}
        />
      </View>
      <View style={styles.addressDescTile}>
        <View style={styles.imageTile}>
        <Image
              source={item.address_type == 1
                ? Images.Home
                : item.address_type == 2
                ? Images.office
                : Images.Chalet}
              style={styles.productImage}
              resizeMode="contain"
            />
        </View>
        <View style={styles.descView}>
          <TextView style={styles.subTitle1}>{item?.mobile_number}</TextView>
          <TextView style={styles.subTitle1}>{item?.block}</TextView>
          <TextView style={styles.subTitle1}>{item?.governorate_name}</TextView>
          <TextView style={styles.subTitle1}>
            {`${t("rb_address_type")} ${
              item.address_type == 1
                ? t("Home")
                : item.address_type == 2
                ? t("Office")
                : ""
            }`}
          </TextView>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    backgroundColor: Colors.white,
    borderRadius: scale(10),
    padding: moderateScale(10),
    width: moderateScale(290),
    // height: moderateScale(138),
    marginRight: moderateScale(14),
  },
  main1: {
    backgroundColor: Colors.white,
    borderRadius: scale(10),
    padding: moderateScale(10),
    width: wp(91),
    // height: moderateScale(138),
    marginRight: moderateScale(14),
  },
  addressDescTile: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: moderateScale(10),
  },
  headingTile: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  address: {
    flexDirection: "row",
    alignItems: "center",
  },
  addressText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(10),
    color: Colors.white,
    fontWeight: "500",
    textTransform: "uppercase",
    paddingHorizontal: moderateScale(4),
    paddingVertical: moderateScale(1),
    textAlign: "center",
  },
  default: {
    borderRadius: moderateScale(3),
    backgroundColor: Colors.primaryColor,
  },
  imageTile: {
    backgroundColor: Colors.white,
    padding: moderateScale(5),
  },
  productImage: {
    width: moderateScale(50),
    height: moderateScale(50),
  },

  descView: {
    marginLeft: moderateScale(10),
    width: moderateScale(170),
  },

  title: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.textColor6,
    fontWeight: "700",
  },
  subTitle1: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(10),
    color: Colors.textColor7,
    fontWeight: "500",
    lineHeight: scale(15),
  },
  checkbox: {
    backgroundColor: Colors.white,
    width: moderateScale(23),
    height: moderateScale(23),
    borderColor: "rgba(0, 0, 0, 0.10)",
  },
  editIcon: {
    width: moderateScale(24),
    height: moderateScale(24),
    marginRight:5
  }
});

export default memo(AddressCard);
