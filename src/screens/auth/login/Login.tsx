import React, { FC, useState, useContext, useEffect } from "react";
import { View, Image, Text, Platform } from "react-native";
import CheckBox from "@react-native-community/checkbox";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useFormik } from "formik";
import Toast from "react-native-toast-message";
import DeviceInfo from "react-native-device-info";
import { useDispatch, useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  CountryPicker,
  CountryButton,
} from "react-native-country-codes-picker";
import ReactNativeBiometrics, { BiometryTypes } from "react-native-biometrics";
import { AuthStackProps } from "../../../@types";
import { Images, Colors, Fonts } from "../../../constants";
import { NavigationScreens } from "../../../navigations/NavigationScreens";
import {
  SignInPhoneValidationSchema,
  SignInEmailValidationSchema,
} from "../../../helpers/validations";
import {
  Button,
  FloatingTextInput,
  TextView,
  TouchableOpacity,
  CommonLoader,
} from "../../../components";
import { LocalStorage } from "../../../helpers/localstorage";
import styles from "./Login.styles";
import { CustomCheckbox } from "../../app/dashboard/templates";
import { loginApi } from "../../../services/authServices";
// import { userData } from "../../../store/slices/userSlice";
import { getUserProfile } from "../../../store/slices/accountSlice";
import { useAppDispatch } from "../../../store/dispatchHooks";
import { rememberData, clearData } from "../../../store/slices/rememberSlice";
import { User } from "../../../context/userContext";
import { UserContext } from "../../../context";
import { loginFingureSignatureApi } from "../../../services/appServices";
import { AccountModal } from "../templates";
import { getData } from "../../../utils/Helper";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../constants/Dimentions";
import {
  formatPhoneNumber,
  getFormattedNumber,
} from "../../../constants/helper";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { moderateScale } from "react-native-size-matters";
import { decryptBody, encryptBody } from "../../../helpers/AncryptDecrpt";
import { encrypt_decryptKey, } from "../../../services/apiConstant";
import appsFlyer from "react-native-appsflyer";


const rnBiometrics = new ReactNativeBiometrics();

type LoginScreenNavigationType = NativeStackNavigationProp<
  AuthStackProps,
  NavigationScreens.Login
>;

interface ILoginParams {
  mobile_phone: string;
  password: string;
}

const Login: FC = (props: any) => {
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const userInfo = useSelector((state: any) => state?.remember);
  const signatureInfo = useSelector((state: any) => state?.signature);
  const { userProfile } = useSelector((state: any) => state?.account);

  const dispatch = useAppDispatch();
  const [isSecure, setIsSecure] = useState<boolean>(true);
  const [isChecked, setChecked] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [loading1, setLoading1] = useState<boolean>(false);
  const [uniqueID, setUniqueId] = useState<any>("");
  const [fcmToken, setFCMToken] = useState<any>("");
  const [usersData, setUsersData] = useState<any>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [show, setShow] = useState<boolean>(false);
  const [countryCode, setCountryCode] = useState("+965");
  const [shortCode, setShortCode] = useState("KW");
  const [phoneError, setPhoneError] = useState("");
  const [isEmail, setEmail] = useState<boolean>(false);

  const navigation = useNavigation<LoginScreenNavigationType>();
  const { setIsLoggedIn } = useContext<User>(UserContext);
  const [languageSel, setLanguage] = useState<string>("");


  useEffect(() => {
    getFcmToken();
    getUniqueId();
    getLanguageAction();
    if (userInfo && userInfo.data && userInfo.data.remember) {
      setChecked(true);
    }
  }, [isFocused]);

  const getLanguageAction = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    if (lang !== null && lang !== undefined) {
      setLanguage(lang);
    } else {
      setLanguage("en");
    }
  };

  const getFcmToken = async () => {
    const deviceToken = await getData("fcmToken");
    setFCMToken(deviceToken);
  };

  const userFunction = (data: any) => {
    try {
      dispatch(getUserProfile(data?.token));
    } catch (error) { }
  };
  const rememberFunction = (data: any) => {
    try {
      dispatch(rememberData(data));
    } catch (error) { }
  };

  const getUniqueId = () => {
    DeviceInfo.getUniqueId().then((uniqueId) => {
      setUniqueId(uniqueId);
    });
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
      setEmail(false);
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
      validationSchema: isEmail ? SignInPhoneValidationSchema : null,
      // validationSchema: SignInValidationSchema,
      initialValues: {
        mobile_phone: userInfo && userInfo.data ? userInfo?.data?.email : "",
        password: userInfo && userInfo.data ? userInfo?.data?.password : "",
      },
      onSubmit: async (formData: ILoginParams) => {
        if (formData && formData?.mobile_phone && formData?.password) {
          try {
            let userData = {};
            if (isEmail) {
              userData = {
                email: formData?.mobile_phone,
                password: formData.password,
                fcm_token: fcmToken ? fcmToken : "",
                device_id: uniqueID ? uniqueID : "",
                device_type: Platform.OS === "android" ? "1" : "2",
              };
            } else {
              userData = {
                country_code: countryCode,
                phone: formData?.mobile_phone,
                password: formData.password,
                fcm_token: fcmToken ? fcmToken : "",
                device_id: uniqueID ? uniqueID : "",
                device_type: Platform.OS === "android" ? "1" : "2",
              };
            }
            setLoading(true);
            loginApi(userData).then((response) => {
              // console.log('response==>',response);
              setLoading(false);
              if (response.status === true) {
                try {
                  let decryptedResult;
                  // Check if response has encrypted data
                  if (response.data?.encryptedData?.encrypted && response.data?.encryptedData?.iv) {
                    decryptedResult = decryptBody(response.data.encryptedData.encrypted, encrypt_decryptKey, response.data.encryptedData.iv);
                  } else {
                    // Fallback: use direct data if not encrypted
                    console.log('Response is not encrypted, using direct data');
                    decryptedResult = response.data;
                  }

                  // console.log('decryptedResult==>',decryptedResult);
                  trackLogin(formData?.mobile_phone);
                  if (decryptedResult?.userData?.isOtpVerified == 1) {
                    LocalStorage.save("@login", true);
                    userFunction({ ...decryptedResult });
                    setIsLoggedIn(true);
                  } else {
                    navigation.navigate(NavigationScreens.VerifyOTP, {
                      data: decryptedResult,
                      type: "register",
                    });
                  }
                  if (isChecked) {
                    rememberFunction({ ...userData, remember: true });
                  } else {
                    dispatch(clearData());
                  }
                  setLoading(false);
                } catch (decryptError) {
                  console.error('Decryption error:', decryptError);
                  Toast.show({
                    type: "error",
                    text2: "Failed to process login response",
                  });
                  setLoading(false);
                }
              } else {
                setLoading(false);
                Toast.show({
                  type: "error",
                  text2: response?.data?.msg,
                });
              }
            });
          } catch (err: any) {
            Toast.show({
              type: "error",
              text2: err.response?.data?.message,
            });
          } finally {
          }
        } else {
          Toast.show({
            type: "error",
            text2: t("lg_invalid_credentials"),
          });
        }
      },
    });

  const faqsAction = () => {
    navigation.navigate(NavigationScreens.Faqs);
  };

  const forgetPasswordAction = () => {
    navigation.navigate(NavigationScreens.ForgetPassword);
  };
  const goToRegister = () => {
    navigation.navigate(NavigationScreens.Register);
  };

  const signatureVerifyAction = async (publicKey: any) => {
    const lang = await AsyncStorage.getItem("@Language");
    const reqData = {
      signature: publicKey,
    };
    setLoading1(true);
    loginFingureSignatureApi(reqData, lang).then((response1: any) => {
      setLoading1(false);
      if (response1.status === true) {
        if (response1.data && response1.data.token) {
          LocalStorage.save("@login", true);
          userFunction({ ...response1?.data });
          setIsLoggedIn(true);
        } else if (response1.data && response1.data.availableUsersData) {
          // console.log(
          //   "-----multi account data-----",
          //   response1?.data?.availableUsersData
          // );
          setUsersData(response1?.data?.availableUsersData);
          setIsModalVisible(true);
        } else {
          Toast.show({
            type: "error",
            // text1: t("error"),
            text2: response1?.msg,
          });
        }
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response1?.msg,
        });
      }
    });
  };

  const fingerPrintLoginAction = async () => {
    const key = signatureInfo.data.key;
    if (key) {
      signatureVerifyAction(key);
    } else {
      Toast.show({
        type: "error",
        // text1: t("error"),
        text2: t("Data not found"),
      });
    }
  };

  const biometricsPromptAction = () => {
    rnBiometrics.isSensorAvailable().then((resultObject) => {
      const { available, biometryType } = resultObject;
      if (available && biometryType === BiometryTypes.TouchID) {
        rnBiometrics
          .simplePrompt({ promptMessage: "Confirm touchID" })
          .then((resultObject) => {
            const { success } = resultObject;
            if (success) {
              fingerPrintLoginAction();
            } else {
              Toast.show({
                type: "error",
                // text1: t("error"),
                text2: t("Biometrics login failed"),
              });
            }
          })
          .catch(() => {
            Toast.show({
              type: "error",
              // text1: t("error"),
              text2: t("Biometrics login failed"),
            });
          });
      } else if (available && biometryType === BiometryTypes.FaceID) {
        rnBiometrics
          .simplePrompt({ promptMessage: "Confirm faceID" })
          .then((resultObject) => {
            const { success } = resultObject;
            if (success) {
              fingerPrintLoginAction();
            } else {
              Toast.show({
                type: "error",
                // text1: t("error"),
                text2: t("Biometrics login failed"),
              });
            }
          })
          .catch(() => {
            Toast.show({
              type: "error",
              // text1: t("error"),
              text2: t("Biometrics login failed"),
            });
          });
      } else if (available && biometryType === BiometryTypes.Biometrics) {
        rnBiometrics
          .simplePrompt({ promptMessage: "Confirm fingerprint" })
          .then((resultObject) => {
            const { success } = resultObject;
            if (success) {
              fingerPrintLoginAction();
            } else {
              Toast.show({
                type: "error",
                // text1: t("error"),
                text2: t("Biometrics login failed"),
              });
            }
          })
          .catch(() => {
            Toast.show({
              type: "error",
              // text1: t("error"),
              text2: t("Biometrics login failed"),
            });
          });
      } else {
        console.log("Biometrics not supported");
      }
    });
  };

  const handleAccount = () => {
    setIsModalVisible(false);
  };
  const onSelectAccount = async (item: any) => {
    if (item && item.id) {
      const lang = await AsyncStorage.getItem("@Language");
      const key = signatureInfo?.data?.key;
      const reqData = {
        signature: key,
        id: item.id, //optional,
        fcm_token: fcmToken ? fcmToken : "",
        device_id: signatureInfo?.data?.unique_id,
        device_type: Platform.OS === "android" ? "1" : "2",
      };
      // console.log("------selected id--------", item.id);
      setLoading1(true);
      loginFingureSignatureApi(reqData, lang).then((response: any) => {
        setLoading1(false);
        if (response.status === true) {
          LocalStorage.save("@login", true);
          userFunction({ ...response?.data });
          setIsLoggedIn(true);
        } else {
          Toast.show({
            type: "error",
            // text1: t("error"),
            text2: response?.msg,
          });
        }
      });
    }
  };

  const handleClose = () => {
    setIsModalVisible(false);
  };

  function ListHeaderComponent({ countries, lang, onPress }: any) {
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

  // 📌 Track login event
  const trackLogin = (userId: string) => {
    appsFlyer.logEvent(
      "login",
      { af_user_id: userId },
      () => console.log("Login tracked for:", userId),
      (err) => console.error("Login tracking error", err)
    );
  };


  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        <TouchableOpacity
          onPress={() => {
            navigation.navigate(NavigationScreens.ChangeLanguage);
          }}
          style={styles.lngView}>
          <TextView style={{ marginRight: 3, color: Colors.primaryColor }}>{languageSel.toUpperCase()}</TextView>
          <FontAwesome name="angle-down" style={{ fontSize: 22, color: Colors.black }} />
        </TouchableOpacity>

        <View style={styles.imageView}>
          <Image
            source={Images.logo_dark}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <View style={styles.titleView}>
          <TextView
            style={
              [
                styles.title,
                {
                  fontFamily:
                    languageSel == "ar" ?
                      Fonts.HelveticaNeueLTArabic_Roman :
                      Fonts.Montserrat_Regular
                }
              ]
            }>
            {t("lg_login")}
          </TextView>
        </View>
        <View style={styles.loginView}>
          {/* <FloatingTextInput
            style={styles.textInput}
            placeholder={t("ln_email")}
            value={values.email}
            error={errors.email}
            onChangeText={handleChange("email")}
            touched={touched.email}
            keyboardType="email-address"
            leftIcon={Images.email_icon}
          /> */}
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
              containerStyle={styles.phoneInputContainer}
              value={
                values.mobile_phone
                // ? getFormattedNumber(values?.mobile_phone, countryCode)
                // : values.mobile_phone
              }
              placeholder={t("frp_mobile_email")}
              isRequired
              keyboardType="default"
              error={errors.mobile_phone}
              touched={touched.mobile_phone}
              onChangeText={(value: string) => handlePhoneChange(value)}
              leftIcon={isEmail ? Images.email_icon : Images.call_icon}
              maxLength={isEmail ? 35 : 10}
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
          <FloatingTextInput
            style={styles.textInput}
            containerStyle={styles.textInputContainer}
            placeholder={t("ln_password")}
            value={values.password}
            keyboardType="default"
            error={errors.password}
            onChangeText={handleChange("password")}
            isSecure={isSecure}
            onSecureTextPress={() => setIsSecure(!isSecure)}
            touched={touched.password}
            leftIcon={Images.password_icon}
          />
          <View style={styles.rememberMain}>
            <View style={styles.rememberView}>
              <CustomCheckbox
                isChecked={isChecked}
                onPress={() => setChecked(!isChecked)}
                bordered={true}
                style={{
                  width: moderateScale(24),
                  height: moderateScale(24),
                  borderColor: isChecked ? '#E53935' : '#000000',
                  borderWidth: 2,
                  backgroundColor: '#FFFFFF',
                  borderRadius: moderateScale(4),
                }}
                checkedColor="#000000"
              />
              <Text style={styles.rememberText}>{t("ln_remember")}</Text>
            </View>
            {signatureInfo &&
              signatureInfo.data &&
              signatureInfo.data.key &&
              signatureInfo.data.isSignature &&
              Platform.OS === "android" ? (
              <TouchableOpacity onPress={biometricsPromptAction}>
                <Image
                  source={Images.fingerprint}
                  style={styles.fingerImage}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            ) : null}
          </View>
          <Button
            onPress={() => {
              handleSubmit();
            }}
            style={styles.btn}
            titleStyle={styles.btnTxt}
            title={t("login")}
            isLoading={loading}
          />
          <View style={styles.bottomView}>
            <TouchableOpacity onPress={faqsAction} style={{}}>
              <TextView style={styles.forgetText}>{t("lg_faq")}</TextView>
            </TouchableOpacity>
            <TouchableOpacity onPress={forgetPasswordAction} style={{}}>
              <TextView style={styles.forgetText}>{t("lg_forget")}</TextView>
            </TouchableOpacity>
          </View>
          <View style={styles.accountView}>
            <TextView style={styles.dontText}>{t("lg_no_account")}</TextView>
            <TouchableOpacity onPress={goToRegister}>
              <TextView style={styles.registerText}>
                {t("lg_register")}
              </TextView>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAwareScrollView>
      <AccountModal
        isModalVisible={isModalVisible}
        handleDeliveryType={handleAccount}
        handleClose={handleClose}
        onPress={onSelectAccount}
        data={usersData}
        isLoading={loading1}
      />
      {/* <CommonLoader loading={loading1} /> */}
    </View>
  );
};

export default Login;
