import React, { useEffect, useState } from "react";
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
import { TextView, Button } from "../../../../components";
import { Images } from "../../../../constants";
import AsyncStorage from "@react-native-async-storage/async-storage";

const BranchesCard = (props: any) => {
  const { t } = useTranslation();
  const {
    data,
    heading,
    open,
    close,
    distance,
    address,
    handleSubmit,
    onEdit,
    isEdit,
  } = props;
  const [langData, setLangData] = useState('')
  useEffect(() => {
    getLang()
  }, [])

  const getLang = async () => {
    const lang:any = await AsyncStorage.getItem("@Language");
    console.log('lang==>',lang);
    
    setLangData(lang)
  }

  return (
    <View style={styles.branchesMain}>
      <View style={styles.headingTile}>
        <View>
          <TextView style={styles.headingText}>{heading}</TextView>
        </View>
        {isEdit ? (
          <TouchableOpacity onPress={() => onEdit && onEdit?.()}>
            <Image
              source={Images.edit}
              style={styles.editIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        ) : (
          <View style={[styles.distanceTile]}>
            <TextView style={styles.distanceText}>{distance}</TextView>
          </View>
        )}
      </View>
      <TextView style={[styles.subText,{alignSelf:langData == 'ar' ? 'right' :'left'}]}>
        {`${t("Open")}: ${open}  ${t("Close")}: ${close}`}
      </TextView>
      <View style={styles.addressMain}>
        <TextView style={[styles.address, {}]}>
        {/* width: isEdit ? wp(70) : wp(80)  */}
          {address}
        </TextView>
        {isEdit ? (
          <View style={styles.distanceTile}>
            <TextView style={styles.distanceText}>{distance}</TextView>
          </View>
        ) : null}
      </View>

      {data && data?.type == "services" ? (
        <View style={styles.bottom}>
          <Button
            onPress={() => handleSubmit(data)}
            style={styles.btn}
            titleStyle={styles.btnTxt}
            title={t("next")}
          />
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  branchesMain: {
    backgroundColor: Colors.white,
    paddingHorizontal: moderateScale(15),
    paddingVertical: moderateScale(10),
    borderRadius: moderateScale(10),
    width: "100%",
  },
  headingTile: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: moderateScale(7),
    width: wp(80),
  },
  headingText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(16),
    color: Colors.textColor6,
    fontWeight: "700",
    width: wp(70),
  },
  subText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.textColor7,
    fontWeight: "500",
    marginBottom: moderateScale(7),
  },
  addressMain: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  address: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.textColor7,
    fontWeight: "500",
    lineHeight: moderateScale(15),
  },
  distanceTile: {
    backgroundColor: Colors.backgroundColor1,
    justifyContent: "center",
    paddingHorizontal: moderateScale(7),
    borderRadius: moderateScale(3),
    height: hp(3),
  },
  distanceText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(10),
    color: Colors.white,
    fontWeight: "500",
  },
  bottom: {
    marginTop: moderateScale(22),
    width: "100%",
    marginBottom: moderateScale(5),
  },
  btn: {
    width: "100%",
    alignSelf: "center",
    backgroundColor: Colors.primaryColor,
    borderColor: Colors.borderLight,
    borderRadius: moderateScale(60),
  },
  btnTxt: {
    color: Colors.white,
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    textAlign: "center",
    fontWeight: "500",
  },
  editIcon: {
    width: moderateScale(24),
    height: moderateScale(24),
  },
});

export default BranchesCard;
