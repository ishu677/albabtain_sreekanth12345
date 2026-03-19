import { StyleSheet, Platform } from "react-native";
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
  contentContainer: {},
  main: {
    marginHorizontal: moderateScale(16),
    marginTop: moderateScale(6),
  },
  orderMain: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: moderateScale(20),
  },
  orderView: {
    flexDirection: "column",
    // justifyContent: "space-between",
  },
  orderText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.textColor3,
    fontWeight: "600",
  },
  line: {
    height: 1,
    backgroundColor: Colors.borderColor3,
    marginVertical: moderateScale(18),
  },
  servicesView: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: moderateScale(5),
  },
  servicesHeadingText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(16),
    color: Colors.textColor3,
    fontWeight: "600",
  },
  titleView: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: moderateScale(9),
  },
  titleText: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(16),
    color: Colors.textColor3,
  },
  titleText1: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(11),
    color: Colors.textColor3,
    fontWeight: "500",
    lineHeight: moderateScale(20),
  },
  serviceStationTile: {
    backgroundColor: Colors.backgroundColor5,
    borderRadius: scale(5),
    padding: moderateScale(10),
    marginTop: moderateScale(15),
  },
  serviceStationDetailtile: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: moderateScale(8),
  },
  serviceStationImageTile: {
    backgroundColor: Colors.white,
    borderRadius: scale(5),
    height: moderateScale(44),
    width: moderateScale(44),
    justifyContent: "center",
    alignItems: "center",
  },
  DoorToDoorImageTile: {
    backgroundColor: Colors.backgroundColor11,
    borderRadius: scale(5),
    height: moderateScale(64),
    width: moderateScale(64),
    justifyContent: "center",
    alignItems: "center",
  },
  serviceStationTitle: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.textColor3,
    fontWeight: "700",
    lineHeight: scale(15),
  },
  serviceStationDescView: {
    marginLeft: moderateScale(15),
    width: wp(74),
  },
  serviceStationDescTitle: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(12),
    color: Colors.textColor3,
    fontWeight: "700",
    textAlign: "left",
  },
  serviceStationDescText: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(12),
    color: Colors.textColor3,
    width: wp(74),
    textAlign: "left",
  },

  addressTile: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: moderateScale(9),
    marginTop: moderateScale(12),
  },
  addressText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    color: Colors.primaryColor,
    fontWeight: "500",
  },
  service: { marginLeft: 0, marginTop: 0 },
  productList: {
    alignItems: "center",
    marginTop: moderateScale(10),
  },
  textInput: {
    width: wp(91),
    marginHorizontal: moderateScale(2),
  },
  containerStyle: {
    borderRadius: moderateScale(10),
  },
  bottom: { marginTop: moderateScale(40), marginBottom: moderateScale(50) },
  btn: {
    width: wp(91),
    alignSelf: "center",
    backgroundColor: Colors.backgroundColor5,
    borderColor: Colors.borderLight,
    borderRadius: moderateScale(20),
    marginTop: moderateScale(15),
  },
  btnTxt: {
    color: Colors.primaryColor,
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(14),
    textAlign: "center",
    fontWeight: "500",
  },
  cancelView: {},
  cancelOnText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.textColor3,
    fontWeight: "500",
    marginTop: moderateScale(5),
  },
  cancelText: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(12),
    color: Colors.primaryColor,
    fontWeight: "500",
    marginTop: moderateScale(5),
  },
  serviceView: {
    marginTop: moderateScale(10),
    marginBottom: moderateScale(10),
  },
  serviceText: {
    fontFamily: Fonts.Montserrat_SemiBold,
    fontSize: RFValue(16),
    color: Colors.textColor3,
  },
  paymentView: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: moderateScale(10),
  },
  paymentHeadingText: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(16),
    color: Colors.textColor3,
  },
  paymentText: {
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(12),
    color: Colors.white,
  },
  paymentSucess: {
    backgroundColor: Colors.backgroundColor10,
    padding: moderateScale(5),
    borderRadius: scale(4),
    paddingHorizontal: moderateScale(8),
  },
  paymentPending: {
    backgroundColor: Colors.primaryColor,
    padding: moderateScale(5),
    borderRadius: scale(4),
  },
  chatView: {
    alignItems: "center",
    justifyContent: "center",
    width: moderateScale(38),
    height: moderateScale(38),
    borderWidth: moderateScale(1),
    borderColor: Colors.primaryColor,
    borderRadius: moderateScale(19),
    backgroundColor: Colors.white,
  },
  chatIcon: {
    width: moderateScale(17),
    height: moderateScale(17),
    // tintColor: Colors.textColor3,
  },  
  ratingBox:{
    height:114,
    width:'100%',
    alignSelf:'center',
    backgroundColor:'white',
    borderRadius:11,
    marginBottom:40,
    justifyContent:'center',
    paddingHorizontal:15
  },
  rateText:{
    color:'black',
    fontWeight:'500',
    fontSize:18,
    marginBottom:10
  },
  customRatingBarStyle: {
    // justifyContent: 'flex-start',
    flexDirection: 'row',
    
  },
  starImageStyle: {
    width: 30,
    height: 30,
    resizeMode: 'cover',
    marginRight:5
  }
});

export default Styles;
