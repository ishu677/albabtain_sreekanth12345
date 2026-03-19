import React, {createContext, useRef, useContext, useState} from 'react';
import {ActivityIndicator} from 'react-native';
import {View} from 'react-native';
import Modal from 'react-native-modal';
import styles from './styles';
import {Colors, Images} from '../../constants';
import LottieView from 'lottie-react-native';

interface ModalProps {
  showLoader: () => void;
  hideLoader: () => void;
}

const ModalContext = createContext<ModalProps | undefined>(undefined);

export const CommonLoaderProvider: React.FC<{children: React.ReactNode}> = ({
  children,
}) => {
  //Class States
  const [modalShow, setModalShow] = useState(false);

  const showLoader = () => {
    setModalShow(true);
  };

  const hideLoader = () => {
    setModalShow(false);
  };

  return (
    <ModalContext.Provider value={{showLoader, hideLoader}}>
      {children}
      <Modal
        style={styles.modalBackground}
        isVisible={modalShow}
        coverScreen={true}
        animationIn={'fadeIn'}
        animationOut={'fadeOut'}
        backdropOpacity={0.8}>
        <View>
          <LottieView
            source={Images.loading}
            autoPlay
            loop
            style={styles.lottieView}
          />
        </View>
      </Modal>
    </ModalContext.Provider>
  );
};

export const CommonLoader = (): ModalProps => {
  const modalContext = useContext(ModalContext);
  if (!modalContext) {
    throw new Error('CommonLoader must be used within a ModalProvider');
  }
  return modalContext;
};
