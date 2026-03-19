import React, { FC, createContext, useRef, useContext, useState } from "react";
import { ActivityIndicator } from "react-native";
import { View } from "react-native";
import Modal from "react-native-modal";
import styles from "./styles";
import { Colors, Images } from "../../constants";
import LottieView from "lottie-react-native";

interface ModalProps {
  loading: boolean;
}

export const CommonLoader: FC<ModalProps> = ({ loading }) => {
  return (
    <Modal
      style={styles.modalBackground}
      isVisible={loading}
      coverScreen={true}
      animationIn={"fadeIn"}
      animationOut={"fadeOut"}
      backdropOpacity={0.8}
    >
      <View>
        <LottieView
          source={Images.loading}
          autoPlay
          loop
          style={styles.lottieView}
        />
      </View>
    </Modal>
  );
};
