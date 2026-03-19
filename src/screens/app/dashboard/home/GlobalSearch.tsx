import React, { FC, useEffect, useState } from "react";
import {
    View,
    FlatList,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
} from "react-native";
import { useNavigation, useIsFocused, } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AppStackProps } from "../../../../@types";
import { Colors, Fonts, Images, } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import styles from "./Home.styles";
import { CommonLoader, FloatingTextInput, Header, ProgressImage, TextView, } from "../../../../components";
import { useAppDispatch } from "../../../../store/dispatchHooks";
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from "../../../../constants/Dimentions";
import { moderateScale, scale } from "react-native-size-matters";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";
import { myGlobalList } from "../../../../services/appServices";
import { RFValue } from "react-native-responsive-fontsize";
import { Text } from "react-native";
import { encryptBody } from "../../../../helpers/AncryptDecrpt";

type HomeScreenNavigationType = NativeStackNavigationProp<
    AppStackProps,
    NavigationScreens.Home
>;

const GlobalHomeSearch: FC = () => {
    const navigation = useNavigation<any>();
    const { t } = useTranslation();
    const isFocused = useIsFocused();
    const [search, setSearch] = useState<any>('')
    const [loading, setLoading] = useState<boolean>(true);
    const [listData, setListData] = useState<any>([]);
    const [emptyData, setEmptyData] = useState<string>('');
    const [selectedItems, setSelectedItems] = useState<any>([]);

    useEffect(() => {
        setLoading(!loading)
    }, [isFocused]);

    // *******************************************fetchGlobalList******************************************

    // const fetchGlobalList = async () => {
    //     const lang = await AsyncStorage.getItem("@Language");
    //     setLoading(true);
    //     myGlobalList(lang, search).then((response: any) => {
    //         setLoading(false);
    //         if (response.status === true) {
    //             setListData(response.data)
    //             setEmptyData('')
    //         } else if (response.status === false) {
    //             setEmptyData('Data not found')
    //         } else {
    //             Toast.show({
    //                 type: "error",
    //                 text2: response?.msg,
    //             });
    //             setEmptyData('')
    //         }
    //     });
    // };
    // *******************************************_handleSearch******************************************

    const _handleSearch = async (txt: any) => {
        setSearch(txt)
        if (txt?.length >= 3) {
            const lang = await AsyncStorage.getItem("@Language");
            setLoading(true);
           
            myGlobalList(lang,txt).then((response: any) => {
                setLoading(false);
                console.log('response--->>', response)
                if (response.status === true) {
                    setListData(response.data)
                    setEmptyData('')
                } else if(response.status === false) {
                    // setListData([])
                    setEmptyData('Data not found')
                    
                } else {
                    Toast.show({
                        type: "error",
                        text2: response?.msg,
                    });
                    setEmptyData('')
                }
            });
        } else {
            setEmptyData('Data not found')
            setListData([])
     
        }
    };

    // *******************************************onPressItem******************************************

    const onPressItem = (item: any) => {
        if (item.flag == '1') {
            navigation.navigate(NavigationScreens.ServiceType, {
                serviceType: item,
            });
        } else if (item.flag == '2') {
            if (selectedItems.includes(item?.id)) {
                setSelectedItems((prevSelectedItems: any) =>
                    prevSelectedItems.filter((id: any) => id !== item?.id)
                );
            } else {
                setSelectedItems((prevSelectedItems: any) => [
                    ...prevSelectedItems,
                    item?.id,
                ]);
            }
            // let resultString = selectedItems && selectedItems.map((item: any) => `brand${item}`).join(",");
            let resultString = `brand${item.id}`
            console.log('response==>',resultString,item);
            navigation.navigate(NavigationScreens.ServiceSearch, {
                serviceData: { data: item, brands: resultString },
                filterData: {},
            });

        }
    };


    return (
        <View style={styles.container}>
            <Header
                leftIcon={Images.arrow_left}
                title={t("search")}
                onPress={() => navigation.goBack()}
                titleStyle={{ right: 0 }}
            />
            <View style={{ alignSelf: "center", top: 20 }}>
                <FloatingTextInput
                    style={{ width: wp(90), marginBottom: moderateScale(20), }}
                    keyboardType="default"
                    placeholder={t("search")}
                    rightIcon={Images.search_icon}
                    isPhone
                    value={search}
                    onChangeText={(txt: any) => _handleSearch(txt)}
                />
            </View>
            <ScrollView>
                {emptyData == 'Data not found' ?
                    <View style={{ justifyContent: "center", alignItems: "center", alignSelf: "center",flex:1 ,marginTop:200,}}>
                        <Text style={{ textAlign: "center", fontFamily: Fonts.Montserrat_Medium, fontSize: RFValue(18), color: Colors.textColor3, }}>{t("no_data_found")}</Text>
                    </View>
                    :
                    listData?.map((item: any, index: any) => {
                        return (
                            <TouchableOpacity onPress={() => onPressItem(item)} style={[style.main]}>
                                <ProgressImage
                                    source={{ uri: item && item.logo ? item?.logo : item?.logo_icon }}
                                    style={style.serviceIcon}
                                    resizeMode="contain"
                                />
                                <TextView style={style.title}>{item?.name}</TextView>
                            </TouchableOpacity>
                        )
                    })}
            </ScrollView>
            {/* <CommonLoader loading={loading} /> */}
        </View>
    );
};

export default GlobalHomeSearch;


const style = StyleSheet.create({
    main: {
        alignItems: "center",
        alignSelf: "center",
        backgroundColor: Colors.white,
        width: wp(90),
        borderRadius: scale(10),
        margin: 8,
        elevation: 3,
        shadowColor: Colors.backgroundColor1,
        shadowOffset: { height: 1, width: 1 },
        shadowRadius: 2,
        shadowOpacity: 0.3,
        flexDirection: "row"
    },
    serviceIcon: {
        height: moderateScale(50),
        width: moderateScale(50),
        overflow: "hidden",
        resizeMode: "contain",
        marginHorizontal: 10
    },
    title: {
        alignItems: "center",
        fontFamily: Fonts.Montserrat_Regular,
        fontSize: RFValue(14),
        color: Colors.textColor3,
        fontWeight: "500",
        lineHeight: moderateScale(15),
        marginTop: moderateScale(12),
        width: wp(40),
        justifyContent: 'center'
    },
});
