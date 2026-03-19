import React, { FC, useState, useEffect } from "react";
import { View, Image, ImageBackground, ScrollView } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Share from "react-native-share";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Clipboard from "@react-native-clipboard/clipboard";
import Toast from "react-native-toast-message";
import { AppStackProps } from "../../../../@types";
import { Images } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import {
  TextView,
  TouchableOpacity,
  Header,
  Button,
} from "../../../../components";
import styles from "./Refer.styles";
import { getUserProfile } from "../../../../store/slices/accountSlice";
import { useAppDispatch } from "../../../../store/dispatchHooks";

type ReferScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Refer
>;

const Refer: FC = (props: any) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const isFocused = useIsFocused();

  const { userProfile } = useSelector((state: any) => state?.account);
  const navigation = useNavigation<ReferScreenNavigationType>();
  const [copiedText, setCopiedText] = useState("");

  const copyToClipboard = () => {
    const textToCopy = userProfile?.data?.referal_code;
    Clipboard.setString(textToCopy);
    Toast.show({
      type: "success",
      // text1: t("success"),
      text2: t("ref_copied"),
    });
  };

  const fetchCopiedText = async () => {
    const text = await Clipboard.getString();
    setCopiedText(text);
  };
  useEffect(() => {
    let token = "";
    dispatch(getUserProfile(token));
  }, [isFocused]);

  const goBack = () => {
    navigation.goBack();
  };

  const handleSubmit = async () => {
    const textToShare = userProfile?.data?.referal_code;
    try {
      const shareOptions = {
        message: `Referral Code: ${textToShare}, 
        \nApp Download url: https://play.google.com/store/apps/details?id=com.albabtainapp&pli=1`,
        title: `com.albabtainapp`,
        failOnCancel: false,
        // url: "https://play.google.com/store/apps/details?id=com.albabtainapp&pli=1",
        //urls: [uri],
      };
      const ShareResponse = await Share.open(shareOptions);
    } catch (error) {}
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("ref_refer_earn")}
        onPress={goBack}
      />

      <ImageBackground
        style={styles.bg}
        source={Images.success_bg}
        resizeMode="contain"
      >
        <Image
          source={Images.refer}
          style={styles.success}
          resizeMode="contain"
        />
      </ImageBackground>
      <View style={styles.inviteView}>
        <TextView style={styles.inviteText}>
          {userProfile?.data?.referal_code}
        </TextView>
        <TouchableOpacity onPress={copyToClipboard}>
          <Image
            source={Images.copy_c}
            style={styles.copy}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
      <View style={styles.titleView}>
        <TextView style={styles.title}>
          {/* {t("ref_invite") + " KWD 00.10 " + t("ref_per_reg")} */}
          {`${t("ref_invite")} KWD ${
            userProfile && userProfile.data && userProfile.data.referal_amount
              ? parseFloat(userProfile.data.referal_amount).toFixed(3)
              : 0.0
          } ${t("ref_per_reg")}`}
        </TextView>
      </View>

      <View style={styles.bottom}>
        <Button
          onPress={handleSubmit}
          style={styles.btn}
          titleStyle={styles.btnTxt}
          title={t("invite")}
        />
      </View>
    </View>
  );
};

export default Refer;
