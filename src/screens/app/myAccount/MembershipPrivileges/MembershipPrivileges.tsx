import React, { FC, useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSelector } from "react-redux";

import { AppStackProps } from "../../../../@types";
import { Images, Colors } from "../../../../constants";
import { Header } from "../../../../components";
import { MembershipData } from "../../../../services/appServices";

type MyWalletScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  any
>;

const MembershipPrivileges: FC = () => {
  const navigation = useNavigation<MyWalletScreenNavigationType>();
  const { t } = useTranslation();
  const { userProfile } = useSelector((state: any) => state?.account);

  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<any[]>([]);
  const [language, setLanguage] = useState("en");

  const membershipDiscount = async () => {
    try {
      const lang = (await AsyncStorage.getItem("@Language")) || "ar";
      setLanguage(lang);

      const reqData = { lang };

      setLoading(true);
      const response: any = await MembershipData(reqData);

      if (response?.data) {
        setData(response.data);
      }
    } catch (error) {
      console.log("Membership Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => {
    navigation.goBack();
  };

  useEffect(() => {
    membershipDiscount();
  }, []);

  const renderSubItem = (subItem: any, item: any, index: number) => (
    <View
      key={index}
      style={{
        width: "48%",
        marginBottom: 15,
      }}
    >
      <TouchableOpacity
        onPress={() => {
          navigation.navigate("MembershipPrivilegesDeatils", {
            item: subItem,
            HeaderData: item.name,
          });
        }}
        style={{
          height: 100,
          backgroundColor: Colors.white,
          borderRadius: 10,
          overflow: "hidden",
        }}
      >
        <Image
          style={{ height: "100%", width: "100%" }}
          source={{ uri: subItem.logo }}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <Text style={{ marginTop: 5 }}>
        {language === "en"
          ? subItem?.name
          : subItem?.name_ar ?? "-"}
      </Text>
    </View>
  );

  const renderItem = ({ item }: any) => (
    <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
      {/* Header Row */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginTop: 10,
        }}
      >
        <View style={{ flexDirection: "row" }}>
          <Image
            style={{ height: 25, width: 25, marginRight: 10 }}
            source={{ uri: item?.icon }}
            resizeMode="cover"
          />
          <Text
            style={{
              fontWeight: "700",
              fontSize: 16,
              alignSelf: "center",
            }}
          >
            {language === "en"
              ? item?.name
              : item?.name_ar ?? "-"}
          </Text>
        </View>
      </View>

      {/* Sub Listing 2 Per Row */}
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-between",
          marginTop: 10,
        }}
      >
        {item?.membership_discount?.length > 0 ? (
          item.membership_discount.map((subItem: any, index: number) =>
            renderSubItem(subItem, item, index)
          )
        ) : (
          <Text>{`No ${item?.name} is Available`}</Text>
        )}
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("MembershipPrivileges")}
        onPress={goBack}
        rightIcon={Images.wallet11}
      />

      <FlatList
        data={data}
        keyExtractor={(item, index) =>
          item?.id?.toString() || index.toString()
        }
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      />
    </View>
  );
};

export default MembershipPrivileges;
