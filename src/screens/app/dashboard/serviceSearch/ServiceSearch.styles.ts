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
  tileHeading: {
    marginHorizontal: moderateScale(15),
    marginTop: moderateScale(20),
    flexDirection:'row',
    alignItems:'center',
  },
  title: {
    fontFamily: Fonts.Montserrat_Regular,
    fontSize: RFValue(24),
    color: Colors.black,
    fontWeight: "600",
  },
  serviceList: {
    marginTop: moderateScale(20),
    paddingBottom: moderateScale(50),
  },
  listView: {
    marginHorizontal: moderateScale(10),
    flex: 1,
  },
  list: {
    flex: 1,
  },
  search: {
    height: hp(6.5),
    borderRadius: scale(20),
    // width: wp(92),
    flex:1,
    // justifyContent:'center'
  },
  emptyText: {
    textAlign: "center",
    fontFamily: Fonts.Montserrat_Medium,
    fontSize: RFValue(18),
    color: Colors.textColor3,
  },
  emptyView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginTop: moderateScale(-80),
  },
  filterView:{
    height: hp(6.5),
    width: hp(6.5),
    borderRadius: scale(8),
    backgroundColor: 'white',
    marginLeft: 7,
    justifyContent: 'center',
    alignItems: 'center'
  },
  filterImage:{
    height: moderateScale(19),
    width: moderateScale(19)
  }
});

export default Styles;
