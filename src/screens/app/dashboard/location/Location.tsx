import React, { FC, useEffect, useState, useRef } from "react";
import {
  Image,
  SafeAreaView,
  View,
  PermissionsAndroid,
  Platform,
  Keyboard,
  TouchableOpacity,
  Alert,
  TouchableHighlight,
  Text,
  TextInput,
} from "react-native";
import { moderateScale } from "react-native-size-matters";
import Geolocation from "@react-native-community/geolocation";
import Geocoder from "react-native-geocoding";
import { request, PERMISSIONS } from "react-native-permissions";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AppStackProps } from "../../../../@types";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from "../../../../constants/Dimentions";
import {
  Header,
  Button,
  CommonLoader,
  FloatingTextInput,
  TextView,
} from "../../../../components";
import { Images } from "../../../../constants";
import styles from "./Location.styles";
import { useNavigation } from "@react-navigation/native";
import { Fonts, Colors } from "../../../../constants";
Geocoder.init("AIzaSyCDM2HTM_51ZwQJxf0BNpMvqHjIXFH74Fs");
const GOOGLE_MAPS_APIKEY = "AIzaSyCDM2HTM_51ZwQJxf0BNpMvqHjIXFH74Fs";

type LocationScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.TyreSearch
>;

const Location: FC = (props: any) => {
  const navigation = useNavigation<LocationScreenNavigationType>();
  const { t } = useTranslation();
  const [state, setState] = useState({
    predictions: [],
    showSuggestion: false,
    sourceLocation: "",
    location: "",
    curLatitude: 0,
    curLongitude: 0,
    placeId: "",
    address: "",
  });

  useEffect(() => {
    let address = props.route.params?.address ?? "";
    if (Platform.OS === "android") {
      requestLocationPermission(address);
    } else {
      getCurrentLocation(address);
      request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE).then((result) => {
        if (result === "granted") {
          getCurrentLocation(address);
        } else {
        }
      });
    }
  }, []);

  const requestLocationPermission = async (address: any) => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: "",
          message: "Allow to access current location",
          buttonNegative: "Cancel",
          buttonPositive: "OK",
        }
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        getCurrentLocation(address);
      } else {
        //console.log('location permission denied');
      }
    } catch (err) {
      console.warn(err);
    }
  };

  const getCurrentLocation = async (address: any) => {
    await Geolocation.getCurrentPosition(
      (position) => {
        if (address) {
          // onChangeSource(address);
        } else {
          setState((prevState) => ({
            ...prevState,
            //   showSuggestion: "false",
            curLatitude: position.coords.latitude,
            curLongitude: position.coords.longitude,
          }));
          Geocoder.from(position.coords.latitude, position.coords.longitude)
            .then((json) => {
              var addressComponent = json.results[0].formatted_address;
              let searchString;
              if (addressComponent.length > 18) {
                searchString = addressComponent.substring(0, 18);
              } else {
                searchString = addressComponent;
              }
              setState((prevState) => ({
                ...prevState,
                sourceLocation: addressComponent,
                placeId: "",
                address: addressComponent,
                currentlocation: {
                  curLatitude: position.coords.latitude,
                  curLongitude: position.coords.longitude,
                },
              }));
            })
            .catch((error) => console.log(error));
        }
      },
      (error) => {
        setState((prevState) => ({
          ...prevState,
          error: error.message,
        }));
      },
      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 10000,
        // distanceFilter: 10,
      }
    );
  };

  const googleAutocomplete = async (
    Location: any,
    curLat: any,
    curLong: any
  ) => {
    const apiUrl =
      "https://maps.googleapis.com/maps/api/place/autocomplete/json?input=" +
      Location +
      "&key=" +
      GOOGLE_MAPS_APIKEY +
      // '&components=country:in|country:ca|country:uk' +
      "&location=" +
      curLat +
      "," +
      curLong +
      "&radius=" +
      1000;
    const result = await fetch(apiUrl);
    const json = await result.json();
    return json;
  };

  const onChangeSource = async (sourceLocation: any) => {
    setState((prevState) => ({
      ...prevState,
      sourceLocation: sourceLocation,
    }));

    var json = await googleAutocomplete(
      sourceLocation,
      state.curLatitude,
      state.curLongitude
    );

    try {
      setState((prevState) => ({
        ...prevState,
        predictions: json.predictions,
        showSuggestion: true,
      }));
      if (json.predictions.length == 0) {
        setState((prevState) => ({
          ...prevState,
          showSuggestion: false,
        }));
      }
    } catch (err) {}
  };

  const setSourceLocation = async (placeId: any, description: any) => {
    Keyboard.dismiss();
    try {
      const json = await Geocoder.from(description);
      var location = json.results[0].geometry.location;

      setState((prevState) => ({
        ...prevState,
        showSuggestion: false,
        placeId: placeId,
        address: description,
        currentlocation: {
          curLatitude: location.lat,
          curLongitude: location.lng,
        },
        curLatitude: location.lat,
        curLongitude: location.lng,
        sourceLocation: json.results[0].formatted_address,
      }));
    } catch (error) {}
  };

  const backAction = () => {
    if (props.route.params && props.route.params.setHandleAddress) {
      let { setHandleAddress } = props.route.params;
      setHandleAddress(state.address, state.placeId, state.currentlocation);
      navigation.goBack();
    }
  };
  const handleSubmit = () => {
    if (props.route.params && props.route.params.setHandleAddress) {
      let { setHandleAddress } = props.route.params;
      setHandleAddress(state.address, state.placeId, state.currentlocation);
      navigation.goBack();
    }
  };

  const clearPickUpAddress = () => {
    setState((prevState) => ({
      ...prevState,
      sourceLocation: "",
      showSuggestion: false,
      address: "",
      placeId: "",
      currentlocation: "",
    }));
  };

  const renderLocation = () => {
    const predictions =
      state &&
      state.predictions.map((prediction: any) => (
        <TouchableHighlight
          style={{
            borderBottomWidth: 0.5,
            borderColor: "gray",
          }}
          onPress={() =>
            setSourceLocation(prediction?.place_id, prediction?.description)
          }
        >
          <Text
            allowFontScaling={false}
            style={{ margin: 10, color: "black" }}
            key={prediction.id}
          >
            {prediction.description}
          </Text>
        </TouchableHighlight>
      ));

    return (
      <View style={styles.textView}>
        <View style={styles.textContainer}>
          <TextInput
            placeholder={t("loc_enter_location")}
            keyboardType="default"
            autoCapitalize="none"
            numberOfLines={1}
            multiline={false}
            autoCorrect={false}
            value={state.sourceLocation}
            onChangeText={(sourceLocation: any) =>
              onChangeSource(sourceLocation)
            }
            style={styles.textInputStyle}
          />
          {state?.sourceLocation && state?.sourceLocation.length > 0 ? (
            <TouchableOpacity
              style={styles.rightView}
              onPress={() => clearPickUpAddress()}
            >
              <Image
                resizeMode="contain"
                style={styles.rightIcon}
                source={Images.close_icon}
                tintColor={Colors.black}
              />
            </TouchableOpacity>
          ) : (
            <Image
              source={Images.location_icon}
              resizeMode="contain"
              style={styles.rightIcon}
              tintColor={Colors.primaryColor}
            />
          )}
        </View>
        {state.showSuggestion ? (
          <View style={styles.suggestion}>{predictions}</View>
        ) : null}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("Select Location")}
        onPress={backAction}
      />
      {renderLocation()}
      <View style={styles.bottom}>
        <Button
          onPress={() => {
            handleSubmit();
          }}
          style={styles.btn}
          titleStyle={styles.btnTxt}
          title={t("save")}
        />
      </View>
    </View>
  );
};

export default Location;
