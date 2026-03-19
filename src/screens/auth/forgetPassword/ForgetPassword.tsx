import React, { FC, useState, useEffect } from "react";
import { View, Image, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFormik } from "formik";
import {
  CountryPicker,
  CountryButton,
} from "react-native-country-codes-picker";
import Toast from "react-native-toast-message";
import { AuthStackProps } from "../../../@types";
import { Images } from "../../../constants";
import { NavigationScreens } from "../../../navigations/NavigationScreens";
import { ForgotValidationSchema } from "../../../helpers/validations";
import {
  Button,
  FloatingTextInput,
  TextView,
  TouchableOpacity,
  Header,
  CommonLoader,
} from "../../../components";
import styles from "./ForgetPassword.styles";
import {
  formatPhoneNumber,
  getFormattedNumber,
} from "../../../constants/helper";
import { forgetPasswordApi } from "../../../services/authServices";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../constants/Dimentions";
import { moderateScale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { decryptBody } from "../../../helpers/AncryptDecrpt";
import { encrypt_decryptKey } from "../../../services/apiConstant";

type ForgetPasswordScreenNavigationType = NativeStackNavigationProp<
  AuthStackProps,
  NavigationScreens.ForgetPassword
>;

interface IForgotParams {
  mobile_phone: string;
}

const ForgetPassword: FC = (props: any) => {
  const { t } = useTranslation();
  const data = props?.route?.params;
  const [show, setShow] = useState<boolean>(false);
  const [countryCode, setCountryCode] = useState("+965");
  const [shortCode, setShortCode] = useState("KW");
  const [phoneError, setPhoneError] = useState("");
  const [isEmail, setEmail] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);

  const navigation = useNavigation<ForgetPasswordScreenNavigationType>();

  const goBack = () => {
    navigation.goBack();
  };
  const isFirstCharacterNumber = (inputValue: any) => {
    if (inputValue.length > 0) {
      const firstCharacter = inputValue.charAt(0);
      return !isNaN(firstCharacter);
    }
    return false;
  };

  const handlePhoneChange = (value: string) => {
    const isNumber: boolean = isFirstCharacterNumber(value);
    if (isNumber) {
      setEmail(false);
    } else {
      setEmail(true);
    }
    setFieldValue("mobile_phone", value);
    const validMobile = formatPhoneNumber(countryCode, value);
    if (value == "") {
      setPhoneError("");
      return;
    }
  };

  const { values, errors, touched, setFieldValue, handleSubmit, handleChange } =
    useFormik({
      validationSchema: isEmail ? ForgotValidationSchema : null,
      initialValues: {
        mobile_phone: "",
      },
      onSubmit: async (formData: IForgotParams) => {
        if (formData.mobile_phone) {
          try {
            setLoading(true);
            let userData = {};
            const lang = await AsyncStorage.getItem("@Language");
          
            if (isEmail) {
              userData = {
                lang: lang,
                email: formData?.mobile_phone,
              };
            } else {
              userData = {
                lang: "en",
                country_code: countryCode,
                phone: formData?.mobile_phone,
              };
            }
            forgetPasswordApi(userData).then((response) => {
              console.log('response--->>', response)
              setLoading(false);
              if (response.status === true) {
                const decryptedResult = decryptBody(response.data.encryptedData?.encrypted,encrypt_decryptKey,response.data.encryptedData.iv);
                // console.log('decryptData--->>', decryptedResult)
                Toast.show({
                  type: "success",
                  // text1: t("success"),
                  text2: t("frp_verify_details"),
                });
                setTimeout(() => {
                  navigation.navigate(NavigationScreens.VerifyOTP, {
                    data: decryptedResult,
                    type: "forgotPassword",
                  });
                }, 3000);
              } else {
                Toast.show({
                  type: "error",
                  // text1: t("error"),
                  text2: response?.msg,
                });
              }
            });
          } catch (err: any) {
            Toast.show({
              type: "error",
              // text1: t("error"),
              text2: err.decryptedResult.message,
            });
          } finally {
          }
        } else {
          Toast.show({
            type: "error",
            // text1: t("error"),
            text2: t("frp_email_phone"),
          });
        }
      },
    });

  function ListHeaderComponent({ countries, lang, onPress }) {
    return (
      <View>
        {countries?.map((country: any, index: any) => {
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
        title={t("frp_forget_password")}
        onPress={goBack}
        titleStyle={{ fontSize: RFValue(20) }}
      />
      <View style={styles.titleView}>
        <TextView style={styles.title}>{t("frp_email_phone")}</TextView>
        <TextView style={styles.subTitle}>{t("frp_description")}</TextView>
      </View>
      <View style={styles.mainView}>
        <View style={styles.phoneView}>
          {!isEmail ? (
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
          ) : null}

          <FloatingTextInput
            style={[
              styles.textInput1,
              {
                width: isEmail ? wp(90) : wp(53),
                marginLeft: isEmail ? 0 : moderateScale(16),
              },
            ]}
            containerStyle={isEmail ? styles.textInputContainer : styles.phoneInputContainer}
            value={
              values.mobile_phone
                ? getFormattedNumber(values?.mobile_phone, countryCode)
                : values.mobile_phone
            }
            placeholder={t("frp_mobile_email")}
            isRequired
            keyboardType="default"
            error={errors.mobile_phone}
            touched={touched.mobile_phone}
            maxLength={isEmail ? 35 : 10}
            onChangeText={(value: string) => handlePhoneChange(value)}
            leftIcon={isEmail ? Images.email_icon : Images.call_icon}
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
      <View style={styles.bottom}>
        <Button
          onPress={() => {
            handleSubmit();
          }}
          style={styles.btn}
          titleStyle={styles.btnTxt}
          title={t("frp_send_otp")}
          isLoading={loading}
        />
      </View>
    </View>
  );
};

export default ForgetPassword;
