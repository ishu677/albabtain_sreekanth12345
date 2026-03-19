import React, { FC, useEffect, useState, useRef } from "react";
import { View, FlatList, ScrollView } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import MapView, { Callout, Marker } from "react-native-maps";
import { useDispatch, useSelector } from "react-redux";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Toast from "react-native-toast-message";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import { Header, TextView, Button, CommonLoader } from "../../../../components";
import {
  BrandCard,
  BrandOffer,
  ConnectCard,
  ServiceTypeCard,
} from "../templates";
import styles from "./ServiceType.styles";
import { useAppDispatch } from "../../../../store/dispatchHooks";
import { getCategoryBrands } from "../../../../services/appServices";

type ServiceTypeScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.ServiceType
>;

const ServiceType: FC = (props: any) => {
  const navigation = useNavigation<ServiceTypeScreenNavigationType>();
  const { t } = useTranslation();
  const data = props?.route?.params;
  console.log("data-----", data);
  const isFocused = useIsFocused();
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const mapRef = React.useRef<MapView>(null);
  const [location, setLocation] = useState(null);
  const [selectedItems, setSelectedItems] = useState<any>([]);
  const [brands, setBrands] = useState<any>([]);

  useEffect(() => {
    getBrands();
  }, [isFocused]);

  const getBrands = async () => {
    let reqData = {
      lang: "en",
      cat_id: data?.serviceType?.id,
    };
    setLoading(true);
    getCategoryBrands(reqData).then((response: any) => {
      // debugger;
      setLoading(false);
      setRefreshing(false);
      if (response.status === true) {
        setBrands(response?.data);
      } else {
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
  const handleSubmit = () => {
    let resultString =selectedItems &&selectedItems.map((item: any) => `brand${item}`).join(",");
    if (data?.serviceType?.id == 2) {
      navigation.navigate(NavigationScreens.TyreSearch, {
        serviceData: { data: data?.serviceType, brands: resultString },
      });
    } else {
      navigation.navigate(NavigationScreens.ServiceSearch, {
        serviceData: { data: data?.serviceType, brands: resultString },
        filterData: {},
      });
    }
  };

  const handleAllBrandClick=()=>{
    if (data?.serviceType?.id == 2) {
      navigation.navigate(NavigationScreens.TyreSearch, {
        serviceData: { data: data?.serviceType, brands: "" },
      });
    } else {
      navigation.navigate(NavigationScreens.ServiceSearch, {
        serviceData: { data: data?.serviceType, brands: "" },
        filterData: {},
      });
    }
  }

  const onPressItem = (item: any) => {    
    if (selectedItems.includes(item?.id)) {
      setSelectedItems((prevSelectedItems: any) =>
        prevSelectedItems.filter((id: any) => id !== item?.id)
      );
    } else {
      setSelectedItems((prevSelectedItems: any) => [
        ...prevSelectedItems,
        item?.id,
      ]);
    }
  };

  const onCartAction = () => {
    navigation.navigate(NavigationScreens.Cart);
  };

  const callAction = () => {};
  const smsAction = () => {};
  const chatAction = () => {};
  const fbAction = () => {};
  const instaAction = () => {};
  const youtubeAction = () => {};
  const threadAction = () => {};
  const tiktokAction = () => {};
  const twitterAction = () => {};

  const onOfferAction = () => {};

  const _renderItem = (item: any) => {
    return (
      <ServiceTypeCard
        onPressItem={onPressItem}
        item={item}
        selectedItems={selectedItems}
      />
    );
  };
  //response?.data?.[0]?.catetory_banner
  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={data?.serviceType?.value}
        onPress={goBack}
        onPressRight={onCartAction}
        isCart={true}
      />
      <BrandOffer
        onPress={onOfferAction}
        bannerImage={brands[0]?.catetory_banner}
      />

      <BrandCard
        brandName={data?.serviceType?.name}
        brandImage={data?.serviceType?.logo}
        onPress={handleAllBrandClick}
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.listView}>
          {brands && brands.length > 0 ? (
            <FlatList
              contentContainerStyle={styles.serviceList}
              numColumns={2}
              data={brands}
              keyExtractor={(item: any) => item.id}
              renderItem={({ item }) => _renderItem(item)}
              showsHorizontalScrollIndicator={false}
              showsVerticalScrollIndicator={false}
            />
          ) : null}
        </View>
        {!loading && brands && brands.length > 8 && (
          <ConnectCard
            callAction={callAction}
            smsAction={smsAction}
            chatAction={chatAction}
            fbAction={fbAction}
            instaAction={instaAction}
            youtubeAction={youtubeAction}
            threadAction={threadAction}
            tiktokAction={tiktokAction}
            twitterAction={twitterAction}
          />
        )}
      </ScrollView>
      {selectedItems && selectedItems.length > 0 ? (
        <View style={styles.bottom}>
          <Button
            onPress={handleSubmit}
            style={styles.btn}
            titleStyle={styles.btnTxt}
            title={t("next")}
          />
        </View>
      ) : null}
      {!loading && brands && brands.length < 8 && (
        <ConnectCard
          callAction={callAction}
          smsAction={smsAction}
          chatAction={chatAction}
          fbAction={fbAction}
          instaAction={instaAction}
          youtubeAction={youtubeAction}
          threadAction={threadAction}
          tiktokAction={tiktokAction}
          twitterAction={twitterAction}
        />
      )}
      {/* <CommonLoader loading={loading} /> */}
    </View>
  );
};

export default ServiceType;
