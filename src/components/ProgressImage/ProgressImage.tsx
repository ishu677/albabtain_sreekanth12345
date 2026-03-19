import React, { useState } from "react";
import Image from "react-native-image-progress";
import * as Progress from "react-native-progress";
import { Colors } from "../../constants";
import { View, StyleSheet } from "react-native";

const ProgressImage = (props: any) => {
  const [loading, setLoading] = useState(true);
  const onLoadEnd = () => {
    setLoading(false);
  };
  return (
    <View>
      <Image
        source={{ uri: props.uri }}
        key={props.key}
        indicatorProps={{
          color: Colors.primaryColor,
        }}
        style={props.style}
        {...props}
        onLoadEnd={onLoadEnd}
        resizeMode={props.resizeMode}
      />
      {loading && (
        <View style={styles.progress}>
          <Progress.Circle borderWidth={0} size={70} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  progress: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: "center",
    alignItems: "center",
  },
});
export default ProgressImage;
