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
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import {
    Button,
    Header,
    MessageHeader,
    TextView,
} from "../../../../components";
import styles from '../../chat/newChat/NewChat.styles';
import { AddressCard, CustomCheckbox } from "../templates";
import { Image } from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { widthPercentageToDP } from "../../../../constants/Dimentions";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { deleteVehicleAction, getVehicleListAction } from "../../../../services/appServices";
import Toast from "react-native-toast-message";
import { Text } from "react-native";


type NewChatScreenNavigationType = NativeStackNavigationProp<
    AppStackProps,
    NavigationScreens.NewChat
>;

const VehicleList: FC = (props: any) => {
    const navigation = useNavigation<NewChatScreenNavigationType>();
    const data = props?.route?.params;
    console.log('roue==>', data.type);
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

    const handleSubmit = () => {
        if (selectedAddressItem == 0) {
            Toast.show({
                type: "error",
                text2: t('Pleaseselectvehicleitem'),
            });
        } else {
            navigation.navigate(NavigationScreens.TimeSlot, {
                selectedBranch: data.selectedBranch,
                deliveryType: data?.deliveryType,
                branchId: data.branchId,
                vehicleSelectItem: vihicleItem,
                rescheduleData:'NotReschedule'
            });
        }
    }

    // **************************************************_deleteList*********************************
    const _deleteList = async (item: any) => {
        try {
            const lang = await AsyncStorage.getItem("@Language");
            setLoading(true);
            deleteVehicleAction(item.id, lang).then((response) => {
                setLoading(false);
                if (response.status === true) {
                    Toast.show({
                        type: "error",
                        text2: response?.msg,
                    });
                    getVehicleList()
                }
            });
        } catch (err: any) {
            Toast.show({
                type: "error",
                text2: err.response?.message,
            });
        }
    }
    // **************************************************_renderAddressItem*********************************

    const _renderAddressItem = (item: any,index:number) => {        
        return (
            <TouchableOpacity  onPress={() => { setSelectedAddressItem(item?.id), selectVihicleItem(item) }} style={[style.main, { borderWidth: selectedAddressItem == item?.id ? 1.2 : 0, borderColor: selectedAddressItem == item?.id ? Colors.primaryColor : Colors.white }]}>
                <View style={style.headingTile}>
                    <View style={style.address}>
                        <CustomCheckbox
                            isCheckedVehicle={selectedAddressItem == item?.id ? true : false}
                            onPress={() => { setSelectedAddressItem(item?.id), selectVihicleItem(item) }}
                            bordered={true}
                            rounded={true}
                        />
                    </View>
                    <TextView style={style.subTitle2}>{item?.plate_no}</TextView>
                </View>
                <View style={style.addressDescTile}>
                    <View style={style.descView}>
                        {item?.vehicle_model == null || item?.vehicle_model == undefined || item?.vehicle_model == '' ? null :
                            <View style={{ flexDirection: "row" }}>
                                <TextView style={style.subTitle3}>{t('ModelYear')} </TextView>
                                <TextView style={[style.subTitle1, { color: Colors.black, fontFamily: Fonts.HelveticaNeueLTArabic_Bold }]}>{item?.vehicle_model}</TextView>
                            </View>
                        }
                        <View style={{ flexDirection: "row" }}>
                            <TextView style={style.subTitle3}>{t('VehicleBrand')} </TextView>
                            <TextView style={[style.subTitle1, { color: Colors.black, fontFamily: Fonts.HelveticaNeueLTArabic_Bold }]}>{item?.name}</TextView>
                        </View>
                        <View style={{ flexDirection: "row", width:'80%', }}>
                            <TextView style={[style.subTitle3,{ }]}>{t('Vehicle_Model')} </TextView>
                            <TextView style={[style.subTitle1, {  color: Colors.black, fontFamily: Fonts.HelveticaNeueLTArabic_Bold }]}>{item?.vehicle_brand}</TextView>
                        </View>
                       
                    </View>
                   
                </View>
                <TextView onPress={() => _deleteList(item)} style={[style.subTitle1, { textAlign:'right',color: Colors.primaryColor2, fontFamily: Fonts.HelveticaNeueLTArabic_Bold }]}>{plateArray?.length == 1 ? '' : t('Remove')}</TextView>
            </TouchableOpacity>
        );
    };

    return (
        <>
            <SafeAreaView style={styles.safeArea} />
            <View style={styles.container}>
                <MessageHeader
                    leftIcon={Images.arrow_left}
                    onPressLeft={() => navigation.goBack()}
                    title={t('VehicleList')}
                    textStyle={styles.headerTitle1}
                    vihicleScreen
                    addVehicleOnprees ={()=>navigation.navigate('AddVehicle',{
                        selectedBranch: data.selectedBranch,
                        deliveryType: data?.deliveryType,
                        branchId: data.branchId,
                        vehicleSelectItem: vihicleItem,
                        type:data.type
                    })}
                />
{/* <View style={{width:'90%'}}> */}
                    <FlatList
                        data={plateArray}
                        renderItem={({ item,index }) => _renderAddressItem(item,index)}
                        showsHorizontalScrollIndicator={false}
                       
                />
                {/* </View> */}
                {data.type == 'account' ||plateArray?.length == 0 ? null :
                    <View style={style.bottom}>
                        <Button
                            onPress={() => handleSubmit()}
                            style={style.btn}
                            titleStyle={style.btnTxt}
                            title={t("next")}
                        />
                    </View>
                }

            </View>
        </>
    );
};

export default VehicleList;


const style = StyleSheet.create({
    main: {
       
       backgroundColor: Colors.white,
        borderRadius: scale(10),
        padding: moderateScale(10),
        marginHorizontal: 7,
        justifyContent: "center",
        marginVertical: 10,
    },
    addressDescTile: {
        alignItems: "center",
    },
    headingTile: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        width:'45%'
    },
    address: {
        flexDirection: "row",
        alignItems: "center",
    },
    descView: {
        // alignItems: "center",
        width:'75%',
        // alignSelf:"center"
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
        lineHeight: scale(17),
       
    },
    subTitle3:{
        fontFamily: Fonts.Montserrat_Regular,
        fontSize: RFValue(10),
        color: Colors.textColor7,
        lineHeight: scale(17),
        width:100

    },
    subTitle2: {
        fontFamily: Fonts.Montserrat_SemiBold,
        fontSize: RFValue(11),
        color: Colors.textColor7,
        width: 100,
        right: 25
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