// src/components/Product.js
import React, { useState } from "react";
import {
  StyleSheet,
  TouchableOpacity,
  Image,
  View,
  ImageBackground,
  Text,
  Dimensions,
  Linking,
  ActivityIndicator,
} from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import moment from "moment";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../../constants/Dimentions";
// import dummy from "../../../assets/icons/dummyUser.png";
import { moderateScale, scale } from "react-native-size-matters";
import { Images, Colors, Fonts } from "../../../../constants";

const MessageImageContainer = (props: any) => {
  const { item = {}, onPress } = props;
  const [loading, setLoading] = useState(false);
  const getTime = (dateTime: any) => {
    const local = moment.utc(dateTime).local().format("hh:mm A");
    return local;
  };
  function onLoading(value: any, label: any) {
    setLoading(value);
  }


  return (
    <>
      {item && item.contentUrl ? (
        <TouchableOpacity
          onPress={() => onPress && onPress()}
          style={styles.main}
        >
          <View style={styles.imageView}>
            <Image
              style={styles.imageIcon}
              source={{ uri: item.contentUrl }}
              onLoadStart={() => onLoading(true, "onLoadStart")}
              onLoadEnd={() => onLoading(false, "onLoadStart")}
            />
            {loading && (
              <View style={styles.activityInd}>
                <ActivityIndicator color={"white"} />
              </View>
            )}
          </View>
          <View style={styles.imageTextView}>
            <Text style={[styles.messageText]}>{item.content || " "}</Text>
            <View style={styles.imageSubTextView}>
              <Text style={styles.dateSent}>{getTime(item.created_at)}</Text>
            </View>
          </View>
        </TouchableOpacity>
      ) : null}

      {!item.contentUrl ? (
        <View>
          <Text
            onPress={()=>{
              item?.fileupload?.length>0 &&
                 Linking.openURL(item?.fileupload)
            }}
            style={
              item && item.message_type && item.message_type == "2"
                ?  styles.messageText1
                : item?.fileupload?.length>0? [styles.messageText,{color:'steelblue'}]
                : styles.messageText
            }
          >
            {item.content || item?.dataValues?.content || " "}
          </Text>
          {/* <View style={styles.textView}>
            <Text style={otherSender ? styles.dateSent1 : styles.dateSent}>
              {getTime(item.dateCreated)}
            </Text>
          </View> */}
    {/* {item?.fileupload?.length>0?
        <View>
          <Text style={[styles.messageText1,{color:'steelblue'}]}>Download</Text>
        </View>
          :null} */}
        </View>
      ) : null}
    </>
  );
};
export default MessageImageContainer;

const styles = StyleSheet.create({
  noPic: {
    color: "white",
    fontSize: 11,
    marginLeft: 10,
    marginTop: 10,
  },
  messageText: {
    fontSize: RFValue(12),
    color: Colors.textColor3,
  },
  messageText1: {
    fontSize: RFValue(12),
    fontFamily: Fonts.Montserrat_Regular,
    color: Colors.white,
  },
  dateSent: {
    alignSelf: "flex-end",
    paddingTop: 1,
    paddingHorizontal: 3,
    fontSize: RFValue(12),
    fontFamily: Fonts.Montserrat_Regular,
    color: Colors.black,
  },
  dateSent1: {
    alignSelf: "flex-end",
    paddingTop: 1,
    paddingHorizontal: 3,
    fontSize: 12,
    color: "lightcyan",
  },
  image: {
    width: 600,
    height: 110,
    position: "absolute",
  },
  Icon: {
    height: 14,
    width: 14,
  },
  main: {},
  imageView: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  imageIcon: { width: wp("50%"), height: wp("35%") },
  activityInd: {
    justifyContent: "center",
    alignSelf: "center",
    alignContent: "center",
    zIndex: 0,
    width: "100%",
    position: "absolute",
  },
  imageTextView: { width: wp("50%"), marginTop: 5 },
  imageSubTextView: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  textView: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },
});
