import React, { FC, useEffect, useState, useRef } from "react";
import {
  View,
  Dimensions,
  Platform,
  Text,
  PermissionsAndroid,
  Image,
  TouchableOpacity,
  TouchableHighlight,
  SafeAreaView,
  ScrollView
} from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import styles from "./OrderTrackStep.styles";
import { Button, Header, TextView, CommonLoader } from "../../../../components";
import {
    stepTrackerApi,
    submitRatingApi
  } from "../../../../services/appServices";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import moment from "moment"; 
type OrderTrackStepScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.OrderTrackStep
>;
const OrderTrackStep: FC = (props: any) => {
  const navigation = useNavigation<OrderTrackStepScreenNavigationType>();
  const { t } = useTranslation();
  const data = props?.route?.params;
  const isFocused = useIsFocused();
  const [dataSource, setDataSource] = useState<any>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [defaultRating, setDefaultRating] = React.useState<any>(3);
  const [maxRating, setMaxRating] = React.useState<[]>([1, 2, 3, 4, 5]);

  useEffect(()=>{
    getData();
  },[]);

  const goBack = () => {
    navigation.goBack();
  };

  const getData = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    let reqData = {
      lang: lang,
      order_id: data?.data?.fld_order_id,
    };
    setLoading(true);
    stepTrackerApi(reqData).then((response: any) => {
    //   debugger;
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

  const submitReview = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    let reqData = {
      order_id: data?.data?.fld_order_id,
      rating: defaultRating,
      review: ""
    };
    setLoading(true);
    submitRatingApi(reqData, lang).then((response: any) => {
    //   debugger;
      setLoading(false);
      if (response.status === true) {
         navigation.goBack();
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.msg,
        });
      }
    });
  };

  const CustomRatingBar = () => {
    return (
      <View style={styles.customRatingBarStyle}>
        {maxRating.map((item, key) => {
          return (
            <TouchableOpacity
              activeOpacity={0.7}
              key={item}
              onPress={() =>{
                setDefaultRating(item)
                submitReview();
                }}>
              <FontAwesome name="star" style={{color:item <= defaultRating?'#FFD633':'#C1C1C1',fontSize:45,marginRight:7}} />
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

  return( 
  <SafeAreaView style={styles.container}>
        <Header
            leftIcon={Images.arrow_left}
            title={t("orderTracker")}
            onPress={goBack}
        />
        <ScrollView
            showsVerticalScrollIndicator={false}
            style={styles.scrollView}
        >
        <View style={styles.content}>
            <View style={{height:30}} />
{dataSource.map((ele,index)=>{
    return(
        <>
            <View style={styles.row}>
                <View style={styles.leftRow}>
                    {ele?.status==0?
                    <View style={styles.whiteDot} />:
                    ele?.status==1?
                    <View style={styles.dot} />:
                    <View style={styles.halfDot}>
                        <View style={styles.halfFill} />
                    </View>}
                </View>
                <View style={styles.centerRow}>
                    <Text style={styles.title}>{ele?.title}</Text>
                </View>
                <View style={styles.rightRow}>
                    <Text style={styles.dateText}>{ele?.date && moment(ele?.date).format('MMMM Do YYYY, h:mm:ss a')}</Text>
                </View>
            </View>
    {dataSource?.length-1==index?null:
            <View style={styles.line} />}
        </>
    )})}
        {/* <View style={styles.ratingBox}>
            <Text style={styles.rateText}>Rate Our Service</Text>
           {CustomRatingBar()}
        </View> */}
        </View>
        </ScrollView>
  </SafeAreaView>
)};

export default OrderTrackStep;
