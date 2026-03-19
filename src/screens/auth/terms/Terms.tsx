import React, { FC, useState, useEffect } from "react";
import { View, Image, ScrollView, Text, FlatList } from "react-native";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import Toast from "react-native-toast-message";
import { WebView } from "react-native-webview";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppStackProps } from "../../../@types";
import { CommonLoader, Header, TextView } from "../../../components";
import Styles from "../../app/myAccount/term/Term.styles";
import { Colors } from "../../../constants";
import { useAppDispatch } from "../../../store/dispatchHooks";
import { getPageData } from "../../../services/appServices";
import { Fonts, Images } from "../../../constants";
import { NavigationScreens } from "../../../navigations/NavigationScreens";
import styles from "./Terms.styles";

type TermScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Term
>;

const Terms: FC = (props: any) => {
  const { t } = useTranslation();
  const navigation = useNavigation<TermScreenNavigationType>();
  const isFocused = useIsFocused();
  const dispatch = useAppDispatch();
  const { pageData } = useSelector((state: any) => state?.common);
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
      page_name: "term_and_conditions",
    };
    setLoading(true);
    getPageData(reqData).then((response: any) => {
      setLoading(false);
      setRefreshing(false);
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
        title={t("tc_term_condition")}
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
        style={Styles.webView}
        javaScriptEnabled={true}
      />
      <CommonLoader loading={loading} />
    </View>
  );
};

export default Terms;
