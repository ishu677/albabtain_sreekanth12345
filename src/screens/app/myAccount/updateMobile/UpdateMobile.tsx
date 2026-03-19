import React, { FC, useEffect, useState, useRef } from "react";
import { View, Image, TouchableOpacity, Text } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import {
  CountryPicker,
  CountryButton,
} from "react-native-country-codes-picker";

import { useDispatch, useSelector } from "react-redux";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppStackProps } from "../../../../@types";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import styles from "./UpdateMobile.styles";
import {
  DropdownPicker,
  FloatingTextInput,
  Button,
  TextView,
  Header,
  CommonLoader,
  ProgressImage,
} from "../../../../components";

import { Images, Colors } from "../../../../constants";
import { useAppDispatch } from "../../../../store/dispatchHooks";
import { getUserProfile } from "../../../../store/slices/accountSlice";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../../constants/Dimentions";
import { appOtpApi } from "../../../../services/appServices";

type UpdateMobileScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.UpdateMobile
>;

const UpdateMobile: FC = () => {
  const navigation = useNavigation<UpdateMobileScreenNavigationType>();
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const dispatch = useAppDispatch();
  const { userProfile } = useSelector((state: any) => state?.account);
  const [mobileNo, setMobileNo] = useState<any>("");
  const [show, setShow] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const [countryCode, setCountryCode] = useState(
    userProfile && userProfile.data && userProfile.data.country_code
      ? userProfile?.data?.country_code
      : "+965"
  );
  const [shortCode, setShortCode] = useState(
    userProfile &&
      userProfile.data &&
      userProfile.data.country_code &&
      userProfile.data.country_code == "+91"
      ? "IN"
      : "KW"
  );

  useEffect(() => {
    if (userProfile && userProfile.data) {
    } else {
      let token = "";
      dispatch(getUserProfile(token));
    }
  }, [isFocused]);

  const handlePhoneChange = (value: any) => {
    setMobileNo(value);
  };

  const handleSubmit = async () => {
    if (mobileNo && mobileNo.length == 0) {
      setError(true);
      Toast.show({
        type: "error",
        // text1: t("error"),
        text2: t("val_mobile_no"),
      });
    } else {
      try {
        setError(false);
        setLoading(true);
        const lang = await AsyncStorage.getItem("@Language");
        let userData = {
          country_code: countryCode,
          mobile_number: mobileNo,
        };
        appOtpApi(userData, lang).then((response) => {
          setLoading(false);
          if (response.status === true) {
            Toast.show({
              type: "success",
              // text1: t("success"),
              text2: t(response.msg),
            });
            setTimeout(() => {
              navigation.navigate(NavigationScreens.VerifyAppOTP, {
                data: userData,
                type: "phoneUpdate",
              });
            }, 3000);
          } else {
            Toast.show({
              type: "error",
              text1: t("error"),
              text2: response?.msg,
            });
          }
        });
      } catch (err: any) {
      } finally {
      }
    }
  };

  const goBack = () => {
    navigation.goBack();
  };
  function ListHeaderComponent({ countries, lang, onPress }) {
    return (
      <View>
        {countries?.map((country, index) => {
          return (
            <CountryButton
              key={index}
              item={country}
              name={country?.name?.[lang || "en"]}
              onPress={() => onPress(country)}
            />
          );
        })}
      </View>
    );
  }
  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("pr_update_no")}
        onPress={goBack}
      />

      <View style={styles.mainView}>
        <View style={styles.phoneView}>
          <TouchableOpacity
            onPress={() => setShow(true)}
            style={styles.pickerView}
          >
            <Text style={styles.phoneText}>
              {shortCode + " " + countryCode}
            </Text>

            <Image
              source={Images.arrow_down}
              style={styles.logoPhone}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <FloatingTextInput
            style={styles.textInput1}
            value={mobileNo}
            placeholder={t("reg_mobile")}
            isRequired
            keyboardType="number-pad"
            maxLength={10}
            onChangeText={(value: string) => handlePhoneChange(value)}
            leftIcon={Images.call_icon}
          />
          <CountryPicker
            inputPlaceholder={t("search")}
            show={show}
            pickerButtonOnPress={(item) => {
              setCountryCode(item.dial_code);
              setShortCode(item.code);
              setShow(false);
            }}
            style={{
              modal: { height: hp(45), width: wp(100) },
              textInput: { height: hp(5.5), paddingLeft: 10 },
            }}
            onBackdropPress={() => setShow(false)}
            ListHeaderComponent={ListHeaderComponent}
            popularCountries={["kw"]}
          />
        </View>
      </View>
      {error ? (
        <TextView style={styles.error}>{t("val_mobile_no")}</TextView>
      ) : null}
      <View style={styles.bottom}>
        <Button
          onPress={() => {
            handleSubmit();
          }}
          style={styles.btn}
          titleStyle={styles.btnTxt}
          title={t("continue")}
          isLoading={loading}
        />
      </View>
    </View>
  );
};

export default UpdateMobile;
