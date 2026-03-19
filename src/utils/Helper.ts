import AsyncStorage from "@react-native-async-storage/async-storage";

export function consoleInfo(title: any, ...message: any) {
  if (__DEV__) {
    if (title !== undefined && message !== undefined) {
      console.info(title, ...message);
    } else {
      console.info(title);
    }
  }
}
export const storeData = async (key: any, value: any) => {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (e) {
    // console.log(Error in storing ${key} to localstotage.)
  }
};

export const getData = async (key: any) => {
  try {
    const value = await AsyncStorage.getItem(key);
    if (value !== null) {
      return value;
    }
  } catch (e) {
    // console.log(Error in getting ${key} from localstotage.)
  }
};
