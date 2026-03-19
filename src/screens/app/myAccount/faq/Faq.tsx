import React, { FC, useState, useEffect } from "react";
import { View, Image, ScrollView, Text, FlatList, Switch, I18nManager } from "react-native";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";
import { AppStackProps } from "../../../../@types";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import {
  Button,
  Header,
  TextView,
  TouchableOpacity,
  TabView,
} from "../../../../components";
import { Images } from "../../../../constants";
import styles from "./Faq.styles";
import { Colors } from "../../../../constants";
import {
  faqSearchUpdateApi,
  getFaq,
  getFaqCategory,
} from "../../../../services/appServices";
import { number } from "yup";
import { FaqCard, FaqHeadingCard } from "../templates";

type FaqScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Faq
>;

const Faq: FC = (props: any) => {
  const { t } = useTranslation();

  const data = props?.route?.params;
  const navigation = useNavigation<FaqScreenNavigationType>();
  const isFocused = useIsFocused();
  const [collapsed, setCollapsed] = React.useState<boolean>(false);
  const [selectedIndex, setSelectedIndex] = useState<any>(0);
  const [catItemIndex, setCatItemIndex] = useState<any>(0);

  const [selectedTab, setSelectedTab] = useState<string>("Tires");
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [faqCategoryData, setFaqCategoryData] = useState<any>([
    { "name": I18nManager.isRTL === true ? "الإطارات" : "Tires", "url": "Tires" },
    { "name": I18nManager.isRTL === true ? "البطاريات" : "Batteries", "url": "Batteries" },
    { "name": I18nManager.isRTL === true ? "أخرى" : "Other", "url": "Services" },
    { "name": I18nManager.isRTL === true ? "الفرامل" : "Brakes", "url": "Brakes" }
  ]);
  const [faqData, setFaqData] = useState<any>([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    getCategories();
  }, [isFocused]);

  useEffect(() => {
    if (faqCategoryData && faqCategoryData.length > 0) {
      fetchFaq();
    } else {
      setLoading(false);
      setRefreshing(false);
    }
  }, [faqCategoryData, selectedIndex]);

  const faqUpdate = async (id: any) => {
    const lang = await AsyncStorage.getItem("@Language");
    const reqData = {
      id: id,
    };
    faqSearchUpdateApi(reqData, lang).then((response: any) => {
      if (response.status === true) {
      } else {
      }
    });
  };

  const fetchFaq = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    const reqData = {
      lang: lang,
      category: selectedTab,
    };
    setLoading(true);

    getFaq(reqData).then((response: any) => {
      if (response.status === true) {
        setFaqData(response?.data);
      } else {
        setLoading(false);
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.data?.msg,
        });
      }
    });
  };

  const getCategories = async () => {
    const lang = await AsyncStorage.getItem("@Language");
 
    
    setLoading(true);
    getFaqCategory(lang).then((response: any) => {
      console.log('response==>',response.data);
      if (response.status === true) {
        // setSelectedTab(response?.data[0].name);
        // setFaqCategoryData(response?.data);
      } else {
        setLoading(false);
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.data?.msg,
        });
      }
    });
  };

  const goBack = () => {
    navigation.goBack();
  };

  const setSections = (item: any, index: any) => {
    if (!collapsed) {
      faqUpdate(item?.fld_faq_id);
    }
    setCatItemIndex(index);
    setCollapsed(!collapsed);
  };

  const onTabPress = (item: any, index: any) => {
    setSelectedIndex(index);
    setSelectedTab(item?.url);
  };

  const _renderItem = (item: any, index: any) => {
    return (
      <FaqCard
        onPressItem={() => setSections(item, index)}
        item={item}
        collapsed
        selectedItem={collapsed}
        index={index}
        catItemIndex={catItemIndex}
      />
    );
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("lg_faq")}
        onPress={goBack}
      />
      <FaqHeadingCard />
      <TabView
        containerStyle={styles.tabContainer}
        tabArray={faqCategoryData}
        style={styles.tabView}
        onPressTab={(item: any, index: any) => onTabPress(item, index)}
        selectedColor={Colors.white}
        unselectedColor={Colors.white}
        selectedBackgroundColor={Colors.textColor3}
        unselectedBackgroundColor={Colors.backgroundColor7}
        textStyle={styles.tabTextStyle}
        isScroll={true}
      />
      <FlatList
        contentContainerStyle={styles.list}
        data={faqData}
        renderItem={({ item, index }) => _renderItem(item, index)}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default Faq;
