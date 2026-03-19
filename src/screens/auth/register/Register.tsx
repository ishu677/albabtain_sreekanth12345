import React, { FC, useEffect, useState, useRef } from "react";
import {
  View,
  Image,
  TouchableOpacity,
  Text,
  RefreshControl,
  Alert,
  FlatList,
  I18nManager,
  Platform,
  ScrollView,
} from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useFormik } from "formik";
import {
  CountryPicker,
  CountryButton,
} from "react-native-country-codes-picker";
import Toast from "react-native-toast-message";
import { useDispatch, useSelector } from "react-redux";
import { AuthStackProps } from "../../../@types";
import { NavigationScreens } from "../../../navigations/NavigationScreens";
import styles from "./Register.styles";
import {
  DropdownPicker,
  FloatingTextInput,
  Button,
  TextView,
  CommonLoader,
} from "../../../components";
import {
  formatPhoneNumber,
  getFormattedNumber,
  getCountryCode,
} from "../../../constants/helper";
import { Images, Colors, Fonts } from "../../../constants";
import { CustomCheckbox } from "../../app/dashboard/templates";
import { getCityRegisters, getStatesRegister, getVehicleTypes } from "../../../store/slices/commonSlice";
import { hanldePlateNumbeAction, signUpApi } from "../../../services/authServices";
import Geolocation from "@react-native-community/geolocation";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP,
  widthPercentageToDP as wp,
} from "../../../constants/Dimentions";
import { SafeAreaView } from "react-native-safe-area-context";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import Styles from "../../app/myAccount/myAccount/MyAccount.styles";
import { GenderCard } from "../../app/myAccount/templates";
import moment from "moment";
import { moderateScale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { validateEmail, validateName, validatePassword, validateVechle } from "../../../helpers/Validators";
import { Common, Errors } from "../../../helpers/ValidationErrors";
import { TextInput } from "react-native";
import { decryptBody } from "../../../helpers/AncryptDecrpt";
import { encrypt_decryptKey } from "../../../services/apiConstant";
import appsFlyer from "react-native-appsflyer";
type RegisterScreenNavigationType = NativeStackNavigationProp<
  AuthStackProps,
  NavigationScreens.Register
>;

const Register: FC = () => {
  const navigation = useNavigation<RegisterScreenNavigationType>();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const { statesRegister, cityRegister, vehicleTypes } = useSelector((state: any) => state?.common);

  const [selectedVehicleTypes, setSelectedVehicleType] = useState<any>(null);

  const [phoneError, setPhoneError] = useState("");
  const [isSecure, setIsSecure] = useState(true);
  const [isChecked, setChecked] = useState<boolean>(false);
  const [show, setShow] = useState(false);
  const [countryCode, setCountryCode] = useState("+965");
  const [shortCode, setShortCode] = useState("KW");
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [languageSel, setLanguage] = useState<string>("");
  const [lat, setLat] = useState<any>("");
  const [lng, setLng] = useState<any>("");
  const [stateName, setStateName] = useState('');
  const [selectedCity, setSelectedCity] = useState<any>('');
  const [getLan, setLan] = useState<string>('')
  const [cities, setCities] = useState<any>([]);
  const [dobModal, setDobModal] = useState<boolean>(false);
  const [selectDate, setSelectDate] = useState<any>('');
  const genderData = [
    {
      name: t("ua_male"),
      id: 1,
      val: "Male",
    },
    {
      name: t("ua_female"),
      id: 2,
      val: "Female",
    },
    {
      name: t("ua_not_to_say"),
      id: 3,
      val: "Others",
    },
  ];
  const [selectedGenderItem, setSelectedGenderItem] = useState<any>('');
  const [genderVisible, setGenderVisible] = useState<boolean>(true)
  const [name, setName] = useState<any>('');
  const [nameErr, setNameErr] = useState<any>(null);
  const [secondName, setSecondName] = useState<any>('');
  // const [secondNameErr, setSecondNameErr] = useState<any>(null);
  const [mobile, setMobile] = useState<any>('');
  const [mobileErr, setMobileErr] = useState<any>(null);
  const [email, setEmail] = useState<any>('');
  const [emailErr, setEmailErr] = useState<any>(null);
  const [password, setPassword] = useState<any>('');
  const [passwordErr, setPasswordErr] = useState<any>(null);
  const [stateErr, setStatetErr] = useState<any>(null);
  const [errCityName, setErrCityName] = useState<any>(null);
  const [errGender, setErrGender] = useState<any>(null);
  const [modelValue, setModelValue] = useState<any>('');
  const [errModel, setErrModel] = useState<any>(null);
  const [Plate, setPlate] = useState<any>('');
  const [errPlate, setErrPlate] = useState<any>(null);
  const [Vihicle, setVihicle] = useState<any>('');
  const [errVihicle, setErrVihicle] = useState<any>(null);
  const [Age, setAge] = useState<any>('');
  const [errAge, setErrAge] = useState<any>(null);
  const [referalCode, setreferalCode] = useState<any>('');
  const [errreferalCode, setErrreferalCode] = useState<any>(null);
  const [modalEditable, setModalEditable] = useState<boolean>(false);
  const [plateArray, setPlatArray] = useState<any[]>([])
  const [errVihicleType, setErrVihicleType] = useState<any>(null);
  const [title, setTitle] = useState<any>([
    { name: I18nManager.isRTL === true ? "السيد" : 'Mr', id: 'Mr' },
    { name: I18nManager.isRTL === true ? 'السيدة' : 'Mrs', id: 'Mrs' },
    { name: I18nManager.isRTL === true ? 'الآنسة' : 'Miss', id: 'Miss' },
    { name: I18nManager.isRTL === true ? 'السيدة' : 'Ms', id: 'Ms' },
    { name: I18nManager.isRTL === true ? 'الدكتور / الدكتورة' : 'Dr', id: 'Dr' },
    { name: I18nManager.isRTL === true ? 'المحامي / المحامية' : 'Adv', id: 'Adv' },
    { name: I18nManager.isRTL === true ? 'المهندس / المهندسة' : 'Eng.', id: 'Eng.' },
    { name: I18nManager.isRTL === true ? 'الشيخ' : 'Shaikh', id: 'Shaikh' },
    { name: I18nManager.isRTL === true ? 'الشيخة' : 'Sheikha', id: 'Sheikha' },
    { name: I18nManager.isRTL === true ? 'صاحب السمو / صاحبة السمو' : 'H.H', id: 'H.H' },
    { name: I18nManager.isRTL === true ? 'سعادة المقدم' : 'H.E. Lt. Col.', id: 'H.E. Lt. Col.' },
    { name: I18nManager.isRTL === true ? 'سعادة اللواء' : 'H.E. General', id: 'H.E. General' },
  ])
  const [titleName, setTitleName] = useState<any>('');
  const [errtitleName, setErrTitleName] = useState<any>(null);
  // const [marriedStatusList, setMarriedStatusList] = useState<any>([
  //   { name: I18nManager.isRTL === true ? 'أعزب' : 'Single', id: 'Single' },
  //   { name: I18nManager.isRTL === true ? 'متزوج' : 'Married', id: 'Married' },
  //   { name: I18nManager.isRTL === true ? 'غير متزوج' : 'UnMarried', id: 'UnMarried' },
  //   { name: I18nManager.isRTL === true ? 'مطلق' : 'Divorce ', id: 'Divorce ' },
  //   { name: I18nManager.isRTL === true ? 'أرمل' : 'Widow', id: 'Widow' },
  // ])
  const [VehiclesData, setVehicleData] = useState<any>('');
  const [Vehicleseries, setVehicleseries] = useState<any>('');
  const [errtVehicleseries, setErrVehicleseries] = useState<any>(null);
  const [vehicleBrandStatus, setVehicleBrandStatus] = useState<boolean>(false);
  const [vehicleModelStatus, setVehicleModelStatus] = useState<boolean>(false);
  const [vehicleSeriesStatus, setVehicleSeriesStatus] = useState<boolean>(false);
  const [vehicleYearStatus, setVehicleYearStatus] = useState<boolean>(false);

  var today = new Date();
  today.setFullYear(today.getFullYear() - 18);

  useEffect(() => {
    getLanguageAction();

    // if (statesRegister && statesRegister.data && statesRegister.data.length > 0) {
    //   fetchStates();
    // } else {
    //   fetchStates();
    // }
    // if (vehicleTypes && vehicleTypes.data && vehicleTypes.data.length > 0) {
    //   getVehicleTypesData()
    // } else {
    //   getVehicleTypesData()
    // }
    Geolocation.getCurrentPosition((info) => {
      setLat(info?.coords?.latitude), setLng(info?.coords?.longitude);
    });
  }, [isFocused]);

  // **************************************************getVehicleTypesData*********************************
  const getVehicleTypesData = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    dispatch(getVehicleTypes(lang));
  }

  // useEffect(() => {
  //   if (
  //     vehicleTypes &&
  //     !vehicleTypes?.isLoading &&
  //     statesRegister &&
  //     !statesRegister.isLoading
  //   ) {
  //     setRefreshing(false);
  //   }
  // }, [vehicleTypes?.isLoading, statesRegister.isLoading]);


  // useEffect(() => {
  //   if (stateName) {
  //     fetchCities();
  //   }
  // }, [stateName]);

  const getLanguageAction = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    if (lang !== null && lang !== undefined) {
      setLanguage(lang);
    } else {
      setLanguage("en");
    }
  };

  const fetchStates = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    const response = await dispatch(getStatesRegister(lang));
    setRefreshing(false);
  };


  const fetchCities = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    const reqData = {
      lang: lang,
      state_id: stateName,
    };
    await getCityRegisters(reqData).then((response: any) => {
      console.log('getCityRegisters==>', response);

      if (response.status === true) {
        if (response.data && response.data.length > 0) {
          let data1 = response?.data.map((data1: any) => {
            var item = {
              label: data1.name,
              value: data1.id,
            };
            return item;
          });
          setCities(data1);
        }
      } else {
        Toast.show({
          type: "error",
          text2: response?.data?.msg,
        });
      }
    });

    setRefreshing(false);
  }

  const fetchData = () => {
    setRefreshing(true);
    fetchStates();
    dispatch(getVehicleTypes());
    if (!vehicleTypes?.isLoading && !statesRegister.isLoading) {
      setRefreshing(false);
    }
  };

  const loginAction = () => {
    navigation.navigate(NavigationScreens.Login);
  };

  const onPressCities = async (value: any) => {
    setSelectedCity(value);
  };

  const onPressState = async (value: any) => {
    setStateName(value);

  };


  const onPressVehicleTypes = (value: any) => {
    console.log('value==>', value);
    setSelectedVehicleType(value);
  };

  const trackSignup = (userId: string) => {
    appsFlyer.logEvent(
      "signup",
      { af_user_id: userId },
      () => console.log("Signup tracked for:", userId),
      (err) => console.error("Signup tracking error", err)
    );
  };

  const handleSubmit = async () => {
    let error = false;
    // if (!titleName) {
    //   setErrTitleName(Errors.title);
    //   error = true;
    // } else {
    //   setErrTitleName(null);
    // }
    if (!name) {
      setNameErr(Errors.emptyName);
      error = true;
    } else if (!validateName(name)) {
      setNameErr(Errors.validName);
      error = true;
    } else {
      setNameErr(null);
    } 
    if (!mobile) {
      setMobileErr(Errors.emptyMobile);
      error = true;
    } else {
      setMobileErr(null);
    } 
    // if (!email) {
    //   setEmailErr(Errors.emptyEmail);
    //   error = true;
    // } else if (!validateEmail(email)) {
    //   setEmailErr(Errors.validEmail);
    //   error = true;
    // } else {
    //   setEmailErr(null);
    // }
     if (!password) {
      setPasswordErr(Errors.emptyPassword);
      error = true;
    } else if (!validatePassword(password)) {
      setPasswordErr(Errors.validPassword);
      error = true;
    } else {
      setPasswordErr(null);
    }
    // if (!stateName) {
    //   setStatetErr(Common.stateError);
    //   error = true;
    // } else {
    //   setStatetErr(null);
    // } if (!selectedCity) {
    //   setErrCityName(Common.cityError);
    //   error = true;
    // } else {
    //   setErrCityName(null);
    // } if (!selectedVehicleTypes) {
    //   setErrVihicleType('Please enter a vehicle brand');
    //   error = true;
    // } else {
    //   setErrVihicleType(null);
    // } if (!selectedGenderItem) {
    //   setErrGender(Errors.emptyGender);
    //   error = true;
    // } else {
    //   setErrGender(null);
    // } if (!Plate) {
    //   setErrPlate('Please enter plate number');
    //   error = true;
    // } else if (!validateVechle(Plate)) {
    //   setErrPlate('Please enter valid plate number Ex: (12/12345)');
    //   error = true;
    // } else {
    //   setErrPlate(null);
    // } if (!Vihicle) {
    //   setErrVihicle('Please enter vehicle descriptions');
    //   error = true;
    // } else {
    //   setErrVihicle(null);
    // } if (!VehiclesData) {
    //   setErrVehicleseries('Please enter vehicle series');
    //   error = true;
    // } else {
    //   setErrVehicleseries(null);
    // } if (!selectDate) {
    //   setErrAge('Please enter the date of birth');
    //   error = true;
    // } else {
    //   setErrAge(null);
    // } 
    if (isChecked == false) {
      Toast.show({
        type: "error",
        text2: t("reg_accept_terms_condition"),
      });
      error = true;
    }
    if (error === false) {
      try {
        const lang = await AsyncStorage.getItem("@Language");
        let registerData = {
          lang: lang,
          name: name,
          // family_name: secondName,
          country_code: countryCode,
          mobile_number: mobile,
          // email: email,
          password: password,
          // city: selectedCity,
          // vehicle_type: selectedVehicleTypes,
          referal_code: referalCode,
          latitude: lat,
          longitude: lng,
          // state: stateName,
          // vehicle_brand: Vihicle,
          // vehicle_model: modelValue,
          // plate_no: Plate,
          // gender: selectedGenderItem,
          // dob: selectDate,
          // title: titleName,
          // vehicle_series: VehiclesData
        };
        console.log("this is registerData", registerData);
        setLoading(true);
        signUpApi(registerData).then((response) => {
          console.log("response", response);
          setLoading(false);
          if (response.status === true) {
            trackSignup(email);
            const decryptedResult = decryptBody(response.data.encryptedData?.encrypted, encrypt_decryptKey, response.data.encryptedData.iv);
            // console.log('decryptData--->>', decryptedResult)
            Toast.show({
              type: "success",
              text2: response?.msg,
            });
            setTimeout(() => {
              navigation.navigate(NavigationScreens.VerifyOTP, {
                data: decryptedResult,
                type: "register",
              });
            }, 3000);
          } else {
            Toast.show({
              type: "error",
              // text1: t("error"),
              text2: response?.data?.msg,
            });
          }
        });
      } catch (err: any) {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: err.response?.message,
        });
      } finally {
      }
    }
  }

  //Method For handle phone change
  const handlePhoneChange = (value: string) => {
    // setFieldValue("mobile_phone", value);
    const validMobile = formatPhoneNumber(countryCode, value);

    if (value == "") {
      setPhoneError("");
      return;
    }
  };




  const handleCheckboxPress = () => {
    setChecked(!isChecked);
  };

  const handleTermsConditions = () => {
    navigation.navigate(NavigationScreens.Terms);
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
  const _renderAddressItem = (item: any) => {
    return (
      <GenderCard
        item={item}
        selectedItem={selectedGenderItem}
        onPress={onSelectedGenderItem}
      />
    );
  };

  const onSelectedGenderItem = (item: any) => {
    setSelectedGenderItem(item?.id);
    setGenderVisible(!genderVisible)
  };

  const handleDateConfirm = (date: any) => {
    let slectStartDate = moment(date).format('YYYY-MM-DD');
    setSelectDate(slectStartDate);
    hideDatePicker();
    // values.ageValue = date
  };

  const hideDatePicker = () => {
    setDobModal(false);
  };

  const _hanldePlateNumber = async (txt: any) => {
    setPlate(txt);
    let error = false;
    if (!txt) {
      setErrPlate('Please enter plate number');
      error = true;
    } else if (!validateVechle(txt)) {
      setErrPlate('Please enter valid plate number Ex: (12/12345)');
      error = true;
    } else {
      setErrPlate(null);
    } if (error == false) {
      setLoading(true);
      const lang = await AsyncStorage.getItem("@Language");
      hanldePlateNumbeAction(lang, txt).then((response: any) => {
        console.log('response====>', response);
        setLoading(false);
        if (response.status === true) {
          setPlatArray(response?.data)
        } else {
          setModelValue('')
          setVihicle('')
          setVehicleData('')
          setSelectedVehicleType(null)
          setVehicleBrandStatus(false)
          setVehicleModelStatus(false)
          setVehicleSeriesStatus(false)
          setVehicleYearStatus(false)
          setPlatArray([])
        }
      })
    }

  }

  const selectData = async (item: any, a: any) => {
    await AsyncStorage.setItem("RegistionNumber", item.REGO_NO);
    // console.log('a===>',a.value);
    setSelectedVehicleType(a.value)
    if (item.MODEL_YEAR == null || item.MODEL_YEAR == undefined || item.MODEL_YEAR == '') {
      setVehicleModelStatus(false)
      setModelValue(item.MODEL_YEAR)
    } else {
      setVehicleModelStatus(true)
      setModelValue(item.MODEL_YEAR)
    } if (item.VECH_DESC == null || item.VECH_DESC == undefined || item.VECH_DESC == '') {
      setVehicleSeriesStatus(false)
      setVihicle(item.VECH_DESC)
    } else {
      setVehicleSeriesStatus(true)
      setVihicle(item.VECH_DESC)
    } if (item.FAMILY == null || item.FAMILY == undefined || item.FAMILY == '') {
      setVehicleYearStatus(false)
      setVehicleData(item.FAMILY)
    } else {
      setVehicleYearStatus(true)
      setVehicleData(item.FAMILY)
    }
    setPlatArray([])

  }

  const _renderItem = (item: any) => {
    var selectItem: any = {
      label: item.MAKE_ID,
      value: item.MAKE_ID,
    };
    return (
      <TouchableOpacity onPress={() => selectData(item, selectItem)} style={{ padding: 10, marginVertical: 8, marginHorizontal: 16, }}>
        <Text style={{ color: Colors.NEUTRAL[600], fontFamily: Fonts.HelveticaNeueLTArabic_Bold, fontSize: RFValue(13), }}>{item.REGO_NO}</Text>
      </TouchableOpacity>
    );
  };


  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
        }
      >
        <TouchableOpacity
          onPress={() => {
            navigation.navigate(NavigationScreens.ChangeLanguage);
          }}
          style={styles.lngView}
        >
          <TextView style={{ marginRight: 3, color: Colors.primaryColor }}>
            {languageSel.toUpperCase()}
          </TextView>
          <FontAwesome
            name="angle-down"
            style={{ fontSize: 22, color: Colors.black }}
          />
        </TouchableOpacity>

        <View style={styles.imageView}>
          <Image
            source={Images.logo_dark}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <View style={styles.titleView}>
          <TextView style={styles.title}>{t("rg_register")}</TextView>
        </View>

        <View style={styles.main}>
          {/* <DropdownPicker
            searchable={true}
            itemsData={
              title && title.map((data: any) => {
                var item = {
                  label: data.name,
                  value: data.id,
                };
                return item;
              })
            }

            placeholder={
              Platform.OS == 'ios' ?
                languageSel == 'en' ?
                  <View style={styles.dropdownTile}>
                    <Image source={Images.user_icon} style={styles.icon} resizeMode="contain" />
                    <Text style={styles.textStyle}>{t("aa_title")}</Text>
                  </View>
                  :
                  <View style={styles.dropdownTile}>
                    <Text style={styles.textStyle}>{t("aa_title")}</Text>
                    <Image source={Images.user_icon} style={styles.icon} resizeMode="contain" />
                  </View>
                :
                <View style={styles.dropdownTile}>
                  <Image source={Images.user_icon} style={styles.icon} resizeMode="contain" />
                  <Text style={styles.textStyle}>{t("aa_title")}</Text>
                </View>
            }

            onChangeValue={(value: any) => setTitleName(value)}
            dropdownStyle={styles.dropdown}
          // defaultValue={stateName}
          />
          {errtitleName != null && <TextView style={styles.error}>{errtitleName}</TextView>} */}

          <FloatingTextInput
            style={styles.textInput}
            containerStyle={styles.textInputContainer}
            keyboardType="default"
            placeholder={t("reg_full_name")}
            value={name}
            // error={nameErr}
            // touched={nameErr}
            isRequired
            onChangeText={(txt: any) => setName(txt)}
            leftIcon={Images.user_icon}
          />
          {nameErr != null && <TextView style={styles.error}>{nameErr}</TextView>}
          {/* <FloatingTextInput
            style={styles.textInput}
            keyboardType="default"
            placeholder={t("reg_family_name")}
            value={secondName}
            // error={secondNameErr}
            // touched={secondNameErr}
            isRequired={false}
            onChangeText={(txt: any) => setSecondName(txt)}
            leftIcon={Images.user_icon}
          /> */}
          {/* {secondNameErr != null && <TextView style={styles.error}>{secondNameErr}</TextView>} */}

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
                mobile
                  ? getFormattedNumber(mobile, countryCode)
                  : mobile
              }
              placeholder={t("reg_mobile")}
              isRequired
              keyboardType="number-pad"
              // error={mobileErr}
              // touched={mobileErr}
              // onChangeText={(value: string) => handlePhoneChange(value)}
              onChangeText={(txt: any) => setMobile(txt)}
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
          {mobileErr != null && <TextView style={styles.error}>{mobileErr}</TextView>}
          {/* {phoneError && <TextView style={styles.error}>{phoneError}</TextView>} */}
          {/* <FloatingTextInput
            style={styles.textInput}
            value={email}
            keyboardType="email-address"
            placeholder={t("reg_email")}
            // touched={emailErr}
            isRequired
            // error={emailErr}
            onChangeText={(txt: any) => setEmail(txt)}
            leftIcon={Images.email_icon}
          />
          {emailErr != null && <TextView style={styles.error}>{emailErr}</TextView>} */}

          <FloatingTextInput
            style={styles.textInput}
            containerStyle={styles.textInputContainer}
            value={password}
            placeholder={t("ln_password")}
            isRequired
            keyboardType="default"
            // error={passwordErr}
            // touched={passwordErr}
            onChangeText={(txt: any) => setPassword(txt)}
            isSecure={isSecure}
            onSecureTextPress={() => setIsSecure(!isSecure)}
            leftIcon={Images.lock_icon}
          />
          {passwordErr != null && <TextView style={styles.error}>{passwordErr}</TextView>}

          {/* <DropdownPicker
            searchable={true}
            itemsData={
              statesRegister && statesRegister.data && statesRegister.data.map((data: any) => {
                var item = {
                  label: data.name,
                  value: data.id,
                };
                return item;
              })
            }
            placeholder={
              Platform.OS == 'ios' ?
                languageSel == 'en' ?
                  <View style={styles.dropdownTile}>
                    <Image source={Images.city_icon} style={styles.icon} resizeMode="contain" />
                    <Text style={styles.textStyle}>{t("Governorate")}</Text>
                  </View>
                  :
                  <View style={styles.dropdownTile}>
                    <Text style={styles.textStyle}>{t("Governorate")}</Text>
                    <Image source={Images.city_icon} style={styles.icon} resizeMode="contain" />
                  </View>
                :
                <View style={styles.dropdownTile}>
                  <Image source={Images.city_icon} style={styles.icon} resizeMode="contain" />
                  <Text style={styles.textStyle}>{t("Governorate")}</Text>
                </View>
            }
            onChangeValue={(value: any) => onPressState(value)}
            dropdownStyle={styles.dropdown}
          // defaultValue={stateName}
          />
          {stateErr != null && <TextView style={styles.error}>{stateErr}</TextView>}
          <DropdownPicker
            searchable={true}
            itemsData={cities}
            placeholder={
              Platform.OS == 'ios' ?
                languageSel == 'en' ?
                  <View style={styles.dropdownTile}>
                    <Image source={Images.city_icon} style={styles.icon} resizeMode="contain" />
                    <Text style={styles.textStyle}>{t("reg_area")}</Text>
                  </View>
                  :
                  <View style={styles.dropdownTile}>
                    <Text style={styles.textStyle}>{t("reg_area")}</Text>
                    <Image source={Images.city_icon} style={styles.icon} resizeMode="contain" />
                  </View>
                :
                <View style={styles.dropdownTile}>
                  <Image source={Images.city_icon} style={styles.icon} resizeMode="contain" />
                  <Text style={styles.textStyle}>{t("reg_area")}</Text>
                </View>
            }


            onChangeValue={(e: any) => onPressCities(e)}
            dropdownStyle={styles.dropdown}
            zIndex={2000}
            zIndexInverse={1000}
          />
          {errCityName != null && <TextView style={styles.error}>{errCityName}</TextView>}
          <TouchableOpacity onPress={() => setDobModal(true)} activeOpacity={0.7} style={{ flexDirection: "row", alignItems: "center", borderRadius: moderateScale(20), borderColor: Colors.NEUTRAL[300], backgroundColor: Colors.white, height: hp(6.5), }}>
            <Image source={Images.calander_icon} style={{ height: moderateScale(20), width: moderateScale(20), marginLeft: moderateScale(15), }} resizeMode="contain" />
            <Text style={{ paddingLeft: moderateScale(10), color: "#000", fontFamily: Fonts.Montserrat_Regular, fontSize: RFValue(14), width: wp(80), textAlign: "left", }}>{selectDate == '' ? t("DateOfBirth") : selectDate}</Text>
          </TouchableOpacity>
          <TextView style={[styles.error, { top: 4 }]}>{errAge}</TextView>
          <View style={{ height: 100, }}>
            <TextView style={Styles.headingText}>{t("ua_gender")}</TextView>
            <FlatList
              contentContainerStyle={{ alignItems: "center", top: -5 }}
              data={genderData}
              renderItem={({ item }) => _renderAddressItem(item)}
              showsHorizontalScrollIndicator={false}
              horizontal
            />
          </View>
          <TextView style={styles.error}>{errGender}</TextView>

          <FloatingTextInput
            style={styles.textInput}
            value={Plate}
            placeholder={t("plate no") + ' ' + '(12/12345)*'}
            // touched={errPlate == null ? null : errPlate}
            isRequired
            // error={errPlate}
            onChangeText={(txt: any) => _hanldePlateNumber(txt)}
            leftIcon={Images.pn}
            keyboardType={'numbers-and-punctuation'}
          />
          {errPlate != null && <TextView style={styles.error}>{errPlate}</TextView>}
          {plateArray?.length > 0 &&
            <View style={{
              backgroundColor: '#f8f8f8', top: -20,
              borderBottomRightRadius: moderateScale(10),
              borderBottomLeftRadius: moderateScale(10),
              borderTopRightRadius: moderateScale(10),
              borderTopLeftRadius: moderateScale(10),
              borderColor: Colors.NEUTRAL[300],
              width: wp(90),
              borderWidth: 1
            }}
            >
              <FlatList
                data={plateArray}
                renderItem={({ item }) => _renderItem(item)}
                showsVerticalScrollIndicator={false}
              />
            </View>
          }
          <DropdownPicker
            searchable={true}
            placeholder={
              Platform.OS == 'ios' ?
                languageSel == 'en' ?
                  <View style={styles.dropdownTile}>
                    <Image source={Images.vehicle_icon} style={styles.icon} resizeMode="contain" />
                    <Text style={styles.textStyle}>{t("VehicleBrand")}</Text>
                  </View>
                  :
                  <View style={styles.dropdownTile}>
                    <Text style={styles.textStyle}>{t("VehicleBrand")}</Text>
                    <Image source={Images.vehicle_icon} style={styles.icon} resizeMode="contain" />
                  </View>
                :
                <View style={styles.dropdownTile}>
                  <Image source={Images.vehicle_icon} style={styles.icon} resizeMode="contain" />
                  <Text style={styles.textStyle}>{t("VehicleBrand")}</Text>
                </View>
            }
            itemsData={
              vehicleTypes &&
              vehicleTypes.data &&
              vehicleTypes.data.map((data: any) => {
                var item = {
                  label: data.name,
                  value: data.name,
                };
                return item;
              })
              // vihiclAarry
            }
            defaultValue={selectedVehicleTypes}
            onChangeValue={(e: any) => onPressVehicleTypes(e)}
            dropdownStyle={styles.dropdown}
            zIndex={1000}
            zIndexInverse={2000}
            disabled={selectedVehicleTypes == null ? false : true}
          />
          {errVihicleType == null ? null : <TextView style={styles.error}>{errVihicleType}</TextView>}

          <View style={{ width: widthPercentageToDP(90), flexDirection: "row", alignItems: "center", borderRadius: moderateScale(20), borderColor: Colors.NEUTRAL[300], backgroundColor: Colors.white, height: hp(6.5), marginBottom: moderateScale(20) }}>
            <Image source={Images.vb} style={{ height: moderateScale(20), width: moderateScale(20), marginLeft: moderateScale(15), }} resizeMode="contain" />
            <TextInput
              style={{ width: widthPercentageToDP(90), paddingLeft: moderateScale(10), color: "#000", fontFamily: Fonts.Montserrat_Regular, fontSize: RFValue(14), textAlign: I18nManager.isRTL === true ? 'right' : 'left', }}
              placeholder={t("Vehicle_Model")}
              value={Vihicle}
              onChangeText={(txt: any) => setVihicle(txt)}
              placeholderTextColor={Colors.black}
              editable={vehicleSeriesStatus == false ? true : false}
            />
          </View>
          {errVihicle == null ? null : <TextView style={styles.error}>{errVihicle}</TextView>}

          <View style={{ width: widthPercentageToDP(90), flexDirection: "row", alignItems: "center", borderRadius: moderateScale(20), borderColor: Colors.NEUTRAL[300], backgroundColor: Colors.white, height: hp(6.5), marginBottom: moderateScale(20) }}>
            <Image source={Images.Vehicleseries} style={{ height: moderateScale(20), width: moderateScale(20), marginLeft: moderateScale(15), }} resizeMode="contain" />
            <TextInput
              style={{ width: widthPercentageToDP(90), paddingLeft: moderateScale(10), color: "#000", fontFamily: Fonts.Montserrat_Regular, fontSize: RFValue(14), textAlign: I18nManager.isRTL === true ? 'right' : 'left', }}
              placeholder={t("Vehicleseries")}
              value={VehiclesData}
              onChangeText={(txt: any) => setVehicleData(txt)}
              placeholderTextColor={Colors.black}
              editable={vehicleYearStatus == false ? true : false}
            />
          </View>
          {errtVehicleseries == null ? null : <TextView style={styles.error}>{errtVehicleseries}</TextView>}

          <View style={{ width: widthPercentageToDP(90), flexDirection: "row", alignItems: "center", borderRadius: moderateScale(20), borderColor: Colors.NEUTRAL[300], backgroundColor: Colors.white, height: hp(6.5), marginBottom: moderateScale(20) }}>
            <Image source={Images.modelIcon} style={{ height: moderateScale(20), width: moderateScale(20), marginLeft: moderateScale(15), }} resizeMode="contain" />
            <TextInput
              style={{ width: widthPercentageToDP(90), paddingLeft: moderateScale(10), color: "#000", fontFamily: Fonts.Montserrat_Regular, fontSize: RFValue(14), textAlign: I18nManager.isRTL === true ? 'right' : 'left', }}
              placeholder={t("ModelYear") + "  " + "(" + t("reg_optional") + ")"}
              value={modelValue}
              onChangeText={(txt: any) => setModelValue(txt)}
              placeholderTextColor={Colors.black}
              editable={vehicleModelStatus == false ? true : false}
            />
          </View> */}

          <FloatingTextInput
            style={styles.textInput}
            containerStyle={styles.textInputContainer}
            value={referalCode}
            placeholder={t("reg_referal_code")}
            touched={errreferalCode}
            isRequired
            error={errreferalCode}
            onChangeText={(txt: any) => setreferalCode(txt)}
            leftIcon={Images.referal}
          />

          <View style={styles.acceptMain}>
            <CustomCheckbox
              isChecked={isChecked}
              onPress={handleCheckboxPress}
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
            <Text style={styles.acceptText}>{t("reg_accept")}</Text>
            <TouchableOpacity onPress={handleTermsConditions}>
              <Text style={styles.termText}>{t("reg_term")}*</Text>
            </TouchableOpacity>
          </View>
          {/* <TextView style={styles.error}>{errreCheck}</TextView> */}
          <Button
            onPress={() => {
              handleSubmit();
            }}
            style={styles.btn}
            titleStyle={styles.btnTxt}
            title={t("register")}
            isLoading={loading}
          />
          <View style={styles.accountView}>
            <TextView style={styles.alreadyText}>
              {t("reg_already_account")}
            </TextView>
            <TouchableOpacity onPress={loginAction}>
              <TextView style={styles.loginText}>{t("lg_login")}</TextView>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAwareScrollView>
      {(vehicleTypes && vehicleTypes.isLoading) ||
        (statesRegister && statesRegister.isLoading) ? (
        <CommonLoader loading={true} />
      ) : null}
      {loading && <CommonLoader loading={true} />}
      <DateTimePickerModal
        isVisible={dobModal}
        maximumDate={today}
        mode="date"
        onConfirm={handleDateConfirm}
        onCancel={hideDatePicker}
        display="inline"
        confirmTextIOS={'Save'}
      />
    </SafeAreaView>
  );
};

export default Register;
