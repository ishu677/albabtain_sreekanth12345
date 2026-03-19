import React, { FC, useState, useEffect } from "react";
import {
  View,
  Image,
  Alert,
  StyleSheet,
  Text,
  Linking,
  TouchableOpacity,
  Platform,
} from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import Share from "react-native-share";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Clipboard from "@react-native-clipboard/clipboard";
import Toast from "react-native-toast-message";
import { AppStackProps } from "../../../../@types";
import { Colors, Fonts, Images } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import {
  TextView,
  // TouchableOpacity,
  Header,
} from "../../../../components";
// import styles from "./Refer.styles";
import { getUserProfile } from "../../../../store/slices/accountSlice";
import { useAppDispatch } from "../../../../store/dispatchHooks";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
// import Share from "react-native-share";
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from "../../../../constants/Dimentions";

type ReferScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Refer
>;

const ReferAFriend: FC = (props: any) => {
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

  const textToShare = userProfile?.data?.referal_code;
  const shareMessage =
    Platform.OS == "ios"
      ? `Referral Code: ${textToShare}, \nApp Download url: https://apps.apple.com/us/app/albabtain-auto/id6498888410`
      : `Referral Code: ${textToShare}, \nApp Download url: https://play.google.com/store/apps/details?id=com.albabtainapp&pli=1`;

  const shareOptions = {
    message: shareMessage,
    title: `com.albabtainapp`,
    failOnCancel: false,
  };

  const openWhatsApp = () => {
    const url = `whatsapp://send?text=${shareMessage}`;
    Linking.canOpenURL(url)
      .then((supported) => {
        console.log(supported);
        Linking.openURL(url);
        // if (!supported) {
        //   Alert.alert("Error", "WhatsApp is not installed on this device");
        // } else {
        //   return Linking.openURL(url);
        // }
      })
      .catch((err) => console.error("An error occurred", err));
  };

  const sendSMS = () => {
    const url = `sms:?body=${encodeURIComponent(shareMessage)}`;
    Linking.canOpenURL(url)
      .then((supported) => {
        Linking.openURL(url);
      })
      .catch((err) => console.error("An error occurred", err));
  };

  const shareLink = async () => {
    console.log(shareMessage, Share.Social.MESSENGER, "shareMessage1245");

    const shareOptions = {
      title: "text",
      message: shareMessage,
      // url: shareMessage,
      social: Share.Social.MESSENGER,
      intent: "send",
      // FacebookStoriesShareSingleOptions:"",
      // appId: "881999450426784",
    };
    Share.open(shareOptions);
    try {
      const result = await Share.open(shareOptions);
      console.log("Share result:", result);
      Alert.alert("Success", "Link shared successfully!");
    } catch (error) {
      // console.error("Error sharing link:", error);
      // Alert.alert("Error", "Failed to share the link");
    }
  };

  const openMessenger = () => {
    const url = `https://www.messenger.com/t?message=${shareMessage}`;
    Linking.canOpenURL(url)
      .then((supported) => {
        Linking.openURL(url);
      })
      .catch((err) => console.error("An error occurred", err));
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("ref_refer_earn")}
        onPress={goBack}
        rightIcon={Images.wallet11}
      />
      <View style={{ paddingHorizontal: 20 }}>
        <View
          style={{
            marginTop: 20,
            backgroundColor: Colors.white,
            borderRadius: 10,
            padding: 10,
            width: "100%",
          }}
        >
          <View style={[styles.inviteView, { marginTop: 0 }]}>
            <TextView style={styles.inviteText}>
              {userProfile?.data?.referal_code}
            </TextView>
            <TouchableOpacity onPress={copyToClipboard}>
              <Text>Copy</Text>
            </TouchableOpacity>
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 20,
            }}
          >
            <TouchableOpacity onPress={openWhatsApp}>
              <Image
                style={{ height: 40, width: 40 }}
                source={Images.whatsApp}
                resizeMode="contain"
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={sendSMS}>
              <Image
                style={{ height: 40, width: 40 }}
                source={Images.sms}
                resizeMode="contain"
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={openMessenger}>
              <Image
                style={{ height: 40, width: 40 }}
                source={Images.messager}
                resizeMode="contain"
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={copyToClipboard}>
              <Image
                style={{ height: 40, width: 40 }}
                source={Images.link}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Text style={styles.platformText}>WhatsApp</Text>
            <Text style={styles.platformText}>SMS</Text>
            <Text style={styles.platformText}>Messenger</Text>
            <Text style={styles.platformText}>Link</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5FCFF",
  },
  platformText: {
    fontSize: 13,
    fontWeight: "500",
    fontFamily: Fonts.Montserrat_SemiBold,
    color: "#707070",
  },
  titleView: {
    flex: 1,
    width: widthPercentageToDP(90),
    alignItems: "center",
    marginTop: moderateScale(34),
  },
  title: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(16),
    color: Colors.textColor4,
    textAlign: "center",
  },
  inviteView: {
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    width: "100%",
    height: heightPercentageToDP(6.5),
    backgroundColor: "#E2E2E2",
    borderRadius: scale(10),
    paddingHorizontal: moderateScale(20),
  },
  inviteText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(20),
    fontWeight: "500",
    color: Colors.textColor4,
    textAlign: "center",
    lineHeight: moderateScale(29),
  },
  copy: {
    height: moderateScale(24),
    width: moderateScale(24),
  },
  success: {
    height: heightPercentageToDP(20),
    width: widthPercentageToDP(70),
    resizeMode: "contain",
    marginBottom: moderateScale(20),
  },
  bottom: {
    position: "absolute",
    bottom: moderateScale(50),
    marginHorizontal: moderateScale(20),
  },
  btn: {
    width: widthPercentageToDP(90),
    alignSelf: "center",
    backgroundColor: Colors.primaryColor,
    borderColor: Colors.borderLight,
    borderRadius: moderateScale(20),
    marginTop: moderateScale(22),
  },
  btnTxt: {
    color: Colors.white,
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(18),
    textAlign: "center",
    fontWeight: "500",
  },
});

export default ReferAFriend;
