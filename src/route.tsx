import React, { FC, useEffect, useContext, useState } from "react";
import { Platform, PermissionsAndroid } from "react-native";
import {
  request,
  PERMISSIONS,
  requestMultiple,
  check,
} from "react-native-permissions";
import { useTranslation } from "react-i18next";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NavigationContainer } from "@react-navigation/native";
import NetInfo from "@react-native-community/netinfo";
import RNBootSplash from "react-native-bootsplash";
import { LogBox } from "react-native";
import { AuthStack, AppStack } from "./navigations";
import { UserContext } from "./context";
import { User } from "./context/userContext";

// 🔹 Import initFonts
import { initFonts } from "./constants";

const Route: FC = () => {
  LogBox.ignoreLogs(["Warning: ..."]);
  LogBox.ignoreAllLogs();
  const { i18n } = useTranslation();
  const [userLogin, setUserLogin] = useState<any>(undefined);
  const { isLoggedIn } = useContext<User>(UserContext);

  useEffect(() => {
    const initApp = async () => {
      await checkLanguage();
      await initFonts(); // ✅ Load font language preference
      await requestPermissions();
    };
    initApp();
  }, []);

  useEffect(() => {
    getAsync();
  }, [isLoggedIn]);

  const requestPermissions = async () => {
    console.log("All permissions granted");
    try {
      if (Platform.OS === "android") {
        const granted = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          PermissionsAndroid.PERMISSIONS.CAMERA,
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        ]);
        if (
          granted["android.permission.POST_NOTIFICATIONS"] ===
            PermissionsAndroid.RESULTS.GRANTED &&
          granted["android.permission.READ_EXTERNAL_STORAGE"] ===
            PermissionsAndroid.RESULTS.GRANTED &&
          granted["android.permission.WRITE_EXTERNAL_STORAGE"] ===
            PermissionsAndroid.RESULTS.GRANTED &&
          granted["android.permission.CAMERA"] ===
            PermissionsAndroid.RESULTS.GRANTED &&
          granted["android.permission.ACCESS_FINE_LOCATION"] ===
            PermissionsAndroid.RESULTS.GRANTED
        ) {
          console.log("All permissions granted");
        } else {
          console.log("Some permissions are denied");
        }
      } else if (Platform.OS === "ios") {
        const cameraStatus = await check(PERMISSIONS.IOS.CAMERA);
        const photoLibraryStatus = await check(PERMISSIONS.IOS.PHOTO_LIBRARY);
        const locationStatus = await check(
          PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
        );
        if (
          cameraStatus === "granted" &&
          photoLibraryStatus === "granted" &&
          locationStatus === "granted"
        ) {
          console.log("All permissions granted");
        } else {
          const requestedPermissions = [
            PERMISSIONS.IOS.CAMERA,
            PERMISSIONS.IOS.PHOTO_LIBRARY,
            PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
          ];
          const results = await requestMultiple(requestedPermissions);
          if (
            results[PERMISSIONS.IOS.CAMERA] === "granted" &&
            results[PERMISSIONS.IOS.PHOTO_LIBRARY] === "granted" &&
            results[PERMISSIONS.IOS.LOCATION_WHEN_IN_USE] === "granted"
          ) {
            console.log("All permissions granted");
          } else {
            console.log("Some permissions are denied");
          }
        }
      }
    } catch (error) {
      console.log("Error requesting permissions: ", error);
    }
  };

  const checkLanguage = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    if (lang) {
      i18n.changeLanguage(lang).catch((err) => console.log(err));
    } else {
      await AsyncStorage.setItem("@Language", "en");
    }
  };

  const getAsync = async () => {
    try {
      let val = await AsyncStorage.getItem("@login");
      setUserLogin(val);
    } catch (error) {
      setUserLogin("false");
    }
  };

  //removed loading authscreen in first instance because of the null(false) for userLogin
  if (userLogin === undefined || userLogin === "null") return <></>;

  return (
    <NavigationContainer onReady={() => RNBootSplash.hide()}>
      {userLogin && userLogin == "true" ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default Route;
