import React, { FC, useEffect, useState, useRef } from "react";
import {
  View,
  Dimensions,
  Platform,
  Text,
  PermissionsAndroid,
  TouchableOpacity,
  Image,
  FlatList,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import MapView, { Callout, Marker } from "react-native-maps";
import { request, PERMISSIONS } from "react-native-permissions";
import { DrawerActions, CommonActions } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import { Header, CommonLoader } from "../../../../components";
import { PromotionCard } from "../templates";
import styles from "./Promotions.styles";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  getPromoDataApi
} from "../../../../services/appServices";
import Toast from "react-native-toast-message";
type PromotionsScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Promotions
>;

const Promotions: FC = () => {
  const navigation = useNavigation<PromotionsScreenNavigationType>();
  const { t } = useTranslation();
  const mapRef = React.useRef<MapView>(null);
  const [location, setLocation] = useState(null);
  const [currentLang, setCurrentLang] = useState<any>("");
  const promoData = [
    {
      name: "Our Products & Promotions",
      image: currentLang == "en" ? Images.pr2 : Images.pr1,
      id: 1,
    },
    {
      name: "Branches",
      image: currentLang == "en" ? Images.pr3 : Images.pr4,
      id: 2,
    },
    // {
    //   name: "Rewarding System",
    //   image: Images.pr3,
    //   id: 3,
    // },
    {
      name: "Our Products & Promotions",
      image: currentLang == "en" ? Images.pr5 : Images.pr6,
      id: 4,
    },
    // {
    //   name: "Branches",
    //   image: Images.pr5,
    //   id: 5,
    // },
    // {
    //   name: "Rewarding System",
    //   image: Images.pr6,
    //   id: 6,
    // },
    // {
    //   name: "Special Offer",
    //   image: Images.pr7,
    //   id: 7,
    // },
  ];
  const[dataSource, setDataSource] = useState([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(async () => {
    var lang = await AsyncStorage.getItem("@Language");
    setCurrentLang(lang);
    getData();
    let focusListener = navigation.addListener("focus", async () => {});
    return focusListener;
  }, [navigation]);


  const goBack = () => {
    navigation.goBack();
  };

  const getData = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    let reqData = {
      lang: lang
    };
    setLoading(true);
    getPromoDataApi(reqData).then((response: any) => {
console.log('response===>',response.data);

      setLoading(false);
      if (response.status === true) {
        setDataSource(response?.data);
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.msg,
        });
      }
    });
  };

  const onPressItem = (item:any) => {
    navigation.navigate(NavigationScreens.ServiceType, {
      serviceType: item,
    });
  };

  const _renderItem = (item: any) => {
    return <PromotionCard onPressCategoryItem={()=>onPressItem(item)} item={item} />;
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("prm_promotions")}
        onPress={goBack}
      />
      <FlatList
        contentContainerStyle={styles.promotionList}
        data={dataSource}
        renderItem={({ item }) => _renderItem(item)}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
      />
       <CommonLoader loading={loading} />
    </View>
  );
};

export default Promotions;
