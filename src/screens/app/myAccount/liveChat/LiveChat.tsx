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
import { AppStackProps } from "../../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../../navigations/NavigationScreens";
import {
  Header,
  MessageHeader,
  CustomTextInput,
  TextInputMessage,
} from "../../../../components";
import { ConnectionCard, NoResult, AddMedia, MessageCard } from "../../chat/templates";
import styles from "../../chat/newChat/NewChat.styles.ts";
import { showToast } from "../../../../../constants/Methods";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../../constants/Dimentions";
import { SocketContext } from "./../../../../socket/SocketProvide";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import { request, PERMISSIONS } from "react-native-permissions";
import RBSheet from "react-native-raw-bottom-sheet";
import AntDesign from "react-native-vector-icons/AntDesign";
import { uploadImageForChat } from "../../../../services/appServices";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";

type NewChatScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.NewChat
>;

const LiveChat: FC = (props: any) => {
  const navigation = useNavigation<NewChatScreenNavigationType>();
  const orderID = 161;
  const serviceStationID = 9;
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const { userProfile } = useSelector((state: any) => state?.account);
  const mapRef = React.useRef<MapView>(null);
  const chatListRef = useRef<FlatList>(null);
  const { socketRef } = useContext<any>(SocketContext);
  console.log('socketRef---->', socketRef)
  const [didKeyboardShow, setKeyboardShow] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [allMessages, setAllMessage] = useState<any>([]);
  const [inputHeight, setInputHeight] = useState(36);
  const [messageField, setMessageField] = useState<any>("");
  const [keyboardOffset, setKeyboardOffset] = useState(0);
  const filterModel = useRef<any>(null);
  const [avatarSource, setAvatarSource] = useState<any>({
    uri: null
  });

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
    socketRef.on("connected", () => { });
    const join_Data = {
      from_user: userProfile?.data?.id,
      to_user: serviceStationID,
      // order_id: orderID,
    };
    console.log('join_Data-->', join_Data)
    socketRef.emit("join_room_admin", join_Data);
    return () => {
      socketRef.emit("join_room_admin", {
        from_user: "",
        to_user: "",
        // order_id: "",
      });
    };
  }, []);

  useEffect(() => {
    socketRef.on("get_chat_admin", (data: any) => {
      console.log('msg_data?.dataValues-------->', data?.data?.chatData);

      setMessageField("");
      setAllMessage([...data?.data?.chatData]);
    });
  }, []);

  // useEffect(() => {
  //   socketRef.on("chat_message", (msg: any) => {
  //     setAllMessage((oldArray: any) => [...oldArray, msg.meta.data]);
  //     // setAllMessage((prev: any) => prev.concat(msg.meta.data));
  //   });
  // }, []);

  useEffect(() => {
    socketRef.on("chat_message_admin", (payload: any) => {
      //  console.log('msg_data_payload------>',payload.meta?.data);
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

  const onChangeSearchText = async (text: any) => { };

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

  const sendNewMessage = async (img: string = "", fileName: string = "") => {
    console.log('sendNewMessage==>', img, fileName);

    if (img != "" || messageField.trim() != "") {
      const user = {
        from_user: userProfile?.data?.id,
        to_user: serviceStationID,
        content: messageField == "" ? fileName : messageField,
        // order_id: 161,
        chat_type: "1",
        fileupload: img
      };
      console.log('user-sendMsg-->', user)
      socketRef.emit("chat_message_admin", user, (res: any) => {
        console.log('emit-res-->', res)
      });
      const today = new Date();
      const dayOfWeek = today.getDay(); // Returns 0 (Sunday) to 6 (Saturday)
      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      const hours: any = today.getHours();
      console.log("Today is " + days[dayOfWeek], hours > '08');
      if (days[dayOfWeek] == "Saturday" || days[dayOfWeek] == "Sunday" || days[dayOfWeek] == "Monday" ||
        days[dayOfWeek] == "Tuesday" || days[dayOfWeek] == "Wednesday" || days[dayOfWeek] == "Thursday") {
        if (hours < '08' || hours > '23') {
          Toast.show({
            type: "success",
            text2: t("Our Support team"),
            position: 'bottom'
          });
        }
      } else if (days[dayOfWeek] == "Friday") {
        if (hours < '11' || hours > '16') {
          Toast.show({
            type: "success",
            text2: t("Our Support team"),
            position: 'bottom'
          });
        }
      }
      setMessageField("");
    }
  };


  //for image select/upload

  const takePhoto = async () => {
    filterModel.current.close();
    let granted;
    if (Platform.OS == "android") {
      granted = await takeCameraPermissionAndroid();
      if (granted) {
        let result: any = await launchCamera({
          cameraType: "back",
          mediaType: "photo",
          saveToPhotos: true,
        });
        uploadImage(result?.assets[0]?.uri, result?.assets[0]?.fileName);
        if (result && result?.assets[0] && result?.assets[0]?.uri) {
          resize(result?.assets[0]);

        }
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: "Gallery permission denied",
        });
      }
    } else {
      await request(PERMISSIONS.IOS.CAMERA).then((result) => {

        if (result === "granted") {
          setTimeout(async () => {
            let result: any = await launchCamera({
              cameraType: "back",
              mediaType: "photo",
              saveToPhotos: true,
            });
            uploadImage(result?.assets[0]?.uri, result?.assets[0]?.fileName);
            if (result && result?.assets[0] && result?.assets[0]?.uri) {
              resize(result?.assets[0]);

            }
          }, 1000);
        } else {
          // navigation.navigate("Permission", { type: "Camera" });
        }
      });
    }
  };

  const takeCameraPermissionAndroid = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: "App Camera Permission",
          message: "App needs access to your camera ",
        }
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        return granted;
      } else {
        console.log("Camera permission denied...");
      }
    } catch (err) {
      console.warn(err);
    }
  };

  const takeGalleryPermissionAndroid = async () => {
    try {
      const granted = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE
      );
      if (granted) {
        return granted;
      } else {
      }
    } catch (err) {
      console.log("Camera permission error", err);
    }
  };

  const pickImage = async () => {
    filterModel.current.close();
    if (Platform.OS == "android") {
      let granted = await takeCameraPermissionAndroid();

      if (granted) {
        let result: any = await launchImageLibrary({
          mediaType: "photo",
          //  selectionLimit: 6,
          quality: 0.4,
        });
        uploadImage(result?.assets[0]?.uri, result?.assets[0]?.fileName);
        if (!result.cancelled) {
          resize(result?.assets[0]);
        }
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: "Gallery permission denied",
        });
      }
    } else {
      await request(PERMISSIONS.IOS.PHOTO_LIBRARY).then((result: any) => {
        if (result === "granted") {
          setTimeout(async () => {
            let result: any = await launchImageLibrary({
              mediaType: "photo",
              //  selectionLimit: 6,
              quality: 0.4,
            });
            // console.log('selectedIMageUri',result)
            uploadImage(result?.assets[0]?.uri, result?.assets[0]?.fileName);
            if (!result.cancelled) {
              resize(result?.assets[0]);
            }

          }, 1000);

        } else {
          Toast.show({
            type: "error",
            // text1: t("error"),
            text2: "Gallery permission denied",
          });
        }
      });
    }
  };

  const resize = (value: any) => {
    if (!value || !value.uri) return;
    ImageResizer.createResizedImage(
      value.uri,
      300,
      300,
      "PNG",
      80,
      0,
      undefined,
      false,
      {
        mode: "contain",
        onlyScaleDown: false,
      }
    )
      .then((result: any) => {
        setAvatarSource({ uri: result.uri });
      })
      .catch((err: any) => {
        Alert.alert("Unable to resize the photo");
      });
  };

  const uploadImage = async (imgUrl: any, fileName: any) => {
    // console.log('selectedIMageUri',imgUrl,fileName)
    try {
      setLoading(true);
      const lang = await AsyncStorage.getItem("@Language");
      const formData = new FormData();
      if (imgUrl) {
        formData.append("swsupload", {
          uri:
            Platform.OS == "ios"
              ? imgUrl?.replace("file://", "")
              : imgUrl,
          type: "image/jpeg",
          name: fileName,
        });
      } else {
      }
      // console.log('formData-->',JSON.stringify(formData))

      uploadImageForChat(formData).then((response) => {
        setLoading(false);
        // debugger;
        // console.log('uploadImageResponse',response);
        if (response?.meta?.status == true) {
          sendNewMessage(response?.data?.uploadUrl, fileName);
          // sendNewMessage('https://picsum.photos/200/300', fileName);

          setAvatarSource(null);
        } else {
          Toast.show({
            type: "error",
            text2: response?.meta?.msg,
          });
        }
      });
    } catch (err: any) {
      console.log('err', err)
      Toast.show({
        type: "error",
        text2: err.response?.data?.message,
      });
    } finally {
    }
  }


  const handleContentSizeChange = (event: any) => {
    setInputHeight(event.nativeEvent.contentSize.height); // Update height based on content size change
  };

  const _keyExtractor = (item: any, index: any) => index.toString();

  const _renderMessageItem = (message: any) => {
    return <MessageCard message={message} />;
  };

  return (
    <>
      <SafeAreaView style={styles.safeArea} />
      <View style={styles.container}>
        <MessageHeader
          leftIcon={Images.arrow_left}
          onPressLeft={() => navigation.goBack()}
          title={`Live Chat`}
          textStyle={styles.headerTitle}
        //  data={selectedItem}
        //onPressRight={() => onPressUsers()}
        />

        <View style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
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
                  // width: wp(75),
                  flex: 1
                },
              ]}
              selectionColor={"#22243a"}
              onChangeText={(text: any) => handleChange(text)}
              onSubmitEditing={(event: any) => {
                Keyboard.dismiss();
              }}
              onContentSizeChange={handleContentSizeChange}
            />
            <TouchableOpacity onPress={() => filterModel.current.open()}>
              <View style={styles.rightView}>
                {/* <Image style={styles.sendIcon} source={Images.add_icon} /> */}
                <AntDesign name="plus" style={{ fontSize: 25, color: 'white' }} />
              </View>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => sendNewMessage()}>
              <View style={styles.rightView}>
                <Image style={styles.sendIcon} source={Images.send} />
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <RBSheet
        ref={filterModel}
        height={moderateScale(160)}
        openDuration={250}
        closeOnDragDown={true}
        animationType="fade"
        customStyles={{
          container: styles.bottomSheetContainer,
          draggableIcon: styles.draggableIconStyle,
        }}
      >
        <AddMedia
          TakePhoto={() => takePhoto()}
          SelectImages={() => pickImage()}
        />
      </RBSheet>
      {/* <LoadingView loading={isLoading} /> */}
    </>
  );
};

export default LiveChat;
