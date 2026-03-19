import { StyleSheet, Platform, I18nManager } from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { Fonts, Colors } from "../../../../constants";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../../constants/Dimentions";
import { RFValue } from "react-native-responsive-fontsize";

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  contentContainer: {
    paddingBottom: moderateScale(150),
    // alignItems: "center",
    flexGrow: 1,
  },
  tabTile: {
    backgroundColor: Colors.white,
    alignItems: "center",
    marginHorizontal: moderateScale(10),
    marginTop: moderateScale(30),
    borderRadius: scale(15),
    paddingVertical: moderateScale(4),
  },
  tabView: {
    borderRadius: scale(15),
    width: wp(30.5),
    paddingVertical: moderateScale(14),

  },
  tabTextStyle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    fontWeight: "500",
    lineHeight: moderateScale(20),
  },
  tileHeading: {
    marginHorizontal: moderateScale(20),
    marginTop: moderateScale(35),
    marginBottom: moderateScale(20),
  },
  title: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(20),
    color: Colors.black,
    fontWeight: "600",
    writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
  },
  dropdownTile: {
    flexDirection: I18nManager.isRTL ? "row-reverse" : "row",
    alignItems: "center",
    justifyContent: I18nManager.isRTL ? "flex-end" : "flex-start",
    height: hp(6.5), // Size of input box
    width: "100%",
  },
  textOptional: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(10),
    marginLeft: moderateScale(10),
    color: Colors.textColor14,
  },
  icon: { height: moderateScale(20), width: moderateScale(20) },
  dropdown: {
    width: wp(90),
    minHeight: hp(6.5),
    marginHorizontal: moderateScale(20),
    marginBottom: moderateScale(20),
  },
  textStyle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    marginLeft: moderateScale(10),
  },
  textStyle1: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
  },
  dropDownContainerStyle: {
    marginHorizontal: moderateScale(20),
  },
  // dropdownTile: {

  // },

  textLocation: {
    width: wp(90),
    justifyContent: "center",
    borderRadius: moderateScale(20),
    borderColor: Colors.NEUTRAL[300],
    backgroundColor: Colors.white,
    paddingLeft: moderateScale(10),
    minHeight: hp(6.5),
  },
  sizeTile: {
    flexDirection: "row",
    justifyContent: 'center',
    alignItems:"center",
    marginHorizontal: moderateScale(20),
    marginBottom: moderateScale(20),
    //  marginTop: moderateScale(-10),
  },
  sizeTile1: {
    justifyContent: 'center',
    alignItems:"center",
    marginHorizontal: moderateScale(20),
    marginBottom: moderateScale(20),
    //  marginTop: moderateScale(-10),
  },
  sizeText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.primaryColor,
    fontWeight: "400",
  },
  fittingTile: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: moderateScale(20),
    marginBottom: moderateScale(20),
    marginTop: moderateScale(5),
  },
  fittingText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.textColor8,
    fontWeight: "400",
  },
  thumButton: {
    width: moderateScale(28),
    height: moderateScale(28),
    radius: moderateScale(25),
  },
  locationView: {
    width: wp(90),
    minHeight: hp(6.5),
    marginBottom: moderateScale(20),
    marginHorizontal: moderateScale(20),
  },
  bottom: {
    position: "absolute",
    bottom: moderateScale(50),
    marginHorizontal: moderateScale(20),
  },
  btn: {
    width: wp(90),
    alignSelf: "center",
    backgroundColor: Colors.primaryColor,
    borderColor: Colors.borderLight,
    borderRadius: moderateScale(20),
    // marginTop: moderateScale(22),
  },
  btnTxt: {
    color: Colors.white,
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(18),
    textAlign: "center",
    fontWeight: "500",
  },
  thumbStyle: {
    borderWidth: 1,
  },
  thumbStyle1: {
    borderWidth: 1,
    transform: [{ scaleX: -1 }],
  },
  iconStyle: {
    height: moderateScale(15),
    width: moderateScale(15),
    marginLeft: moderateScale(6),
    marginTop: moderateScale(2),
    borderRadius: moderateScale(7),
  },
  bottomSheetContainer: {
    justifyContent: "center",
    alignItems: "center",
    borderTopLeftRadius: moderateScale(12),
    borderTopRightRadius: moderateScale(12),
  },
  draggableIconStyle: {
    width: wp(20),
    backgroundColor: Colors.primaryColor,
    height: moderateScale(2),
    top: hp(1),
    marginBottom: hp(2),
  },
  orView: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: moderateScale(20),
    alignItems: "center",
    marginHorizontal: moderateScale(20),
  },
  line: {
    height: 1,
    backgroundColor: Colors.backgroundColor3,
    width: wp(38),
  },
  orText: {
    color: Colors.textColor3,
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(16),
    textAlign: "center",
    marginHorizontal: moderateScale(8),
  },
  acceptMain: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignSelf: "flex-start",
    alignItems: "center",
    marginHorizontal: moderateScale(20),
  },
  acceptText: {
    marginLeft: moderateScale(8),
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(12),
    fontWeight: "500",
    color: Colors.textColor3,
  },
  termText: {
    marginLeft: moderateScale(8),
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(12),
    fontWeight: "600",
    color: Colors.primaryColor,
    textDecorationLine: "underline",
  },
  cameraIcon:{
    fontSize:58,
    color: Colors.primaryColor,
    // marginLeft:7
  },
  textInput: {
    width: wp(90),
    marginBottom: moderateScale(20),
    verticalAlign: "top",
    backgroundColor:'red'
  },
  textInputMultiline: {
    width: wp(90),
    marginBottom: moderateScale(20),
    verticalAlign: "top",
    backgroundColor:'red'
  },
  multiContainer: { 
    paddingTop: 5, 
    paddingLeft: 10,
    backgroundColor:'red'
   },
  textInputMessage: {
    paddingTop: moderateScale(10),
  },
  modalMsgView:{
    height: 110,
    width: wp(90),
    backgroundColor: "#F0F0F0",
    borderRadius:8,
    paddingHorizontal:15
  },
  uploadView:{
    backgroundColor:'#D9D9D9'
  },  
  bottomBtn:{ 
    marginTop: moderateScale(40), 
    marginBottom: moderateScale(50) 
  },
  camera_ic:{
    height: moderateScale(18),
    width: moderateScale(18),
    tintColor: Colors.primaryColor,
    alignSelf: "center",
    marginLeft:5
  }
});

export default Styles;
