import React from "react";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Image,
} from "react-native";
import { moderateScale } from "react-native-size-matters";
import { Colors } from "../../../../constants";
import { Images } from "../../../../constants";

const ConnectCard = (props: any) => {
  const {
    fbAction,
    instaAction,
    youtubeAction,
    threadAction,
    tiktokAction,
    twitterAction,
    callAction,
    smsAction,
    chatAction
  } = props;
  return (
    <View style={styles.container}>
      {/* Top red line */}
      <View style={styles.redLine} />

      {/* Icons container */}
      <View style={styles.iconsContainer}>
        <TouchableOpacity onPress={() => callAction && callAction?.()}>
          <Image
            source={Images.call_icon}
            style={styles.connectIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => smsAction && smsAction?.()}>
          <Image
            source={Images.messager}
            style={styles.largerIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => chatAction && chatAction?.()}>
          <Image
            source={Images.whatsapp_icon}
            style={styles.largerIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => fbAction && fbAction?.()}>
          <Image
            source={Images.fb_icon}
            style={[styles.connectIcon, { tintColor: '#1877F2' }]}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => instaAction && instaAction?.()}>
          <Image
            source={Images.insta_icon}
            style={[styles.connectIcon, { tintColor: '#E4405F' }]}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => youtubeAction && youtubeAction?.()}>
          <Image
            source={Images.youtube_icon}
            style={[styles.connectIcon, { tintColor: '#FF0000' }]}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => threadAction && threadAction?.()}>
          <Image
            source={Images.thread_icon}
            style={[styles.connectIcon, { tintColor: '#000000' }]}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => tiktokAction && tiktokAction?.()}>
          <Image
            source={Images.tik_tok_icon}
            style={[styles.connectIcon, { tintColor: '#000000' }]}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => twitterAction && twitterAction?.()}>
          <Image
            source={Images.x_icon}
            style={styles.connectIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      {/* Bottom red line */}
      <View style={styles.redLine} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: Colors.white,
    marginTop: moderateScale(20),
    marginBottom: moderateScale(8),
  },
  redLine: {
    height: 1,
    backgroundColor: Colors.primaryColor,
    width: "100%",
  },
  iconsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-evenly",
    width: "100%",
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(16),
  },
  connectIcon: {
    width: moderateScale(28),
    height: moderateScale(28),
  },
  largerIcon: {
    width: moderateScale(32),
    height: moderateScale(32),
  },
});

export default ConnectCard;
