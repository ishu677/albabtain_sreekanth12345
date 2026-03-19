import React, { FC, useRef } from "react";
import { Text, TextInput, View, Image, ActivityIndicator } from "react-native";
import { useTranslation } from "react-i18next";
import TextView from "../TextView/TextView";
import styles from "./FloatingTextInput.styles";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../constants/Dimentions";

import { Colors, Images } from "../../constants";
import TouchableOpacity from "../TouchableOpacity/touchableOpacity";
import { moderateScale } from "react-native-size-matters";
import FloatingTextInputProps from "./FloatingTextInputProps.interface";

const FloatingTextInput: FC<FloatingTextInputProps> = ({
  label,
  value,
  style,
  onChangeText,
  isDisabled,
  returnKeyType,
  isSecure,
  pointerEvents,
  isRequired,
  onSecureTextPress,
  error,
  touched,
  keyboardType,
  multiline,
  placeholder,
  leftIcon,
  rightIcon,
  coupon,
  containerStyle,
  inputStyle,
  isPhone,
  textAlignVertical,
  maxLength,
  onCouponsPress,
  onCouponRemovePress,
  onPhoneEditPress,
  onCouponsChangePress,
  isloading,
}) => {
  const inputRef = useRef<TextInput>(null);
  const { t } = useTranslation();

  return (
    <View style={style}>
      <View
        style={[
          styles.container,
          containerStyle,
          {
            borderColor:
              error && touched ? Colors.ERROR[100] : Colors.NEUTRAL[300],
          },
          {
            backgroundColor:
              isDisabled == true ? Colors.placeHolderColor1 : Colors.white,
          },
        ]}
      >
        {leftIcon && (
          <Image
            source={leftIcon}
            style={styles.leftIcon}
            resizeMode="contain"
          />
        )}
        <TextInput
          style={[
            styles.input,
            {
              height: multiline ? moderateScale(130) : hp(6.5),
            },
            onSecureTextPress && { width: wp(80) },
            inputStyle,
          ]}
          ref={inputRef}
          value={value}
          placeholder={placeholder}
          pointerEvents={pointerEvents}
          autoCapitalize="none"
          keyboardType={keyboardType}
          onChangeText={(text: string) => onChangeText(text)}
          secureTextEntry={isSecure}
          returnKeyType={returnKeyType}
          editable={!isDisabled}
          multiline={multiline}
          placeholderTextColor={Colors.black}
          textAlignVertical={textAlignVertical}
          maxLength={maxLength}
          // importantForAutofill="no"
          
        />

        {rightIcon && isPhone ? (
          <TouchableOpacity
            style={styles.phoneIconView}
            onPress={() => onPhoneEditPress && onPhoneEditPress?.()}
          >
            <Image
              source={rightIcon}
              style={styles.rightIcoMobile}
              resizeMode="contain"
              tintColor={Colors.primaryColor}
            />
          </TouchableOpacity>
        ) : rightIcon ? (
          <Image
            source={rightIcon}
            style={styles.rightIcon}
            resizeMode="contain"
          />
        ) : null}
        {coupon && (
          <View style={styles.couponTile}>
            <View style={styles.line}></View>
            {isloading ? (
              <View style={styles.indicatorStyle}>
                <ActivityIndicator color={Colors.primaryColor} />
              </View>
            ) : isDisabled ? (
              <View style={styles.couponAppliedView}>
                <Text style={styles.appliedText}>{coupon}</Text>
                <TouchableOpacity
                  onPress={() => onCouponRemovePress && onCouponRemovePress?.()}
                >
                  <Image
                    source={Images?.delete_icon}
                    style={styles.deleteIcon}
                    resizeMode="contain"
                    tintColor={Colors.primaryColor}
                  />
                </TouchableOpacity>
              </View>
            ) : !isDisabled && value == "" ? (
              <TouchableOpacity
                onPress={() => onCouponsChangePress && onCouponsChangePress?.()}
              >
                <Text style={styles.couponText}>{coupon}</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                onPress={() => onCouponsPress && onCouponsPress?.()}
              >
                <Text style={styles.couponText}>{coupon}</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
        {onSecureTextPress && (
          <TouchableOpacity
            style={styles.secureBtn}
            onPress={() => onSecureTextPress()}
          >
            <Image
              source={isSecure ? Images.eye_close : Images.eye_open}
              style={styles.eyeStyle}
            />
          </TouchableOpacity>
        )}
      </View>
      {error && touched && (
        <TextView style={isPhone ? styles.phoneError : styles.error}>
          {error}
        </TextView>
      )}
    </View>
  );
};

export default FloatingTextInput;
