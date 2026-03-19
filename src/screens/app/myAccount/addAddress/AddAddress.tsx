import React, { FC, useEffect, useState, useRef } from "react";
import {
  View,
  Platform,
  Text,
  PermissionsAndroid,
  TouchableOpacity,
  Image,
  Alert,
  RefreshControl,
  Keyboard,
  TouchableHighlight,
  TextInput,
  ScrollView,
} from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { request, PERMISSIONS } from "react-native-permissions";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import {
  CountryPicker,
  CountryButton,
} from "react-native-country-codes-picker";
import { moderateScale, scale } from "react-native-size-matters";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useFormik } from "formik";
import RBSheet from "react-native-raw-bottom-sheet";
import Toast from "react-native-toast-message";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import ImageResizer from "@bam.tech/react-native-image-resizer";
import { useDispatch, useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Geolocation from "@react-native-community/geolocation";
import Geocoder from "react-native-geocoding";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import {
  Header,
  TabView,
  TextView,
  DropdownPicker,
  FloatingTextInput,
  Button,
  CommonLoader,
} from "../../../../components";
import styles from "./AddAddress.styles";
import { AddAddressValidationSchema } from "../../../../helpers/validations";

import {
  formatPhoneNumber,
  getFormattedNumber,
  getCountryCode,
} from "../../../../constants/helper";
import { CustomCheckbox, UploadCard } from "../../dashboard/templates";
import { AddMedia } from "../../chat/templates";
import { useAppDispatch } from "../../../../store/dispatchHooks";
import { getStates } from "../../../../store/slices/commonSlice";
import { getCities } from "../../../../services/appServices";
import { addAddress, updateAddress } from "../../../../services/appServices";
import { getAddresses } from "../../../../store/slices/accountSlice";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../../constants/Dimentions";
Geocoder.init("AIzaSyCDM2HTM_51ZwQJxf0BNpMvqHjIXFH74Fs");
const GOOGLE_MAPS_APIKEY = "AIzaSyCDM2HTM_51ZwQJxf0BNpMvqHjIXFH74Fs";

type AddAddressScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.AddAddress
>;

const AddAddress: FC = (props: any) => {
  const navigation = useNavigation<AddAddressScreenNavigationType>();
  const { t } = useTranslation();
  const { data } = props?.route?.params;
  const filterModel = useRef<any>(null);
  const isFocused = useIsFocused();
  const dispatch = useAppDispatch();
  const { states } = useSelector((state: any) => state?.common);
  const [cities, setCities] = useState<any>([]);
  const [goverNameSel, setGoverName] = useState<string>(
    data && data.governorate_name ? data.governorate_name : ""
  );
  const [goverIDSel, setGoverID] = useState<string>(
    data && data.governorate_id ? data.governorate_id : ""
  );
  const [areaSel, setArea] = useState<string>(
    data && data.area ? data.area : ""
  );
  const [areaIDSel, setIDArea] = useState<string>(
    data && data.area_id ? data.area_id : ""
  );
  const [addressTypeSel, setAddressType] = useState<string>(
    data && data.address_type ? data.address_type : ""
  );
  const [show, setShow] = useState(false);
  const [countryCode, setCountryCode] = useState(
    data && data.country_code ? data.country_code : "+965"
  );
  const [shortCode, setShortCode] = useState(
    data && data.country_code == "+91" ? "IN" : "KW"
  );
  const [phoneError, setPhoneError] = useState<string>("");
  const [isChecked, setChecked] = useState<boolean>(
    data && data.address_default && data.address_default == 1 ? true : false
  );
  // const [avatarSource, setAvatarSource] = useState<any>(
  //   data && data.image ? { uri: data.image } : null
  // );
  const [errorData, setErrorData] = useState<any>("");

  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const [state, setState] = useState({
    predictions: [],
    showSuggestion: false,
    sourceLocation: data && data.block ? data.block : "",
    location: "",
    curLatitude: data && data.lat ? data.lat : 0,
    curLongitude: data && data.lng ? data.lng : 0,
    placeId: "",
    address: "",
    street: data && data.street_builing ? data.street_builing : "",
  });

  let addressData = [
    { label: t("home"), value: 1 },
    { label: t("work"), value: 2 },
    { label: t("chalet"), value: 3 },
  ];
  interface IAddressParams {
    title: string;
    mobile_phone: string;
    region_code: string;
    street: string;
    floor: string;
    address2: string
  }

  const initialValues = {
    title: data && data.title ? data.title : "",
    mobile_phone: data && data.mobile_number ? data.mobile_number : "",
    region_code: data && data.country_code ? data.country_code : "",
    street: state.street,
    floor: data && data.flat_no_floor ? data.flat_no_floor : "",
    address2: data && data?.address3 ? data?.address3 : "",
  };

  useEffect(() => {
    if (Platform.OS === "android") {
      requestLocationPermission();
    } else {
      // getCurrentLocation();
      request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE).then((result) => {
        if (result === "granted") {
          //getCurrentLocation();
        } else {
        }
      });
    }

    if (states && states.data && states.data.length > 0) {
      fetchStates();
    } else {
      fetchStates();
    }
  }, [isFocused]);

  useEffect(() => {
    if (states && !states.isLoading) {
      setRefreshing(false);
    }
  }, [states?.isLoading]);

  useEffect(() => {
    if (goverIDSel) {
      setIDArea("");
      fetchCities();
    }
  }, [goverIDSel]);

  useEffect(() => {
    if (cities.length > 0) {
      setIDArea(data && data.area_id ? data.area_id : "");
    }
  }, [cities]);

  const fetchStates = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    dispatch(getStates(lang));
    setRefreshing(false);
  };

  const fetchData = async () => {
    setRefreshing(true);
    fetchStates();
  };

  const goBack = () => {
    navigation.goBack();
  };

  const fetchCities = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    const reqData = {
      lang: lang,
      state_id: goverIDSel,
    };

    getCities(reqData).then((response: any) => {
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
          // text1: t("error"),
          text2: response?.data?.msg,
        });
      }
    });
  };

  const handleCheckboxPress = () => {
    setChecked(!isChecked);
  };

  const onChangeGoverName = (value: any) => {
    setGoverID(value);
  };

  const onSelectGoverItem = (item: any) => {
    setGoverName(item?.label);
  };
  const onSelectAreaItem = (item: any) => {
    setArea(item?.label);
  };

  const onChangeArea = (value: any) => {
    setIDArea(value);
  };
  const onChangeAddressType = (value: any) => {
    setAddressType(value);
  };

  const onUploadAction = () => {
    filterModel.current.open();
  };

  const takePhoto = async () => {
    filterModel.current.close();
    let granted;
    if (Platform.OS == "android") {
      granted = await takeCameraPermissionAndroid();
      if (granted) {
        let result: any = await launchCamera({
          cameraType: "back",
          mediaType: "photo",
          saveToPhotos: true,
        });
        if (result && result?.assets[0] && result?.assets[0]?.uri) {
          resize(result?.assets[0]);
        }
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: "Gallery permission denied",
        });
      }
    } else {
      await request(PERMISSIONS.IOS.CAMERA).then((result) => {
        if (result === "granted") {
          setTimeout(async () => {
            let result: any = await launchCamera({
              cameraType: "back",
              mediaType: "photo",
              saveToPhotos: true,
            });
            if (result && result?.assets[0] && result?.assets[0]?.uri) {
              resize(result?.assets[0]);
            }
          }, 1000);
        } else {
          // navigation.navigate("Permission", { type: "Camera" });
        }
      });
    }
  };

  const takeCameraPermissionAndroid = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: "App Camera Permission",
          message: "App needs access to your camera ",
        }
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        return granted;
      } else {
        console.log("Camera permission denied...");
      }
    } catch (err) {
      console.warn(err);
    }
  };

  const takeGalleryPermissionAndroid = async () => {
    try {
      const granted = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE
      );
      if (granted) {
        return granted;
      } else {
      }
    } catch (err) {
      console.log("Camera permission error", err);
    }
  };

  const pickImage = async () => {
    filterModel.current.close();
    if (Platform.OS == "android") {
      let granted = await takeCameraPermissionAndroid();

      if (granted) {
        let result: any = await launchImageLibrary({
          mediaType: "photo",
          //  selectionLimit: 6,
          quality: 0.4,
        });

        if (!result.cancelled) {
          resize(result?.assets[0]);
        }
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: "Gallery permission denied",
        });
      }
    } else {
      await request(PERMISSIONS.IOS.PHOTO_LIBRARY).then((result) => {
        if (result === "granted") {
          setTimeout(async () => {
            let result: any = await launchImageLibrary({
              mediaType: "photo",
              //  selectionLimit: 6,
              quality: 0.4,
            });
            if (!result.cancelled) {
              resize(result?.assets[0]);
            }
          }, 1000);
        } else {
          Toast.show({
            type: "error",
            // text1: t("error"),
            text2: "Gallery permission denied",
          });
        }
      });
    }
  };

  const resize = (value: any) => {
    if (!value || !value.uri) return;
    ImageResizer.createResizedImage(
      value.uri,
      300,
      300,
      "PNG",
      80,
      0,
      undefined,
      false,
      {
        mode: "contain",
        onlyScaleDown: false,
      }
    )
      .then((result) => {
        setAvatarSource({ uri: result.uri });
      })
      .catch((err) => {
        Alert.alert("Unable to resize the photo");
      });
  };

  const handlePhoneChange = (value: string) => {
    setFieldValue("mobile_phone", value);
    const validMobile = formatPhoneNumber(countryCode, value);

    if (value == "") {
      setPhoneError("");
      return;
    }
    // if (validMobile?.valid == false) {
    //   value == ''
    //     ? setPhoneError('')
    //     : setPhoneError('You must enter a valid phone number');
    //   return;
    // }
    // if (validMobile?.valid == true) {
    //   setPhoneError('');
    //   return;
    // }
  };

  // const setHandleAddress = (address: any, placeId: any, location: any) => {
  //   setLocationAddress(address);
  //   setLocationCoordinates((prevState: any) => ({
  //     ...prevState,
  //     latitude: location && location.curLatitude ? location.curLatitude : 0,
  //     longitude: location && location.curLongitude ? location.curLongitude : 0,
  //   }));
  // };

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

  const requestLocationPermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: "",
          message: "Allow to access current location",
          buttonNegative: "Cancel",
          buttonPositive: "OK",
        }
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        // getCurrentLocation();
      } else {
        //console.log('location permission denied');
      }
    } catch (err) {
      console.warn(err);
    }
  };

  const getCurrentLocation = async () => {
    await Geolocation.getCurrentPosition(
      (position) => {
        setState((prevState) => ({
          ...prevState,
          //   showSuggestion: "false",
          curLatitude: position.coords.latitude,
          curLongitude: position.coords.longitude,
        }));
        Geocoder.from(position.coords.latitude, position.coords.longitude)
          .then((json) => {
            var addressComponent = json.results[0].formatted_address;
            let searchString;
            if (addressComponent.length > 18) {
              searchString = addressComponent.substring(0, 18);
            } else {
              searchString = addressComponent;
            }
            setState((prevState) => ({
              ...prevState,
              sourceLocation: addressComponent,
              placeId: "",
              address: addressComponent,
            }));
          })
          .catch((error) => console.log(error));
      },
      (error) => {
        setState((prevState) => ({
          ...prevState,
          error: error.message,
        }));
      },
      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 10000,
        // distanceFilter: 10,
      }
    );
  };

  const googleAutocomplete = async (
    Location: any,
    curLat: any,
    curLong: any
  ) => {
    const apiUrl =
      "https://maps.googleapis.com/maps/api/place/autocomplete/json?input=" +
      Location +
      "&key=" +
      GOOGLE_MAPS_APIKEY +
      // '&components=country:in|country:ca|country:uk' +
      "&location=" +
      curLat +
      "," +
      curLong +
      "&radius=" +
      1000;
    const result = await fetch(apiUrl);
    const json = await result.json();
    return json;
  };

  const onChangeSource = async (sourceLocation: any) => {
    setState((prevState) => ({
      ...prevState,
      sourceLocation: sourceLocation,
    }));

    var json = await googleAutocomplete(
      sourceLocation,
      state.curLatitude,
      state.curLongitude
    );
console.log('json==>',json);

    try {
      setState((prevState) => ({
        ...prevState,
        predictions: json.predictions,
        showSuggestion: true,
      }));
      if (json.predictions.length == 0) {
        setState((prevState) => ({
          ...prevState,
          showSuggestion: false,
        }));
      }
    } catch (err) {}
  };

  const setSourceLocation = async (placeId: any, description: any) => {
    Keyboard.dismiss();
    try {
      const json = await Geocoder.from(description);
      var location = json.results[0].geometry.location;
      const addressComponents = json.results[0].address_components;

      const city = addressComponents.find((component) =>
        component.types.includes("locality")
      );
      const postalCode = addressComponents.find((component) =>
        component.types.includes("postal_code")
      );
      const street = addressComponents.find((component) =>
        component.types.includes("route")
      );
      const st = street && street.short_name ? street.short_name : "";
      setFieldValue("street", st);
      setState((prevState) => ({
        ...prevState,
        showSuggestion: false,
        placeId: placeId,
        address: description,
        curLatitude: location.lat,
        curLongitude: location.lng,
        sourceLocation: json.results[0].formatted_address,
        street: street && street.short_name ? street.short_name : "",
      }));
    } catch (error) {}
  };
  const clearPickUpAddress = () => {
    setState((prevState) => ({
      ...prevState,
      sourceLocation: "",
      showSuggestion: false,
      address: "",
      placeId: "",
      curLatitude: 0,
      curLongitude: 0,
    }));
  };

  const { values, errors, touched, setFieldValue, handleSubmit, handleChange } =
    useFormik({
      //validationSchema: AddAddressValidationSchema,
      initialValues: initialValues && initialValues,
      onSubmit: async (frmData: IAddressParams) => {
        try {
          setLoading(true);
          const lang = await AsyncStorage.getItem("@Language");
          const formData = new FormData();
          // if (avatarSource?.uri) {
          //   formData.append("image", {
          //     uri:
          //       Platform.OS == "ios"
          //         ? avatarSource?.uri?.replace("file://", "")
          //         : avatarSource?.uri,
          //     type: "image/jpeg",
          //     name: "address",
          //   });
          // } else {
          // }
          // formData?.append("title", frmData?.title);
          // formData?.append("country_code", countryCode);
          // formData?.append("mobile_number", frmData?.mobile_phone);
          // formData?.append("governorate_name", goverNameSel);
          // formData?.append("area", areaSel);
          // formData?.append("governorate_id", goverIDSel);
          // formData?.append("area_id", areaIDSel);
          // formData?.append("street_builing", frmData?.street);
          // formData?.append("flat_no_floor", frmData?.floor);
          // formData?.append("block", state.sourceLocation);
          // formData?.append("lat", state?.curLatitude);
          // formData?.append("lng", state?.curLongitude);
          // formData?.append("address_default", isChecked ? 1 : 0);
          // formData?.append("address_type", addressTypeSel);
          // formData?.append("address3", frmData?.address2);
          const bodyData:any = {
            "country_code": countryCode,
            "mobile_number": frmData?.mobile_phone,
            "governorate_name": goverNameSel,
            "area": areaSel,
            "governorate_id": goverIDSel,
            "area_id": areaIDSel,
            "street_builing": frmData?.street,
            "flat_no_floor": frmData?.floor,
            "block": state.sourceLocation,
            "lat": state?.curLatitude,
            "lng": state?.curLongitude,
            "address_default": isChecked ? 1 : 0,
            "address_type": addressTypeSel,
            "address3": frmData?.address2,
            "address_id": data.id ? data.id :''
        }  
          // formData?.append("lang", lang);
          if (data && data.id) {
            // formData?.append("address_id", data.id);
            updateAddress(bodyData, lang).then((response) => {
              setLoading(false);
              if (response.status === true) {
                dispatch(getAddresses(lang));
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
          } else {
           
            addAddress(bodyData, lang).then((response) => {
              setLoading(false);
              if (response.status === true) {
                dispatch(getAddresses(lang));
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
          }
        } catch (err: any) {
          Toast.show({
            type: "error",
            // text1: t("error"),
            text2: err.response?.data?.message,
          });
        } finally {
        }
      },
    });

  const predictions =
    state &&
    state.predictions.map((prediction: any) => (
      <TouchableOpacity
        style={styles.addressItem}
        onPress={() =>
          setSourceLocation(prediction?.place_id, prediction?.description)
        }
      >
        <Text
          allowFontScaling={false}
          style={styles.addressItemText}
          key={prediction.id}
        >
          {prediction.description}
        </Text>
      </TouchableOpacity>
    ));

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("cp_add_new_addres")}
        onPress={goBack}
      />
      <KeyboardAwareScrollView
        enableOnAndroid={true}
        contentContainerStyle={{ alignItems: "center", flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        // contentContainerStyle={styles.contentContainer}
        // nestedScrollEnabled={true}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
        }
      >
        <View style={styles.main}>
          {/* <FloatingTextInput
            style={styles.textInput}
            value={values?.title}
            keyboardType="default"
            placeholder={t("aa_title")}
            touched={touched.title}
            isRequired
            error={errors.title}
            onChangeText={handleChange("title")}
          />
          {errorData && errorData.title ? (
            <TextView style={styles.error}>{errorData.title[0]}</TextView>
          ) : null} */}
          <DropdownPicker
            placeholder={t("aa_address_type")}
            itemsData={addressData}
            onChangeValue={onChangeAddressType}
            defaultValue={addressTypeSel}
            dropdownStyle={styles.dropdown}
            zIndex={5000}
            zIndexInverse={4000}
            dropDownContainerStyle={styles.dropDownContainerStyle}
          />
          {!addressTypeSel && errorData && errorData.address_type ? (
            <TextView style={styles.error}>
              {errorData.address_type[0]}
            </TextView>
          ) : null}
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
              value={values.mobile_phone}
              placeholder={t("aa_mobile")}
              isRequired
              keyboardType="number-pad"
              error={errors.mobile_phone}
              touched={touched.mobile_phone}
              onChangeText={(value: string) => handlePhoneChange(value)}
              leftIcon={Images.call_icon}
              maxLength={10}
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
          {/* {phoneError && <TextView style={styles.error}>{phoneError}</TextView>} */}
          {!values.mobile_phone && errorData && errorData.mobile_number ? (
            <TextView style={styles.error}>
              {errorData.mobile_number[0]}
            </TextView>
          ) : null}
          <DropdownPicker
            searchable={true}
            itemsData={
              states &&
              states.data &&
              states.data.map((data: any) => {
                var item = {
                  label: data.name,
                  value: data.id,
                };
                return item;
              })
            }
            placeholder={t("aa_governorate_name")}
            onChangeValue={onChangeGoverName}
            onSelectItem={onSelectGoverItem}
            defaultValue={goverIDSel}
            dropdownStyle={styles.dropdown}
            zIndex={3000}
            zIndexInverse={3000}
            dropDownContainerStyle={styles.dropDownContainerStyle}
          />
          {!goverIDSel && errorData && errorData.governorate_name ? (
            <TextView style={styles.error}>
              {errorData.governorate_name[0]}
            </TextView>
          ) : null}

          <DropdownPicker
            searchable={true}
            itemsData={cities}
            placeholder={t("aa_select_area")}
            onChangeValue={onChangeArea}
            onSelectItem={onSelectAreaItem}
            defaultValue={areaIDSel}
            dropdownStyle={styles.dropdown}
            zIndex={2000}
            zIndexInverse={1000}
            dropDownContainerStyle={styles.dropDownContainerStyle}
          />
          {!areaIDSel && errorData && errorData.area ? (
            <TextView style={styles.error}>{errorData.area[0]}</TextView>
          ) : null}
          {/* <TouchableOpacity
            style={styles.locationView}
            onPress={() => {
              navigation.navigate(NavigationScreens.Location, {
                setHandleAddress: (address: any, placeId: any, location: any) =>
                  setHandleAddress(address, placeId, location),
              });
            }}
          >
            <View style={styles.textLocation}>
              <TextView style={styles.textStyle}>
                {locationAddress ? locationAddress : t("aa_block")}
              </TextView>
            </View>
          </TouchableOpacity> */}
          <View style={styles.addressMain}>
            <View
              style={[
                state.showSuggestion
                  ? styles.addressContainer1
                  : styles.addressContainer,
              ]}
            >
              <TextInput
                placeholder={t("aa_block")}
                placeholderTextColor={Colors.black}
                keyboardType="default"
                autoCapitalize="none"
                numberOfLines={1}
                multiline={false}
                autoCorrect={false}
                value={state.sourceLocation}
                onChangeText={(sourceLocation: any) =>
                  onChangeSource(sourceLocation)
                }
                style={styles.textInputStyle}
              />
              {state?.sourceLocation && state?.sourceLocation.length > 0 ? (
                <TouchableOpacity
                  style={styles.closeView}
                  onPress={() => clearPickUpAddress()}
                >
                  <Image
                    resizeMode="contain"
                    style={styles.closeIcon}
                    source={Images.close_light}
                    tintColor={Colors.black}
                  />
                </TouchableOpacity>
              ) : (
                <Image
                  source={Images.location_icon}
                  resizeMode="contain"
                  style={styles.rightIcon}
                  tintColor={Colors.primaryColor}
                />
              )}
            </View>
            {state.showSuggestion ? (
              <View style={styles.suggestion}>
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  nestedScrollEnabled={true}
                >
                  {predictions}
                </ScrollView>
              </View>
            ) : null}
          </View>
          {!state.sourceLocation && errorData && errorData.block ? (
            <TextView style={styles.error}>{errorData.block[0]}</TextView>
          ) : null}
        <FloatingTextInput
            style={styles.textInput}
            containerStyle={styles.textInputContainer}
            value={values?.address2}
            keyboardType="default"
            placeholder={t("address")}
            // touched={touched.street}
            // error={errors.street}
            onChangeText={handleChange("address2")}
          />
          <FloatingTextInput
            style={styles.textInput}
            containerStyle={styles.textInputContainer}
            value={values?.street}
            keyboardType="default"
            placeholder={t("aa_street")}
            touched={touched.street}
            error={errors.street}
            onChangeText={handleChange("street")}
          />
          {errorData && errorData.street_builing ? (
            <TextView style={styles.error}>
              {errorData.street_builing[0]}
            </TextView>
          ) : null}
          <FloatingTextInput
            style={styles.textInput}
            containerStyle={styles.textInputContainer}
            value={values?.floor}
            keyboardType="default"
            placeholder={t("aa_floor")}
            touched={touched.floor}
            error={errors.floor}
            onChangeText={handleChange("floor")}
          />
          {errorData && errorData.flat_no_floor ? (
            <TextView style={styles.error}>
              {errorData.flat_no_floor[0]}
            </TextView>
          ) : null}

          {/* <UploadCard onPress={onUploadAction} />
          {avatarSource?.uri ? (
            <Image source={{ uri: avatarSource?.uri }} style={styles.image} />
          ) : null} */}
          <View style={styles.defaultView}>
            <CustomCheckbox
              isChecked={isChecked}
              onPress={handleCheckboxPress}
              style={styles.checkbox}
            />
            <Text style={styles.defaultText}>{t("aa_set_default")}</Text>
          </View>
        </View>
        <View style={styles.bottom}>
          <Button
            onPress={handleSubmit}
            style={styles.btn}
            titleStyle={styles.btnTxt}
            title={t("save")}
            isLoading={loading}
          />
        </View>
      </KeyboardAwareScrollView>
      <RBSheet
        ref={filterModel}
        height={moderateScale(160)}
        openDuration={250}
        closeOnDragDown={true}
        animationType="fade"
        customStyles={{
          container: styles.bottomSheetContainer,
          draggableIcon: styles.draggableIconStyle,
        }}
      >
        <AddMedia
          TakePhoto={() => takePhoto()}
          SelectImages={() => pickImage()}
        />
      </RBSheet>
      {states && states.isLoading ? <CommonLoader loading={true} /> : null}
    </View>
  );
};

export default AddAddress;
