import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  I18nManager,
  Platform,
} from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import Toggle from "react-native-toggle-element";
import { useTranslation } from "react-i18next";
import { Fonts, Colors, Images } from "../../../../constants";
import { widthPercentageToDP as wp } from "../../../../constants/Dimentions";

const ProfileListCard = (props: any) => {
  const { item, onPress, toggleValue, setToggleValue, isSensor, isLoading } =
    props;
  const { t } = useTranslation();

  return (isSensor === false && item.id === 5) ||
    (item.id === 5 && Platform.OS === "ios") ? null : (
    <TouchableOpacity onPress={() => onPress?.(item)} style={styles.container}>
      <View style={styles.itemTile}>
        <View
          style={[
            styles.itemView,
            {
              marginLeft: item.id == 3 || item.id == 5 ? moderateScale(4) : 0,
              marginTop: item.id == 3 || item.id == 5 ? moderateScale(4) : 0,
            },
          ]}
        >
          <Image
            resizeMode="contain"
            source={item?.image}
            tintColor={Colors.textColor3}
            style={styles.itemIcon}
          />
        </View>

        <Text style={styles.itemText}>{item?.name}</Text>
      </View>

      {item.id == 5 ? (
        <Toggle
          value={toggleValue}
          onPress={(newState: any) =>
            setToggleValue && setToggleValue?.(newState)
          }
          thumbButton={styles.thumButton}
          thumbStyle={[
            I18nManager.isRTL ? styles.thumbStyle1 : styles.thumbStyle,
            {
              backgroundColor:
                toggleValue === true ? Colors.white : Colors.primaryColor,
              borderColor:
                toggleValue === true ? Colors.primaryColor : Colors.white,
            },
          ]}
          trackBar={{
            width: moderateScale(45),
            height: moderateScale(24),
            radius: scale(12),
            borderWidth: 1,
            activeBackgroundColor: Colors.primaryColor,
            inActiveBackgroundColor: Colors.white,
          }}
          trackBarStyle={{
            // flexDirection: "row",
            transform: [
              { scaleX: I18nManager.isRTL && toggleValue == true ? -1 : 1 },
            ],
          }}
        />
      ) : (
        <Image
          resizeMode="contain"
          source={Images.arrow_r}
          style={styles.icon}
        />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: wp(90),
    marginVertical: moderateScale(8),
  },
  itemTile: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  itemText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(13),
    color: Colors.black,
  },
  itemView: {
    marginRight: moderateScale(14),
    height: moderateScale(28),
    width: moderateScale(28),
    tintColor: Colors.black,
  },
  itemIcon: {
    // height: moderateScale(28),
    // width: moderateScale(28),
    tintColor: Colors.black,
    top:4
  },
  icon: { height: moderateScale(18), width: moderateScale(18) },
  thumButton: {
    width: moderateScale(24),
    height: moderateScale(24),
    radius: moderateScale(12),
  },
  thumbStyle: {
    borderWidth: 1,
  },
  thumbStyle1: {
    borderWidth: 1,
    transform: [{ scaleX: -1 }],
  },
});
export default ProfileListCard;
