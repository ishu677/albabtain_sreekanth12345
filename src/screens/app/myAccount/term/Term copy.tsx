import React, { FC, useState, useEffect } from "react";
import { View, Image, ScrollView, Text, FlatList } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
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
import styles from "./Term.styles";
import { Colors } from "../../../../constants";

type TermScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Term
>;

const Term: FC = (props: any) => {
  const { t } = useTranslation();

  const data = props?.route?.params;
  const [more, setMore] = React.useState(false);
  const navigation = useNavigation<TermScreenNavigationType>();

  const goBack = () => {
    navigation.goBack();
  };

  const handlePrivacy = () => {
    // navigation.navigate(NavigationScreens.PrivacyPolicy);
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Header
          leftIcon={Images.arrow_left}
          title={t("tc_term_condition")}
          onPress={goBack}
        />
        <View style={styles.titleView}>
          <View style={styles.tileTile}>
            <TextView style={styles.titleText}>{t("reg_term")}</TextView>
          </View>
          <Text style={styles.subTitle}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since Lorem Ipsum is simply dummy text of the printing and
            typesetting industry. Lorem Ipsum has been the industry's standard
            dummy text ever since Lorem Ipsum is simply dummy text of the
            printing and typesetting industry. Lorem Ipsum has been the
            industry's standard dummy text ever since Lorem Ipsum is simply
            dummy text of the printing and typesetting industry. Lorem Ipsum has
            been the industry's standard dummy text ever since
          </Text>
          <Text style={styles.subTitle}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since Lorem Ipsum is simply dummy text of the printing and
            typesetting industry. Lorem Ipsum has been the industry's standard
            dummy text ever since Lorem Ipsum is simply dummy text of the
            printing and typesetting industry. Lorem Ipsum has been the
            industry's standard dummy text ever since Lorem Ipsum is simply
            dummy text of the printing and typesetting industry. Lorem Ipsum has
            been the industry's standard dummy text ever since
          </Text>

          {/* {more ? (
            <> */}
          <Text style={styles.subTitle}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since Lorem Ipsum is simply dummy text of the printing and
            typesetting industry. Lorem Ipsum has been the industry's standard
            dummy text ever since Lorem Ipsum is simply dummy text of the
            printing and typesetting industry. Lorem Ipsum has been the
            industry's standard dummy text ever since Lorem Ipsum is simply
            dummy text of the printing and typesetting industry. Lorem Ipsum has
            been the industry's standard dummy text ever since
          </Text>
          <Text style={styles.subTitle}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since Lorem Ipsum is simply dummy text of the printing and
            typesetting industry. Lorem Ipsum has been the industry's standard
            dummy text ever since Lorem Ipsum is simply dummy text of the
            printing and typesetting industry. Lorem Ipsum has been the
            industry's standard dummy text ever since Lorem Ipsum is simply
            dummy text of the printing and typesetting industry. Lorem Ipsum has
            been the industry's standard dummy text ever since
          </Text>
          <Text style={styles.subTitle}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since Lorem Ipsum is simply dummy text of the printing and
            typesetting industry. Lorem Ipsum has been the industry's standard
            dummy text ever since Lorem Ipsum is simply dummy text of the
            printing and typesetting industry. Lorem Ipsum has been the
            industry's standard dummy text ever since Lorem Ipsum is simply
            dummy text of the printing and typesetting industry. Lorem Ipsum has
            been the industry's standard dummy text ever since
          </Text>
          {/* </>
          ) : null} */}
          {/* <TouchableOpacity style={styles.more} onPress={() => setMore(!more)}>
            <Text style={styles.moreText}>
              {more ? "Read less" : "Read more"}
            </Text>
          </TouchableOpacity> */}
        </View>
      </ScrollView>
    </View>
  );
};

export default Term;
