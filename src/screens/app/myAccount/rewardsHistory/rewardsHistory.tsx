import React, { FC, useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Modal,
  StyleSheet,
  useWindowDimensions
} from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import { Header } from "../../../../components";
import { redeemHistoryData } from "../../../../services/appServices";
import { RFValue } from "react-native-responsive-fontsize";
import RenderHTML from 'react-native-render-html';


type MyWalletScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.MyWallet
>;

const RewardsHistory: FC = () => {
  const navigation = useNavigation<MyWalletScreenNavigationType>();
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const { width } = useWindowDimensions();

  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any[]>([]);
  const [language, setLanguage] = useState("en");
  const [visible, setVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const loadLanguageAndData = async () => {
      const lang = (await AsyncStorage.getItem("@Language")) || "en";
      setLanguage(lang);
      fetchHistory(lang);
    };

    loadLanguageAndData();
  }, [isFocused]);

  const fetchHistory = async (lang: string) => {
    setLoading(true);
    try {
      const response = await redeemHistoryData(lang);
      setData(response?.data?.promotion_data || []);
    } catch (error) {
      console.log("History error:", error);
    } finally {
      setLoading(false);
    }
  };

  const goBack = () => {
    navigation.goBack();
  };

  const formatDate = (dateString: any) => {
    const date = new Date(dateString);

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    const time = date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    return `${day}-${month}-${year} ${time}`;
  };


  return (
    <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("GiftHistory")}
        onPress={goBack}
      />

      {data.length === 0 ? (
        <View
          style={{
            marginTop: 200,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {!loading && (
            <Text
              style={{
                textAlign: "center",
                fontFamily: Fonts.Montserrat_Medium,
                fontSize: RFValue(18),
                color: Colors.textColor3,
              }}
            >
              {t("no_data_found")}
            </Text>
          )}
        </View>
      ) : (
        data.map((item, index) => (
          <TouchableOpacity
            key={index}
            activeOpacity={0.8}
            onPress={() => {
              setSelectedImage(
                language === "ar"
                  ? item?.banner_image_ar
                  : item?.banner_image
              );
              setVisible(true);
            }}
          >
            <View
              style={{
                backgroundColor: Colors.white,
                marginHorizontal: 15,
                marginVertical: 10,
                paddingHorizontal: 15,
                paddingVertical: 10,
                borderRadius: 10,
              }}
            >
              <RenderHTML
                contentWidth={width}
                source={{
                  html:
                    language === 'en'
                      ? item.description || item.coupon_code
                      : item.description_ar || item.coupon_code,
                }}
                tagsStyles={{
                  p: {
                    fontFamily: Fonts.Montserrat_Regular,
                    fontSize: 17,
                  },
                  body: {
                    fontFamily: Fonts.Montserrat_Regular,
                    fontSize: 17,
                  },
                }}
              />

              <View style={{ alignItems: 'flex-start' }}>
                <Text
                  style={{
                    fontFamily: Fonts.Montserrat_Regular,
                    fontSize: 15,
                  }}
                >
                  {formatDate(item?.created_at)}
                </Text>
              </View>

            </View>
          </TouchableOpacity>
        ))
      )}

      {/* FULL SCREEN IMAGE MODAL */}
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.modalContainer}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setVisible(false)}
          >
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>

          {selectedImage && (
            <Image
              source={{ uri: selectedImage }}
              style={styles.fullImage}
              resizeMode="contain"
            />
          )}
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
  },
  fullImage: {
    width: "100%",
    height: "100%",
  },
  closeButton: {
    position: "absolute",
    top: 40,
    right: 20,
    zIndex: 10,
  },
  closeText: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
  },
});

export default RewardsHistory;
