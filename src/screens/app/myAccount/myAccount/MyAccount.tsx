import React, { FC, useEffect, useState, useRef } from "react";
import { BASE_URL } from "../../../../services/apiConstant";
import {
  View,
  Image,
  TouchableOpacity,
  Text,
  FlatList,
  Platform,
  PermissionsAndroid,
  Alert,
  RefreshControl,
  I18nManager,
} from "react-native";
import { useNavigation, useIsFocused, useFocusEffect } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useFormik } from "formik";
import { CountryPicker } from "react-native-country-codes-picker";
import { request, PERMISSIONS } from "react-native-permissions";
import RBSheet from "react-native-raw-bottom-sheet";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import ImageResizer from "@bam.tech/react-native-image-resizer";
import { useDispatch, useSelector } from "react-redux";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppStackProps } from "../../../../@types";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import styles from "./MyAccount.styles";
import {
  DropdownPicker,
  FloatingTextInput,
  Button,
  TextView,
  Header,
  CommonLoader,
  ProgressImage,
} from "../../../../components";
import { MyAccountValidationSchema } from "../../../../helpers/validations";
import {
  formatPhoneNumber,
  getFormattedNumber,
  getCountryCode,
} from "../../../../constants/helper";
import { Images, Colors } from "../../../../constants";
import { GenderCard } from "../templates";
import { AddMedia } from "../../chat/templates";
import { moderateScale } from "react-native-size-matters";
import { useAppDispatch } from "../../../../store/dispatchHooks";
import { getUserProfile } from "../../../../store/slices/accountSlice";
import { getCities } from "../../../../store/slices/commonSlice";
import { updateProfile } from "../../../../services/appServices";
import { getPreferences, PREF_TOKEN } from "../../../../utils/PreferencesManager";
import { validateEmail } from "../../../../helpers/Validators";


type MyAccountScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.MyAccount
>;

const MyAccount: FC = () => {
  const navigation = useNavigation<MyAccountScreenNavigationType>();
  const { t } = useTranslation();
  const filterModel = useRef<any>(null);
  const isFocused = useIsFocused();
  const dispatch = useAppDispatch();
  const { userProfile } = useSelector((state: any) => state?.account);
  const { cities } = useSelector((state: any) => state?.common);
  const [phoneError, setPhoneError] = useState("");
  const [show, setShow] = useState(false);
  const [countryCode, setCountryCode] = useState(
    userProfile && userProfile.data && userProfile.data.country_code
      ? userProfile?.data?.country_code
      : "+965"
  );
  const [selectedCity, setSelectedCity] = useState<number>(
    parseInt(
      userProfile && userProfile.data && userProfile.data.city
        ? userProfile?.data?.city
        : 0
    )
  );
  const [shortCode, setShortCode] = useState(
    userProfile &&
      userProfile.data &&
      userProfile.data.country_code &&
      userProfile.data.country_code == "+91"
      ? "IN"
      : "KW"
  );
  const [selectedGenderItem, setSelectedGenderItem] = useState<number>(
    userProfile && userProfile.data && userProfile.data.gender
      ? userProfile?.data?.gender
      : 0
  );
  const [avatarSource, setAvatarSource] = useState<any>({
    uri:
      userProfile && userProfile.data && userProfile.data.profile_image
        ? userProfile?.data?.profile_image
        : null,
  });
  const [errorData, setErrorData] = useState<any>("");
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  interface IMyAccountParams {
    full_name: string;
    mobile_phone: string;
    region_code: string;
    email: string;
  }

  const initialValues = {
    full_name: userProfile?.data?.name,
    mobile_phone: userProfile?.data?.phone,
    region_code: userProfile?.data?.country_code,
    email: userProfile?.data?.email,

  };

  // const initialValues = {
  //   full_name: userProfile && userProfile.data?.name ? userProfile.data?.name : "",
  //   mobile_phone: userProfile && userProfile.data?.phone ? userProfile.data?.phone : "",
  //   region_code: userProfile && userProfile.data?.country_code ? userProfile.data?.country_code : "",
  //   email: userProfile && userProfile.data?.email ? userProfile.data?.email : "",
  // };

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
      val: "Not to say",
    },
  ];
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
  const [titleName, setTitleName] = useState<any>(userProfile?.data?.title);
  const [errtitleName, setErrTitleName] = useState<any>(null);
  // console.log('userProfile?.data?.title==>',userProfile?.data?.title);

  useFocusEffect(
    React.useCallback(() => {
      setTitleName(userProfile?.data?.title);
    }, [])
  );
  useEffect(() => {
    let token = "";

    dispatch(getUserProfile(token));
    if (cities && cities.data && cities.data.length > 0) {
    } else {
      fetchCity()
    }
  }, [isFocused]);

  useEffect(() => {
    console.log('UserProfile:-', userProfile)
    if (cities && !cities.isLoading) {
      setRefreshing(false);
    }
  }, [cities?.isLoading, userProfile]);

  const fetchData = () => {
    setRefreshing(true);
    let token = "";
    dispatch(getUserProfile(token));
    dispatch(getCities());
  };

  const fetchCity = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    dispatch(getCities(lang));
  }

  const onUploadAction = () => {
    filterModel.current.open();
  };

  const { values, errors, touched, setFieldValue, handleSubmit, handleChange } =
    useFormik({
      // validationSchema: MyAccountValidationSchema,
      initialValues: initialValues && initialValues,
      onSubmit: async (data: IMyAccountParams) => {
        console.log('data====>', titleName);
  
        if (!data?.email) {
          Alert.alert("Error", "Please enter your email address");
          return;
        } else if (!validateEmail(data.email)) {
          Alert.alert("Error", "Please enter a valid email address");
          return;
        }

        setLoading(true);
        const lang = await AsyncStorage.getItem("@Language");
        const formData = new FormData();
        if (avatarSource?.uri) {
          formData.append("profile_image", {
            uri:
              Platform.OS == "ios"
                ? avatarSource?.uri?.replace("file://", "")
                : avatarSource?.uri,
            name: 'image.jpg',
            type: 'image/jpeg',
          });
        } else {
        }
        formData?.append("lang", lang);
        formData?.append("name", data?.full_name);
        formData?.append("country_code", countryCode);
        formData?.append("mobile_number", data?.mobile_phone);
        formData?.append("email", data?.email);
        formData?.append("gender", selectedGenderItem);
        formData?.append("city", selectedCity);
        formData?.append("title", titleName);
        const token = await getPreferences(PREF_TOKEN);
        console.log('formData==>', JSON.stringify(formData));

        try {
          const response = await fetch(`${BASE_URL}update-profile`, {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
            body: formData,
          });
          setLoading(false);
          const result = await response.json();
          console.log('Success:', result);
          if (result.status === true) {
            let token = "";
            dispatch(getUserProfile(token));
            Toast.show({
              type: "success",
              text2: result?.msg,
            });
            setTimeout(() => {
              goBack();
            }, 3000);
          } else {
            setErrorData(result.data);
            Toast.show({
              type: "error",
              // text1: t("error"),
              text2: t("required_fields"),
            });
          }
        } catch (error) {
          setLoading(false);
          console.error('Error uploading file:', error);
        }
      },
    });

  //Method For handle phone change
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

  const onSelectedGenderItem = (item: any) => {
    setSelectedGenderItem(item?.id);
  };

  const onPhoneEditAction = () => {
    navigation.navigate(NavigationScreens.UpdateMobile);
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

  const onPressCities = (value: any) => {
    setSelectedCity(value);
  };

  const _renderAddressItem = (item: any) => {
    return (
      <GenderCard
        item={item}
        selectedItem={selectedGenderItem}
        onPress={onSelectedGenderItem}
      />
    );
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("ua_edit_profile")}
        onPress={goBack}
      />
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
        }
      >
        <View style={styles.profileMain}>
          <View style={styles.profileView}>
            {avatarSource && avatarSource.uri ? (
              <ProgressImage
                source={avatarSource}
                style={styles.profileImage}
              />
            ) : (
              <Image
                source={Images.profile}
                style={styles.profileImage}
                resizeMode="contain"
              />
            )}
          </View>

          <TouchableOpacity onPress={onUploadAction} style={styles.uploadView}>
            <Image
              source={Images.upload_icon}
              style={styles.uploadImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.main}>
          <DropdownPicker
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
                I18nManager.isRTL === false ?
                  <View style={styles.dropdownTile}>
                    <Image source={Images.user_icon} style={styles.icon} resizeMode="contain" />
                    <Text style={styles.textStyle}>{userProfile?.data?.title == null ? t("aa_title") : userProfile?.data?.title}</Text>
                  </View>
                  :
                  <View style={styles.dropdownTile}>
                    <Text style={styles.textStyle}>{userProfile?.data?.title == null ? t("aa_title") : userProfile?.data?.title}</Text>
                    <Image source={Images.user_icon} style={styles.icon} resizeMode="contain" />
                  </View>
                :
                <View style={styles.dropdownTile}>
                  <Image source={Images.user_icon} style={styles.icon} resizeMode="contain" />
                  <Text style={styles.textStyle}>{userProfile?.data?.title == null ? t("aa_title") : userProfile?.data?.title}</Text>
                </View>
            }

            onChangeValue={(value: any) => setTitleName(value)}
            dropdownStyle={styles.dropdown}
            defaultValue={titleName}
          />
          {errtitleName != null && <TextView style={styles.error}>{errtitleName}</TextView>}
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
          // isDisabled={true}
          />
          <View style={styles.phoneView}>
            <TouchableOpacity
              onPress={() => setShow(true)}
              style={styles.pickerView}
              disabled={true}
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
              isDisabled={true}
              rightIcon={Images.edit}
              onPhoneEditPress={onPhoneEditAction}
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

          {phoneError && <TextView style={styles.error}>{phoneError}</TextView>}

          <DropdownPicker
            //  dropDownDirection={"TOP"}
            searchable={true}
            itemsData={
              cities &&
              cities.data &&
              cities.data.map((data: any) => {
                var item = {
                  label: data.name,
                  value: data.id,
                };
                return item;
              })
            }
            placeholder={
              <View style={styles.dropdownTile}>
                <Image
                  source={Images.city_icon}
                  style={styles.icon}
                  resizeMode="contain"
                />

                <Text style={styles.textStyle}>{t("reg_city")}</Text>
                <Text style={styles.textOptional}>
                  {"(" + t("reg_optional") + ")"}
                </Text>
              </View>



            }


            onChangeValue={onPressCities}
            defaultValue={selectedCity}
            dropdownStyle={styles.dropdown}
            zIndex={2000}
            zIndexInverse={1000}
          />
          {errorData && errorData.city ? (
            <TextView style={styles.error}>{errorData.city[0]}</TextView>
          ) : null}
          <View style={styles.headingView}>
            <TextView style={styles.headingText}>{t("ua_gender")}</TextView>
          </View>
          <FlatList
            contentContainerStyle={styles.gendertList}
            data={genderData}
            renderItem={({ item }) => _renderAddressItem(item)}
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            horizontal
          />
          {errorData && errorData.gender ? (
            <TextView style={styles.error}>{errorData.gender[0]}</TextView>
          ) : null}
          <Button
            onPress={() => {
              handleSubmit();
            }}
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
      {cities && cities.isLoading ? <CommonLoader loading={true} /> : null}
    </View>
  );
};

export default MyAccount;
