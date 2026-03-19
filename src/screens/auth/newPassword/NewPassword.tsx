import React, { FC, useState, useEffect } from "react";
import { View, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useFormik } from "formik";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AuthStackProps } from "../../../@types";
import { Images } from "../../../constants";
import { NavigationScreens } from "../../../navigations/NavigationScreens";
import { ChangePasswordValidationSchema } from "../../../helpers/validations";
import {
  Button,
  FloatingTextInput,
  Header,
  TextView,
  CommonLoader,
} from "../../../components";
import styles from "./NewPassword.styles";
import { resetPasswordApi } from "../../../services/authServices";
import { decryptBody } from "../../../helpers/AncryptDecrpt";
import { encrypt_decryptKey } from "../../../services/apiConstant";

type NewPasswordScreenNavigationType = NativeStackNavigationProp<
  AuthStackProps,
  NavigationScreens.NewPassword
>;

interface INewPasswordParams {
  password: string;
  confirmPassword: string;
}

const NewPassword: FC = (props: any) => {
  const { t } = useTranslation();
  const data = props?.route?.params;
  console.log('data==>',data);
  
  const [isSecure, setIsSecure] = useState<boolean>(true);
  const [isSecureConfirm, setIsSecureConfirm] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);

  const navigation = useNavigation<NewPasswordScreenNavigationType>();

  const { values, errors, touched, handleSubmit, handleChange } = useFormik({
    validationSchema: ChangePasswordValidationSchema,
    initialValues: {
      password: "",
      confirmPassword: "",
    },
    onSubmit: async (formData: INewPasswordParams) => {
      if (formData && formData?.confirmPassword && formData?.password) {
        try {
          const lang = await AsyncStorage.getItem("@Language");
          let userData = {
            lang: lang,
            new_password: formData.password,
            confirm_password: formData.confirmPassword,
          };
          console.log('userData--->>', userData)
          setLoading(true);
          resetPasswordApi(userData, data?.token).then((response) => {
            console.log('response==>',response);
            
            setLoading(false);
            if (response.status === true) {

              let data = {
                title: t("ps_password_changed"),
                subTitle: t("ps_your_password_changed"),
              };
              navigation.navigate(NavigationScreens.PasswordSuccess, {
                data: data,
              });
            } else {
              Toast.show({
                type: "error",
                // text1: t("error"),
                text2: response?.msg,
              });
            }
          });
        } catch (err: any) {
          Toast.show({
            type: "error",
            // text1: t("error"),
            text2: err.response?.data?.message,
          });
        } finally {
        }
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: t("something_went_wrong"),
        });
      }
    },
  });

  const goBack = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("nwp_password")}
        onPress={goBack}
      />
      <View style={styles.titleView}>
        <TextView style={styles.title}>{t("nwp_create_new")}</TextView>
        <TextView style={styles.subTitle}>{t("nwp_description")}</TextView>
      </View>
      <View style={styles.mainView}>
        <FloatingTextInput
          style={styles.textInput}
          placeholder={t("nwp_password_req")}
          value={values.password}
          keyboardType="default"
          error={errors.password}
          onChangeText={handleChange("password")}
          isSecure={isSecure}
          onSecureTextPress={() => setIsSecure(!isSecure)}
          touched={touched.password}
          leftIcon={Images.password_icon}
        />
        <FloatingTextInput
          style={styles.textInput}
          placeholder={t("nwp_confirm_password_req")}
          value={values.confirmPassword}
          keyboardType="default"
          error={errors.confirmPassword}
          onChangeText={handleChange("confirmPassword")}
          isSecure={isSecureConfirm}
          onSecureTextPress={() => setIsSecureConfirm(!isSecureConfirm)}
          touched={touched.password}
          leftIcon={Images.password_icon}
        />
      </View>
      <View style={styles.bottom}>
        <Button
          onPress={() => {
            handleSubmit();
          }}
          style={styles.btn}
          titleStyle={styles.btnTxt}
          title={t("nwp_change_password")}
          isLoading={loading}
        />
      </View>
    </View>
  );
};

export default NewPassword;
