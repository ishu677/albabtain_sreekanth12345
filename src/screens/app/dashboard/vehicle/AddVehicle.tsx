import React, { FC, useEffect, useState, useRef, useContext } from "react";
import {
    View,
    FlatList,
    SafeAreaView,
    StyleSheet,
    Pressable,
    Text,
    TouchableOpacity,
    TextInput,
    I18nManager,
    Platform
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
    CommonLoader,
    DropdownPicker,
    FloatingTextInput,
    Header,
    MessageHeader,
    TextView,
} from "../../../../components";
import styles from '../../chat/newChat/NewChat.styles';
import { AddressCard, CustomCheckbox } from "../templates";
import { Image } from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { RFValue } from "react-native-responsive-fontsize";
import { heightPercentageToDP, widthPercentageToDP } from "../../../../constants/Dimentions";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { hanldePlateNumbeAction } from "../../../../services/authServices";
import Toast from "react-native-toast-message";
import { addVehicleAction } from "../../../../services/appServices";
import { getVehicleTypes } from "../../../../store/slices/commonSlice";
import { decryptBody } from "../../../../helpers/AncryptDecrpt";
import { encrypt_decryptKey } from "../../../../services/apiConstant";
import { validateVechle } from "../../../../helpers/Validators";



type NewChatScreenNavigationType = NativeStackNavigationProp<
    AppStackProps,
    NavigationScreens.NewChat
>;

const AddVehicle: FC = (props: any) => {
    const navigation = useNavigation<NewChatScreenNavigationType>();
    const { t } = useTranslation();
    const [Plate, setPlate] = useState<any>('');
    const [errPlate, setErrPlate] = useState<any>(null);
    const [errModel, setErrModel] = useState<any>(null);
    const [plateArray, setPlatArray] = useState<any[]>([])
    const [modelValue, setModelValue] = useState<any>('');
    const [Vihicle, setVihicle] = useState<any>('');
    const [errVihicle, setErrVihicle] = useState<any>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [selectedVehicleTypes, setSelectedVehicleType] = useState<any>(null);
    const [errVihicleType, setErrVihicleType] = useState<any>(null);
    const { statesRegister, cityRegister, vehicleTypes } = useSelector((state: any) => state?.common);
    const [VehiclesData, setVehicleData] = useState<any>('');
    const [Vehicleseries, setVehicleseries] = useState<any>('');
    const [errtVehicleseries, setErrVehicleseries] = useState<any>(null);
    const [vehicleBrandStatus, setVehicleBrandStatus]  = useState<boolean>(false);
    const [vehicleModelStatus, setVehicleModelStatus]  = useState<boolean>(false);
    const [vehicleSeriesStatus, setVehicleSeriesStatus]  = useState<boolean>(false);
    const [vehicleYearStatus, setVehicleYearStatus]  = useState<boolean>(false);
    const dispatch = useDispatch();
    const isFocused = useIsFocused();

    const data = props?.route?.params;
    


    useEffect(() => {
        if (vehicleTypes && vehicleTypes.data && vehicleTypes.data.length > 0) {
        } else {
            // const lang = await AsyncStorage.getItem("@Language");
            // dispatch(getVehicleTypes(lang));
            getVehicleTypesData()
        }
        getVehicleTypesData()
    }, [isFocused]);
    // **************************************************getVehicleTypesData*********************************
    const getVehicleTypesData = async () => {
        const lang = await AsyncStorage.getItem("@Language");
        dispatch(getVehicleTypes(lang));
    }

    const _hanldePlateNumber = async (txt: any) => {
        setPlate(txt);
        let error = false;
        if (!txt) {
            setErrPlate('Please enter plate number');
            error = true;
        } else if (!validateVechle(txt)) {
            setErrPlate('Please enter valid plate number');
            error = true;
        } else {
            setErrPlate(null);
        } if (error == false) {
            setLoading(true);
            const lang = await AsyncStorage.getItem("@Language");
            hanldePlateNumbeAction(lang, txt).then((response: any) => {
                setLoading(false);
                if (response.status === true) {
                    setPlatArray(response?.data)
                } else {
                    setModelValue('')
                    setVihicle('')
                    setVehicleData('')
                    setSelectedVehicleType(null)
                    setVehicleBrandStatus(false)
                    setVehicleModelStatus(false)
                    setVehicleSeriesStatus(false)
                    setVehicleYearStatus(false)
                }
            })
        }

    }
    // **************************************************selectData*********************************
    const selectData = async (item: any, a: any) => {
        await AsyncStorage.setItem("RegistionNumber", item.REGO_NO);
        // console.log('a===>',a.value);
        setSelectedVehicleType(a.value)
         if (item.MODEL_YEAR == null || item.MODEL_YEAR == undefined || item.MODEL_YEAR == '') {
          setVehicleModelStatus(false)
          setModelValue(item.MODEL_YEAR)
        } else {
          setVehicleModelStatus(true)
          setModelValue(item.MODEL_YEAR)
        } if (item.VECH_DESC == null || item.VECH_DESC == undefined || item.VECH_DESC == '') {
          setVehicleSeriesStatus(false)
          setVihicle(item.VECH_DESC)
        } else {
          setVehicleSeriesStatus(true)
          setVihicle(item.VECH_DESC)
        } if (item.FAMILY == null || item.FAMILY == undefined || item.FAMILY == '') {
          setVehicleYearStatus(false)
          setVehicleData(item.FAMILY)
        } else {
          setVehicleYearStatus(true)
          setVehicleData(item.FAMILY)
        }
        setPlatArray([])
    
      }
    // **************************************************_renderItem*********************************
    const _renderItem = (item: any) => {
        var selectItem: any = {
            label: item.MAKE_ID,
            value: item.MAKE_ID,
          };
        return (
            <TouchableOpacity onPress={() =>  selectData(item, selectItem)} style={{ padding: 10, marginVertical: 8, marginHorizontal: 16, }}>
                <Text style={{ color: Colors.NEUTRAL[600], fontFamily: Fonts.HelveticaNeueLTArabic_Bold, fontSize: RFValue(13), }}>{item.REGO_NO}</Text>
            </TouchableOpacity>
        );
    };

    // **************************************************handleSubmit*********************************
    const handleSubmit = async () => {
        let error = false;
        if (!Plate) {
            setErrPlate('Please enter plate number');
            error = true;
        } else {
            setErrPlate(null);
        } if (!selectedVehicleTypes) {
            setErrVihicleType('Please enter a vehicle brand');
            error = true;
        } else {
            setErrVihicleType(null);
        } if (!Vihicle) {
            setErrVihicle('Please enter vehicle descriptions');
            error = true;
        } else {
            setErrVihicle(null);
        } if (!VehiclesData) {
            setErrVehicleseries('Please enter vehicle series');
            error = true;
        } else {
            setErrVehicleseries(null);
        }
        if (error === false) {
            try {
                const lang = await AsyncStorage.getItem("@Language");
                const bodyData = {
                    "plate_no": Plate,
                    "vehicle_model": modelValue,
                    "vehicle_brand": Vihicle,
                    "vehicle_type": selectedVehicleTypes,
                    "vehicle_default": 0,
                    "vehicle_series": VehiclesData
                }
                setLoading(true);
                console.log('bodyData==>', bodyData);
                addVehicleAction(bodyData, lang).then((response) => {
                    console.log('value==>', response);
                    setLoading(false);
                    if (response.status === true) {
                        navigation.navigate('VehicleList', {
                            selectedBranch: data.selectedBranch,
                            deliveryType: data?.deliveryType,
                            branchId: data.branchId,
                            vehicleSelectItem: data?.vihicleItem,
                            type: data.type
                        })
                    } else {
                        Toast.show({
                            type: "error",
                            text2: response?.msg,
                        });
                    }
                });
            } catch (err: any) {
                Toast.show({
                    type: "error",
                    text2: err.response?.message,
                });
            }
        }
    }

    const onPressVehicleTypes = (value: any) => {
        setSelectedVehicleType(value);

    };

    return (
        <>
            <SafeAreaView style={styles.safeArea} />
            <View style={styles.container}>
                <MessageHeader
                    leftIcon={Images.arrow_left}
                    onPressLeft={() => navigation.goBack()}
                    title={t('AddNewVehicle')}
                    textStyle={styles.headerTitle2}
                />
                <View style={{ marginHorizontal: moderateScale(20), marginTop: moderateScale(20), }}>
                <View style={{ width: widthPercentageToDP(90), flexDirection: "row", alignItems: "center", borderRadius: moderateScale(20), borderColor: Colors.NEUTRAL[300], backgroundColor: Colors.white, height: heightPercentageToDP(6.7), marginBottom: moderateScale(20) }}>
                        <Image source={Images.pn} style={{ height: moderateScale(20), width: moderateScale(20), marginLeft: moderateScale(15), }} resizeMode="contain" />
                        <TextInput
                            style={{ width: widthPercentageToDP(90), paddingLeft: moderateScale(10), color: "#000", fontFamily: Fonts.Montserrat_Regular, fontSize: RFValue(14), height: heightPercentageToDP(6.7), textAlign: I18nManager.isRTL === true ? 'right' : 'left', }}
                            placeholder={t("plate no") + ' ' + '(12/12345)'}
                            value={Plate}
                            onChangeText={(txt: any) => _hanldePlateNumber(txt)}
                            placeholderTextColor={Colors.black}
                            keyboardType={'numbers-and-punctuation'}
                        />
                    </View>

                    {plateArray?.length > 0 &&
                        <View style={{
                            backgroundColor: '#f8f8f8', top: -20,
                            borderBottomRightRadius: moderateScale(10),
                            borderBottomLeftRadius: moderateScale(10),
                            borderTopRightRadius: moderateScale(10),
                            borderTopLeftRadius: moderateScale(10),
                            borderColor: Colors.NEUTRAL[300],
                            width: widthPercentageToDP(90),
                            borderWidth: 1,
                            zIndex: 0
                        }}
                        >
                            <FlatList
                                data={plateArray}
                                renderItem={({ item }) => _renderItem(item)}
                                showsVerticalScrollIndicator={false}
                            />
                        </View>
                    }
                    {errPlate == null ? null : <TextView style={style.error}>{errPlate}</TextView>}

                  
                </View>
                <DropdownPicker
                        searchable={true}
                        placeholder={
                            Platform.OS == 'ios' ?
                                I18nManager.isRTL === false ?
                                    <View style={style.dropdownTile}>
                                        <Image source={Images.vehicle_icon} style={style.icon} resizeMode="contain" />
                                        <Text style={style.textStyle}>{t("VehicleBrand")}</Text>
                                    </View>
                                    :
                                    <View style={style.dropdownTile}>
                                        <Text style={style.textStyle}>{t("VehicleBrand")}</Text>
                                        <Image source={Images.vehicle_icon} style={style.icon} resizeMode="contain" />
                                    </View>
                                :
                                <View style={style.dropdownTile}>
                                    <Image source={Images.vehicle_icon} style={style.icon} resizeMode="contain" />
                                    <Text style={style.textStyle}>{t("VehicleBrand")}</Text>
                                </View>
                        }
                        itemsData={
                            vehicleTypes &&
                            vehicleTypes.data &&
                            vehicleTypes.data.map((data: any) => {
                                var item = {
                                    label: data.name,
                                    value: data.name,
                                  };
                                return item;
                            })
                        }
                        defaultValue={selectedVehicleTypes}
                        onChangeValue={(e: any) => onPressVehicleTypes(e)}
                        dropdownStyle={[style.dropdown,{marginHorizontal:20}]}
                        zIndex={1000}
                        dropDownContainerStyle={{marginHorizontal:20}}
                        zIndexInverse={2000}
                        disabled={selectedVehicleTypes == null ?  false : true}
                        
                    />
                <View style={{ alignSelf: "center",  }}>
                    {errVihicleType == null ? null : <TextView style={style.error}>{errVihicleType}</TextView>}

                    <View style={{ width: widthPercentageToDP(90), flexDirection: "row", alignItems: "center", borderRadius: moderateScale(20), borderColor: Colors.NEUTRAL[300], backgroundColor: Colors.white, height: heightPercentageToDP(6.5), marginBottom: moderateScale(20) }}>
                        <Image source={Images.vb} style={{ height: moderateScale(20), width: moderateScale(20), marginLeft: moderateScale(15), }} resizeMode="contain" />
                        <TextInput
                            style={{ width: widthPercentageToDP(80), paddingLeft: moderateScale(10), color: "#000", fontFamily: Fonts.Montserrat_Regular, fontSize: RFValue(14), textAlign: I18nManager.isRTL === true ? 'right' : 'left', }}
                            placeholder={t("Vehicle_Model")}
                            value={Vihicle}
                            onChangeText={(txt: any) => setVihicle(txt)}
                            placeholderTextColor={Colors.black}
                            editable={vehicleSeriesStatus == false ?  true : false}
                        />
                    </View>
                    {errVihicle == null ? null : <TextView style={style.error}>{errVihicle}</TextView>}

                    <View style={{ width: widthPercentageToDP(90), flexDirection: "row", alignItems: "center", borderRadius: moderateScale(20), borderColor: Colors.NEUTRAL[300], backgroundColor: Colors.white, height: heightPercentageToDP(6.5), marginBottom: moderateScale(20) }}>
                        <Image source={Images.Vehicleseries} style={{ height: moderateScale(20), width: moderateScale(20), marginLeft: moderateScale(15), }} resizeMode="contain" />
                        <TextInput
                            style={{ width: widthPercentageToDP(90), paddingLeft: moderateScale(10), color: "#000", fontFamily: Fonts.Montserrat_Regular, fontSize: RFValue(14), textAlign: I18nManager.isRTL === true ? 'right' : 'left', }}
                            placeholder={t("Vehicleseries")}
                            value={VehiclesData}
                            onChangeText={(txt: any) => setVehicleData(txt)}
                            placeholderTextColor={Colors.black}
                            editable={vehicleYearStatus == false ?  true : false}
                        />
                    </View>
                    {errtVehicleseries == null ? null : <TextView style={style.error}>{errtVehicleseries}</TextView>}
                   
                    <View style={{ width: widthPercentageToDP(90), flexDirection: "row", alignItems: "center", borderRadius: moderateScale(20), borderColor: Colors.NEUTRAL[300], backgroundColor: Colors.white, height: heightPercentageToDP(6.5), marginBottom: moderateScale(20) }}>
                        <Image source={Images.modelIcon} style={{ height: moderateScale(20), width: moderateScale(20), marginLeft: moderateScale(15), }} resizeMode="contain" />
                        <TextInput
                            style={{ width: widthPercentageToDP(90), paddingLeft: moderateScale(10), color: "#000", fontFamily: Fonts.Montserrat_Regular, fontSize: RFValue(14), textAlign: I18nManager.isRTL === true ? 'right' : 'left', }}
                            placeholder={t("ModelYear") + "   " + "(" + t("reg_optional") + ")"}
                            value={modelValue}
                            onChangeText={(txt: any) => setModelValue(txt)}
                            placeholderTextColor={Colors.black}
                            keyboardType={'number-pad'}
                            editable={vehicleModelStatus == false ?  true : false}
                        />
                    </View>

                  
                    
                   
                </View>
                {loading && <CommonLoader loading={true} />}
                <View style={style.bottom}>
                    <Button
                        onPress={() => handleSubmit()}
                        style={style.btn}
                        titleStyle={style.btnTxt}
                        title={t("save")}
                    />
                </View>
            </View>
        </>
    );
};

export default AddVehicle;


const style = StyleSheet.create({
    textInput: {
        width: widthPercentageToDP(90),
        marginBottom: moderateScale(20),
    },
    error: {
        width: "87%",
        marginLeft: 12,
        bottom: heightPercentageToDP(1.5),
        color: Colors.ERROR[600],
        maxWidth: widthPercentageToDP(90),
        fontFamily: Fonts.Montserrat_Regular,
        fontSize: RFValue(13),
    },
    bottom: {
        width: "90%",
        marginBottom: 10,
        alignSelf: "center",
        justifyContent: 'flex-end',
        position: 'absolute',
        bottom: 20,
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
    dropdownTile: {
        flexDirection: I18nManager.isRTL === true ? "row-reverse" : "row",
        alignItems: "center",
        justifyContent: Platform.OS == 'ios' ? I18nManager.isRTL === true ? 'flex-end' : "flex-start" : null,
        width: widthPercentageToDP(74),
    },
    icon: { height: moderateScale(20), width: moderateScale(20) },
    textStyle: {
        fontFamily: Fonts.Montserrat_Regular,
        fontSize: RFValue(14),
        marginLeft: moderateScale(10),
        color: Colors.black,
    },
    dropdown: {
        marginBottom: moderateScale(20),
        width: widthPercentageToDP(90),
        minHeight: heightPercentageToDP(6.5),
    },
    textOptional: {
        fontFamily: Fonts.Montserrat_Medium,
        fontSize: RFValue(10),
        marginLeft: moderateScale(10),
        color: Colors.textColor14,
        right: 10
    },

});