import React, { FC, useState, useEffect } from "react";
import { View, FlatList, RefreshControl, Alert, Text } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useDispatch, useSelector } from "react-redux";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppStackProps } from "../../../../@types";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import { Button, Header, CommonLoader } from "../../../../components";
import { Images } from "../../../../constants";
import styles from "./AddressList.styles";
import { AddressCard } from "../templates";
import { useAppDispatch } from "../../../../store/dispatchHooks";
import { getAddresses } from "../../../../store/slices/accountSlice";
import { deleteAddress } from "../../../../services/appServices";

type AddressListScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.AddressList
>;

const AddressList: FC = (props: any) => {
  const { t } = useTranslation();
  const data = props?.route?.params;
  const navigation = useNavigation<AddressListScreenNavigationType>();
  const { addresses } = useSelector((state: any) => state?.account);
  const isFocused = useIsFocused();
  const dispatch = useAppDispatch();
  const [more, setMore] = React.useState(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<any>();

  useEffect(() => {
    fetchAddresses();
  }, [isFocused]);

  useEffect(() => {
    if (addresses && !addresses.isLoading) {
      setRefreshing(false);
    }
  }, [addresses?.isLoading]);

  const fetchAddresses = async () => {
    const lang = await AsyncStorage.getItem("@Language");

    dispatch(getAddresses(lang));
  };
  const fetchData = () => {
    setRefreshing(true);
    fetchAddresses();
  };

  const goBack = () => {
    navigation.goBack();
  };

  const onEditAction = (data: any) => {
    navigation.navigate(NavigationScreens.AddAddress, { data: data });
  };

  const handleSubmit = () => {
    navigation.navigate(NavigationScreens.AddAddress, { data: {} });
  };

  const handleDelete = async (item: any) => {
    setLoading(true);
    setSelectedItem(item);
    const lang = await AsyncStorage.getItem("@Language");
    let formData = {
      address_id: item.id,
    };

    deleteAddress(formData, lang).then((response) => {
      setLoading(false);
      console.log('deleteAddressRes-->>',response);
      if (response.status === true) {
        fetchAddresses();
        Toast.show({
          type: "success",
          // text1: t("success"),
          text2: response?.msg,
        });
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.data?.msg,
        });
      }
    });
  };

  const onDeleteAction = (item: any) => {
    if (item && item.address_default == 1) {
      Toast.show({
        type: "error",
        // text1: t("error"),
        text2: t("aa_cannot_delete_default"),
      });
      return false;
    }
    Alert.alert(
      t("aa_confirm_delete"),
      t("aa_delete_sure"),
      [
        {
          text: t("cancel"),
          style: "cancel",
        },
        {
          text: t("delete"),
          onPress: () => handleDelete(item),
        },
      ],
      { cancelable: true }
    );
  };

  const _renderAddressItem = (item: any) => {
    return (
      <AddressCard
        item={item}
        onPressDelete={onDeleteAction}
        onPressEdit={onEditAction}
        loading={loading}
        selectedItem={selectedItem}
      />
    );
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("ab_address_book")}
        onPress={goBack}
      />
      {addresses && addresses.data && addresses.data.length > 0 ? (
        <FlatList
          contentContainerStyle={styles.addressList}
          data={addresses?.data}
          renderItem={({ item }) => _renderAddressItem(item)}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={fetchData} />
          }
        />
      ) : (
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Text style={styles.emptyText}>{t("aa_no_address")}</Text>
        </View>
      )}

      <View style={styles.bottom}>
        <Button
          onPress={handleSubmit}
          style={styles.btn}
          titleStyle={styles.btnTxt}
          title={t("rb_add_new_address")}
        />
      </View>
      {addresses && addresses.isLoading && <CommonLoader loading={true} />}
    </View>
  );
};

export default AddressList;
