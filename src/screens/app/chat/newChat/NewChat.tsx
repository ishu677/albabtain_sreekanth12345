import React, { FC, useEffect, useState, useRef, useContext } from "react";
import {
  View,
  Dimensions,
  Platform,
  Text,
  PermissionsAndroid,
  TouchableOpacity,
  Image,
  FlatList,
  SafeAreaView,
  ImageBackground,
  Keyboard,
  TextInput,
  Alert,
  KeyboardAvoidingView,
} from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import MapView, { Callout, Marker } from "react-native-maps";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { moderateScale } from "react-native-size-matters";
import { useDispatch, useSelector } from "react-redux";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import {
  Header,
  MessageHeader,
  CustomTextInput,
  TextInputMessage,
} from "../../../../components";
import { ConnectionCard, NoResult, AddMedia, MessageCard } from "../templates";
import styles from "./NewChat.styles";
import { showToast } from "../../../../constants/Methods";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../../constants/Dimentions";
import { SocketContext } from "./../../../../socket/SocketProvide";
import Toast from "react-native-toast-message";

type NewChatScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.NewChat
>;

const NewChat: FC = (props: any) => {
  const navigation = useNavigation<NewChatScreenNavigationType>();
  const orderID = props?.route?.params?.orderID;
  const serviceStationID = props?.route?.params?.serviceStationID;
  const fromUserId = props?.route?.params?.fromUser;
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const { userProfile } = useSelector((state: any) => state?.account);
  // console.log('userProfile?.data?.id--->',userProfile?.data?.id)
  const mapRef = React.useRef<MapView>(null);
  const chatListRef = useRef<FlatList>(null);
  const { socketRef } = useContext<any>(SocketContext);
  console.log('socketRef==>',socketRef);
  
  const [didKeyboardShow, setKeyboardShow] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [allMessages, setAllMessage] = useState<any>([]);
  const [inputHeight, setInputHeight] = useState(36);
  const [messageField, setMessageField] = useState<any>("");
  const [keyboardOffset, setKeyboardOffset] = useState(0);
  


  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow",
      (event) => {
        setKeyboardShow(true);
        scrollToBottom();

        // const keyboardHeight = event.endCoordinates.height;
        // setKeyboardOffset(keyboardHeight);
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      "keyboardDidHide",
      () => {
        setKeyboardShow(false);
        //setKeyboardOffset(0);
      }
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  // useEffect(() => {
  //   if (didKeyboardShow) {
  //     chatListRef?.current?.scrollToEnd();
  //   }
  // }, [didKeyboardShow]);

  useEffect(() => {
    socketRef.on("connected", () => {});
    const join_Data = {
      from_user: userProfile?.data?.id==serviceStationID?fromUserId:userProfile?.data?.id,//userProfile?.data?.id,
      to_user: serviceStationID,
      order_id: orderID,
    };
    // console.log('join_Data--->',join_Data)
    socketRef.emit("join_room", join_Data);
    return () => {
      socketRef.emit("join_room", {
        from_user: "",
        to_user: "",
        order_id: "",
      });
    };
  }, []);

  useEffect(() => {
    socketRef.on("get_chat", (data: any) => {
      // console.log('msg_data',data);
      setAllMessage([...data.data.chatData]);
      setMessageField("");
    });
  }, []);

  // useEffect(() => {
  //   socketRef.on("chat_message", (msg: any) => {
  //     setAllMessage((oldArray: any) => [...oldArray, msg.meta.data]);
  //     // setAllMessage((prev: any) => prev.concat(msg.meta.data));
  //   });
  // }, []);

  useEffect(() => {
    socketRef.on("chat_message", (payload: any) => {
      // console.log('msg_data_payload',payload);
      setAllMessage((prev: any) => {
        return [...prev, payload.meta?.data];
      });
    });
    return () => socketRef.off("message");
  }, []);

  // const handleChange = (value: any, name: any) => {
  //   setState((prevState) => ({
  //     ...prevState,
  //     [name]: value,
  //   }));
  //   if (name == "search") {
  //     onChangeSearchText(value);
  //   }
  // };

  const handleChange = (value: any) => {
    setMessageField(value);
  };

  const onChangeSearchText = async (text: any) => {};

  const goBack = () => {
    navigation.goBack();
  };

  // const scrollToBottom = () => {
  //   if (chatListRef.current) {
  //     chatListRef.current.scrollToEnd({ animated: true });
  //     // chatListRef.current.scrollToOffset({ offset: 0, animated: true });
  //   }
  // };

  const scrollToBottom = () => {
    if (chatListRef.current) {
      chatListRef?.current?.scrollToEnd({ animated: false });
    }
  };

  // handleSubmitting func call
  // const sendNewMessage = async () => {
  //   if (messageField.trim() != "") {
  //     const user = {
  //       from_user: userProfile?.data?.id,
  //       to_user: serviceStationID,
  //       content: messageField,
  //       order_id: orderID,
  //       chat_type: "1",
  //     };
  //     socketRef.emit("chat_message", user);
  //     setAllMessage((prev: any) => prev.concat(user));
  //     setMessageField("");
  //   }
  // };

  const sendNewMessage = async () => {
    if (messageField.trim() != "") {
      const user = {
        from_user: userProfile?.data?.id==serviceStationID?fromUserId:userProfile?.data?.id,//userProfile?.data?.id,
        to_user: serviceStationID,
        content: messageField,
        order_id: orderID,
        chat_type: "1",
      };
      // console.log('user-sendMsg-->',user)
      socketRef.emit("chat_message", user, (res: any) => {});
      const today = new Date();
      const dayOfWeek = today.getDay(); // Returns 0 (Sunday) to 6 (Saturday)
      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      const hours: any = today.getHours();
      console.log("Today is " + days[dayOfWeek], hours > '08');
      if (days[dayOfWeek] == "Saturday" || days[dayOfWeek] == "Sunday" || days[dayOfWeek] == "Monday" ||
        days[dayOfWeek] == "Tuesday" || days[dayOfWeek] == "Wednesday" || days[dayOfWeek] == "Thursday") {
        if (hours < '11' || hours > '16') {
          Toast.show({
            type: "success",
            text2: t("Our Support team"),
            position: 'bottom',
            visibilityTime: 5000,
          });
        }
      } else if (days[dayOfWeek] == "Friday") {
        if (hours < '11' || hours > '16') {
          Toast.show({
            type: "success",
            text2: t("Our Support team"),
            position: 'bottom',
            visibilityTime: 5000,
          });
        }
      }
      setMessageField("");
    }
  };

  const handleContentSizeChange = (event: any) => {
    setInputHeight(event.nativeEvent.contentSize.height); // Update height based on content size change
  };

  const _keyExtractor = (item: any, index: any) => index.toString();

  const _renderMessageItem = (message: any) => {
    console.log('item.recent_message.content',message);
    
    return <MessageCard message={message} />;
  };

  return (
    <>
      <SafeAreaView style={styles.safeArea} />
      <View style={styles.container}>
        <MessageHeader
          leftIcon={Images.arrow_left}
          onPressLeft={() => navigation.goBack()}
          title={`Booking ID: ${orderID}`}
          textStyle={styles.headerTitle}
          //  data={selectedItem}
          //onPressRight={() => onPressUsers()}
        />

        <View style={{ flex: 1, backgroundColor: Colors.backgroundColor }}>
          <View style={styles.chatListContainer}>
            {allMessages && allMessages.length === 0 ? null : (
              <FlatList
                ref={chatListRef}
                //inverted
                showsHorizontalScrollIndicator={false}
                showsVerticalScrollIndicator={false}
                data={allMessages}
                keyExtractor={_keyExtractor}
                renderItem={({ item }) => _renderMessageItem(item)}
                onContentSizeChange={() => chatListRef?.current?.scrollToEnd()}
                // onContentSizeChange={() =>
                //   chatListRef?.current?.scrollToOffset({
                //     offset: 0,
                //     animated: true,
                //   })
                // }
                // onEndReachedThreshold={5}
                // onLayout={scrollToBottom}
                // onLayout={scrollToBottom} // Scroll to bottom when FlatList layout changes
                // onContentSizeChange={scrollToBottom} // Scroll to bottom when content size changes
              />
            )}
          </View>

          <View
            style={[
              styles.mainTile,
              {
                marginBottom:
                  didKeyboardShow && Platform.OS === "ios"
                    ? hp(42)
                    : Platform.OS === "ios"
                    ? moderateScale(30)
                    : moderateScale(10),
              },
            ]}
          >
            <TextInput
              multiline={true}
              placeholder={"Type..."}
              placeholderTextColor={Colors.black}
              keyboardType="default"
              autoCorrect={false}
              value={messageField}
              autoCapitalize="none"
              blurOnSubmit={false}
              onFocus={() => setKeyboardShow(true)}
              onBlur={() => setKeyboardShow(false)}
              style={[
                {
                  height: Math.max(hp(4), inputHeight),
                  width: wp(75),
                },
              ]}
              selectionColor={"#22243a"}
              onChangeText={(text: any) => handleChange(text)}
              onSubmitEditing={(event: any) => {
                Keyboard.dismiss();
              }}
              onContentSizeChange={handleContentSizeChange}
            />

            <TouchableOpacity onPress={sendNewMessage}>
              <View style={styles.rightView}>
                <Image style={styles.sendIcon} source={Images.send} />
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      {/* <LoadingView loading={isLoading} /> */}
    </>
  );
};

export default NewChat;
