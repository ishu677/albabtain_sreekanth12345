import React from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  FlatList,
  ImageBackground,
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
import { ProgressImage } from "../../../../components";

const BrandOffer = (props: any) => {
  const { item, onPress, bannerImage } = props;
  return (
    <TouchableOpacity
      style={styles.main}
      onPress={() => onPress && onPress?.()}
    >
      {/* {bannerImage ? (
        <ProgressImage
          source={{ uri: bannerImage }}
          style={styles.imageStyle}
          resizeMode="contain"
        />
      ) : null} */}
      <Image
        // source={Images.offer}
        source={{ uri: bannerImage }}
        style={styles.imageStyle}
        resizeMode="stretch"
      ></Image>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  main: {
    height: moderateScale(139),
    width: wp(90),
    borderRadius: scale(15),
    elevation: 3,
    shadowColor: Colors.backgroundColor1,
    shadowOffset: { height: 1, width: 1 },
    shadowRadius: 2,
    shadowOpacity: 0.3,
    marginBottom: moderateScale(15),
    marginTop: moderateScale(20),
    marginHorizontal: moderateScale(20),
  },
  imageStyle: {
    height: moderateScale(139),
    width: wp(90),
    borderRadius: scale(20),
    elevation: 3,
    shadowColor: Colors.backgroundColor1,
    shadowOffset: { height: 1, width: 1 },
    shadowRadius: 2,
    shadowOpacity: 0.3,
  },
});

export default BrandOffer;
