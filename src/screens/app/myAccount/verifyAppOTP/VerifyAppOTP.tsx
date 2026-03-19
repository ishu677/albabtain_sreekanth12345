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
import { AppStackProps } from "../../../../@types";
import { Images } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import styles from "./VerifyAppOTP.styles";
import {
  Button,
  TextView,
  TouchableOpacity,
  Header,
  CommonLoader,
} from "../../../../components";
import { verifyOTPApi, resendOtpApi } from "../../../../services/authServices";
import {
  appOtpApi,
  verifyNewNumberApi,
} from "../../../../services/appServices";
import { getUserProfile } from "../../../../store/slices/accountSlice";
import { useAppDispatch } from "../../../../store/dispatchHooks";
import { DrawerActions, CommonActions } from "@react-navigation/native";

type VerifyAppOTPScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.VerifyAppOTP
>;

const VerifyAppOTP: FC = (propss: any) => {
  const { t } = useTranslation();
  const data = propss?.route?.params;
  const dispatch = useAppDispatch();
  const navigation = useNavigation<VerifyAppOTPScreenNavigationType>();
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
      country_code: data?.data?.country_code,
      mobile_number: data?.data?.mobile_number,
      otp: value,
    };
    setLoading(true);
    verifyNewNumberApi(otpData, lang).then((response) => {
      setLoading(false);
      if (response.status === true) {
        Toast.show({
          type: "success",
          // text1: t("success"),
          text2: t(response.msg),
        });
        // let token = "";
        // dispatch(getUserProfile(token));
        setTimeout(() => {
          navigation.dispatch(
            CommonActions.reset({
              index: 1,
              routes: [{ name: "Account" }],
            })
          );
          navigation.popToTop();
          navigation.navigate(NavigationScreens.Account);
        }, 2000);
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
      country_code: data?.data?.country_code,
      mobile_number: data?.data?.mobile_number,
    };
    setLoading1(true);
    appOtpApi(otpData, lang).then((response) => {
      setLoading1(false);
      if (response.status === true) {
        Toast.show({
          type: "success",
          // text1: t("success"),
          text2: t(response.msg),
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

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("otp_verification")}
        onPress={goBack}
      />
      <View style={styles.titleView}>
        <TextView style={styles.title}>{t("pr_otp_sent")}</TextView>
        <TouchableOpacity>
          <TextView style={styles.subTitle}>{t("pr_mobile_sent")}</TextView>
        </TouchableOpacity>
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

export default VerifyAppOTP;
