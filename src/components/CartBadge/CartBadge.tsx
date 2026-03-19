import React, { FC } from "react";
import { Image, View, Text } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import styles from "./CartBadge.styles";
import { Images, Colors } from "../../constants";
import { useTranslation } from "react-i18next";
import TouchableOpacity from "../TouchableOpacity/touchableOpacity";
import CartBadgeProps from "./CartBadgeProps.interface";

const CartBadge: FC<CartBadgeProps> = ({ onPress, cartItemCount = 1 }) => {
  const { t } = useTranslation();
  const { cartList } = useSelector((state: any) => state?.common);
  const products =
    cartList &&
    cartList.data &&
    cartList.data.cart_products &&
    cartList.data.cart_products.length
      ? cartList.data.cart_products.length
      : 0;
  const services =
    cartList &&
    cartList.data &&
    cartList.data.cart_servies &&
    cartList.data.cart_servies.length
      ? cartList.data.cart_servies.length
      : 0;
  const count = products + services;
  return (
    <TouchableOpacity onPress={() => onPress && onPress?.()}>
      <View style={styles.cartIconContainer}>
        <Image
          source={Images.cart_icon}
          style={[styles.cartIcon, { tintColor: Colors.black }]}
          resizeMode="contain"
        />
        {count && count > 0 ? (
          <View style={styles.badgeContainer}>
            <Text style={styles.badgeText}>{count}</Text>
          </View>
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

export default CartBadge;
