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
} from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import MapView, { Callout, Marker } from "react-native-maps";
import { request, PERMISSIONS } from "react-native-permissions";
import { DrawerActions, CommonActions } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import RBSheet from "react-native-raw-bottom-sheet";
import { moderateScale } from "react-native-size-matters";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import ImageResizer from "@bam.tech/react-native-image-resizer";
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

type NewChatScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.NewChat
>;

const NewChat: FC = (props: any) => {
  const navigation = useNavigation<NewChatScreenNavigationType>();
  const orderID = props?.route?.params?.orderID;

  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const { userProfile } = useSelector((state: any) => state?.account);

  const mapRef = React.useRef<MapView>(null);
  const chatListRef = useRef<FlatList>(null);
  const filterModel = useRef(null);
  // const { socketRef } = useContext<any>(SocketContext);

  const [isNew, setNew] = useState(false);
  const [selectedItem, setSelectedItem] = useState("");
  const [searchData, setSearchData] = useState([]);
  const [images, setImages] = useState([]);
  const [messageImages, setMessageImages] = useState([]);
  const [isImageView, setIsImageView] = useState(false);
  const [location, setLocation] = useState(null);
  const [didKeyboardShow, setKeyboardShow] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [allMessages, setAllMessage] = useState<any>([]);
  const [inputHeight, setInputHeight] = useState(36);
  const [mediaType, setMediaType] = useState("");
  // debugger;
  // let searchField, messageField;
  const messageData = [
    {
      message:
        "Lorem Ipsum is simply dummy text  belief, Lorem Ipsum is not simply random text  belief, Lorem Ipsum is not simply random text",
      otherSender: false,
      id: 1,
    },
    {
      message:
        "Contrary to popular belief, Lorem Ipsum is not simply random text",
      otherSender: true,
      id: 2,
    },
    {
      message:
        "Lorem Ipsum is simply dummy text Lorem Ipsum is simply dummy text",
      otherSender: false,
      id: 3,
    },
    {
      message:
        "Contrary to popular belief, Lorem Ipsum is not simply random text",
      otherSender: true,
      id: 4,
    },
    {
      message: "Lorem Ipsum is simply dummy text",
      otherSender: false,
      id: 5,
    },
    {
      message:
        "Lorem Ipsum is simply dummy text Lorem Ipsum is simply dummy text Lorem Ipsum is simply dummy text",
      otherSender: false,
      id: 6,
    },
    {
      message: "Lorem Ipsum is simply dummy text",
      otherSender: false,
      id: 7,
    },
    {
      message:
        "Contrary to popular belief, Lorem Ipsum is not simply random text",
      otherSender: true,
      id: 8,
    },
  ];
  const [state, setState] = useState({
    search: "",
    message: "",
  });
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      "keyboardDidShow",
      () => {
        setKeyboardShow(true);
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      "keyboardDidHide",
      () => {
        setKeyboardShow(false);
      }
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  // useEffect(() => {
  //   socketRef.on("connected", () => {
  //     const join_Data = {
  //       from_user: userProfile?.data?.id,
  //       to_user: orderID,
  //     };
  //     socketRef.emit("join_room", join_Data);
  //     return () => {
  //       socketRef.emit("join_room", {
  //         from_user: "",
  //         to_user: "",
  //       });
  //     };
  //   });
  // }, [isFocused]);

  // useEffect(() => {
  //   socketRef.on("get_chat", (data: any) => {
  //     setAllMessage([...data.data]);
  //   });
  // }, []);

  // useEffect(() => {
  //   socketRef.on("chat_message", (msg: any) => {
  //     setAllMessage((prev: any) => prev.concat(msg.data));
  //   });
  // }, []);

  const handleChange = (value: any, name: any) => {
    setState((prevState) => ({
      ...prevState,
      [name]: value,
    }));
    if (name == "search") {
      onChangeSearchText(value);
    }
  };

  const onChangeSearchText = async (text: any) => {};

  const goBack = () => {
    navigation.goBack();
  };

  const onPressUsers = () => {
    // navigation.navigate("MessageUsers", { data: messageData });
  };
  const itemSelect = (item: any) => {
    // debugger;
    setSelectedItem(item);
    setSearchData([]);
    setNew(false);
    setState((prevState) => ({
      ...prevState,
      search: "",
    }));
  };
  const onPressItem = () => {};

  const onPressImages = (item: any) => {
    if (item && item.contentUrl) {
      var arr: any = [];
      arr.push({ url: item.contentUrl });
      setImages(arr);
      setIsImageView(true);
    }
  };

  const removeAttachmentItem = (item: any, index: any) => {
    const items = messageImages.filter((sitem) => sitem !== item);
    setMessageImages(items);
  };

  const sendNewMessage = async () => {
    if (state.message.trim() != "") {
      const user = {
        from_user: userProfile?.data?.id,
        to_user: orderID,
        content: state.message,
        order_id: orderID,
        chat_type: "1",
      };
      socketRef.emit("chat_message", user);
    }
  };

  const takePhoto = async () => {
    setMediaType("image");
    filterModel.current.close();
    let granted;
    if (Platform.OS == "android") {
      granted = await takeCameraPermissionAndroid();
      if (granted) {
        let result = await launchCamera({
          cameraType: "back",
          mediaType: "photo",
          saveToPhotos: true,
        });
        if (result && result?.assets[0] && result?.assets[0]?.uri) {
          resize(result?.assets[0]);
        }
      } else showToast("Camera permission denied", "danger");
    } else {
      await request(PERMISSIONS.IOS.CAMERA).then((result) => {
        if (result === "granted") {
          setTimeout(async () => {
            let result = await launchCamera({
              cameraType: "back",
              mediaType: "photo",
              saveToPhotos: true,
            });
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
      const granted = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.CAMERA
      );
      if (granted) {
        return granted;
      } else {
      }
    } catch (err) {
      console.log("Camera permission error", err);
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
    setMediaType("image");
    filterModel.current.close();
    if (Platform.OS == "android") {
      let granted = await takeGalleryPermissionAndroid();
      if (granted) {
        let result = await launchImageLibrary({
          mediaTypes: "photo",
          allowsEditing: true,
          //  selectionLimit: 6,
          quality: 0.4,
        });

        if (!result.cancelled) {
          resize(result?.assets[0]);
        }
      } else showToast("Gallery permission denied", "danger");
    } else {
      await request(PERMISSIONS.IOS.PHOTO_LIBRARY).then((result) => {
        if (result === "granted") {
          setTimeout(async () => {
            let result = await launchImageLibrary({
              mediaTypes: "photo",
              allowsEditing: true,
              //  selectionLimit: 6,
              quality: 0.4,
            });
            if (!result.cancelled) {
              var data = result?.assets;
              data &&
                data.map((img) => {
                  // imageUri.push(img.uri);
                  resize(img);
                });

              //  resize(result?.assets[0]);
            }
          }, 1000);
        } else {
          navigation.navigate("Permission", { type: "Gallery" });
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
      .then((result) => {
        // console.log(result, "after resize");
        // setMessageImages([...messageImages, result.uri]);
        setMessageImages([result.uri]);
      })
      .catch((err) => {
        Alert.alert("Unable to resize the photo");
      });
  };

  const _renderItem = (item: any, index: any) => {
    return (
      <View style={styles.imageItemView}>
        <Image style={styles.imageItem} source={{ uri: item }} />
        <TouchableOpacity
          onPress={() =>
            setTimeout(() => {
              removeAttachmentItem(item, index);
            }, 0)
          }
          style={styles.imageIcon}
        >
          {/* <VectorIcon
            name={"close"}
            groupName={"AntDesign"}
            size={15}
            color={Colors.White80Percent}
          /> */}
        </TouchableOpacity>
      </View>
    );
  };

  const _keyExtractor = (item: any, index: any) => index.toString();

  const _renderMessageItem = (message: any) => {
    const isOtherSender = "";
    //  message?.fromUserGUID !== userData?.user?.guid ? true : false;

    return (
      <MessageCard
        sender_id={message.SenderID}
        otherSender={message.otherSender}
        message={message}
        //key={message.id}
        onImagePress={() => onPressImages(message)}
      />
    );
  };

  return (
    <>
      {!isNew ? (
        <SafeAreaView
          style={[{ flex: 0, backgroundColor: Colors.backgroundColor }]}
        />
      ) : null}

      <View style={{ flex: 1, backgroundColor: Colors.backgroundColor }}>
        {!isNew ? (
          <MessageHeader
            leftIcon={Images.arrow_left}
            onPressLeft={() => navigation.goBack()}
            //  style={{ backgroundColor: "#ffffff" }}
            title={"Service Station Name"}
            textStyle={styles.headerTitle}
            data={selectedItem}
            onPressRight={() => onPressUsers()}
          />
        ) : (
          <View style={styles.headingContainer}>
            <Header
              leftIcon={Images.arrow_left}
              title={t("New Message")}
              onPress={goBack}
            />
          </View>
        )}
        <View style={{ flex: 1, backgroundColor: Colors.backgroundColor }}>
          {/* {isNew ? (
            <>
              <View style={styles.searchMessagesView}>
                <CustomTextInput
                  textInputViewStyle={styles.textInputViewstyle}
                  placeHolder={"Search User"}
                  placeHolderColor={Colors.placeHolderColor}
                  onChangeText={(text) => handleChange(text, "search")}
                  multiline={false}
                  keyboardType="default"
                  returnKeyType="next"
                  textInputStyle={styles.textInputStyle}
                  inputMenthod={(input: any) => {
                    searchField = input;
                  }}
                  onFocus={() => handleChange(true, "searchField")}
                  onBlur={() => handleChange(false, "searchField")}
                  onSubmitEditing={(event) => {
                    Keyboard.dismiss();
                  }}
                  autoCapitalize={"sentences"}
                />
                <Image source={Images.search_icon} style={styles.searchIcon} />
              </View>
              <View style={styles.searchView}>
                {searchData && searchData.length > 0 ? (
                  <>
                    <FlatList
                      showsVerticalScrollIndicator={false}
                      showsHorizontalScrollIndicator={false}
                      style={styles.searchList}
                      data={searchData}
                      ListEmptyComponent={() => (
                        <View style={styles.searchListEmpty}>
                          <Text style={styles.emptyText}>
                            {"No data found!"}
                          </Text>
                        </View>
                      )}
                      renderItem={({ item, index }) => (
                        <ConnectionCard
                          onPressItem={() => itemSelect(item)}
                          item={item}
                          index={index}
                        />
                      )}
                    />
                  </>
                ) : state.search && state.search.trim() != "" && !isLoading ? (
                  <NoResult />
                ) : null}
              </View>
            </>
          ) : null} */}
          <View style={styles.chatListContainer}>
            <FlatList
              ref={chatListRef}
              inverted
              showsHorizontalScrollIndicator={false}
              showsVerticalScrollIndicator={false}
              data={allMessages}
              keyExtractor={_keyExtractor}
              renderItem={({ item }) => _renderMessageItem(item)}
              onEndReachedThreshold={5}
            />
          </View>

          {messageImages && messageImages.length > 0 && !isNew ? (
            <View
              style={[
                styles.messageImageContainer,
                {
                  marginBottom:
                    didKeyboardShow && Platform.OS === "ios"
                      ? hp(42)
                      : moderateScale(28),
                },
              ]}
            >
              <View style={styles.imageTextContainer}>
                <View style={styles.imageTextInput}>
                  <TextInput
                    inputMenthod={(input: any) => {
                      messageField = input;
                    }}
                    placeholderTextColor={"grey"}
                    placeholder={"Type..."}
                    keyboardType="default"
                    autoCorrect={false}
                    value={state.message}
                    autoCapitalize="none"
                    blurOnSubmit={false}
                    isFocused={true}
                    onFocus={() => handleChange(true, "messageField")}
                    onBlur={() => handleChange(false, "messageField")}
                    onChangeText={(text) => handleChange(text, "message")}
                    multiline={true}
                    style={{ backgroundColor: "white", height: 70 }}
                  />
                </View>
                <FlatList
                  horizontal={true}
                  style={styles.imageList}
                  data={messageImages}
                  renderItem={({ item, index }) => _renderItem(item, index)}
                />
              </View>
              <View
                style={{
                  flexDirection: "column",
                  justifyContent: "flex-end",
                }}
              >
                {/* <TouchableOpacity
                  onPress={() => filterModel.current.open()}
                  style={{ marginBottom: 5 }}
                >
                  <View style={styles.attachment}>
                    <VectorIcon
                      name={"image-outline"}
                      groupName={"Ionicons"}
                      size={22}
                      color={Colors.white}
                    />
                  </View>
                </TouchableOpacity> */}
                <TouchableOpacity
                  onPress={sendNewMessage}
                  style={styles.sendTile}
                >
                  <View style={styles.attachSendView}>
                    <Image source={Images.send} style={styles.sendIcon} />
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          ) : !isNew ? (
            <View
              style={[
                styles.newMessageView,
                {
                  marginBottom:
                    didKeyboardShow && Platform.OS === "ios"
                      ? hp(42)
                      : moderateScale(30),
                },
              ]}
            >
              {/* <View style={styles.newAttachmentView}>
                <TouchableOpacity onPress={() => filterModel.current.open()}>
                  <View style={styles.newAttachmentImage}>
                    <VectorIcon
                      name={"image-outline"}
                      groupName={"Ionicons"}
                      size={22}
                      color={Colors.Grey80Percent}
                    />
                  </View>
                </TouchableOpacity>
              </View> */}
              <TextInputMessage
                rightIcon={Images.send}
                inputMenthod={(input: any) => {
                  messageField = input;
                }}
                placeholder={"Type..."}
                placeholderTextColor={Colors.black}
                keyboardType="default"
                autoCorrect={false}
                value={state.message}
                autoCapitalize="none"
                blurOnSubmit={false}
                viewTextStyle={styles.textInput}
                underlineColorAndroid="transparent"
                isFocused={true}
                onFocus={() => handleChange(true, "messageField")}
                onBlur={() => handleChange(false, "messageField")}
                onChangeText={(text: any) => handleChange(text, "message")}
                onSubmitEditing={(event: any) => {
                  Keyboard.dismiss();
                }}
                messageLenght={state.message.length}
                multiline={true}
                onContentSizeChange={(event: any) => {
                  setInputHeight(event.nativeEvent.contentSize.height);
                }}
                inputHeight={inputHeight}
                onPressSend={() => sendNewMessage()}
              />
            </View>
          ) : null}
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

export default NewChat;
