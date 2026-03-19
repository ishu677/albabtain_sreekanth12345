import React from "react";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Image,
} from "react-native";
import { moderateScale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../../constants/Dimentions";
import { Fonts, Colors } from "../../../../constants";
import { TextView } from "../../../../components";

const CategoryCard = (props: any) => {
  const { item, onPressCategoryItem } = props;
  // Handle image source - check for logo, image, or use placeholder
  const imageUri = item?.logo || item?.image;
  const imageSource = imageUri
    ? (typeof imageUri === 'string' ? { uri: imageUri } : imageUri)
    : null;

  return (
    <TouchableOpacity
      onPress={() => onPressCategoryItem && onPressCategoryItem?.(item)}
      style={styles.main}
      activeOpacity={0.8}
    >
      <View style={styles.iconWrap}>
        {imageSource ? (
          <Image
            source={imageSource}
            style={styles.serviceIcon}
            resizeMode="contain"
          />
        ) : (
          <View style={styles.serviceIconPlaceholder} />
        )}
      </View>

      <TextView numberOfLines={2} style={styles.title}>
        {item?.name}
      </TextView>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  main: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.white,
    width: wp(28), // 3-column grid
    height: wp(30), // equal height for all cards
    margin: wp(1.2),
    borderRadius: moderateScale(16),
    // Enhanced border highlight with subtle red tint
    borderWidth: 1,
    borderColor: "rgba(211, 47, 47, 0.18)", // More visible border highlight
    // Premium red glow effect - layered shadow styling
    shadowColor: "rgba(211, 47, 47, 0.35)", // Brand red with increased opacity for visible glow
    shadowOffset: { width: 0, height: 0 }, // Centered offset for even glow on all sides
    shadowOpacity: 0.28, // Increased opacity for more visible but elegant glow
    shadowRadius: 14, // Increased radius for wider, more diffused glow spread
    elevation: 5, // Increased elevation for Android to match enhanced iOS glow
    paddingVertical: moderateScale(6),
    paddingHorizontal: moderateScale(6),
  },
  iconWrap: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginTop: moderateScale(2), // Reduced top spacing
    marginBottom: moderateScale(2), // Reduced bottom spacing
  },
  serviceIcon: {
    height: wp(12.5),
    width: wp(12.5),
  },
  serviceIconPlaceholder: {
    height: wp(12.5),
    width: wp(12.5),
    backgroundColor: Colors.backgroundColor3,
    borderRadius: moderateScale(10),
  },
  title: {
    marginTop: moderateScale(4), // Reduced from 8 - less space between icon and text
    textAlign: "center",
    fontFamily: Fonts.Roboto_Medium,
    fontSize: RFValue(11.5), // Responsive font size for better clarity
    color: Colors.primaryColor, // Changed to primary red color
    fontWeight: "500", // Consistent font weight for small labels
    letterSpacing: 0.3, // Increased letter spacing for better readability
    lineHeight: RFValue(14), // Responsive line height
    width: "100%",
    includeFontPadding: false, // Prevents extra padding that makes text look merged
  },
});

export default CategoryCard;