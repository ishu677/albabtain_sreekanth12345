import React, { useContext, useEffect } from "react";
import messaging from "@react-native-firebase/messaging";
import { localNotificationService } from './LocalNotificationService'
import { fcmService } from './FCMService';
import PushNotificationIOS from "@react-native-community/push-notification-ios";
import { Platform } from "react-native";


const NotificationService = (props) => {
  
  useEffect(() => {
    fcmService.registerAppWithFCM();
    fcmService.register(onRegister, onNotification, onOpenNotification);
    localNotificationService.configure(onOpenNotification);
    
    if (Platform.OS == "ios") {
      PushNotificationIOS.requestPermissions(["alert", "sound", "badge"]);
    }
    const messgageListener = messaging().onMessage(async (remoteMessage) => {
      // console.log("remote message console dveloper", remoteMessage);
    });

    async function onRegister(token) {
      console.log("NOTIFICATION ** TOKEN ", token);

      try {
        let _value = token;
        global.fcmToken = _value;
      } catch (e) {
        console.log("notification token saving error", e);
      }
    }
   
    async function onNotification(notify) {
      const options = {
        soundName: "default",
        playSound: true,
        vibrate: true,
      };
      localNotificationService.showNotification(
        0,
        notify.title,
        notify.body,
        notify,
        options
      );
    }

    function onOpenNotification(notify) {
      // console.log("NOTIFYYYYYYYYYY", notify);
    }

    return () => {
      messgageListener();
      fcmService.unRegister();
      localNotificationService.unregister();
    };
  }, []);
  return <>{props.children}</>;
};

export default NotificationService;
