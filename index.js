/**
 * @format
 */
import { AppRegistry, Platform } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import 'react-native-gesture-handler';
import appsFlyer from 'react-native-appsflyer';

const devKey = "5DnLm5xY9tNfqKU9U5pb7a";
const iosAppId = "6498888410"; // Numeric App Store ID

appsFlyer.initSdk(
  {
    devKey: devKey,
    appId: Platform.OS === 'ios' ? iosAppId : undefined,
    isDebug: false,
  },
  (result) => console.log("AppsFlyer initialized:", result),
  (error) => console.error("AppsFlyer init error:", error)
);

AppRegistry.registerComponent(appName, () => App);
