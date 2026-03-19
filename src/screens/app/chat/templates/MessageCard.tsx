// src/components/Product.js
import React from "react";
import {
  StyleSheet,
  TouchableOpacity,
  Image,
  View,
  ImageBackground,
  Text,
  Dimensions,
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
import MessageImageContainer from "./MessageImageContainer";
const fullWidth = Dimensions.get("window").width;
const fullHeight = Dimensions.get("window").height;

const MessageCard = (props: any) => {
  const getTime = (dateTime: any) => {
    const local = moment.utc(dateTime).local().format("hh:mm A");
    return local;
  };

  const { message = {}, sender_id, otherSender, key, onImagePress } = props;
  return (
    <View>
      {message && message.message_type && message.message_type == "2" ? (
        <View>
          {/* {usrCount.length > 1 ? ( */}
          {/* <Text style={styles.userName}>
            {message.fromUserDisplayName ? message.fromUserDisplayName : ""}
          </Text> */}
          {/* ) : null} */}
          <View style={[styles.container, styles.positionToLeft]}>
            <View style={[styles.message, styles.messageToLeft]}>
              <MessageImageContainer onPress={onImagePress} item={message} />
            </View>
          </View>
          <View style={styles.textViewLeft}>
            <Text style={styles.dateSent}>{getTime(message.dateCreated)}</Text>
          </View>
        </View>
      ) : (
        <View>
          <View style={[styles.container, styles.positionToRight]}>
            <View style={[styles.message, styles.messageToRight]}>
              <MessageImageContainer onPress={onImagePress} item={message} />
            </View>
          </View>
          <View style={styles.textViewRight}>
            <Text style={styles.dateSent}>{getTime(message?.created_at)}</Text>
          </View>
        </View>
      )}
    </View>
  );
};
export default MessageCard;

const styles = StyleSheet.create({
  container: {
    padding: moderateScale(10),
    flexDirection: "row",
    alignItems: "flex-end",
  },
  positionToLeft: {
    justifyContent: "flex-start",
  },
  positionToRight: {
    justifyContent: "flex-end",
  },
  message: {
    paddingTop: 5,
    paddingBottom: 3,
    paddingHorizontal: moderateScale(6),
    borderRadius: moderateScale(10),
  },
  messageToLeft: {
    maxWidth: fullWidth - moderateScale(90),
    borderBottomLeftRadius: 2,
    backgroundColor: Colors.backgroundColor6,
  },
  messageToRight: {
    maxWidth: fullWidth - moderateScale(55),
    borderBottomRightRadius: 2,
    backgroundColor: Colors.white,
  },
  textViewRight: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    marginRight: moderateScale(10),
    marginTop: moderateScale(-5),
    marginBottom: moderateScale(10),
  },
  textViewLeft: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: moderateScale(10),
    marginTop: moderateScale(-5),
    marginBottom: moderateScale(10),
  },
  messageText: {
    fontSize: moderateScale(16),
    color: Colors.white,
  },
  userName: {
    fontSize: moderateScale(14),
    color: "gray",
    textTransform: "capitalize",
    marginHorizontal: moderateScale(10),
    marginTop: moderateScale(10),
  },
  selfToLeft: {
    alignSelf: "flex-start",
  },
  selfToRight: {
    alignSelf: "flex-end",
  },
  dateSent: {
    alignSelf: "flex-end",
    paddingTop: 1,
    paddingHorizontal: 3,
    fontSize: moderateScale(12),
    fontFamily: Fonts.Montserrat_Regular,
    color: Colors.gray,
  },
});
