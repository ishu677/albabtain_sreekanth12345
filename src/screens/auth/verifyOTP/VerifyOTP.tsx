import React, { FC, useState, useEffect } from "react";
import { View, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from "react-native-confirmation-code-field";
import BackgroundTimer from "react-native-background-timer";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AuthStackProps } from "../../../@types";
import { Images } from "../../../constants";
import { NavigationScreens } from "../../../navigations/NavigationScreens";
import styles from "./VerifyOTP.styles";
import {
  Button,
  TextView,
  TouchableOpacity,
  Header,
  CommonLoader,
} from "../../../components";
import { verifyOtpApi, resendOtpApi } from "../../../services/authServices";
import { decryptBody } from "../../../helpers/AncryptDecrpt";
import { encrypt_decryptKey } from "../../../services/apiConstant";
import appsFlyer from "react-native-appsflyer";


type VerifyOTPScreenNavigationType = NativeStackNavigationProp<
  AuthStackProps,
  NavigationScreens.VerifyOTP
>;

const VerifyOTP: FC = (propss: any) => {
  const { t } = useTranslation();
  const data = propss?.route?.params;
  // console.log('data.data.id? data.data.id : data.data.customer.id',data.data.id);

  const navigation = useNavigation<VerifyOTPScreenNavigationType>();
  const [value, setValue] = useState("");
  const ref = useBlurOnFulfill({ value, cellCount: 6 });
  const [timerStart, settimerStart] = useState(true);
  const [timeElapsed, setTimeElapsed] = useState<number>(120);
  const [loading, setLoading] = useState<boolean>(false);
  const [loading1, setLoading1] = useState<boolean>(false);

  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });
  useEffect(() => {
    if (timerStart) {
      BackgroundTimer.runBackgroundTimer(() => {
        if (timeElapsed == 1) {
          BackgroundTimer.stopBackgroundTimer();
          settimerStart(false);
        } else {
          setTimeElapsed((prevTime) => prevTime - 1);
        }
      }, 1000);
    } else {
      BackgroundTimer.stopBackgroundTimer();
    }
    return () => BackgroundTimer.stopBackgroundTimer();
  }, [timerStart, timeElapsed]);

  const clockify = () => {
    let hours = Math.floor(timeElapsed / 60 / 60);
    let mins = Math.floor((timeElapsed / 60) % 60);
    let seconds = Math.floor(timeElapsed % 60);
    let displayHours = hours < 10 ? `0${hours}` : hours;
    let displayMins = mins < 10 ? `0${mins}` : mins;
    let displaySecs = seconds < 10 ? `0${seconds}` : seconds;
    return {
      displayHours,
      displayMins,
      displaySecs,
    };
  };

  const goBack = () => {
    navigation.goBack();
  };
  const handleSubmit = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    let otpData = {
      lang: lang,
      id: data.data.id ? data.data.id : data.data.customer.id,
      otp: value,
    };

    setLoading(true);
    verifyOtpApi(otpData).then(async (response) => {
      setLoading(false);
      console.log('OTP Payload:- ', otpData)
      console.log('otpData--->>', response)
      if (response.status === true) {
        const decryptedResult = decryptBody(response.data.encryptedData?.encrypted, encrypt_decryptKey, response.data.encryptedData.iv);
        console.log('verifyOtpApidecryptData--->>', response)
        if (data?.type === "register") {
          const successData = {
            title: t("ps_account_verified"),
            subTitle: t("ps_account_verified_success"),
          };

          await onRegistrationComplete(response);

          navigation.navigate(NavigationScreens.PasswordSuccess, {
            data: successData,
          });
        }
        else if (data?.type === "forgotPassword") {
          let data = {
            title: t("ps_password_changed"),
            subTitle: t("ps_your_password_changed"),
          };
          navigation.navigate(NavigationScreens.NewPassword, {
            token: decryptedResult?.token,
          });
        }
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.msg,
        });
      }
    });
  };
  const resendOtpAction = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    let otpData = {
      lang: lang,
      id: data.data.id ? data.data.id : data.data.customer.id,
    };
    setLoading1(true);
    resendOtpApi(otpData).then((response) => {
      setLoading1(false);
      if (response.status === true) {
        Toast.show({
          type: "success",
          // text1: t("success"),
          text2: t("reg_otp_success"),
        });
        setTimeElapsed(120);
        settimerStart(true);
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.msg,
        });
      }
    });
  };

  const onRegistrationComplete = async (data: any) => {
    try {
      const id = data?.data?.id ? data.data.id : data.data?.customer?.id;

      await appsFlyer.logEvent("registration_completed", {
        user_id: id,
      });

      console.log("AppsFlyer event logged: registration_completed with ID:", id);
    } catch (error) {
      console.error("AppsFlyer event error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("otp_verification")}
        onPress={goBack}
      />
      <View style={styles.titleView}>
        <TextView style={styles.title}>{t("otp_sent")}</TextView>
        {/* <TouchableOpacity>
          <TextView style={styles.subTitle}>{t("otp_we_sent")}</TextView>
        </TouchableOpacity> */}
      </View>
      <View style={styles.otpVerifyView}>
        <CodeField
          ref={ref}
          {...props}
          value={value}
          onChangeText={setValue}
          cellCount={6}
          rootStyle={styles.codeContainer}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          renderCell={({ index, symbol, isFocused }) => (
            <View style={styles.cell}>
              <Text
                key={index}
                style={[styles.tile, isFocused && styles.focusTile]}
                onLayout={getCellOnLayoutHandler(index)}
              >
                {symbol || (isFocused ? <Cursor /> : null)}
              </Text>
            </View>
          )}
        />
      </View>
      <View style={styles.resendView}>
        <TextView style={styles.resendTitle}>
          {t("otp_didnot_receive")}
        </TextView>
        <View style={styles.subResend}>
          <TouchableOpacity onPress={resendOtpAction} disabled={timerStart}>
            <TextView style={timerStart ? styles.resendOtp1 : styles.resendOtp}>
              {t("otp_resend")}
            </TextView>
          </TouchableOpacity>
          {timerStart ? (
            <TextView style={styles.resendTitle}>
              {t("otp_in") +
                clockify().displayMins +
                ":" +
                clockify().displaySecs +
                `${timeElapsed >= 60 ? t("otp_min") : t("otp_sec")}`}
            </TextView>
          ) : null}
        </View>
      </View>
      <View style={styles.bottom}>
        <Button
          onPress={() => {
            handleSubmit();
          }}
          style={styles.btn}
          titleStyle={styles.btnTxt}
          title={t("otp_verify")}
          isLoading={loading}
        />
      </View>

      <CommonLoader loading={loading1} />
    </View>
  );
};

export default VerifyOTP;
