import React, { FC } from "react";
import { Image, View, Text } from "react-native";
import styles from "./MessageHeader.styles";
import { Colors, Fonts, Images } from "../../constants";
import { useTranslation } from "react-i18next";
import TouchableOpacity from "../TouchableOpacity/touchableOpacity";
import MessageHeaderProps from "./MessageHeaderProps.interface";
import { RFValue } from "react-native-responsive-fontsize";
import { useNavigation } from "@react-navigation/native";

const MessageHeader: FC<MessageHeaderProps> = ({
  textColor,
  leftIcon,
  style,
  textStyle,
  title,
  onPressRight,
  onPressLeft,
  data = {},
  vihicleScreen,
  addVehicleOnprees
  
}) => {
  const { t } = useTranslation();
  const colorCode = ["#E83882", "#2994FF", "#736DFA", "#152766"];
  const getInitials = (fullName: string) => {
    const allNames = fullName?.trim().split(" ");
    const initials = allNames.reduce((acc, curr, index) => {
      if (index === 0 || index === allNames.length - 1) {
        acc = `${acc}${curr.charAt(0).toUpperCase()}`;
      }
      return acc;
    }, "");

    return initials;
  };

  const navigation:any = useNavigation<any>()

  return (
    <View
      style={[
        styles.container,
        style && style,
        {
          borderBottomWidth: data ? 1 : 1,
          borderBottomColor: Colors.white,
        },
      ]}
    >
      {/************* leftText or Left Icon ***************/}
      <View style={styles.leftTile}>
        {leftIcon && (
          <TouchableOpacity onPress={() => onPressLeft && onPressLeft?.()}>
            <Image style={styles.leftIcon} source={leftIcon} />
          </TouchableOpacity>
        )}
      </View>
      {/*************  Title  ***************/}
      <View style={styles.titleTile}>
        {data && (data?.guid || data?.id) ? (
          <View style={styles.dataView}>
            {data.profilImage ? (
              <Image
                style={styles.avatar}
                source={{ uri: data?.profilImage }}
              />
            ) : (
              <View style={styles.avatarCountTile}>
                <View style={styles.avatarCount}>
                  <Text style={styles.avatarInitials}>
                    {getInitials(data?.name)}
                  </Text>
                </View>
              </View>
            )}
            <Text
              style={[
                styles.titleText,
                {
                  color: textColor ? textColor : Colors.black,
                  ...textStyle,
                },
              ]}
            >
              {data?.name}
            </Text>
          </View>
        ) : (
          <View>
          <Text
            style={[
              styles.titleText,
              {
                color: textColor ? textColor : Colors.black,
                ...textStyle,
              },
            ]}
          >
            {title}
          </Text>
             
          </View>
        )}
      </View>
      
      {/*********************  Right Text  ***********************/}
      {vihicleScreen ?
        <TouchableOpacity onPress={()=>addVehicleOnprees()} style={{alignSelf:'flex-end',}} >
          <Text
            style={[
              {
                color: Colors.primaryColor2,
                fontSize: RFValue(10),
                textTransform: "capitalize",
                fontFamily:Fonts.Montserrat_SemiBold,
            
              },
            ]}
          >
            {t('AddNewVehicle')}
          </Text>

        </TouchableOpacity>
        :
        <View/>

      }
    </View>
  );
};

export default MessageHeader;
