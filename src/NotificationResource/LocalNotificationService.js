import PushNotification from "react-native-push-notification";
import PushNotificationIOS from "@react-native-community/push-notification-ios";
import { Platform } from "react-native";

class LocalNotificationService {
  configure = (onOpenNotification) => {
    PushNotification.configure({
      largeIcon: "ic_notification",
      smallIcon: "ic_notification",
      onRegister: async function (token) {
        console.log("[LocalNotificationService] on Register", token.token);
      },
      onNotification: function (notification) {
        console.log("[LocalNotificationService] on Notification", notification);
        if (!notification?.data) {
          return;
        }
        notification.userInteraction = true;

        // onOpenNotification(Platform.OS === 'ios' ? notification.data.item : notification.data);
        if (!notification?.data?.item && notification.foreground) {
        } else {
          onOpenNotification(
            Platform.OS === "ios" ? notification.data.item : notification.data
          );
        }

        //only call callback if not from background
        if (Platform.OS === "ios") {
          // (required) Called when a remote is received or opened, or local notification is opened
          notification.finish(PushNotificationIOS.FetchResult.NoData);
        }
      },

      // IOS ONLY (optional): default: all - Permissions to register.
      permissions: {
        alert: true,
        badge: true,
        sound: true,
      },

      // Should the initial notification be popped automatically
      // default: true
      popInitialNotification: true,

      /**
       * (optional) default: true
       * - Specified if permissions (ios) and token (android and ios) will requested or not,
       * - if not, you must call PushNotificationsHandler.requestPermissions() later
       * - if you are not using remote notification or do not have Firebase installed, use this:
       *     requestPermissions: Platform.OS === 'ios'
       */
      requestPermissions: true,
    });
  };

  unregister = () => {
    PushNotification.unregister();
  };

  showNotification = (id, title, message, data = {}, options = {}) => {
    PushNotification.localNotification({
      /*Android Only Properties  */
      ...this.buildAndroidNotification(id, title, message, data, options),
      // / ios and Android properties /
      ...this.buildIOSNotification(id, title, message, data, options),
      // / ios and Android properties /
      channelId: "Albabtain", // (required)
      channelName: "Albabtain", // (required)
      title: title || "",
      message: message || "",
      playSound: options.playSound || false,
      soundName: options.soundName || "default",
      priority: "high",
      userInteraction: false, // BOOLEAN : if the notification was opened by the user from the notification
      // largeIcon: 'ic_notification', // (optional) default: "ic_launcher". Use "" for no large icon.
      // smallIcon: 'ic_notification',
    });
  };

  buildAndroidNotification = (id, title, message, data = {}, options = {}) => {
    console.log("check==>", id, title, message);
    return {
      id: id,
      autoCancel: true,
      largeIcon: options.largeIcon || "ic_notification",
      smallIcon: options.smallIcon || "ic_notification",
      bigText: message || "",
      subText: title || "",
      vibrate: options.vibrate || true,
      vibration: options.vibration || 300,
      pripority: options.pripority || "high",
      importance: options.importance || "high",
      data: data,
    };
  };

  buildIOSNotification = (id, title, message, data = {}, options = {}) => {
    return {
      alertAction: options.alertAction || "view",
      category: options.category || "",
      userInfo: {
        id: id,
        item: data,
      },
      sound: true,
    };
  };

  cancelAllLocalNotifications = () => {
    if (Platform.OS === "ios") {
      PushNotificationIOS.removeAllDeliveredNotifications();
    } else {
      PushNotification.cancelAllLocalNotifications();
    }
  };

  removeDeliveredNotificationByID = (notificationId) => {
    console.log(
      "[LocalNotificationService] removeDeliveredNotificationByID: ",
      notificationId
    );
    PushNotification.cancelAllLocalNotifications({ id: `${notificationId}` });
  };
}

export const localNotificationService = new LocalNotificationService();
