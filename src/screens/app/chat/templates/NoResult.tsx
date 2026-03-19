// src/components/Product.js
import React from "react";
import {
  StyleSheet,
  TouchableOpacity,
  View,
  ImageBackground,
  Image,
  Text,
  Dimensions,
} from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "../../../../constants/Dimentions";
import { Images, Colors, Fonts } from "../../../../constants";
import { moderateScale } from "react-native-size-matters";

const { width, height } = Dimensions.get("screen");
// import noResult1 from "../../../assets/icons/noResult.png";
// import noResultIcon from "../../../assets/icons/noResult1.png";

const NoResult = ({}) => {
  return (
    <View style={styles.container}>
      {/* <Text style={styles.headingText}>RESULTS(0)</Text> */}
      <View style={styles.resultView}>
        <Text style={styles.resultText}>No results found</Text>
        {/* <View style={styles.imageView}>
          <Image
            style={styles.image1}
            source={noResultIcon}
            resizeMode={"contain"}
          />
          <Image
            style={styles.image2}
            source={noResult1}
            resizeMode={"contain"}
          />
        </View> */}
      </View>
    </View>
  );
};
export default NoResult;

const styles = StyleSheet.create({
  container: { marginTop: 20 },
  headingText: { color: "black", marginLeft: 20 },
  resultView: {
    justifyContent: "center",
    alignItems: "center",
    height: hp(55),
  },
  resultText: { color: "black", fontSize: 14 },
  imageView: {
    justifyContent: "center",
    alignItems: "center",
  },
  image1: {
    width: moderateScale(155),
    height: moderateScale(155),
  },
  image2: {
    width: moderateScale(180),
    marginTop: moderateScale(-160),
  },
});
