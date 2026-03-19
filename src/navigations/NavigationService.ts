import { CommonActions } from "@react-navigation/native";
import { createRef } from "react";

export const navigationRef = createRef();

let _navigationState: any;
export function setNavigationState(navigationState: any) {
  _navigationState = navigationState;
}
export const getNavigationRef = () => {
  return navigationRef;
};

export function goBack() {
  navigationRef.current?.goBack();
}

export function navigateReset(key: any, params: any) {
  try {
    navigationRef?.current &&
      navigationRef?.current?.dispatch(
        CommonActions.reset({
          routes: [{ name: key, params }],
        })
      );
  } catch (error) {}
}

export function navigate(routeName: any, params: any) {
  if (navigationRef && navigationRef.current) {
    navigationRef.current.navigate(routeName, params);
  }
}

export function getActiveRouteName(state: any) {
  const route = state.routes[state.index];
  if (route.state) {
    return getActiveRouteName(route.state);
  }
  return route.name;
}

export function getCurrentRouteName() {
  if (_navigationState) {
    return getActiveRouteName(_navigationState);
  }
  return null;
}
