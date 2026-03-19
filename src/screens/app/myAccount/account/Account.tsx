import React, { FC, useEffect, useState, useRef, useContext } from "react";
import {
  View,
  FlatList,
  ScrollView,
  RefreshControl,
  I18nManager,
  Alert,
  Platform,
  Linking,
} from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useDispatch, useSelector } from "react-redux";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";
import ReactNativeBiometrics, { BiometryTypes } from "react-native-biometrics";
import DeviceInfo from "react-native-device-info";
// import { getUniqueId, getManufacturer } from "react-native-device-info";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import { HeaderMain, Button, CommonLoader } from "../../../../components";
import styles from "./Account.styles";
import {
  ProfileCard,
  ProfileUtil,
  ProfileListCard,
  ContactTypeModal,
} from "../templates";
import { UserContext } from "../../../../context";
import { User } from "../../../../context/userContext";
import { handleSignout } from "../../../../constants/helper";
import { getUserProfile } from "../../../../store/slices/accountSlice";
import { useAppDispatch } from "../../../../store/dispatchHooks";
import { updateFingureSignatureApi, accountDeletionApi } from "../../../../services/appServices";
import {
  signatureData,
  clearData,
} from "../../../../store/slices/signatureSlice";
const rnBiometrics = new ReactNativeBiometrics();

type AccountScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Account
>;

const Account: FC = () => {
  const navigation = useNavigation<AccountScreenNavigationType>();
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const dispatch = useAppDispatch();
  const { setIsLoggedIn } = useContext<User>(UserContext);
  const { userProfile } = useSelector((state: any) => state?.account);

  const signatureInfo = useSelector((state: any) => state?.signature);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedType, setSelectedType] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [isSensor, setSensor] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [uniqueID, setUniqueId] = useState<any>("");
  const [toggleValue, setToggleValue] = useState<boolean>(
    userProfile &&
      userProfile.data &&
      userProfile.data.finger_signature_status == 1 &&
      signatureInfo &&
      signatureInfo.data &&
      signatureInfo.data.unique_id &&
      userProfile.data.unique_id == signatureInfo.data.unique_id
      ? true
      : false
  );
  const [loading1, setLoading1] = useState<boolean>(false);

  const listData = [
    { id: 1, type: "faq", name: t("pr_faq"), image: Images.faq_icon },
    {
      id: 2,
      type: "term",
      name: t("pr_term_conditions"),
      image: Images.term_icon,
    },
    {
      id: 3,
      type: "privacy",
      name: t("pr_privacy_policy"),
      image: Images.privacy_icon,
    },
    {
      id: 4,
      type: "language",
      name: t("pr_change_language"),
      image: Images.contact_us,
    },
    {
      id: 5,
      type: "fingerprint",
      name: t("pr_fingerprint_login"),
      image: Images.finger_print_profie,
    },
    {
      id: 6,
      type: "accountDelete",
      name: t("DeleteAccount"),
      image: Images.profile2,
    },
    // {
    //   id: 7,
    //   type: "MyOrder",
    //   name: t("PurchaseHistory"),
    //   image: Images.booking1,
    // },
    {
      id: 8,
      type: "VehicleList",
      name: t('VehicleList'),
      image: Images.vehicle_icon,
    },
  ];

  useEffect(() => {
    let token = "";
    getUniqueId();
    dispatch(getUserProfile(token));
    setSelectedType(1);
    sensorAction();
  }, [isFocused]);

  useEffect(() => {
    if (toggleValue && uniqueID) {
      if (
        userProfile &&
        userProfile.data &&
        userProfile.data.finger_signature_status == 0
      ) {
        fingerprintAction();
      } else if (
        userProfile &&
        userProfile.data &&
        userProfile.data.finger_signature_status == 1
      ) {
        biometricsKeyCheckExistingAction();
      } else if (!signatureInfo) {
        fingerprintAction();
      }
    } else if (uniqueID) {
      if (
        userProfile &&
        userProfile.data &&
        userProfile.data.finger_signature_status == 0
      ) {
        let pKey = "";
        updateFingureSignature(pKey);
      } else if (
        userProfile &&
        userProfile.data &&
        userProfile.data.finger_signature_status == 1
      ) {
        let pKey = "";
        updateFingureSignature(pKey);
      }
    }
  }, [toggleValue]);

  const sensorAction = () => {
    rnBiometrics.isSensorAvailable().then((resultObject) => {
      setSensor(true);
    });
  };

  useEffect(() => {
    if (userProfile && !userProfile.isLoading) {
      setRefreshing(false);
    }
  }, [userProfile?.isLoading]);

  const getUniqueId = () => {
    DeviceInfo.getUniqueId().then((uniqueId) => {
      setUniqueId(uniqueId);
    });
  };
  // const biometricsSignatureAction = async () => {
  //   let epochTimeSeconds = Math.round(new Date().getTime() / 1000).toString();
  //   let payload = "abc";
  //   rnBiometrics
  //     .createSignature({
  //       promptMessage: "Sign in",
  //       payload: payload,
  //     })
  //     .then((resultObject) => {
  //       const { success, signature } = resultObject;
  //       if (success) {
  //         console.log("signature----", signature);
  //         // verifySignatureWithServer(signature, payload);
  //       }
  //     })
  //     .catch((error) => {
  //       console.log("error----", error);
  //     });
  // };

  const signatureFunction = (data: any) => {
    try {
      dispatch(signatureData(data));
    } catch (error) { }
  };

  const updateFingureSignature = async (publicKey: any) => {
    const lang = await AsyncStorage.getItem("@Language");
    const reqData = {
      signature: publicKey,
      unique_id: uniqueID,
    };

    setLoading1(true);
    updateFingureSignatureApi(reqData, lang).then((response) => {
      setLoading1(false);
      if (response.status == true && publicKey != "") {
        signatureFunction({
          isSignature: true,
          key: publicKey,
          unique_id: uniqueID,
        });
        Toast.show({
          type: "success",
          // text1: t("success"),
          text2: t("enabled"),
        });
      } else if (response.status == true && publicKey == "") {
        // Toast.show({
        //   type: "success",
        //   text1: t("success"),
        //   text2: t("disabled"),
        // });
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.msg,
        });
      }
    });
  };

  const biometricsKeyCreateAction = async () => {
    rnBiometrics.createKeys().then(async (resultObject: any) => {
      const { publicKey } = resultObject;
      if (publicKey) {
        updateFingureSignature(publicKey);
      }
    });
  };

  const biometricsKeyCheckExistingAction = async () => {
    // if(signatureInfo && signatureInfo.data && signatureInfo.data.key)
    // {

    // }
    rnBiometrics.biometricKeysExist().then((resultObject) => {
      const { keysExist } = resultObject;

      if (keysExist) {
        if (signatureInfo && signatureInfo.data && signatureInfo.data.key) {
          let key = signatureInfo.data.key;
          updateFingureSignature(key);
        } else {
          rnBiometrics.deleteKeys().then((resultObject) => {
            const { keysDeleted } = resultObject;
            if (keysDeleted) {
              dispatch(clearData());
              biometricsPromptAction();
            } else {
              dispatch(clearData());
              biometricsPromptAction();
            }
          });
        }
      } else {
        dispatch(clearData());
        biometricsPromptAction();
      }
    });
  };

  const fingerprintAction = async () => {
    if (
      signatureInfo &&
      signatureInfo.data &&
      signatureInfo.data.key &&
      signatureInfo.data.unique_id &&
      userProfile.data.unique_id &&
      signatureInfo.data.unique_id == userProfile.data.unique_id
    ) {
      biometricsKeyCheckExistingAction();
    } else {
      dispatch(clearData());
      biometricsPromptAction();
    }
  };

  const biometricsKeyCheckAction = async () => {
    rnBiometrics.biometricKeysExist().then((resultObject) => {
      const { keysExist } = resultObject;
      if (
        keysExist &&
        signatureInfo &&
        signatureInfo.data &&
        signatureInfo.data.key
      ) {
        if (signatureInfo && signatureInfo.data && signatureInfo.data.key) {
          let key = signatureInfo.data.key;
          updateFingureSignature(key);
        }
      } else {
        biometricsKeyCreateAction();
      }
    });
  };

  const biometricsPromptAction = () => {
    rnBiometrics.isSensorAvailable().then((resultObject) => {
      const { available, biometryType } = resultObject;
      if (available && biometryType == BiometryTypes.TouchID) {
        rnBiometrics
          .simplePrompt({ promptMessage: "Confirm touchID" })
          .then((resultObject) => {
            const { success } = resultObject;
            if (success) {
              biometricsKeyCheckAction();
            } else {
              setToggleValue(false);
            }
          })
          .catch(() => {
            console.log("biometrics failed");
          });
      } else if (available && biometryType == BiometryTypes.FaceID) {
        rnBiometrics
          .simplePrompt({ promptMessage: "Confirm faceID" })
          .then((resultObject) => {
            const { success } = resultObject;
            if (success) {
              biometricsKeyCheckAction();
            } else {
              setToggleValue(false);
            }
          })
          .catch(() => {
            console.log("biometrics failed");
          });
      } else if (available && biometryType == BiometryTypes.Biometrics) {
        rnBiometrics
          .simplePrompt({ promptMessage: "Confirm fingerprint" })
          .then((resultObject) => {
            const { success } = resultObject;
            if (success) {
              biometricsKeyCheckAction();
            } else {
              setToggleValue(false);
            }
          })
          .catch(() => {
            console.log("biometrics failed");
          });
      } else {
        console.log("Biometrics not supported");
      }
    });
  };
  const fetchData = () => {
    setRefreshing(true);
    let token = "";
    dispatch(getUserProfile(token));
  };

  const goBack = () => {
    navigation.goBack();
  };

  const notificationAction = () => {
    navigation.navigate(NavigationScreens.Notifications);
  };
  const cartAction = () => {
    navigation.navigate(NavigationScreens.Cart);
  };



  const onPressMenuItems = (item: any) => {
    if (item?.type == "faq") {
      navigation.navigate(NavigationScreens.Faq);
    } else if (item?.type == "term") {
      navigation.navigate(NavigationScreens.Term);
    } else if (item?.type == "privacy") {
      navigation.navigate(NavigationScreens.PrivacyPolicy);
    } else if (item?.type == "language") {
      navigation.navigate(NavigationScreens.ChangeLanguage);
    } else if (item?.type == "fingerprint") {
      // navigation.navigate(NavigationScreens.ChangeLanguage);
    } else if (item?.type == "MyOrder") {
      // navigation.navigate('MyOrder');
      navigation.navigate('MyOrderVehicleList')
    }else if (item?.type == "VehicleList") {
      navigation.navigate('VehicleList', {
        selectedBranch: '',
        deliveryType: '',
        branchId: '',
        type:'account'
      })
     
    } else if (item?.type == "accountDelete") {
      Alert.alert(
        "Account Delete!",
        "Are you sure?",
        [
          {
            text: "Cancel",
            onPress: () => console.log("Cancel Pressed"),
            style: "cancel"
          },
          {
            text: "OK", onPress: () => {
              accountDeletionApiHandle();
            }
          }
        ]
      );
    }
  };
  const logoutAction = () => {
    setLoading(true);
    dispatch({ type: "LOGOUT" });
    handleSignout(setIsLoggedIn);
  };

  const callAction = () => {
    const phoneNumber = "+9651822500";
    // Construct the phone dialer URL with the phone number
    const phoneDialerUrl = `tel:${phoneNumber}`;

    // Check if the phone dialer app is available on the device
    Linking.canOpenURL(phoneDialerUrl)
      .then((supported) => {
        if (supported) {
          // Open the phone dialer with the provided phone number
          return Linking.openURL(phoneDialerUrl);
        } else {
          Alert.alert("Phone dialer is not available on this device.");
        }
      })
      .catch((err) => console.error("An error occurred", err));
  };

  const chatAction = () => {
    // Construct the WhatsApp URL with the phone number
    const phoneNumber = "9651822500";
    const whatsAppMsg = "";
    const whatsappUrl = `whatsapp://send?phone=${phoneNumber}&text=${whatsAppMsg}&type=phone_number&app_absent=0`;

    Linking.openURL(whatsappUrl)
      .then((data) => {
        // console.log("WhatsApp Opened");
      })
      .catch(() => {
        Alert.alert("Make sure Whatsapp installed on your device");
      });
  };

  const onPressAction = () => {
    navigation.navigate(NavigationScreens.MyAccount);
  };
  const onContactUsAction = () => {
    setIsModalVisible(true);
  };
  const onAddressBookAction = () => {
    navigation.navigate(NavigationScreens.AddressList);
  };
  const onWalletAction = () => {
    navigation.navigate(NavigationScreens.MyWallet);
  };
  const onReferAction = () => {
    navigation.navigate(NavigationScreens.Refer);
  };
  const handleContactType = () => {
    setIsModalVisible(false);
    if (selectedType == 1) {
      navigation.navigate(NavigationScreens.ContactUs);
    } else if (selectedType == 2) {
      navigation.navigate(NavigationScreens.LiveChat);
    } else if (selectedType == 3) {
      chatAction();
    } else if (selectedType == 4) {
      callAction();
    }
  };
  const onPressContactType = (item: any) => {
    setSelectedType(item);
  };

  const handleClose = () => {
    setIsModalVisible(false);
  };

  const toggleAction = (newState: any) => {
    setToggleValue(newState);
  };


  const accountDeletionApiHandle = async (publicKey: any) => {
    const languag = await AsyncStorage.getItem("@Language");
    const reqData = {
      lang: languag
    };
    setLoading1(true);
    accountDeletionApi(reqData).then((response) => {
      setLoading1(false);
      console.log('response--->accountDelete-->', response)
      if (response.status == true) {
        Toast.show({
          type: "success",
          // text1: t("success"),
          text2: response.msg,
        });
        logoutAction();
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.msg,
        });
      }
    });
  };


  const _renderItem = (item: any, index: any) => {
    return (
      <ProfileListCard
        item={item}
        index={index}
        onPress={() => onPressMenuItems(item)}
        toggleValue={toggleValue}
        setToggleValue={toggleAction}
        isSensor={isSensor}
        isLoading={loading1}
      />
    );
  };

  return (
    <View style={styles.container}>
      <HeaderMain
        leftIcon={Images.logo_dark}
        isCart={true}
        rightIcon2={Images.notification_icon}
        onPressRight1={cartAction}
        onPressRight2={notificationAction}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
        }
      >
        <ProfileCard
          onPressEdit={onPressAction}
          onPressContactUs={onContactUsAction}
          onPressAddressBook={onAddressBookAction}
          onPressWallet={onWalletAction}
          onPressRefer={onReferAction}
          userData={userProfile?.data}
        />

        <View style={styles.list}>
          <FlatList
            //contentContainerStyle={styles.list}
            data={listData}
            renderItem={({ item, index }) => _renderItem(item, index)}
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>
      <View style={styles.bottom}>
        <Button
          onPress={logoutAction}
          style={styles.btn}
          titleStyle={styles.btnTxt}
          title={t("pr_logout")}
          leftIcon={Images.logout_icon}
          letfIconStyle={styles.leftIcon}
          isLoading={loading}
          indicatorColor={Colors.primaryColor}
        />
      </View>
      <ContactTypeModal
        isModalVisible={isModalVisible}
        handleDeliveryType={handleContactType}
        handleClose={handleClose}
        onPress={onPressContactType}
        selectedType={selectedType}
      />

      {<CommonLoader loading={loading1} />}
    </View>
  );
};

export default Account;
