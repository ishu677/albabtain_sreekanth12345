import { StyleSheet, Platform } from "react-native";
import { moderateScale } from "react-native-size-matters";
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
  // container: {
  //   ...StyleSheet.absoluteFillObject,
  //   justifyContent: "flex-end",
  //   alignItems: "center",
  // },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  markerIcon: {
    height: moderateScale(40),
    width: moderateScale(40),
  },
  bottom: {
    position: "absolute",
    bottom: moderateScale(50),
    width: wp(90),
    marginHorizontal: moderateScale(20),
  },
  content:{
    width:'90%',
    alignSelf:'center'
  },row:{
    flexDirection:'row',
    alignItems:'center'
  },leftRow:{

  },centerRow:{
     flex:1,
     paddingHorizontal:8
  },rightRow:{
    
  },dot:{
    height: 34,
    width: 34,
    backgroundColor:'#008FDF',
    borderRadius:18
  },line:{
    height:50,
    width:1,
    backgroundColor:'white',
    left:17
  },customRatingBarStyle: {
    justifyContent: 'flex-start',
    flexDirection: 'row',
  },
  starImageStyle: {
    width: 30,
    height: 30,
    resizeMode: 'cover',
    marginRight:5
  },
  halfDot:{
    height: 34,
    width: 34,
    backgroundColor:'white',
    borderRadius:18,
    borderWidth:2,
    borderColor:'#008FDF',
    justifyContent:'center',
    alignItems:'center'
  },
  halfFill:{
    height: 20,
    width: 20,
    backgroundColor:'#008FDF',
    borderRadius:10,
  },
  whiteDot:{
    height: 34,
    width: 34,
    backgroundColor:'white',
    borderRadius:18
  },
  ratingBox:{
    height:114,
    width:'100%',
    alignSelf:'center',
    backgroundColor:'white',
    borderRadius:11,
    marginVertical:40,
    justifyContent:'center',
    paddingHorizontal:30
  },
  rateText:{
    color:'black',
    fontWeight:'500',
    fontSize:18,
    marginBottom:10
  },
  dateText:{
    color:'black',
    fontSize:10,
    fontWeight:'400'
  },
  title:{
    fontSize:'500',
    fontSize:14,
    color:'black'
  }
});

export default Styles;
