import React, { FC } from "react";
import { StatusBar, Image, Platform } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createMaterialBottomTabNavigator } from "@react-navigation/material-bottom-tabs";
import {
  MD3LightTheme as DefaultTheme,
  Provider as PaperProvider,
} from "react-native-paper";
import { RFValue } from "react-native-responsive-fontsize";
import { Colors, Fonts, Images } from "../constants";
import {
  Home,
  Promotions,
  Notifications,
  Cart,
  Branches,
  Services,
  ServiceDetails,
  Products,
  ServiceType,
  TyreSearch,
  ServiceSearch,
  ServiceFilter,
  TimeSlot,
  Coupons,
  Success,
  Payment,
  Booking,
  Location,
  PaymentProcessing,
} from "../screens/app/dashboard";
import { ChatList, NewChat } from "../screens/app/chat";
import {
  Bookings,
  OrderDetail,
  CancelOrder,
  Refund,
  SuccessRefund,
  TrackOrder,
  OrderTrackStep,
} from "../screens/app/myBookings";
import {
  Account,
  MyAccount,
  ContactUs,
  Term,
  PrivacyPolicy,
  Faq,
  AddAddress,
  AddressList,
  Refer,
  MyWallet,
  ChangeLanguage,
  UpdateMobile,
  VerifyAppOTP,
  LiveChat,
} from "../screens/app/myAccount";
import { AppStackProps } from "../@types";
import styles from "./AppStack.styles";
import { useTranslation } from "react-i18next";
import rewardsHistory from "../screens/app/myAccount/rewardsHistory/rewardsHistory";
import rewardsSystem from "../screens/app/myAccount/rewardsSystem/rewardsSystem";
import MyPoints from "../screens/app/myAccount/MyPoints/MyPoints";
import ReferAFriend from "../screens/app/myAccount/ReferAFriend/ReferAFriend";
import MembershipPrivileges from "../screens/app/myAccount/MembershipPrivileges/MembershipPrivileges";
import MembershipPrivilegesHistory from "../screens/app/myAccount/MembershipPrivilegesHistory/MembershipPrivilegesHistory";
import RedeemNow from "../screens/app/myAccount/RedeemNow/RedeemNow";
import MembershipPrivilegesDeatils from "../screens/app/myAccount/MembershipPrivilegesDeatils/MembershipPrivilegesDeatils";
import GlobalHomeSearch from "../screens/app/dashboard/home/GlobalSearch";
import MyOrder from "../screens/app/myAccount/account/MyOrder/MyOrder";
import VehicleList from "../screens/app/dashboard/vehicle/VehicleList";
import AddVehicle from "../screens/app/dashboard/vehicle/AddVehicle";
import MyOrderVehicleList from "../screens/app/myAccount/account/MyOrder/MyOrderVehicleList";
import { SafeAreaView } from "react-native-safe-area-context";

const Stack = createNativeStackNavigator<AppStackProps>();
const Tab = createMaterialBottomTabNavigator();

const HomeStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Home" component={Home} />
    </Stack.Navigator>
  );
};

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    secondaryContainer: "transparent",
  },
};

const BottomTabNavigator = () => {
  const { t } = useTranslation();

  return (
    <>
    <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFF'}}>
      <PaperProvider theme={theme}>
        {/* <StatusBar barStyle="light-content" backgroundColor={"white"} /> */}
        <Tab.Navigator
          shifting={false}
          //keyboardHidesNavigationBar={false}
          activeColor={Colors.primaryColor}
          inactiveColor={Colors.textColor10}
          barStyle={styles.barStyle}
          initialRouteName="Home"
          style={styles.barMain}
        >
          <Tab.Screen
            name={t("tb_home")}
            component={Home}
            options={{
              tabBarIcon: ({ focused }) => (
                <Image
                  source={focused ? Images.home2 : Images.home1}
                  style={[
                    styles.tabBarIcon,
                    {
                      tintColor: focused ? Colors.primaryColor : Colors.textColor10,
                    },
                  ]}
                />
              ),
            }}
          />
          <Tab.Screen
            name={t("tb_my_bookings")}
            component={Bookings}
            options={{
              tabBarIcon: ({ focused }) => (
                <Image
                  source={focused ? Images.booking2 : Images.booking1}
                  style={[
                    styles.tabBarIcon,
                    {
                      tintColor: focused ? Colors.primaryColor : Colors.textColor10,
                    },
                  ]}
                />
              ),
            }}
          />
          <Tab.Screen
            name={t("tb_chat")}
            component={ChatList}
            options={{
              tabBarIcon: ({ focused }) => (
                <Image
                  source={focused ? Images.chat2 : Images.chat1}
                  style={[
                    styles.tabBarIcon,
                    {
                      tintColor: focused ? Colors.primaryColor : Colors.textColor10,
                    },
                  ]}
                />
              ),
            }}
          />
          <Tab.Screen
            name={t("tb_my_account")}
            component={Account}
            options={{
              tabBarIcon: ({ focused }) => (
                <Image
                  source={focused ? Images.profile2 : Images.profile1}
                  style={[
                    styles.tabBarIcon,
                    {
                      tintColor: focused ? Colors.primaryColor : Colors.textColor10,
                    },
                  ]}
                />
              ),
            }}
          />
        </Tab.Navigator>
      </PaperProvider>
      </SafeAreaView>
    </>
  );
};
const AppStack: FC = () => {
  return (
    <>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Home" component={BottomTabNavigator} />
        <Stack.Screen name="Promotions" component={Promotions} />
        <Stack.Screen name="Notifications" component={Notifications} />
        <Stack.Screen name="Cart" component={Cart} />
        <Stack.Screen name="Branches" component={Branches} />
        <Stack.Screen name="Services" component={Services} />
        <Stack.Screen name="ServiceDetails" component={ServiceDetails} />
        <Stack.Screen name="Products" component={Products} />
        <Stack.Screen name="ChangeLanguage" component={ChangeLanguage} />
        <Stack.Screen name="ServiceType" component={ServiceType} />
        <Stack.Screen name="TyreSearch" component={TyreSearch} />
        <Stack.Screen name="ServiceSearch" component={ServiceSearch} />
        <Stack.Screen name="ServiceFilter" component={ServiceFilter} />
        <Stack.Screen name="TimeSlot" component={TimeSlot} />
        <Stack.Screen name="Booking" component={Booking} />
        <Stack.Screen name="Coupons" component={Coupons} />
        <Stack.Screen name="AddAddress" component={AddAddress} />
        <Stack.Screen name="Payment" component={Payment} />
        <Stack.Screen name="Success" component={Success} />
        <Stack.Screen name="NewChat" component={NewChat} />
        <Stack.Screen name="OrderDetail" component={OrderDetail} />
        <Stack.Screen name="CancelOrder" component={CancelOrder} />
        <Stack.Screen name="Refund" component={Refund} />
        <Stack.Screen name="SuccessRefund" component={SuccessRefund} />
        <Stack.Screen name="MyAccount" component={MyAccount} />
        <Stack.Screen name="ContactUs" component={ContactUs} />
        <Stack.Screen name="Term" component={Term} />
        <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
        <Stack.Screen name="Faq" component={Faq} />
        <Stack.Screen name="AddressList" component={AddressList} />
        <Stack.Screen name="Refer" component={Refer} />
        <Stack.Screen name="MyWallet" component={MyWallet} />
        <Stack.Screen name="Location" component={Location} />
        <Stack.Screen name="UpdateMobile" component={UpdateMobile} />
        <Stack.Screen name="VerifyAppOTP" component={VerifyAppOTP} />
        <Stack.Screen name="PaymentProcessing" component={PaymentProcessing} />
        <Stack.Screen name="TrackOrder" component={TrackOrder} />
        <Stack.Screen name="LiveChat" component={LiveChat} />
        <Stack.Screen name="OrderTrackStep" component={OrderTrackStep} />
        <Stack.Screen name="rewardsHistory" component={rewardsHistory} />
        <Stack.Screen name="rewardsSystem" component={rewardsSystem} />
        <Stack.Screen name="MyPoints" component={MyPoints} />
        <Stack.Screen name="ReferAFriend" component={ReferAFriend} />
        <Stack.Screen name="MembershipPrivileges" component={MembershipPrivileges} />
        <Stack.Screen name="MembershipPrivilegesHistory" component={MembershipPrivilegesHistory} />
        <Stack.Screen name="RedeemNow" component={RedeemNow} />
        <Stack.Screen name="MembershipPrivilegesDeatils" component={MembershipPrivilegesDeatils} />
        <Stack.Screen name="GlobalHomeSearch" component={GlobalHomeSearch} />
        <Stack.Screen name="MyOrder" component={MyOrder} />
        <Stack.Screen name="VehicleList" component={VehicleList} />
        <Stack.Screen name="AddVehicle" component={AddVehicle} />
        <Stack.Screen name="MyOrderVehicleList" component={MyOrderVehicleList} />
      </Stack.Navigator>
    </>
  );
};
export default AppStack;
