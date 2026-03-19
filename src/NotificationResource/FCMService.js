import messaging from "@react-native-firebase/messaging";
import { Alert, AppState, Platform } from "react-native";
import { storeData } from "../utils/Helper";
import { PermissionsAndroid } from "react-native";
import Toast from "react-native-toast-message";

class FCMService {
  register = (onRegister, onNotification, onOpenNotification) => {
    this.checkPermission(onRegister);
    this.createNotificationListeners(
      onRegister,
      onNotification,
      onOpenNotification
    );
  };

  registerAppWithFCM = async () => {
    if (Platform.OS === "ios") {
      await messaging().registerDeviceForRemoteMessages();
      await messaging().setAutoInitEnabled(true);
    }
  };

  checkPermission = async (onRegister) => {
    // if (Platform.OS === "android") {
    //   const granted = await PermissionsAndroid.check(
    //     PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
    //   );
    //   if (
    //     granted["android.permission.POST_NOTIFICATIONS"] ===
    //     PermissionsAndroid.RESULTS.GRANTED
    //   ) {
    //     this.getToken(onRegister);
    //   } else {
    //     this.requestPermission(onRegister);
    //   }
    // } else {
    messaging()
      .hasPermission()
      .then((enable) => {
        if (enable) {
          //user has permission
          this.getToken(onRegister);
        } else {
          //user dosn't have permission
          this.requestPermission(onRegister);
        }
      })
      .catch((error) => {
        console.log("[FCMService] Permission rejected ", error);
      });
    // }
  };

  getToken = (onRegister) => {
    messaging()
      .getToken()
      .then((fcmToken) => {
        console.log("TO KE N==> ", fcmToken);
        if (fcmToken) {
          onRegister(fcmToken);
          storeData("fcmToken", fcmToken);
        } else {
          console.log("[FCMService] User does not have device token");
        }
      })
      .catch((error) => {
        console.log("[FCMService] getToken rejected ", error);
      });
  };

  requestPermission = async (onRegister) => {
    // if (Platform.OS === "android") {
    //   const granted = await PermissionsAndroid.request(
    //     PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
    //   );
    //   if (
    //     granted["android.permission.POST_NOTIFICATIONS"] ===
    //     PermissionsAndroid.RESULTS.GRANTED
    //   ) {
    //     this.getToken(onRegister);
    //   } else {
    //   }
    // } else {
    messaging()
      .requestPermission()
      .then(() => {
        this.getToken(onRegister);
      })
      .catch((error) => {
        console.log("[FCMService] Request Permission Reject ", error);
      });
    // }
  };

  deleteToken = () => {
    console.log("[FCMService] delete Tocken");
    messaging()
      .deleteToken()
      .catch((error) => {
        console.log("Delete Tocken Error ", error);
      });
  };

  createNotificationListeners = (
    onRegister,
    onNotification,
    onOpenNotification
  ) => {
    //when application is running ,but in the background
    messaging().onNotificationOpenedApp((remoteMessage) => {
      console.log(
        "[FCMService] onNotificationOpenedApp Notification caused app to open in background",
        remoteMessage
      );
      if (remoteMessage) {
        const notification = remoteMessage.data;
        onOpenNotification(notification);
      }
    });

    //when the application opened from a quit state.
    messaging()
      .getInitialNotification()
      .then((remoteMessage) => {
        console.log(
          "[FCMService] getInitialNotification Notification caused app to open",
          remoteMessage
        );
        if (remoteMessage) {
          const notification = remoteMessage.data;
          console.log("76767", remoteMessage.data.item);
          onOpenNotification(notification);
          // this.removeDeliveredNotification(notification.notificationId)
        }
      });

    //triggered when perticular notification has been recevied in forground
    this.messgageListener = messaging().onMessage(async (remoteMessage) => {
      console.log("[FCMService] A new FCM Messgae Arrive", remoteMessage);
      if (remoteMessage) {
        let notification = null;
        if (Platform.OS === "ios") {
          // notification = remoteMessage.notification;
          // //   notification = remoteMessage.data;
          notification = remoteMessage.data;
          console.log("ios@@fcm data===>", remoteMessage.data);
          console.log("ios@@fcm notificatin====>", remoteMessage.notification);
        } else {
          let isData = {
            ...remoteMessage.notification,
            ...remoteMessage.data,
          };
          notification = isData;

          console.log("@@@android onMessage@@@@", remoteMessage);
          Toast.show({
            type: "success",
            text1: remoteMessage?.notification?.title,
            text2: remoteMessage?.notification?.body,
          });
          // Alert.alert(remoteMessage?.notification?.body);
          // notification = remoteMessage.notification;
          // console.log('android=====>', notification)
        }
        onNotification(notification);
      }
    });

    //Triggred when have new token
    messaging().onTokenRefresh((fcmToken) => {
      console.log("[FCMService] New Token refresh: ", fcmToken);
      onRegister(fcmToken);
    });
  };

  unRegister = () => {
    this.messgageListener();
  };
}

export const fcmService = new FCMService();
