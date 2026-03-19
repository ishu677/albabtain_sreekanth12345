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
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../../constants/Dimentions";
// import dummy from "../../../assets/icons/dummyUser.png";
import { moderateScale, scale } from "react-native-size-matters";
import { Images, Colors, Fonts } from "../../../../constants";

const colorCode = ["#E83882", "#2994FF", "#736DFA", "#152766"];
const { width, height } = Dimensions.get("screen");

const getInitials = (fullName: any) => {
  const allNames = fullName?.trim().split(" ");
  const initials = allNames?.reduce((acc: any, curr: any, index: any) => {
    if (index === 0 || index === allNames?.length - 1) {
      acc = `${acc}${curr.charAt(0).toUpperCase()}`;
    }
    return acc;
  }, "");
  return initials;
};

const ConnectionCard = (props: any) => {
  const { item, onPressItem, index } = props;
  return (
    <View style={styles.main}>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <TouchableOpacity
          onPress={() => onPressItem && onPressItem()}
          style={styles.connectionTile}
        >
          {item.profileImageUrl ? (
            <Image
              style={styles.avatar}
              source={{
                uri: item.profileImageUrl,
              }}
            />
          ) : (
            <View key={index} style={styles.avatarTile}>
              <View
                style={[
                  styles.avatarCount,
                  { backgroundColor: colorCode[index % 4] },
                ]}
              >
                <Text style={styles.avatarInitials}>
                  {getInitials(item.displayName)}
                </Text>
              </View>
            </View>
          )}

          <View style={{ marginLeft: 10 }}>
            <Text
              style={[
                styles.profileText,
                {
                  fontSize: 13,
                  fontWeight: "400",
                  textTransform: "capitalize",
                },
              ]}
            >
              {item.displayName}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default ConnectionCard;

const styles = StyleSheet.create({
  main: {
    backgroundColor: Colors.white,
    borderRadius: moderateScale(10),
    marginBottom: moderateScale(10),
    borderColor: "#AFAFAF",
    borderWidth: 0.5,
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  connectionTile: {
    flex: 1,
    marginHorizontal: moderateScale(20),
    marginVertical: moderateScale(10),
    flexDirection: "row",
    alignItems: "center",
  },
  avatarTile: { alignItems: "center" },
  profileText: {
    color: Colors.black,
    fontSize: RFValue(12),
    fontFamily: Fonts.Montserrat_Regular,
  },
  avatar: {
    margin: 3,
    width: moderateScale(35),
    height: moderateScale(35),
    borderRadius: moderateScale(25),
    justifyContent: "space-between",
    alignItems: "center",
    marginRight: moderateScale(5),
  },

  avatarCount: {
    width: moderateScale(35),
    height: moderateScale(35),
    borderRadius: scale(25),
  },
  avatarInitials: {
    color: Colors.white,
    fontSize: RFValue(12),
  },
});
