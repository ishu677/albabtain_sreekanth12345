import { useContext } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { BaseToast, ErrorToast } from "react-native-toast-message";
import { Fonts, Colors, Images } from "../constants";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../constants/Dimentions";
import { moderateScale } from "react-native-size-matters";
export const PREF_THEME = "prefTheme";
export const PREF_TOKEN = "token";
export const PREF_STORAGE = "persist:root";
export const PREF_DATA = "localData";

export const TOST_CONFIG = {
  /*
    Overwrite 'success' type,
    by modifying the existing `BaseToast` component
  */
  success: (props: any) => (
    <BaseToast
      {...props}
      style={{
        borderColor: "black",
        backgroundColor: "#2DB77B",
        width: wp(95),
        height: undefined,
        minHeight: hp(7),
        maxHeight: hp(30),
      }}
      contentContainerStyle={{
        paddingHorizontal: 15,
        paddingVertical: 10,
      }}
      text1Style={{
        fontSize: moderateScale(15),
        color: "white",
        fontFamily: Fonts.Montserrat_Regular,
      }}
      text2Style={{
        fontSize: moderateScale(15),
        color: Colors.white,
        fontFamily: Fonts.Montserrat_Regular,
      }}
      text2NumberOfLines={5}
    />
  ),
  /*
    Overwrite 'error' type,
    by modifying the existing `ErrorToast` component
  */
  error: (props: any) => (
    <ErrorToast
      {...props}
      style={{
        borderColor: "black",
        backgroundColor: Colors.primaryColor,
        width: wp(95),
        height: undefined,
        minHeight: hp(7),
        maxHeight: hp(30),
      }}
      contentContainerStyle={{
        paddingHorizontal: moderateScale(15),
        paddingVertical: moderateScale(10),
      }}
      text1Style={{
        fontSize: moderateScale(17),
        color: Colors.white,
      }}
      text2Style={{
        fontSize: moderateScale(15),
        color: Colors.white,
        fontFamily: Fonts.Montserrat_Regular,
      }}
      text2NumberOfLines={5}
    />
  ),
};

// Storing the data in AsyncStorage

export async function setPreferences(key: string, value: any) {
  try {
    if (value === "" || value === null) {
      await AsyncStorage.setItem(key, "");
    } else {
      await AsyncStorage.setItem(key, value);
    }
  } catch (error) {}
}

// retrieving the data from  AsyncStorage

export async function getPreferences(key: string) {
  let storeData: any = "";
  try {
    const data = await AsyncStorage.getItem(key);
    console.log('token===>',data);

    storeData = data;
  } catch (error) {}
  return storeData;
}
