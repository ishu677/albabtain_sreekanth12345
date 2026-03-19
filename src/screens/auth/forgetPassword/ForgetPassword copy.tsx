import React, { FC, useState, useEffect } from "react";
import { View, Image, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useFormik } from "formik";
import { CountryPicker } from "react-native-country-codes-picker";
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
  CommonAlertModal,
} from "../../../components";
import styles from "./ForgetPassword.styles";
import {
  formatPhoneNumber,
  getFormattedNumber,
} from "../../../constants/helper";
import { forgetPasswordApi } from "../../../services/authServices";

type ForgetPasswordScreenNavigationType = NativeStackNavigationProp<
  AuthStackProps,
  NavigationScreens.ForgetPassword
>;

interface IForgotParams {
  email: string;
  mobile_phone: string;
}

const ForgetPassword: FC = (props: any) => {
  const { t } = useTranslation();
  const data = props?.route?.params;
  const { showLoader, hideLoader } = CommonLoader();
  const { showAlert, hideAlert } = CommonAlertModal();
  const [show, setShow] = useState(false);
  const [countryCode, setCountryCode] = useState("+91");
  const [shortCode, setShortCode] = useState("IN");
  const [phoneError, setPhoneError] = useState("");

  const navigation = useNavigation<ForgetPasswordScreenNavigationType>();

  const goBack = () => {
    navigation.goBack();
  };

  //Method For handle phone change
  const handlePhoneChange = (value: string) => {
    setFieldValue("mobile_phone", value);
    const validMobile = formatPhoneNumber(countryCode, value);
    if (value == "") {
      setPhoneError("");
      return;
    }
    // if (validMobile?.valid == false) {
    //   value == ""
    //     ? setPhoneError("")
    //     : setPhoneError("You must enter a valid phone number");
    //   return;
    // }
    // if (validMobile?.valid == true) {
    //   setPhoneError("");
    //   return;
    // }
  };

  const { values, errors, touched, setFieldValue, handleSubmit, handleChange } =
    useFormik({
      validationSchema: ForgotValidationSchema,
      initialValues: {
        email: "",
        mobile_phone: "",
      },
      onSubmit: async (formData: IForgotParams) => {
        if (formData.mobile_phone || formData?.email) {
          try {
            let userData = {
              lang: "en",
              email: formData?.email,
              country_code: countryCode,
              phone: formData?.mobile_phone,
            };

            showLoader();
            forgetPasswordApi(userData).then((response) => {
              hideLoader();
              if (response.status === true) {
                showAlert(
                  // t("success"),
                  t("frp_verify_details"),
                  t("continue"),
                  () => {
                    hideAlert();
                    navigation.navigate(NavigationScreens.VerifyOTP, {
                      data: response.data,
                      type: "forgotPassword",
                    });
                  }
                );
              } else {
                showAlert(t("alert"), response?.msg, t("continue"), () =>
                  hideAlert()
                );
              }
            });
          } catch (err: any) {
            showAlert(
              t("alert"),
              err.response?.data?.message,
              t("continue"),
              () => hideAlert()
            );
          } finally {
            hideLoader();
          }
        } else {
          showAlert(t("alert"), t("frp_email_phone"), t("continue"), () =>
            hideAlert()
          );
        }
      },
    });

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("frp_forget_password")}
        onPress={goBack}
      />
      <View style={styles.titleView}>
        <TextView style={styles.title}>{t("frp_email_phone")}</TextView>
        <TextView style={styles.subTitle}>{t("frp_description")}</TextView>
      </View>
      <View style={styles.mainView}>
        <FloatingTextInput
          style={styles.textInput}
          placeholder={t("frp_email")}
          value={values.email}
          error={errors.email}
          onChangeText={handleChange("email")}
          touched={touched.email}
          keyboardType="email-address"
          leftIcon={Images.email_icon}
        />
        <View style={styles.orView}>
          <TextView style={styles.orTitle}>{t("or")}</TextView>
        </View>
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
            value={
              values.mobile_phone
                ? getFormattedNumber(values?.mobile_phone, countryCode)
                : values.mobile_phone
            }
            placeholder={t("frp_mobile")}
            isRequired
            keyboardType="number-pad"
            error={errors.mobile_phone}
            touched={touched.mobile_phone}
            onChangeText={(value: string) => handlePhoneChange(value)}
            leftIcon={Images.call_icon}
            isPhone
          />
          <CountryPicker
            show={show}
            pickerButtonOnPress={(item) => {
              setCountryCode(item.dial_code);
              setShortCode(item.code);
              setShow(false);
            }}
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
        />
      </View>
    </View>
  );
};

export default ForgetPassword;
