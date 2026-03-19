import React, { FC, useEffect, useState, useRef } from "react";
import {
  View,
  Image,
  TouchableOpacity,
  Text,
  RefreshControl,
} from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useFormik } from "formik";
import {
  CountryPicker,
  CountryButton,
} from "react-native-country-codes-picker";
import { useDispatch, useSelector } from "react-redux";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppStackProps } from "../../../../@types";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import styles from "./ContactUs.styles";
import {
  DropdownPicker,
  FloatingTextInput,
  Button,
  TextView,
  Header,
  CommonLoader,
  MultiSelectDropdown,
} from "../../../../components";
import { ContactUsValidationSchema } from "../../../../helpers/validations";
import {
  formatPhoneNumber,
  getFormattedNumber,
  getCountryCode,
} from "../../../../constants/helper";
import { Images, Colors } from "../../../../constants";
import { useAppDispatch } from "../../../../store/dispatchHooks";
import {
  getAppInfo,
  getCities,
  getServices,
  getContactServices
} from "../../../../store/slices/commonSlice";
import { contactUs } from "../../../../services/appServices";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../../constants/Dimentions";
import { getUserProfile } from "../../../../store/slices/accountSlice";

type ContactUsScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.ContactUs
>;

const ContactUs: FC = () => {
  const navigation = useNavigation<ContactUsScreenNavigationType>();
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const isFocused = useIsFocused();
  const { services, appInfo, contactServices } = useSelector((state: any) => state?.common);
  // console.log('services?.data[0]',services?.data[0])
  console.log('contactServices--->',contactServices)
  const { userProfile } = useSelector((state: any) => state?.account);
  const [phoneError, setPhoneError] = useState("");
  const [show, setShow] = useState(false);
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
  const [selectedContactPreference, setSelectedContactPreference] =
    useState<any>("");
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [showDL, setShowDL] = useState<boolean>(false);
  const [selectedItems, setSelectedItems] = useState<any>([]);
  const [errorData, setErrorData] = useState<any>("");
  const [loading, setLoading] = useState<boolean>(false);

  interface IContactUsParams {
    full_name: string;
    mobile_phone: string;
    region_code: string;
    email: string;
    message: string;
    // contact_perferance: string;
    // sevice_perferances: string;
  }

  const initialValues = {
    full_name: userProfile?.data?.name,
    mobile_phone: userProfile?.data?.phone,
    region_code: userProfile?.data?.country_code,
    email: userProfile?.data?.email,
    message: "",
    // contact_perferance: "",
    // sevice_perferances: "",
  };
  const contactData = [
    {
      label: "Email",
      value: "Email",
    },
    {
      label: "Mobile",
      value: "Mobile",
    },
  ];
  useEffect(() => {
    if (userProfile && userProfile.data) {
    } else {
      let token = "";
      dispatch(getUserProfile(token));
    }
    if (contactServices && contactServices.data && contactServices.data.length > 0) {
    } else {
      getServicesData();
    }
    if (appInfo && appInfo.data) {
    } else {
      getInfo();
    }
  }, [isFocused]);

  const getServicesData = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    dispatch(getContactServices(lang));
  };

  useEffect(() => {
    if (services && !services.isLoading && appInfo && !appInfo.isLoading) {
      setRefreshing(false);
    }
  }, [services?.isLoading, appInfo?.isLoading]);

  const fetchData = async () => {
    setRefreshing(true);
    getServicesData();
    getInfo();
  };
  const getInfo = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    dispatch(getAppInfo(lang));
  };
  const { values, errors, touched, setFieldValue, handleSubmit, handleChange } =
    useFormik({
      //  validationSchema: ContactUsValidationSchema,
      initialValues: initialValues && initialValues,
      onSubmit: async (data: IContactUsParams) => {
        try {
          const lang = await AsyncStorage.getItem("@Language");
          const ServicePreferenceString =
            selectedItems && selectedItems.length > 0
              ? selectedItems.join(", ")
              : "";
          var contactUsData = {
            lang: lang,
            name: data?.full_name,
            country_code: countryCode,
            mobile_no: data?.mobile_phone,
            email: data?.email,
            contact_perferance: selectedContactPreference,
            sevice_perferances: ServicePreferenceString,
            comments: data?.message,
          };

          setLoading(true);
          contactUs(contactUsData).then((response) => {
            console.log('response==>',response);
            
            setLoading(false);
            if (response.status === true) {
              Toast.show({
                type: "success",
                // text1: t("success"),
                text2: response?.msg,
              });
              setTimeout(() => {
                goBack();
              }, 3000);
            } else {
              setErrorData(response.data);
              Toast.show({
                type: "error",
                // text1: t("error"),
                text2: t("required_fields"),
              });
            }
          });
        } catch (err: any) {
          // Toast.show({
          //   type: "error",
          //   text1: t("error"),
          //   text2: err.response?.data?.message,
          // });
        } finally {
        }
      },
    });

  const handlePhoneChange = (value: string) => {
    setFieldValue("mobile_phone", value);
    const validMobile = formatPhoneNumber(countryCode, value);
    if (value == "") {
      setPhoneError("");
      return;
    }
  };

  const goBack = () => {
    navigation.goBack();
  };

  const onPressContactPreference = (value: any) => {
    setSelectedContactPreference(value);
  };

  const onShowDL = () => {
    setShowDL(!showDL);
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
        title={t("cs_contact_us")}
        onPress={goBack}
      />
      <KeyboardAwareScrollView
        enableOnAndroid={true}
        showsVerticalScrollIndicator={true}
        contentContainerStyle={styles.contentContainer}
        nestedScrollEnabled={true}
        //  disableScrollViewPanResponder={true}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
        }
      >
        <View style={styles.contactUsMain}>

          <View style={styles.headingView}>
            <TextView style={styles.headingText}>
              {t("cs_leave_your_feedback")}
            </TextView>
          </View>
        </View>
        <View style={styles.main}>
          <FloatingTextInput
            style={styles.textInput}
            containerStyle={styles.textInputContainer}
            keyboardType="default"
            placeholder={t("reg_full_name")}
            value={values.full_name}
            error={errors.full_name}
            touched={touched.full_name}
            isRequired
            onChangeText={handleChange("full_name")}
            leftIcon={Images.user_icon}
          />
          {errorData && errorData.name ? (
            <TextView style={styles.error}>{errorData.name[0]}</TextView>
          ) : null}


          {errorData && errorData.mobile_no ? (
            <TextView style={styles.error}>{errorData.mobile_no[0]}</TextView>
          ) : null}

          <DropdownPicker
            itemsData={contactData}
            placeholder={
              <View style={styles.dropdownTile}>
                <Image
                  source={Images.contact_preference}
                  style={styles.icon}
                  resizeMode="contain"
                />

                <Text style={styles.textStyle}>
                  {t("cs_contact_preference")}
                </Text>
              </View>
            }
            onChangeValue={onPressContactPreference}
            defaultValue={selectedContactPreference}
            dropdownStyle={styles.dropdown}
            zIndex={2000}
            zIndexInverse={1000}
          />
          {errorData && errorData.contact_perferance ? (
            <TextView style={styles.error}>
              {errorData.contact_perferance[0]}
            </TextView>
          ) : null}

    {selectedContactPreference=="Mobile"?
        <View style={styles.phoneView}>
            <TouchableOpacity
              onPress={() => setShow(true)}
              style={styles.pickerView}
            >
              <Text style={styles.phoneText}>
                {shortCode + " (" + countryCode + ")"}
              </Text>

              <Image
                source={Images.arrow_down}
                style={styles.logoPhone}
                resizeMode="contain"
              />
            </TouchableOpacity>
            <FloatingTextInput
              style={styles.textInput1}
              containerStyle={styles.phoneInputContainer}
              value={
                values.mobile_phone
                // ? getFormattedNumber(values?.mobile_phone, countryCode)
                // : values.mobile_phone
              }
              placeholder={t("reg_mobile")}
              isRequired
              keyboardType="number-pad"
              error={errors.mobile_phone}
              touched={touched.mobile_phone}
              onChangeText={(value: string) => handlePhoneChange(value)}
              leftIcon={Images.call_icon}
              maxLength={10}
              isPhone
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
          :selectedContactPreference=="Email"?
          <>
          <FloatingTextInput
            style={styles.textInput}
            containerStyle={styles.textInputContainer}
            value={values?.email}
            keyboardType="default"
            placeholder={t("reg_email")}
            label={t("reg_email")}
            touched={touched.email}
            isRequired
            error={errors.email}
            onChangeText={handleChange("email")}
            leftIcon={Images.email_icon}
          />
          {errorData && errorData.email ? (
            <TextView style={styles.error}>{errorData.email[0]}</TextView>
          ) : null}
          </>:null}

          <MultiSelectDropdown
            options={
              contactServices &&
              contactServices.data &&
              contactServices.data.map((data: any) => {
                var item = {
                  label: data.name,
                  value: data.name,
                };
                return item;
              })
            }
            show={showDL}
            setShow={onShowDL}
            dropdownStyle={[styles.dropdown]}
            placeholder={t("cs_service_preference")}
            selectedItems={selectedItems}
            setSelectedItems={setSelectedItems}
          />
          {errorData && errorData.sevice_perferances ? (
            <TextView style={styles.error}>
              {errorData.sevice_perferances[0]}
            </TextView>
          ) : null}
          
          <FloatingTextInput
            multiline
            containerStyle={[styles.textInputContainer, styles.multiContainer]}
            style={styles.textInputMultiline}
            value={values?.message}
            keyboardType="default"
            placeholder={t("message")}
            touched={touched.message}
            // isRequired
            // error={errors.message}
            inputStyle={styles.textInputMessage}
            onChangeText={handleChange("message")}
            textAlignVertical="top"
          />
          {/* {errorData && errorData.comments ? (
            <TextView style={styles.error}>{errorData.comments[0]}</TextView>
          ) : null} */}
          <Button
            onPress={() => {
              handleSubmit();
            }}
            style={[styles.btn,{marginBottom:200}]}
            titleStyle={styles.btnTxt}
            title={t("submit")}
            isLoading={loading}
          />
        </View>
      </KeyboardAwareScrollView>
      {contactServices && contactServices.isLoading ? <CommonLoader loading={true} /> : null}
    </View>
  );
};

export default ContactUs;
