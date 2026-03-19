import React, { FC, useEffect, useState, useRef } from "react";
import { View, RefreshControl } from "react-native";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Toggle from "react-native-toggle-element";
import { useFormik } from "formik";
import { moderateScale, scale } from "react-native-size-matters";
import { useSelector } from "react-redux";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import {
  Header,
  TextView,
  DropdownPicker,
  FloatingTextInput,
  Button,
  CommonLoader,
} from "../../../../components";
import styles from "./ServiceFilter.styles";
import { useAppDispatch } from "../../../../store/dispatchHooks";
import {
  getRimSize,
  getTyreHeight,
  getTyreWidth,
} from "../../../../store/slices/commonSlice";

type ServiceFilterScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.ServiceFilter
>;

const ServiceFilter: FC = (props: any) => {
  const navigation = useNavigation<ServiceFilterScreenNavigationType>();
  const { t } = useTranslation();
  const data = props?.route?.params;
  const isFocused = useIsFocused();
  const dispatch = useAppDispatch();
  const { tyreWidth, tyreHeight, rimSize } = useSelector(
    (state: any) => state?.common
  );

  const [heightSel, setHeight] = useState<string>("");
  const [widthSel, setWidth] = useState<string>("");
  const [sizeSel, setSize] = useState<string>("");
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [toggleValue, setToggleValue] = useState<boolean>(true);

  const tabArray = [
    {
      id: 0,
      tabName: t("tsr_by_size"),
    },
    {
      id: 1,
      tabName: t("tsr_by_vehicle"),
    },
  ];

  let drpData = [
    { label: t("1"), value: "1" },
    { label: t("2"), value: "2" },
    { label: t("3"), value: "3" },
    { label: t("4"), value: "4" },
    { label: t("5"), value: "5" },
    { label: t("6"), value: "6" },
    { label: t("7"), value: "7" },
  ];
  interface ISearchParams {
    address: string;
    height: string;
    width: string;
    size: string;
  }

  const initialValues = {
    address: "",
    height: heightSel,
    width: widthSel,
    size: sizeSel,
  };

  useEffect(() => {
    let lang = "en";
    if (tyreWidth && tyreWidth.data && tyreHeight.data.length > 0) {
    } else {
      dispatch(getTyreWidth(lang));
    }
    if (tyreHeight && tyreHeight.data && tyreHeight.data.length > 0) {
    } else {
      dispatch(getTyreHeight(lang));
    }
    if (rimSize && rimSize.data && rimSize.data.length > 0) {
    } else {
      dispatch(getRimSize(lang));
    }
  }, [isFocused]);

  useEffect(() => {
    if (
      tyreWidth &&
      !tyreWidth.isLoading &&
      tyreHeight &&
      !tyreHeight.isLoading &&
      rimSize &&
      !rimSize.isLoading
    ) {
      setRefreshing(false);
    }
  }, [tyreWidth?.isLoading, tyreHeight?.isLoading, rimSize?.isLoading]);

  const fetchData = () => {
    setRefreshing(true);
    let lang = "en";
    dispatch(getTyreWidth(lang));
    dispatch(getTyreHeight(lang));
    dispatch(getRimSize(lang));
  };

  const goBack = () => {
    navigation.goBack();
  };

  const onPressItem = (item: any) => {
    if (item?.name) {
      // navigation.navigate(NavigationScreens.ServiceSearch, {
      //   serviceData: data?.serviceData,
      // });
    }
  };

  const onChangeHeight = (value: any) => {
    setHeight(value);
  };
  const onChangeWidth = (value: any) => {
    setWidth(value);
  };
  const onChangeSize = (value: any) => {
    setSize(value);
  };

  const { values, errors, touched, setFieldValue, handleSubmit, handleChange } =
    useFormik({
      // validationSchema:ValidationSchema,
      initialValues: initialValues && initialValues,
      onSubmit: async (data1: ISearchParams) => {
        var formData = {
          address: data1?.address,
        };
        navigation.navigate(NavigationScreens.ServiceSearch, {
          serviceData: data?.serviceData,
        });
      },
    });

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("sf_filter")}
        onPress={goBack}
      />
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
        }
      >
        <View style={styles.tileHeading}></View>
        <DropdownPicker
          itemsData={
            tyreWidth &&
            tyreWidth.data &&
            tyreWidth.data.map((data: any) => {
              var item = {
                label: data,
                value: data,
              };
              return item;
            })
          }
          placeholder={t("tsr_width")}
          onChangeValue={onChangeWidth}
          defaultValue={widthSel}
          dropdownStyle={styles.dropdown}
          zIndex={3000}
          zIndexInverse={2000}
          dropDownContainerStyle={styles.dropDownContainerStyle}
        />
        <DropdownPicker
          itemsData={
            tyreHeight &&
            tyreHeight.data &&
            tyreHeight.data.map((data: any) => {
              var item = {
                label: data,
                value: data,
              };
              return item;
            })
          }
          placeholder={t("tsr_height")}
          onChangeValue={onChangeHeight}
          defaultValue={heightSel}
          dropdownStyle={styles.dropdown}
          zIndex={2000}
          zIndexInverse={2000}
          dropDownContainerStyle={styles.dropDownContainerStyle}
        />
        <DropdownPicker
          itemsData={
            rimSize &&
            rimSize.data &&
            rimSize.data.map((data: any) => {
              var item = {
                label: data,
                value: data,
              };
              return item;
            })
          }
          placeholder={t("sf_rim_size")}
          onChangeValue={onChangeSize}
          defaultValue={sizeSel}
          dropdownStyle={styles.dropdown}
          zIndex={1000}
          zIndexInverse={3000}
          dropDownContainerStyle={styles.dropDownContainerStyle}
        />

        <FloatingTextInput
          style={styles.textInput}
          value={values?.address}
          keyboardType="default"
          placeholder={t("tsr_location")}
          touched={touched.address}
          isRequired
          error={errors.address}
          onChangeText={handleChange("address")}
        />
        <View style={styles.fittingTile}>
          <TextView style={styles.fittingText}>
            {t("tsr_tyre_with_fitting")}
          </TextView>
          <Toggle
            value={toggleValue}
            onPress={(newState: any) => setToggleValue(newState)}
            thumbButton={styles.thumButton}
            // thumbStyle={{
            //   backgroundColor: Colors.white,
            //   borderColor: Colors.black,
            //   borderWidth: 1,
            // }}
            // trackBar={{
            //   width: moderateScale(51),
            //   height: moderateScale(28),
            //   radius: scale(25),
            //   borderWidth: 1,
            //   activeBackgroundColor: Colors.black,
            //   inActiveBackgroundColor: Colors.white,
            // }}

            thumbStyle={{
              backgroundColor:
                toggleValue == true ? Colors.white : Colors.black,
              borderColor: toggleValue == true ? Colors.black : Colors.white,
              borderWidth: 1,
            }}
            trackBar={{
              width: moderateScale(51),
              height: moderateScale(28),
              radius: scale(25),
              borderWidth: 1,
              // borderInActiveColor: Colors.black,
              activeBackgroundColor: Colors.black,
              inActiveBackgroundColor: Colors.white,
            }}
          />
        </View>
      </KeyboardAwareScrollView>
      <View style={styles.bottom}>
        <Button
          onPress={handleSubmit}
          style={styles.btn}
          titleStyle={styles.btnTxt}
          title={t("apply")}
        />
      </View>
      {(tyreWidth && tyreWidth.isLoading) ||
      (tyreHeight && tyreHeight.isLoading) ||
      (rimSize && rimSize.isLoading) ? (
        <CommonLoader loading={true} />
      ) : null}
    </View>
  );
};

export default ServiceFilter;
