import { StyleSheet, Platform } from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { Fonts, Colors } from "../../../../constants";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../../constants/Dimentions";
import { RFValue } from "react-native-responsive-fontsize";

const Styles = StyleSheet.create({
  safeArea: { flex: 0, backgroundColor: '#FFFFFF' },
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  headerTitle: {
    textAlign: "center",
    color: Colors.textColor3,
    fontSize: RFValue(16),
    fontFamily: Fonts.HelveticaNeueLTArabic_Bold,
  },
  headerTitle1: {
    textAlign: "center",
    color: Colors.black,
    fontSize: RFValue(16),
    fontFamily: Fonts.Montserrat_SemiBold,
    left:30
  },
  headerTitle2: {
    textAlign: "center",
    color: Colors.black,
    fontSize: RFValue(16),
    fontFamily: Fonts.Montserrat_SemiBold,
  },
  headingContainer: {
    top: hp(5),
    marginHorizontal: moderateScale(15),
  },
  searchMessagesView: {
    backgroundColor: Colors.white,
    paddingVertical: hp(1),
  },
  textInputViewstyle: {
    marginTop: moderateScale(20),
    position: "absolute",
    bottom: hp(-2),
    width: wp(90),
    alignSelf: "center",
  },
  textInputStyle: {
    fontSize: RFValue(14),
    color: Colors.red,
    paddingLeft: moderateScale(20),
    fontFamily: Fonts.Montserrat_Regular,
    borderRadius: moderateScale(26),
    borderColor: Colors.placeHolderColor,
    backgroundColor: Colors.white,
    elevation: 2,
    shadowOpacity: 0.2,
    shadowOffset: { height: 5, width: 1 },
  },
  searchView: {
    justifyContent: "center",
    marginHorizontal: moderateScale(12),
  },
  searchList: {
    backgroundColor: "white",
    marginBottom: 15,
    marginTop: 20,
    height: hp(100),
  },
  searchListEmpty: {
    margin: hp("4%"),
    marginHorizontal: moderateScale(65),
    alignItems: "center",
    width: "100%",
  },
  emptyText: {
    fontSize: RFValue(13),
    fontFamily: Fonts.Montserrat_Regular,
  },
  searchIcon: {
    height: moderateScale(17),
    width: moderateScale(17),
    left: wp(85),
    bottom: hp(2),
    tintColor: Colors.placeHolderColor,
  },

  chatListContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
  },
  messageImageContainer: {
    marginHorizontal: 10,
    flexDirection: "row",
  },
  imageTextContainer: {
    backgroundColor: "white",
    height: moderateScale(180),
    borderWidth: 0.5,
    borderRadius: moderateScale(10),
    margin: moderateScale(10),
    width: "80%",
  },
  imageTextInput: {
    marginTop: moderateScale(10),
    marginHorizontal: moderateScale(20),
  },
  imageItemView: {
    marginTop: moderateScale(10),
    marginHorizontal: moderateScale(5),
  },
  imageItem: {
    width: moderateScale(60),
    height: moderateScale(60),
    borderRadius: moderateScale(10),
  },
  imageIcon: {
    backgroundColor: Colors.red,
    alignItems: "center",
    justifyContent: "center",
    width: moderateScale(16),
    height: moderateScale(16),
    borderRadius: moderateScale(50),
    top: moderateScale(-5),
    right: moderateScale(-5),
    position: "absolute",
  },
  imageList: {
    position: "absolute",
    height: moderateScale(120),
    bottom: moderateScale(-40),
  },
  attachSendView: {
    height: moderateScale(45),
    width: moderateScale(45),
    marginRight: moderateScale(10),
    paddingLeft: moderateScale(5),
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.red,
  },
  attachment: {
    height: moderateScale(45),
    width: moderateScale(45),
    marginRight: moderateScale(10),
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.red,
  },
  sendIcon: { width: moderateScale(25), height: moderateScale(25) },
  newMessageView: {
    //  alignItems: "flex-end",
    flexDirection: "row",
  },
  newAttachmentView: { alignSelf: "center" },
  newAttachmentImage: {
    height: moderateScale(46),
    width: moderateScale(46),
    borderRadius: scale(5),
    marginLeft: moderateScale(10),
    justifyContent: "center",
    alignItems: "center",
  },
  sendTile: { marginBottom: moderateScale(10) },
  notificationList: {
    alignItems: "center",
    marginTop: moderateScale(20),
    paddingBottom: moderateScale(50),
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
  // textInput: {
  //   backgroundColor: Colors.white,
  //   borderRadius: moderateScale(15),
  //   padding: moderateScale(5),

  // },
  titleView: {
    // flex: 1,
    //paddingLeft: moderateScale(8),
  },

  rightView: {
    marginLeft: moderateScale(5),
    alignSelf: "center",
    tintColor: "white",
    backgroundColor: Colors.primaryColor,
    padding: moderateScale(8),
    // marginRight: moderateScale(20),
    borderRadius: moderateScale(8),
  },
  mainTile: {
    borderRadius: moderateScale(15),
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    backgroundColor: Colors.white,
    paddingHorizontal: moderateScale(8),
    marginHorizontal: moderateScale(10),
    padding: moderateScale(5),
    marginTop: moderateScale(5),
    marginBottom: moderateScale(30),
  },
  mainTile1: {
    borderRadius: moderateScale(15),
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    backgroundColor: Colors.white,
    paddingHorizontal: moderateScale(8),
    marginHorizontal: moderateScale(10),
    padding: moderateScale(5),
    marginTop: moderateScale(5),
    marginBottom: Platform.OS === "ios" ? hp(42) : moderateScale(50),
  },
});

export default Styles;
