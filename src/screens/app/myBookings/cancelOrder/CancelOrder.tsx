import React, { FC, useEffect, useState, useRef } from "react";
import { View, FlatList, RefreshControl, Alert } from "react-native";
import { useTranslation } from "react-i18next";
import Toast from "react-native-toast-message";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFormik } from "formik";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useDispatch, useSelector } from "react-redux";
import { DrawerActions, CommonActions } from "@react-navigation/native";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import {
  Header,
  TextView,
  Button,
  FloatingTextInput,
  CommonLoader,
} from "../../../../components";
import { CancelCard } from "../templates";
import styles from "./CancelOrder.styles";
import { useAppDispatch } from "../../../../store/dispatchHooks";
import { getCancelReasons } from "../../../../store/slices/commonSlice";
import { cancelOrder } from "../../../../services/appServices";

type CancelOrderScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.CancelOrder
>;

const CancelOrder: FC = (props: any) => {
  const navigation = useNavigation<CancelOrderScreenNavigationType>();
  const { t } = useTranslation();
  const data = props?.route?.params;
  const dispatch = useAppDispatch();
  const isFocused = useIsFocused();
  const { cancelReasons } = useSelector((state: any) => state?.common);
  const [selectedItem, setSelectedItem] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [loading1, setLoading1] = useState<boolean>(false);
const [reason, setReason] = useState<string>('');
  const [refreshing, setRefreshing] = useState<boolean>(false);

  

  useEffect(() => {
   
      getData();
    // }
  }, [isFocused]);

  const getData = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    dispatch(getCancelReasons(lang));
  };

  useEffect(() => {
    if (cancelReasons && !cancelReasons.isLoading) {
      setRefreshing(false);
    }
  }, [cancelReasons?.isLoading]);

  const fetchData = async () => {
    setRefreshing(true);
    getData();
  };

  const handleCancelAction = async () => {
    let frmData = {
      order_id: data?.orderData?.fld_order_id,
      reason_id: selectedItem,
      remarks: "",
      refund_type: 0,
    };
    setLoading1(true);
    const lang = await AsyncStorage.getItem("@Language");
    cancelOrder(frmData, lang).then((response) => {
      setLoading1(false);
      if (response.status === true) {
        Toast.show({
          type: "success",
          // text1: t("success"),
          text2: response?.msg,
        });

        // setTimeout(() => {
        //   navigation.dispatch(
        //     CommonActions.reset({
        //       index: 1,
        //       routes: [{ name: "Account" }],
        //     })
        //   );
        //   navigation.popToTop();
        //   navigation.navigate(NavigationScreens.Account);
        // }, 2000);

        setTimeout(() => {
          navigation.navigate("My Bookings");
        }, 3000);

        navigation.navigate(NavigationScreens.Bookings);
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.msg,
        });
      }
    });
  };

  // const { values, errors, touched, setFieldValue, handleSubmit, handleChange } =
  //   useFormik({
  //     validationSchema:selectedItem == 0 ? Toast.show({
  //       type: "error",
  //       text2:  t("please select radio button"),
  //     }) : null,
  //     initialValues: initialValues && initialValues,
  //     onSubmit: async (data1: ICancelParams) => {
  //       let navData = {
  //         order_id: data?.orderData?.fld_order_id,
  //         reason_id: selectedItem,
  //         reason: data1?.reason,
  //       };
  //       if (selectedItem) {
  //         if (data && data.orderData) {
  //           if (
  //             data.orderData.payment_mode &&
  //             data.orderData.payment_mode == "COD"
  //           ) {
  //             Alert.alert(
  //               t("bk_confirm_cancel"),
  //               t("bk_cancel_sure"),
  //               [
  //                 {
  //                   text: t("no"),
  //                   style: "cancel",
  //                 },
  //                 {
  //                   text: t("yes"),
  //                   onPress: () => handleCancelAction(),
  //                 },
  //               ],
  //               { cancelable: true }
  //             );
  //           } else {
  //             navigation.navigate(NavigationScreens.Refund, {
  //               data: navData,
  //             });
  //           }
  //         }
  //       }
  //     },
  //   });

  const  handleSubmit = async() => {
    if (selectedItem == 0) {
      Toast.show({
        type: "error",
        text2: t("please select radio button"),
      })
    } else {
    let navData = {
      order_id: data?.orderData?.fld_order_id,
      reason_id: selectedItem,
      reason: reason,
    };
    if (selectedItem) {
      if (data && data.orderData) {
        if (
          data.orderData.payment_mode &&
          data.orderData.payment_mode == "COD"
        ) {
          Alert.alert(
            t("bk_confirm_cancel"),
            t("bk_cancel_sure"),
            [
              {
                text: t("no"),
                style: "cancel",
              },
              {
                text: t("yes"),
                onPress: () => handleCancelAction(),
              },
            ],
            { cancelable: true }
          );
        } else {
          navigation.navigate(NavigationScreens.Refund, {
            data: navData,
          });
        }
      }
    }
  }
  }

  const onPressItem = (item: any) => {
    setSelectedItem(item?.id);
  };

  const goBack = () => {
    navigation.goBack();
  };

  const _renderItem = (item: any) => {
    return (
      <CancelCard
        onPress={onPressItem}
        item={item}
        selectedItem={selectedItem}
      />
    );
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("co_cancel_order")}
        onPress={goBack}
      />
      <KeyboardAwareScrollView
        enableOnAndroid={true}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
        }
      >
        <View style={styles.tileProducts}>
          <TextView style={styles.title}>{t("co_reason_cancel")}</TextView>
        </View>

        <View style={styles.reasonView}>
        <View style={styles.spicifyView}>
            <TextView style={styles.spicifyText}>
              {t("cr_please_specify")}
            </TextView>
          </View>
          <View style={{marginVertical:10}}>
          <FloatingTextInput
            style={styles.textInput}
            inputStyle={styles.inputStyle}
            value={reason}
            keyboardType="default"
            placeholder={t("cr_type")}
            touched={reason}
            isRequired
            // error={errors.reason}
            onChangeText={(txt:any)=>setReason(txt)}
          />
          </View>
          <View style={styles.list}>
            <FlatList
              //contentContainerStyle={styles.list}
              data={cancelReasons && cancelReasons.data}
              renderItem={({ item }) => _renderItem(item)}
              showsHorizontalScrollIndicator={false}
              showsVerticalScrollIndicator={false}
            />
          </View>
         
        </View>
      </KeyboardAwareScrollView>
      <View style={styles.bottom}>
        <Button
          onPress={()=>handleSubmit()}
          style={styles.btn}
          titleStyle={styles.btnTxt}
          title={t("submit")}
        />
      </View>
      {cancelReasons && cancelReasons?.isLoading ? (
        <CommonLoader loading={true} />
      ) : null}
    </View>
  );
};

export default CancelOrder;
