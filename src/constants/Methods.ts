import { showMessage, hideMessage } from "react-native-flash-message";

export const showToast = (message: any, type: any) =>
  showMessage({
    message: `${message}`,
    type: type,
    icon: "auto",
    duration: 5000,
  });

export const hideToast = (message: any, type: any) =>
  showMessage({
    message: `${message}`,
    type: type,
    icon: "auto",
    duration: 5000,
  });

//Update Profile Methods
