import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ImageBackground,
  I18nManager,
} from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { useTranslation } from "react-i18next";
import { Fonts, Colors } from "../../../../constants";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../../constants/Dimentions";
import { TextView } from "../../../../components";
import { Images } from "../../../../constants";
import Feather from "react-native-vector-icons/Feather";

const ChatListCard = (props: any) => {
  const { item, onPressItem } = props;
  const { t } = useTranslation();


  const formatDate = (dateString: any) => {
    const options: any = { day: "2-digit", month: "2-digit", year: "numeric" };
    const formattedDate = new Date(dateString).toLocaleDateString(
      "en-GB",
      options
    );
    return formattedDate;
  };

  const formatTime = (dateString: any) => {
    const dateObject = new Date(dateString);
    const options: any = { hour: "numeric", minute: "numeric", hour12: true };
    return dateObject.toLocaleString("en-US", options);
  };
  return (
    <TouchableOpacity onPress={() => onPressItem && onPressItem?.(item)}>
      <View style={styles.tile}>
        <View style={styles.stationTile}>
          <View style={styles.serviceStation}>
          {/* <Text style={styles.ssn}>SSN</Text>  */}
            {item?.serviceImage==""?
               <Feather name="image" style={{fontSize:25,color:Colors.textColor11}} />
               :
               <Image source={{uri:item?.serviceImage}} style={{height:'100%',width:'100%',resizeMode:'center'}} />}
          </View>
          <View style={styles.descView}>
            <TextView style={[styles.title,{fontWeight:'bold'}]}>{item?.serviceName}</TextView>
            <TextView style={styles.title}>{`${t("bk_master_order_id")} ${
              item?.order_id
            }`}</TextView>
            <Text numberOfLines={1} ellipsizeMode="tail" style={styles.desc}>
              {item && item.recent_message && item.recent_message.content
                ? item.recent_message.content
                : ""}
            </Text>
          </View>
        </View>
        <View>
          <TextView style={styles.dateText}>
            {item && item.recent_message && item.recent_message.created_at
              ? formatDate(item.recent_message.created_at)
              : ""}
          </TextView>
          <TextView style={styles.dateText}>
            {item && item.recent_message && item.recent_message.created_at
              ? formatTime(item.recent_message.created_at)
              : ""}
          </TextView>
        </View>
      </View>
      <View style={styles.line} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  main: {
    marginHorizontal: moderateScale(16),
  },
  serviceStation: {
    height: moderateScale(48),
    width: moderateScale(48),
    backgroundColor: Colors.white,
    borderRadius: scale(5),
    alignItems: "center",
    justifyContent: "center",
  },
  tile: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    width: wp(90),
  },

  stationTile: {
    flexDirection: "row",
    alignItems: "center",
  },
  descView: {
    marginLeft: moderateScale(10),
    marginRight: I18nManager.isRTL ? moderateScale(10) : 0,
    width: wp(50),
  },

  title: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(14),
    color: Colors.textColor3,
    // alignSelf: I18nManager.isRTL ? "flex-start" : "flex-end",
  },
  desc: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.textColor9,
    alignSelf: "flex-start",
    // width: wp(50),
  },
  ssn: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(12),
    color: Colors.textColor3,
  },
  dateText: {
    textAlign: "right",
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(10),
    color: Colors.textColor11,
  },
  line: {
    height: 1,
    backgroundColor: Colors.borderColor3,
    marginVertical: moderateScale(20),
  },
});

export default ChatListCard;
