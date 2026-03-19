import React, { FC, useState, useEffect } from "react";
import {
  View,
  Image,
  ScrollView,
  Text,
  FlatList,
  RefreshControl,
} from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { WebView } from "react-native-webview";
import { AppStackProps } from "../../../../@types";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import {
  Button,
  Header,
  TextView,
  TouchableOpacity,
  TabView,
  CommonLoader,
} from "../../../../components";
import { Fonts, Images } from "../../../../constants";
import styles from "./PrivacyPolicy.styles";
import { Colors } from "../../../../constants";
import { useAppDispatch } from "../../../../store/dispatchHooks";
import { getPageData } from "../../../../services/appServices";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../../constants/Dimentions";
import { moderateScale } from "react-native-size-matters";
type PrivacyPolicyScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.PrivacyPolicy
>;

const PrivacyPolicy: FC = (props: any) => {
  const { t } = useTranslation();
  const navigation = useNavigation<PrivacyPolicyScreenNavigationType>();
  const isFocused = useIsFocused();
  const dispatch = useAppDispatch();
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [privacyData, setPrivacyData] = useState<any>();
  const [fontSize, setFontSize] = useState(48); // Initial font size

  useEffect(() => {
    getPageInfo();
  }, [isFocused]);

  const getPageInfo = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    let reqData = {
      lang: lang,
      page_name: "privacy_policy",
    };
    setLoading(true);
    getPageData(reqData).then((response: any) => {
      setLoading(false);
      setRefreshing(false);

      console.log(JSON.stringify(response), "this is data122");
      if (response.status === true) {
        setPrivacyData(response?.data);
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.data?.msg,
        });
      }
    });
  };

  const fetchData = () => {
    setRefreshing(true);
    getPageInfo();
  };

  const goBack = () => {
    navigation.goBack();
  };

  // JavaScript code to change the font size of p dynamically
  const htmlContent = `
    <html>
      <body style="background-color: #BDBDBD;">
      '${privacyData && privacyData.page_description}'
      </body>
      <script>
      function adjustFontSize(selector, newSize) {
        var elements = document.querySelectorAll(selector);
        elements.forEach(function(element) {
          element.style.fontSize = newSize + 'px';
         
        });
      }
      adjustFontSize('h4', ${fontSize});
      adjustFontSize('p', ${fontSize});
      // document.body.style.fontFamily = '${Fonts.HelveticaNeueLTArabic_Bold}';
    </script>
    </html>
  `;

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("pp_privacy_policy")}
        onPress={goBack}
      />
      <View style={styles.titleView}>
        <View style={styles.tileTile}>
          <TextView style={styles.titleText}>
            {privacyData && privacyData.page_title}
          </TextView>
        </View>
      </View>

      <WebView
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        source={{ html: htmlContent }}
        style={styles.webView}
        javaScriptEnabled={true}
      />
      <CommonLoader loading={loading} />
    </View>
  );
};

export default PrivacyPolicy;
