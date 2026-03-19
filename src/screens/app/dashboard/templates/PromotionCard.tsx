import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ImageBackground,
  Clipboard,
  Linking,
} from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { Fonts, Colors } from "../../../../constants";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../../constants/Dimentions";
import { TextView } from "../../../../components";
import { Images } from "../../../../constants";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import Fontisto from "react-native-vector-icons/Fontisto";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import Ionicons from "react-native-vector-icons/Ionicons";
import Share from "react-native-share";
import Toast from "react-native-toast-message";
const PromotionCard = (props: any) => {
  const { item, onPressCategoryItem } = props;

  const shareMessage = ` ${
    item?.title + " " + item?.description
  }, \nApp Download url: https://play.google.com/store/apps/details?id=com.albabtainapp&pli=1`;
  const share = async () => {
    try {
      const shareOptions = {
        message: item?.title + " " + item?.description,
        title: item?.title,
        failOnCancel: false,
        url: "https://play.google.com/store/apps/details?id=com.albabtatin",
      };
      const ShareResponse = await Share.open(shareOptions);
    } catch (error) {}
  };

  const sendSMS = () => {
    const url = `sms:?body=${encodeURIComponent(shareMessage)}`;
    Linking.canOpenURL(url)
      .then((supported) => {
        Linking.openURL(url);
      })
      .catch((err) => console.error("An error occurred", err));
  };

  const copyToClipboard = () => {
    Clipboard.setString(
      `${item?.title}, ${item?.description}, url:https://play.google.com/store/apps/details?id=com.albabtatin`
    );
  };

  return (
    <View>
      <TouchableOpacity
        // onPress={() => onPressCategoryItem && onPressCategoryItem?.()}
        onPress={() => onPressCategoryItem && onPressCategoryItem?.(item)}
      >
        <Image
          source={{ uri: item?.default_image }}
          style={styles.main}
          resizeMode="stretch"
        ></Image>
      </TouchableOpacity>
      <View style={styles.btnView}>
        <TouchableOpacity
          onPress={() => {
            share();
          }}
          style={styles.btn}
        >
          <FontAwesome name="whatsapp" style={styles.btnIcon} />
          <Text style={styles.btnText}>WhatsApp</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            share();
          }}
          style={styles.btn}
        >
          <MaterialCommunityIcons
            name="facebook-messenger"
            style={styles.btnIcon}
          />
          <Text style={styles.btnText}>Messenger</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            sendSMS();
          }}
          style={styles.btn}
        >
          <MaterialCommunityIcons
            name="message-text-outline"
            style={styles.btnIcon}
          />
          <Text style={styles.btnText}>SMS</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            copyToClipboard();
          }}
          style={styles.btn}
        >
          <Ionicons name="link-sharp" style={styles.btnIcon} />
          <Text style={styles.btnText}>Copy Link</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    backgroundColor: Colors.white,
    height: moderateScale(182),
    width: wp(90),
    borderRadius: scale(20),
    elevation: 3,
    shadowColor: Colors.backgroundColor1,
    shadowOffset: { height: 1, width: 1 },
    shadowRadius: 2,
    shadowOpacity: 0.3,
    marginBottom: moderateScale(5),
  },
  btnView: {
    width: wp(90),
    alignSelf: "center",
    flexDirection: "row",
    marginBottom: 15,
    justifyContent: "space-between",
  },
  btn: {
    backgroundColor: "white",
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 3,
    flexDirection: "row",
    alignItems: "center",
  },
  btnIcon: {
    fontSize: 11,
    marginRight: 3,
  },
  btnText: {
    fontSize: 10,
  },
});

export default PromotionCard;
