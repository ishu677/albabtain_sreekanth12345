import React, { FC, useEffect, useRef } from "react";
import { LogBox, BackHandler, AppState, Platform } from "react-native";
import { Provider } from "react-redux";
import Route from "./src/route";
import { UserContextProvider } from "./src/context";
import "./src/localization/i18n";
import "react-native-gesture-handler";
import Toast from "react-native-toast-message";
import { PersistGate } from "redux-persist/integration/react";
import { persistStore } from "redux-persist";
import { TOST_CONFIG } from "./src/utils/PreferencesManager";
import store from "./src/store";
import { io } from "socket.io-client";
import { SOCKET_URL, SocketContext } from "./src/socket/SocketProvide";
import NotificationService from "./src/NotificationResource/NotificationService";
import { setThreatListeners, talsecStart, removeThreatListeners } from "freerasp-react-native";
import JailMonkey from "jail-monkey";
import appsFlyer from "react-native-appsflyer"; // 📌 Added AppsFlyer import
import { Settings } from "react-native-fbsdk-next";


const appConfig = {
  androidConfig: {
    packageName: "com.albabtainapp",
    certificateHashes: ["your_signing_certificate_hash_base64"],
    supportedAlternativeStores: ["com.sec.android.app.samsungapps"],
  },
  iosConfig: {
    appBundleId: "com.albabtainapp",
    appTeamId: "your_team_ID",
  },
  watcherMail: "your_email_address@example.com",
  isProd: true,
};

// export const  xy = io(SOCKET_URL, {
//   reconnectionDelay: 1000,
//   reconnect: true,
//   jsonp: false,
//   transports: ['websocket'],
// });

const App: FC = () => {
  LogBox.ignoreLogs(["Warning: ..."]);
  LogBox.ignoreAllLogs();
  let persister = persistStore(store);

  // 📌 Track session start time
  const sessionStart = useRef<number | null>(null);
  // 📌 Track total time spent in app per session
  const totalTimeSpent = useRef<number>(0);

  useEffect(() => {
    // 📌 Initialize AppsFlyer (Dev Key same for both platforms, App ID only for iOS)
    Settings.initializeSDK();

    appsFlyer.initSdk(
      {
        devKey: "5DnLm5xY9tNfqKU9U5pb7a", // 🔑 Replace with your AppsFlyer Dev Key
        appId: Platform.OS === "ios" ? "6498888410" : undefined, // Only for iOS
        isDebug: false, // Turn off in production
      },
      (result) => console.log("AppsFlyer initialized:", result),
      (error) => console.error("AppsFlyer init error:", error)
    );

    // 📌 Security checks (existing)
    if (JailMonkey.isJailBroken() || JailMonkey.hookDetected()) {
      BackHandler.exitApp();
      return;
    }
    setThreatListeners({
      privilegedAccess: () => {
        //console.log('privilegedAccess');
        BackHandler.exitApp();
      },
      // Android & iOS
      debug: () => {
        //console.log('debug');
      },
      // Android & iOS
      simulator: () => {
        //console.log('simulator');
        //BackHandler.exitApp();
      },
      // Android & iOS
      appIntegrity: () => {
        //console.log('appIntegrity');
      },
      // Android & iOS
      unofficialStore: () => {
        //console.log('unofficialStore');
      },
      // Android & iOS
      hooks: () => {
        //console.log('hooks');
        BackHandler.exitApp();
      },
      // Android & iOS
      deviceBinding: () => {
        //console.log('deviceBinding');
      },
      // Android & iOS
      secureHardwareNotAvailable: () => {
        //console.log('secureHardwareNotAvailable');
      },
      // Android & iOS
      passcode: () => {
        //console.log('passcode');
      },
      // iOS only
      deviceID: () => {
        //console.log('deviceID');
      },
      // Android only
      obfuscationIssues: () => {
        //console.log('obfuscationIssues');
      },
    });
    talsecStart(appConfig);

    // 📌 Track app foreground/background for time spent
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") {
        // 📌 User comes to foreground, start session
        sessionStart.current = Date.now();
      } else if (state.match(/inactive|background/)) {
        // 📌 App goes to background, calculate duration
        if (sessionStart.current) {
          const duration = (Date.now() - sessionStart.current) / 1000;
          totalTimeSpent.current += duration;

          // 📌 Log time spent to AppsFlyer
          appsFlyer.logEvent(
            "time_spent",
            { duration, totalTimeSpent: totalTimeSpent.current },
            () => console.log("Time spent tracked:", { duration, totalTimeSpent: totalTimeSpent.current }),
            (err) => console.error("Time tracking error", err)
          );
        }
        sessionStart.current = null;
      }
    });

    return () => {
      removeThreatListeners();
      sub.remove();
    };
  }, []);

  // 📌 Function to initialize socket connection
  const getSocket = () => {
    let x = io(SOCKET_URL, {
      reconnectionDelay: 1000,
      reconnect: true,
      jsonp: false,
      transports: ["websocket"],
    });
    return x;
  };

  return (
    <>
      <UserContextProvider>
        <NotificationService>
          <SocketContext.Provider value={{ socketRef: getSocket() }}>
            <Provider store={store}>
              <PersistGate loading={null} persistor={persister}>
                <Route />

                <Toast config={TOST_CONFIG} />
              </PersistGate>
            </Provider>
          </SocketContext.Provider>
        </NotificationService>
      </UserContextProvider>
    </>
  );
};

export default App;
