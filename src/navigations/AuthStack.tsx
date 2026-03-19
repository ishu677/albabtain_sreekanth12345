import React, { FC, useEffect, useState } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AuthStackProps } from "../@types";
import {
  Login,
  Register,
  Welcome,
  VerifyOTP,
  ForgetPassword,
  NewPassword,
  PasswordSuccess,
  Terms,
  Faqs,
  Splash
} from "../screens/auth";
import { LocalStorage } from "../helpers/localstorage";
import {
  ChangeLanguage
} from "../screens/app/myAccount";

const AuthStack: FC = () => {
  const [isFirstTime, setIsFirstTime] = useState<boolean>(true);

  useEffect(() => {
    checkIfFirstTime();
  }, []);

  const checkIfFirstTime = async () => {
    try {
      const value = await LocalStorage.read("@app:isFirstTime");
      if (value == null || value == false) {
        // First time opening the app
        setIsFirstTime(true);
      } else {
        // App has been opened before
        setIsFirstTime(false);
      }
    } catch (error) {
      console.error("Error reading from AsyncStorage:", error);
    }
  };

  const Stack = createNativeStackNavigator<AuthStackProps>();
  return (
    <>
      <Stack.Navigator
        screenOptions={{ headerShown: false }}
        initialRouteName={"Welcome"}
      >
        {/* <Stack.Screen name="Splash" component={Splash} /> */}
        {isFirstTime ? (
          <Stack.Screen name="Welcome" component={Welcome} />
        ) : null}

        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Register" component={Register} />
        <Stack.Screen name="VerifyOTP" component={VerifyOTP} />
        <Stack.Screen name="ForgetPassword" component={ForgetPassword} />
        <Stack.Screen name="NewPassword" component={NewPassword} />
        <Stack.Screen name="PasswordSuccess" component={PasswordSuccess} />
        <Stack.Screen name="Terms" component={Terms} />
        <Stack.Screen name="Faqs" component={Faqs} />
        <Stack.Screen name="ChangeLanguage" component={ChangeLanguage} />
      </Stack.Navigator>
    </>
  );
};
export default AuthStack;
