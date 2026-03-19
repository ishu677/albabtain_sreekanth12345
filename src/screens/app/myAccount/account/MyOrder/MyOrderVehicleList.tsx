import React, { FC, useEffect, useState, useRef, useContext } from "react";
import {
    View,
    FlatList,
    SafeAreaView,
    StyleSheet,
    Pressable,
    TouchableOpacity,
} from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useDispatch, useSelector } from "react-redux";
import { AppStackProps } from "../../../../../@types";
import { Images, Colors, Fonts } from "../../../../../constants";
import { NavigationScreens } from "../../../../../navigations/NavigationScreens";
import {
    Button,
    Header,
    MessageHeader,
    TextView,
} from "../../../../../components";
import styles from '../../../chat/newChat/NewChat.styles';
import { Image } from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { deleteVehicleAction, getVehicleListAction } from "../../../../../services/appServices";
import Toast from "react-native-toast-message";
import { Text } from "react-native";
import { CustomCheckbox } from "../../../dashboard/templates";


type NewChatScreenNavigationType = NativeStackNavigationProp<
    AppStackProps,
    NavigationScreens.NewChat
>;

const MyOrderVehicleList: FC = (props: any) => {
    const navigation = useNavigation<NewChatScreenNavigationType>();
    // const data = props?.route?.params;

    const { t } = useTranslation();
    const isFocused = useIsFocused();
    const { addresses } = useSelector((state: any) => state?.account);
    const [selectedAddressItem, setSelectedAddressItem] = useState<number>(0);
    const [plateArray, setPlatArray] = useState<any[]>([])
    const [loading, setLoading] = useState<boolean>(false);
    const [vihicleItem, selectVihicleItem] = useState<any>('')

    useEffect(() => {
        getVehicleList()
    }, [isFocused]);

    // **************************************************getVehicleList*********************************
    const getVehicleList = async () => {
        const lang = await AsyncStorage.getItem("@Language");
        setLoading(true);
        getVehicleListAction(lang).then((response: any) => {
            setLoading(false);
            if (response.status === true) {
                setPlatArray(response?.data)
                // setPlatArray([])
            } else {
                setPlatArray([])
            }
        })
    }

    // **************************************************handleSubmit*********************************



    // **************************************************_deleteList*********************************
    const _orderList = async (item: any) => {
        navigation.navigate('MyOrder', { vehicleNumber: item })
    }
    // **************************************************_renderAddressItem*********************************

    const _renderAddressItem = (item: any, index: number) => {
        return (
            <TouchableOpacity onPress={() => _orderList(item)} style={[style.main, {}]}>
                <View style={style.headingTile}>
                    <View style={{ flexDirection: "row" }}>
                        <TextView style={style.subTitle1}>{t('plate no')}: </TextView>
                        <TextView style={[style.subTitle1, { color: Colors.black, fontFamily: Fonts.HelveticaNeueLTArabic_Bold }]}>{item?.plate_no}</TextView>
                    </View>
                </View>
                <View style={style.addressDescTile}>
                    <View style={style.descView}>
                        {item?.vehicle_model == null || item?.vehicle_model == undefined || item?.vehicle_model == '' ? null :
                            <View style={{ flexDirection: "row" }}>
                                <TextView style={style.subTitle1}>{t('ModelYear')} </TextView>
                                <TextView style={[style.subTitle1, { color: Colors.black, fontFamily: Fonts.HelveticaNeueLTArabic_Bold }]}>{item?.vehicle_model}</TextView>
                            </View>
                        }
                        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                            <View style={{ flexDirection: "row" }}>
                                <TextView style={style.subTitle1}>{t('VehicleBrand')} </TextView>
                                <TextView style={[style.subTitle1, { color: Colors.black, fontFamily: Fonts.HelveticaNeueLTArabic_Bold }]}>{item?.name}</TextView>
                            </View>
                            <TextView onPress={() => _orderList(item)} style={[style.subTitle1, { color: Colors.red, fontFamily: Fonts.HelveticaNeueLTArabic_Bold, fontSize: 16 }]}>{t('View Order')}</TextView>

                        </View>
                        <View style={{ flexDirection: "row" }}>
                            <TextView style={style.subTitle1}>{t('Vehicle_Model')} </TextView>
                            <TextView style={[style.subTitle1, { color: Colors.black, fontFamily: Fonts.HelveticaNeueLTArabic_Bold }]}>{item?.vehicle_brand}</TextView>
                        </View>

                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <>
            <SafeAreaView style={styles.safeArea} />
            <View style={styles.container}>

                <Header
                    leftIcon={Images.arrow_left}
                    title={t("PurchaseHistory")}
                    onPress={() => navigation.goBack()}
                    titleStyle={{ right: 0 }}
                />

                <FlatList
                    data={plateArray}
                    renderItem={({ item, index }) => _renderAddressItem(item, index)}
                    showsHorizontalScrollIndicator={false}
                    showsVerticalScrollIndicator={false}

                />


            </View>
        </>
    );
};

export default MyOrderVehicleList;


const style = StyleSheet.create({
    main: {
        backgroundColor: Colors.white,
        borderRadius: scale(10),
        padding: moderateScale(10),
        width: '95%',
        height: moderateScale(90),
        marginHorizontal: 5,
        justifyContent: "center",
        marginVertical: 10,
        alignSelf: 'center'
    },
    addressDescTile: {
        // alignItems: "center",
    },
    headingTile: {
        // flexDirection: "row",
        // justifyContent: "space-between",
        // alignItems: "center",
    },
    address: {
        flexDirection: "row",
        alignItems: "center",
    },
    descView: {
        // alignItems: "center"
    },

    title: {
        fontFamily: Fonts.Montserrat_Regular,
        fontSize: RFValue(14),
        color: Colors.textColor6,
        fontWeight: "700",
    },
    subTitle1: {
        fontFamily: Fonts.Montserrat_Regular,
        fontSize: RFValue(10),
        color: Colors.textColor7,
        fontWeight: "500",
        lineHeight: scale(17),

    },
    subTitle2: {
        fontFamily: Fonts.Montserrat_SemiBold,
        fontSize: RFValue(20),
        color: Colors.textColor7,
        // width: 100,

    },
    checkbox: {
        backgroundColor: Colors.white,
        width: moderateScale(23),
        height: moderateScale(23),
        borderColor: "rgba(0, 0, 0, 0.10)",
    },
    editIcon: {
        width: moderateScale(24),
        height: moderateScale(24),
        marginRight: 5
    },
    bottom: {
        marginTop: moderateScale(22),
        width: "90%",
        marginBottom: moderateScale(25),
        alignSelf: "center"
    },
    btn: {
        width: "100%",
        alignSelf: "center",
        backgroundColor: Colors.primaryColor,
        borderColor: Colors.borderLight,
        borderRadius: moderateScale(60),
    },
    btnTxt: {
        color: Colors.white,
        fontFamily: Fonts.Montserrat_Regular,
        fontSize: RFValue(14),
        textAlign: "center",
        fontWeight: "500",
    },
    emptyView: {
        // flex: 1,
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center",
        marginTop: moderateScale(80),
    },
    emptyText: {
        textAlign: "center",
        fontFamily: Fonts.Montserrat_Medium,
        fontSize: RFValue(18),
        color: Colors.textColor3,
    },
});