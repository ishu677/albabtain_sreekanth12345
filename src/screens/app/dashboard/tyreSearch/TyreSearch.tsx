import React, { FC, useEffect, useState, useRef, useCallback } from "react";
import {
  View,
  TouchableOpacity,
  RefreshControl,
  I18nManager,
  Image,
  Text,
  Platform,
  PermissionsAndroid,
  Alert,
  TextInput,
} from "react-native";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Toggle from "react-native-toggle-element";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFormik } from "formik";
import { moderateScale, scale } from "react-native-size-matters";
import RBSheet from "react-native-raw-bottom-sheet";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import { request, PERMISSIONS } from "react-native-permissions";
import ImageResizer from "@bam.tech/react-native-image-resizer";
import { useSelector } from "react-redux";
import Toast from "react-native-toast-message";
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
import styles from "./TyreSearch.styles";
import { useAppDispatch } from "../../../../store/dispatchHooks";
import { getTyreWidth, getMake } from "../../../../store/slices/commonSlice";
import {
  getHeight,
  getRimSize,
  getModal,
  getYear,
  submitAttachForm,
} from "../../../../services/appServices";
import { SearchUploadCard, UploadCard, CustomCheckbox } from "../templates";
import { AddMedia } from "../../chat/templates";
import TextRecognition from "@react-native-ml-kit/text-recognition";
import Feather from "react-native-vector-icons/Feather";
import { detectTireSize } from "../../../../services/tireSizeDetector";
import { heightPercentageToDP, widthPercentageToDP } from "../../../../constants/Dimentions";
import { RFValue } from "react-native-responsive-fontsize";

type TyreSearchScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.TyreSearch
>;

const TyreSearch: FC = (props: any) => {
  const navigation = useNavigation<TyreSearchScreenNavigationType>();
  const { t } = useTranslation();
  const filterModel = useRef<any>(null);
  const attachImageModal = useRef<any>(null);
  const data = props?.route?.params;
  const isFocused = useIsFocused();
  const dispatch = useAppDispatch();
  const { tyreWidth, make } = useSelector((state: any) => state?.common);
  const [tyreHeightData, setTyreHeightData] = useState<any>([]);
  const [rimSizeData, setRimSizeData] = useState<any>([]);
  const [rearHeightData, setRearHeightData] = useState<any>([]);
  const [rearSizeData, setRearSizeData] = useState<any>([]);
  const [modalData, setModalData] = useState<any>([]);
  const [yearData, setYearData] = useState<any>([]);

  const [selectedIndex, setSelectedIndex] = useState<Number>(0);
  const [selectedTab, setSelectedTab] = useState<string>();
  const [heightSel, setHeight] = useState<string>("");
  const [widthSel, setWidth] = useState<string>("");
  const [sizeSel, setSize] = useState<string>("");
  const [heightSelRear, setHeightRear] = useState<string>("");
  const [widthSelRear, setWidthRear] = useState<string>("");
  const [sizeSelRear, setSizeRear] = useState<string>("");
  const [makeSel, setMake] = useState<string>("");
  const [modalSel, setModal] = useState<string>("");
  const [yearSel, setYear] = useState<string>("");
  const [toggleValue, setToggleValue] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [locationAddress, setLocationAddress] = useState<string>("");
  const [toggleRear, setToggleRear] = useState<boolean>(false);
  const [processingImage, setProcessingImage] = useState<boolean>(true);

  const [imageSource, setImageSource] = useState<any>(null);
  const [locationCoordinates, setLocationCoordinates] = useState<any>({
    latitude: "",
    longitude: "",
  });
  const [isChecked, setChecked] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");

  const tabArray = [
    {
      id: 0,
      tabName: t("tsr_by_size"),
    },
    {
      id: 1,
      tabName: t("byImage"),
    },
    {
      id: 2,
      tabName: t("tsr_by_vehicle"),
    },
  ];

  const tabChange ={
    id: 1,
    tabName: t("byImage"),
  }

  useEffect(() => {
    fetchWidth();
    // onFilterOpen()
    fetchMake();
  
  }, [isFocused]);

  useEffect(() => {
    if (widthSel) {
      setHeight("");
      setSize("");
      fetchHeight();
      setTyreHeightData([]);
      setRimSizeData([]);
    }
  }, [widthSel]);

  useEffect(() => {
    if (heightSel) {
      setSize("");
      setRimSizeData([]);
      fetchRimSize();
    }
  }, [heightSel]);

  useEffect(() => {
    if (widthSelRear) {
      setHeightRear("");
      setRearHeightData([]);
      setRearSizeData([]);
      fetchRearHeight();
    }
  }, [widthSelRear]);

  useEffect(() => {
    if (heightSelRear) {
      setSizeRear("");
      setRearSizeData([]);
      fetchRearSize();
    }
  }, [heightSelRear]);

  useEffect(() => {
    if (makeSel) {
      setModal("");
      setYear("");
      setModalData([]);
      setYearData([]);
      fetchModal();
    }
  }, [makeSel]);

  useEffect(() => {
    if (modalSel) {
      setYear("");
      setYearData([]);
      fetchYear();
    }
  }, [modalSel]);

  useEffect(() => {
    if (!toggleRear) {
      setHeightRear("");
      setWidthRear("");
      setSizeRear("");
    }
  }, [toggleRear]);

  useEffect(() => {
    if (selectedIndex === 0) {
      setMake("");
      setModal("");
      setYear("");
    } else if (selectedIndex === 1) {
      setHeight("");
      setWidth("");
      setSize("");
      setHeightRear("");
      setWidthRear("");
      setSizeRear("");
    }
    // console.log(selectedIndex);
  }, [selectedIndex]);

  useEffect(() => {
    if (tyreWidth && !tyreWidth.isLoading && make && !make?.isLoading) {
      setRefreshing(false);
    }
  }, [tyreWidth?.isLoading, make?.isLoading]);

  const fetchWidth = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    dispatch(getTyreWidth(lang));
  };
  const fetchMake = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    dispatch(getMake(lang));
  };

  const fetchHeight = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    const reqData = {
      lang: lang,
      width: widthSel,
    };
    getHeight(reqData).then((response: any) => {
      if (response.status === true) {
        if (response.data && response.data.length > 0) {
          let data = response?.data.map((data: any) => {
            var item = {
              label: data,
              value: data?.toString(),
            };
            return item;
          });
          setTyreHeightData(data);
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

  const fetchRimSize = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    const reqData = {
      lang: lang,
      width: widthSel,
      height: heightSel,
    };
    getRimSize(reqData).then((response: any) => {
      if (response.status === true) {
        if (response.data && response.data.length > 0) {
          let data = response?.data.map((data: any) => {
            var item = {
              label: data,
              value: data?.toString(),
            };
            return item;
          });
          setRimSizeData(data);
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

  const fetchRearHeight = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    const reqData = {
      lang: lang,
      width: widthSelRear,
    };
    getHeight(reqData).then((response: any) => {
      if (response.status === true) {
        if (response.data && response.data.length > 0) {
          let data = response?.data.map((data: any) => {
            var item = {
              label: data,
              value: data,
            };
            return item;
          });
          setRearHeightData(data);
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

  const fetchRearSize = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    const reqData = {
      lang: lang,
      width: widthSelRear,
      height: heightSelRear,
    };
    getRimSize(reqData).then((response: any) => {
      if (response.status === true) {
        if (response.data && response.data.length > 0) {
          let data = response?.data.map((data: any) => {
            var item = {
              label: data,
              value: data,
            };
            return item;
          });
          setRearSizeData(data);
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

  const fetchModal = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    const reqData = {
      lang: lang,
      make: makeSel,
    };
    getModal(reqData).then((response: any) => {
      if (response.status === true) {
        if (response.data && response.data.length > 0) {
          let data = response?.data.map((data: any) => {
            var item = {
              label: data?.name,
              value: data?.id,
            };
            return item;
          });
          setModalData(data);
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
  const fetchYear = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    const reqData = {
      lang: lang,
      make: makeSel,
      model: modalSel,
    };
    getYear(reqData).then((response: any) => {
      if (response.status === true) {
        if (response.data && response.data.length > 0) {
          let data = response?.data.map((data: any) => {
            var item = {
              label: data,
              value: data,
            };
            return item;
          });
          setYearData(data);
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
  const fetchData = async () => {
    setRefreshing(true);
    setWidth("");
    setHeight("");
    setSize("");
    setTyreHeightData([]);
    setRimSizeData([]);
    setRearHeightData([]);
    setRearSizeData([]);
    setModalData([]);
    setYearData([]);
    setHeightRear("");
    setWidthRear("");
    setSizeRear("");
    setMake("");
    setModal("");
    setYear("");

    const lang = await AsyncStorage.getItem("@Language");
    dispatch(getTyreWidth(lang));
    dispatch(getMake(lang));
  };

  const goBack = () => {
    navigation.goBack();
  };

  const onTabPress = (item: any) => {
    setSelectedIndex(item?.id);
    setSelectedTab(item?.tabName);
    setHeight("");
    setWidth("");
    setSize("");
    if(item.id== 1){
      onFilterOpen()
    }
  };

  const onTabPress1 = (item: any) => {
    setSelectedIndex(item?.id);
    setSelectedTab(item?.tabName);
    setHeight("");
    setWidth("");
    setSize("");
    
  };

  const onPressItem = (item: any) => {
    if (item?.name) {
      // navigation.navigate(NavigationScreens.ServiceSearch, {
      //   serviceData: data?.serviceData,
      // });
    }
  };

  const onChangeHeight = (value: any) => {
    setHeight(value);
  };
  const onChangeWidth = (value: any) => {
    setWidth(value);
  };
  const onChangeSize = (value: any) => {
    setSize(value);
  };

  const onChangeHeightRear = (value: any) => {
    setHeightRear(value);
  };
  const onChangeWidthRear = (value: any) => {
    setWidthRear(value);
  };
  const onChangeSizeRear = (value: any) => {
    setSizeRear(value);
  };

  const onChangeMake = (value: any) => {
    setMake(value);
  };
  const onChangeModal = (value: any) => {
    setModal(value);
  };
  const onChangeYear = (value: any) => {
    setYear(value);
  };
  const toggleRearTyre = () => {
    setToggleRear(!toggleRear);
  };

  const setHandleAddress = (address: any, placeId: any, location: any) => {
    setLocationAddress(address);
    setLocationCoordinates((prevState: any) => ({
      ...prevState,
      latitude: location && location.curLatitude ? location.curLatitude : 0,
      longitude: location && location.curLongitude ? location.curLongitude : 0,
    }));
  };
  const handleSubmit = () => {
    let searchData: any = {};
    if (selectedIndex == 0) {
      searchData.f_width = widthSel ? widthSel : "";
      searchData.f_height = heightSel ? heightSel : "";
      searchData.f_rim = sizeSel ? sizeSel : "";
      searchData.r_width = widthSelRear ? widthSelRear : "";
      searchData.r_height = heightSel ? heightSel : "";
      searchData.r_rim = sizeSelRear ? sizeSelRear : "";
    } else if (selectedIndex == 1) {
      searchData.make = makeSel ? makeSel : "";
      searchData.modal = modalSel ? modalSel : "";
      searchData.year = yearSel ? yearSel : "";
    }
    searchData.fitting = toggleValue;
    searchData.product_type = "tyre";

    navigation.navigate(NavigationScreens.ServiceSearch, {
      serviceData: data?.serviceData,
      filterData: searchData,
    });
  };

  const onUploadAction = () => {
    // filterModel.current.open();
    pickImage();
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
          quality: 0.8,
        });
        if (result && result?.assets[0] && result?.assets[0]?.uri) {
          const response = await fetch(result?.assets[0]?.uri);
          const blob = await response.blob();
          const base64 = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => {
              const base64String = reader.result as string;
              // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
              resolve(base64String.split(",")[1]);
            };
            reader.readAsDataURL(blob);
          });
          checkTireSize(base64 as string);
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
          const response = await fetch(result?.assets[0]?.uri);
          const blob = await response.blob();
          const base64 = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => {
              const base64String = reader.result as string;
              resolve(base64String.split(",")[1]);
            };
            reader.readAsDataURL(blob);
          });
          checkTireSize(base64 as string);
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

  const checkTireSize = useCallback(async (base64Image: string) => {
    try {
      setLoading(true);
      const response = await detectTireSize(base64Image);
      if (!response) {
        Toast.show({
          type: "error",
          text2: "Not able to detect tire size, Please try again",
        });
        return;
      }
      const { width, height, rim } = response;
      const widthExists = tyreWidth?.data?.find(
        (w: any) => w.toString() === width.toString()
      );
      if (!widthExists) {
        Toast.show({
          type: "error",
          text2: `Detected tire size (${width}/${height}R${rim}) is not available in our system`,
        });
        return;
      }
      const lang = await AsyncStorage.getItem("@Language");
      const heightResponse = await getHeight({ lang, width });
      if (!heightResponse.status || !heightResponse.data?.length) {
        Toast.show({
          type: "error",
          text2: `Detected tire size (${width}/${height}R${rim}) is not available in our system`,
        });
        return;
      }
      const heightExists = heightResponse.data.find(
        (h: any) => h.toString() === height.toString()
      );
      if (!heightExists) {
        Toast.show({
          type: "error",
          text2: `Detected tire size (${width}/${height}R${rim}) is not available in our system`,
        });
        return;
      }
      const rimResponse = await getRimSize({
        lang,
        width,
        height,
      });
      if (!rimResponse.status || !rimResponse.data?.length) {
        Toast.show({
          type: "error",
          text2: `Detected tire size (${width}/${height}R${rim}) is not available in our system`,
        });
        return;
      }
      const rimExists = rimResponse.data.find(
        (r: any) => r.toString() === rim.toString()
      );
      if (!rimExists) {
        Toast.show({
          type: "error",
          text2: `Detected tire size (${width}/${height}R${rim}) is not available in our system`,
        });
        return;
      }
      const heightData = heightResponse.data.map((data: any) => ({
        label: data,
        value: data?.toString(),
      }));
      const rimData = rimResponse.data.map((data: any) => ({
        label: data,
        value: data?.toString(),
      }));
      setWidth(width.toString());
      setTyreHeightData(heightData);
      setTimeout(() => {
        setHeight(height.toString());
        setRimSizeData(rimData);
        setTimeout(() => {
          setSize(rim.toString());
        }, 300);
      }, 300);
    } catch (err) {
      console.error(err);
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "Failed to process Image",
      });
    } finally {
      setLoading(false);
    }
  }, []);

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
        setImageSource({ uri: result.uri });
        recognitionAction(result.uri);
      })
      .catch((err) => {
        Alert.alert("Unable to resize the photo");
      });
  };
  const recognitionAction = async (path: any) => {
    const _result = await TextRecognition.recognize(path);
    // debugger;
    // console.log("----data----", _result);
  };

  const onCloseImageAction = async () => {
    setImageSource(null);
  };

  const handleCheckboxPress = () => {
    setChecked(!isChecked);
  };

  const onAttachModalOpen = () => {
    attachImageModal.current.open();
  };

  const onFilterOpen = () => {
    filterModel.current.open();
  };

  const onSubmit = async () => {
    if (imageSource?.uri) {
      attachImageModal.current.close();
      try {
        setLoading(true);
        const lang = await AsyncStorage.getItem("@Language");
        const formData = new FormData();
        if (imageSource?.uri) {
          formData.append("upload_images", {
            uri:
              Platform.OS == "ios"
                ? imageSource?.uri?.replace("file://", "")
                : imageSource?.uri,
            type: "image/jpeg",
            name: "image_enquiry.png",
          });
        } else {
        }
        formData?.append("lang", lang);
        formData?.append("content", message);
        formData?.append("type", data?.serviceData?.data?.id);
        // console.log('body==>',JSON.stringify(formData));

        submitAttachForm(formData).then((response) => {
          setLoading(false);
          // console.log('res',response);

          // debugger;
          if (response.status === true) {
            Toast.show({
              type: "success",
              // text1: t("success"),
              text2: response?.msg,
            });
            setImageSource(null);
            setMessage("");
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
          text2: err.response?.data?.message,
        });
      } finally {
      }
    } else {
      Toast.show({
        type: "error",
        // text1: t("error"),
        text2: t("required_fields"),
      });
    }
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("tsr_search_tyre")}
        onPress={goBack}
      />
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        //contentContainerStyle={{ alignItems: "center", flexGrow: 1 }}
        contentContainerStyle={styles.contentContainer}
      // refreshControl={
      //   <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
      // }
      >
        <View style={styles.tabTile}>
          <TabView
            tabArray={tabArray}
            style={styles.tabView}
            onPressTab={(item: any) => onTabPress(item)}
            selectedColor={Colors.white}
            unselectedColor={Colors.textColor4}
            selectedBackgroundColor={Colors.backgroundColor1}
            unselectedBackgroundColor={Colors.white}
            textStyle={styles.tabTextStyle}
            selectedBorderColor={Colors.textColor4}
            unselectedBorderColor={Colors.white}
            selectIndex={selectedIndex}
          />
        </View>
        <View style={styles.tileHeading}>
          <TextView style={styles.title}>
            {selectedIndex === 0
              ? null
              : selectedIndex === 1 ? t("tsr_select_tyre_size") :  t("tsr_select_vehicle_type")}
          </TextView>
        </View>
        {selectedIndex === 0 ? (
          <>
            {/* <View style={{ width: widthPercentageToDP(90), flexDirection: "row", alignSelf: 'center', alignItems: "center", borderRadius: moderateScale(20), borderColor: Colors.NEUTRAL[300], backgroundColor: Colors.white, height: heightPercentageToDP(6.7), marginBottom: moderateScale(20) }}>
              <TextInput
                style={{ width: widthPercentageToDP(90), paddingLeft: moderateScale(10), color: "#000", fontFamily: Fonts.Montserrat_Regular, fontSize: RFValue(14), height: heightPercentageToDP(6.7), textAlign: I18nManager.isRTL === true ? 'right' : 'left', }}
                placeholder={t("tsr_width")}
                value={widthSel}
                placeholderTextColor={Colors.black}
                editable={false}
              />
            </View>

            <View style={{ width: widthPercentageToDP(90), flexDirection: "row", alignSelf: 'center', alignItems: "center", borderRadius: moderateScale(20), borderColor: Colors.NEUTRAL[300], backgroundColor: Colors.white, height: heightPercentageToDP(6.7), marginBottom: moderateScale(20) }}>
              <TextInput
                style={{ width: widthPercentageToDP(90), paddingLeft: moderateScale(10), color: "#000", fontFamily: Fonts.Montserrat_Regular, fontSize: RFValue(14), height: heightPercentageToDP(6.7), textAlign: I18nManager.isRTL === true ? 'right' : 'left', }}
                placeholder={t("tsr_height")}
                value={heightSel}
                placeholderTextColor={Colors.black}
                editable={false}
              />
            </View>

            <View style={{ width: widthPercentageToDP(90), flexDirection: "row", alignSelf: 'center', alignItems: "center", borderRadius: moderateScale(20), borderColor: Colors.NEUTRAL[300], backgroundColor: Colors.white, height: heightPercentageToDP(6.7), marginBottom: moderateScale(20) }}>
              <TextInput
                style={{ width: widthPercentageToDP(90), paddingLeft: moderateScale(10), color: "#000", fontFamily: Fonts.Montserrat_Regular, fontSize: RFValue(14), height: heightPercentageToDP(6.7), textAlign: I18nManager.isRTL === true ? 'right' : 'left', }}
                placeholder={t("tsr_size")}
                value={sizeSel}
                placeholderTextColor={Colors.black}
                editable={false}
              />
            </View> */}
           <DropdownPicker
              itemsData={
                tyreWidth &&
                tyreWidth.data &&
                tyreWidth.data.map((data: any) => {
                  var item = {
                    label: data,
                    value: data?.toString(),
                  };
                  return item;
                })
              }
              placeholder={t("tsr_width")}
              onChangeValue={onChangeWidth}
              defaultValue={widthSel}
              value={widthSel}
              dropdownStyle={styles.dropdown}
              zIndex={6000}
              zIndexInverse={5000}
              dropDownContainerStyle={styles.dropDownContainerStyle}
            />
            <DropdownPicker
              itemsData={tyreHeightData}
              placeholder={t("tsr_height")}
              onChangeValue={onChangeHeight}
              defaultValue={heightSel}
              value={heightSel}
              dropdownStyle={styles.dropdown}
              zIndex={5000}
              zIndexInverse={4000}
              dropDownContainerStyle={styles.dropDownContainerStyle}
            />
            <DropdownPicker
              itemsData={rimSizeData}
              placeholder={t("tsr_size")}
              onChangeValue={onChangeSize}
              defaultValue={sizeSel}
              value={sizeSel}
              dropdownStyle={styles.dropdown}
              zIndex={4000}
              zIndexInverse={3000}
              dropDownContainerStyle={styles.dropDownContainerStyle}
            />
            <TouchableOpacity onPress={toggleRearTyre} style={styles.sizeTile}>
              <TextView style={styles.sizeText}>
                {t("tsr_add_different_size")}
              </TextView>
              {toggleRear ? (
                <Image
                  source={Images.hide_icon}
                  style={styles.iconStyle}
                  resizeMode="stretch"
                />
              ) : (
                <Image
                  source={Images.show_icon}
                  style={styles.iconStyle}
                  resizeMode="stretch"
                />
              )}
            </TouchableOpacity>

           

            {toggleRear ? (
              <>
                <DropdownPicker
                  itemsData={
                    tyreWidth &&
                    tyreWidth.data &&
                    tyreWidth.data.map((data: any) => {
                      var item = {
                        label: data,
                        value: data,
                      };
                      return item;
                    })
                  }
                  //   placeholder={t("tsr_width")}
                  placeholder={
                    <View style={styles.dropdownTile}>
                      <Text style={styles.textStyle1}>{t("tsr_width")}</Text>
                      <Text style={styles.textOptional}>
                        {"(" + t("tsr_rear_tyre") + ")"}
                      </Text>
                    </View>
                  }
                  onChangeValue={onChangeWidthRear}
                  defaultValue={widthSelRear}
                  dropdownStyle={styles.dropdown}
                  zIndex={3000}
                  zIndexInverse={2000}
                  dropDownContainerStyle={styles.dropDownContainerStyle}
                />
                <DropdownPicker
                  itemsData={rearHeightData}
                  placeholder={
                    <View style={styles.dropdownTile}>
                      <Text style={styles.textStyle1}>{t("tsr_height")}</Text>
                      <Text style={styles.textOptional}>
                        {"(" + t("tsr_rear_tyre") + ")"}
                      </Text>
                    </View>
                  }
                  onChangeValue={onChangeHeightRear}
                  defaultValue={heightSelRear}
                  dropdownStyle={styles.dropdown}
                  zIndex={2000}
                  zIndexInverse={1000}
                  dropDownContainerStyle={styles.dropDownContainerStyle}
                />
                <DropdownPicker
                  itemsData={rearSizeData}
                  placeholder={
                    <View style={styles.dropdownTile}>
                      <Text style={styles.textStyle1}>{t("tsr_size")}</Text>
                      <Text style={styles.textOptional}>
                        {"(" + t("tsr_rear_tyre") + ")"}
                      </Text>
                    </View>
                  }
                  onChangeValue={onChangeSizeRear}
                  defaultValue={sizeSelRear}
                  dropdownStyle={styles.dropdown}
                  zIndex={1000}
                  zIndexInverse={3000}
                  dropDownContainerStyle={styles.dropDownContainerStyle}
                />
              </>
            ) : null}
     
          </>
        ) : selectedIndex == 1 ? (
          <>

<DropdownPicker
              itemsData={
                tyreWidth &&
                tyreWidth.data &&
                tyreWidth.data.map((data: any) => {
                  var item = {
                    label: data,
                    value: data?.toString(),
                  };
                  return item;
                })
              }
              placeholder={t("tsr_width")}
              onChangeValue={onChangeWidth}
              defaultValue={widthSel}
              value={widthSel}
              dropdownStyle={styles.dropdown}
              zIndex={6000}
              zIndexInverse={5000}
              dropDownContainerStyle={styles.dropDownContainerStyle}
            /> 
             <DropdownPicker
              itemsData={tyreHeightData}
              placeholder={t("tsr_height")}
              onChangeValue={onChangeHeight}
              defaultValue={heightSel}
              value={heightSel}
              dropdownStyle={styles.dropdown}
              zIndex={5000}
              zIndexInverse={4000}
              dropDownContainerStyle={styles.dropDownContainerStyle}
            />
            <DropdownPicker
              itemsData={rimSizeData}
              placeholder={t("tsr_size")}
              onChangeValue={onChangeSize}
              defaultValue={sizeSel}
              value={sizeSel}
              dropdownStyle={styles.dropdown}
              zIndex={4000}
              zIndexInverse={3000}
              dropDownContainerStyle={styles.dropDownContainerStyle}
            />
          <TouchableOpacity onPress={onFilterOpen} style={styles.sizeTile1}>
              <Feather name="camera" style={styles.cameraIcon} />
             
            </TouchableOpacity>
          </>
        )
          :
          <>
          <DropdownPicker
            searchable={true}
            itemsData={
              make &&
              make.data &&
              make.data.map((data: any) => {
                var item = {
                  label: data?.name,
                  value: data?.id,
                };
                return item;
              })
            }
            placeholder={t("tsr_make")}
            onChangeValue={onChangeMake}
            defaultValue={makeSel}
            dropdownStyle={styles.dropdown}
            zIndex={3000}
            zIndexInverse={2000}
            dropDownContainerStyle={styles.dropDownContainerStyle}
          />
          <DropdownPicker
            searchable={true}
            placeholder={t("tsr_model")}
            itemsData={modalData}
            onChangeValue={onChangeModal}
            defaultValue={modalSel}
            dropdownStyle={styles.dropdown}
            zIndex={2000}
            zIndexInverse={2000}
            dropDownContainerStyle={styles.dropDownContainerStyle}
          />
          <DropdownPicker
            searchable={true}
            placeholder={t("tsr_year")}
            itemsData={yearData}
            onChangeValue={onChangeYear}
            defaultValue={yearSel}
            dropdownStyle={styles.dropdown}
            zIndex={1000}
            zIndexInverse={3000}
            dropDownContainerStyle={styles.dropDownContainerStyle}
          />
        </>
         

        }
               {selectedTab == t("tsr_by_vehicle") && (
          <View style={styles.acceptMain}>
            <CustomCheckbox
              isChecked={isChecked}
              onPress={handleCheckboxPress}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.acceptText}>{t("vehicleModify")}</Text>
            </View>
          </View>
        )}
      </KeyboardAwareScrollView>
      <View style={styles.bottom}>
        <Button
          onPress={handleSubmit}
          style={styles.btn}
          titleStyle={styles.btnTxt}
          title={t("search")}
        />
      </View>
      <RBSheet
        ref={filterModel}
        height={moderateScale(160)}
        openDuration={250}
        closeOnDragDown={true}
        onClose={()=>{onTabPress1(tabChange)}}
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

      <RBSheet
        ref={attachImageModal}
        height={moderateScale(530)}
        openDuration={250}
        closeOnDragDown={true}
        animationType="fade"
        customStyles={{
          container: styles.bottomSheetContainer,
          draggableIcon: styles.draggableIconStyle,
        }}
      >
        <TextView style={[styles.title, { marginVertical: 20 }]}>
          Attach Image
        </TextView>
        <View>
          <SearchUploadCard
            onPress={onUploadAction}
            uri={imageSource?.uri}
            onPressClose={onCloseImageAction}
          />
        </View>
        <View style={styles.modalMsgView}>
          <TextInput
            style={{ flex: 1, marginVertical: Platform.OS == "ios" ? 10 : 0 }}
            multiline={true}
            placeholder={t("message")}
            onChangeText={(val) => {
              setMessage(val);
            }}
            value={message}
          />
        </View>
        <View style={styles.bottomBtn}>
          <Button
            onPress={onSubmit}
            style={[styles.btn, { marginBottom: 30 }]}
            titleStyle={styles.btnTxt}
            title={t("submit")}
          // disabled={imageSource?.uri?false:true}
          />
        </View>
      </RBSheet>

      {(tyreWidth && tyreWidth.isLoading) ||
        (make && make.isLoading) ||
        loading ? (
        <CommonLoader loading={true} />
      ) : null}
    </View>
  );
};

export default TyreSearch;
