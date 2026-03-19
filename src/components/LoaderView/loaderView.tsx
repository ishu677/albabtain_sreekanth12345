import { FC } from "react";
import { View, Modal, ViewStyle } from "react-native";
import styles from "./styles";

interface LoaderViewProps {
    style?: ViewStyle,
    isLoading?: boolean,
}

const LoaderView: FC<LoaderViewProps> = ({
    isLoading,
    style
}) => {
    const { loaderView } = styles
    return (
        <Modal transparent={true} animationType="none" visible={isLoading}>
            <View style={loaderView} />
        </Modal>
    );
};

LoaderView.defaultProps = {
    isLoading: false
}



export default LoaderView;
