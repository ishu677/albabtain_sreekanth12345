import React, { FC, useState, useEffect } from "react";
import { View, Image, ScrollView, Text, FlatList, Switch } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Collapsible from "react-native-collapsible";
import * as Animatable from "react-native-animatable";
import Accordion from "react-native-collapsible/Accordion";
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

type FaqScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Faq
>;

const BACON_IPSUM =
  "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia";

const CONTENT = [
  {
    title: "Lorem Ipsum is simply dummy?",
    content: BACON_IPSUM,
  },
  {
    title: "Lorem Ipsum is simply dummy?",
    content: BACON_IPSUM,
  },
  {
    title: "Lorem Ipsum is simply dummy?",
    content: BACON_IPSUM,
  },
  {
    title: "Lorem Ipsum is simply dummy?",
    content: BACON_IPSUM,
  },
  {
    title: "Lorem Ipsum is simply dummy?",
    content: BACON_IPSUM,
  },
];

const Faq: FC = (props: any) => {
  const { t } = useTranslation();

  const data = props?.route?.params;
  const [collapsed, setCollapsed] = React.useState<boolean>(false);
  const [activeSections, setActiveSections] = React.useState<any>([]);
  const [multipleSelect, setMultipleSelect] = React.useState<boolean>(true);

  const navigation = useNavigation<FaqScreenNavigationType>();

  const goBack = () => {
    navigation.goBack();
  };

  const setSections = (sections: any) => {
    setActiveSections(sections);
  };

  const renderHeader = (section: any, _, isActive: any) => {
    return (
      <View
        style={[styles.titleView, isActive ? styles.active : styles.inactive]}
      >
        <Text
          style={isActive ? styles.activeHeaderText : styles.inactiveHeaderText}
        >
          {section.title}
        </Text>
        {isActive ? (
          <Image
            resizeMode="contain"
            source={Images.arrow_up}
            tintColor={Colors.white}
            style={styles.icon}
          />
        ) : (
          <Image
            resizeMode="contain"
            source={Images.arrow_down}
            tintColor={Colors.textColor3}
            style={styles.icon}
          />
        )}
      </View>
    );
  };

  const renderContent = (section: any, _, isActive: any) => {
    return (
      <View style={[styles.content]}>
        <Text style={styles.contentText}>{section.content}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* <ScrollView showsVerticalScrollIndicator={false}> */}
      <Header
        leftIcon={Images.arrow_left}
        title={t("FAQ's")}
        onPress={goBack}
      />
      <ScrollView contentContainerStyle={{ paddingTop: 30 }}>
        <Accordion
          activeSections={activeSections}
          sections={CONTENT}
          touchableComponent={TouchableOpacity}
          expandMultiple={multipleSelect}
          renderHeader={renderHeader}
          renderContent={renderContent}
          duration={400}
          onChange={setSections}
          renderAsFlatList={false}
        />
      </ScrollView>
    </View>
  );
};

export default Faq;
