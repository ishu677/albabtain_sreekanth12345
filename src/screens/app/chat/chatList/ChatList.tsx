import React, { FC, useEffect, useState, useRef, useContext } from "react";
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
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import AsyncStorage from "@react-native-async-storage/async-storage";
import MapView, { Callout, Marker } from "react-native-maps";
import { useDispatch, useSelector } from "react-redux";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import { CommonLoader, HeaderMain } from "../../../../components";
import { ChatListCard } from "../templates";
import styles from "./ChatList.styles";

type ChatListScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.ChatList
>;

const ChatList: FC = () => {
  const navigation = useNavigation<ChatListScreenNavigationType>();
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const mapRef = React.useRef<MapView>(null);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState<boolean>(false);
  const { userProfile } = useSelector((state: any) => state?.account);
  const [chatList, setChatList] = useState<any>([]);
  // console.log('userProfile?.data?.id',userProfile?.data?.id);
  

  const promoData = [
    {
      name: "Our Products & Services",
      image: Images.services,
      id: 1,
    },
    {
      name: "Branches",
      image: Images.branches,
      id: 2,
    },
    {
      name: "Rewarding System",
      image: Images.rewards,
      id: 3,
    },
    {
      name: "Our Products & Services",
      image: Images.services,
      id: 4,
    },
    {
      name: "Branches",
      image: Images.branches,
      id: 5,
    },
    {
      name: "Rewarding System",
      image: Images.rewards,
      id: 6,
    },
  ];
  useEffect(() => {
    fetchData();
  }, [isFocused]);

  const fetchData = async () => {
    var myHeaders = new Headers();
    myHeaders.append("authorization", "{{loginAccessToken}}");
    var requestOptions: any = {
      method: "GET",
      headers: myHeaders,
      redirect: "follow",
    };
    const url = `https://albabtainauto.com:4001/api/chat/user-list?user_id=${userProfile?.data?.id}`;
    setLoading(true);
    fetch(url, requestOptions)
      .then((response) => response.json())
      .then((result:any) => {
        console.log('result==>',result);
        
        setLoading(false);
        if (result && result.status && result.status === "Success") {
          setChatList(result?.data);
        }
      })
      .catch((error) => {
        setLoading(false);
      });
  };

  const goBack = () => {
    navigation.goBack();
  };

  const notificationAction = () => {
    navigation.navigate(NavigationScreens.Notifications);
  };
  const cartAction = () => {
    navigation.navigate(NavigationScreens.Cart);
  };

  const onPressItem = (data: any) => {
    if (data) {
      navigation.navigate(NavigationScreens.NewChat, {
        orderID: data?.order_id,
        serviceStationID: data?.to_user,
        fromUser: data?.from_user
      });
    }
  };

  const _renderItem = (item: any) => {
    return <ChatListCard onPressItem={onPressItem} item={item} />;
  };

  return (
    <View style={styles.container}>
      <HeaderMain
        leftIcon={Images.logo_dark}
        isCart={true}
        rightIcon2={Images.notification_icon}
        onPressRight1={cartAction}
        onPressRight2={notificationAction}
      />
      {chatList && chatList.length > 0 ? (
        <FlatList
          contentContainerStyle={styles.chatList}
          data={chatList}
          renderItem={({ item }) => _renderItem(item)}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyView}>
          <Text style={styles.emptyText}>{t("emptyChat")}</Text>
        </View>
      )}

      <CommonLoader loading={loading} />
    </View>
  );
};

export default ChatList;
