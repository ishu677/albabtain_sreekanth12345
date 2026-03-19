import React, { FC, useEffect, useState, useRef } from "react";
import {
  View,
  Dimensions,
  Platform,
  Text,
  PermissionsAndroid,
  Image,
  TouchableOpacity,
  TouchableHighlight,
  Alert,
} from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import MapView, { Callout, Marker, } from "react-native-maps";
import { request, PERMISSIONS } from "react-native-permissions";
import Geolocation from "@react-native-community/geolocation";
import Toast from "react-native-toast-message";
import Geocoder from "react-native-geocoding";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import styles from "./Branches.styles";
import { Button, Header, TextView, CommonLoader } from "../../../../components";
import { BranchesCard } from "../templates";
import { getBranches } from "../../../../services/appServices";

const GOOGLE_MAPS_APIKEY = "AIzaSyCDM2HTM_51ZwQJxf0BNpMvqHjIXFH74Fs";
Geocoder.init("AIzaSyCDM2HTM_51ZwQJxf0BNpMvqHjIXFH74Fs");
let dimensions = {
  //get dimensions of the device to use in view styles
  width: Dimensions.get("window").width,
  height: Dimensions.get("window").height,
};

const ASPECT_RATIO = dimensions.width / dimensions.height;
const LATITUDE_DELTA = 0.0922;
const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;

type BranchesScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.Branches
>;

const Branches: FC = (props: any) => {
  const navigation:any = useNavigation<BranchesScreenNavigationType>();
  const { t } = useTranslation();
  const data = props?.route?.params;
  const isFocused = useIsFocused();

  //const mapRef = useRef();
  const mapRef = React.useRef<MapView>(null);
  const markerRef = React.useRef(null);
  const [branches, setBranches] = useState<any>([]);
  const [selectedBranch, setSelectedBranch] = useState<any>([]);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState<boolean>(false);
  const staticcoordinates = { latitude: 29.321018, longitude: 47.9484 };
  const [state, setState] = useState({
    location: "",
    curLatitude: 29.321018,
    curLongitude: 47.9484,
  });

  useEffect(() => {
    if (Platform.OS === "android") {
      requestLocationPermission();
    } else {
      // request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE).then((result) => {
      //   if (result === "granted") {
      //     fetchProducts();
      //     //  getCurrentLocation();
      //   } else {
      //     // navigation.navigate('Permission', {type: 'Location'});
      //   }
      // });
      fetchProducts();
    }
  }, []);

  const fetchProducts = async () => {
    const lang = await AsyncStorage.getItem("@Language");
    const reqData = {
      lang: lang,
      product_type: data?.filterData?.product_type,
    };
    setLoading(true);
    getBranches(reqData).then((response: any) => {
      console.log('branch==>',response.data);
      
      setLoading(false);
      if (response.status === true) {
        if (response.data) {
          setBranches(response.data);
          //setSelectedBranch(response.data[0]);
        }
      } else {
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.data?.msg,
        });
      }
    });
  };

  const requestLocationPermission = async () => {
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
        fetchProducts();
        //getCurrentLocation();
        //console.log('You can use the location');
      } else {
        //console.log('location permission denied');
      }
    } catch (err) {
      console.warn(err);
    }
  };

  const getCurrentLocation = async () => {
    await Geolocation.getCurrentPosition(
      (position) => {
        setState((prevState) => ({
          ...prevState,
          //   showSuggestion: "false",
          curLatitude: position.coords.latitude,
          curLongitude: position.coords.longitude,
        }));
        mapRef?.current?.animateToRegion(
          {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          },
          2000
        );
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

            //onChangeSource(searchString);
          })
          .catch((error) => console.log(error));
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

  const selectedBranchAction = (item: any) => {
    if (item) {
      setSelectedBranch(item);
    }
  };

  const selectedBranchAction1 = (item: any) => {    
    if (item) {
      Toast.show({
        type: "error",
        text1: t("alert"),
        text2: t('StockNotAvailable'),
      });
    }
  };

  const goBack = () => {
    navigation.goBack();
  };
  const handleSubmit = () => {
    // navigation.navigate(NavigationScreens.TimeSlot, {
    //   selectedBranch: selectedBranch,
    //   deliveryType: data?.deliveryType,
    //   branchId: selectedBranch?.id,
    // });
    navigation.navigate('VehicleList', {
      selectedBranch: selectedBranch,
      deliveryType: data?.deliveryType,
      branchId: selectedBranch?.id,
      type:'ourBranch'
    });
  };

  const formatTime = (timeString: any) => {
    const options: any = { hour: "2-digit", minute: "2-digit", hour12: true };
    const formattedTime = new Date(
      `2000-01-01T${timeString}`
    ).toLocaleTimeString("en-US", options);
    return formattedTime;
  };

 const markers = [
    // San Francisco
    {
      latitude: 37.7749,
      longitude: -122.4194,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
      name: 'San Francisco City Center'
    },
    {
      latitude: 47.8077,
      longitude: -130.475,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
      name: 'Golden Gate Bridge'
    }
  ];

  const onMarkerSelected = (marker: any) => {
		Alert.alert(marker.name);
	};

	const calloutPressed = (ev: any) => {
		console.log(ev);
	};


  const renderMapView = () => {
    return (
      <View style={styles.container}>
        <Header
          leftIcon={Images.arrow_left}
          title={t("br_our_brabches")}
          onPress={goBack}
        />
        <MapView
          style={{ flex: 1 }}
          zoomEnabled={true}
          region={{
            latitude: state.curLatitude
              ? state.curLatitude
              : staticcoordinates?.latitude,
            longitude: state.curLongitude
              ? state.curLongitude
              : staticcoordinates?.longitude,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }}
          ref={mapRef}
          initialRegion={{
            latitude: state.curLatitude
              ? state.curLatitude
              : staticcoordinates?.latitude,
            longitude: state.curLongitude
              ? state.curLongitude
              : staticcoordinates?.longitude,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }}
          // showsUserLocation={true}
          // showsMyLocationButton={true}
          // followsUserLocation={true}
          // showsCompass={true}
        >
          {branches &&
            branches.map((station: any) =>
              station.latt && station.longt ? (
                !station.stock_status ? (
                  data && data?.type == "services" ?
          (
                  <Marker
                    onPress={() => selectedBranchAction1(station)}
                    style={{ backgroundColor: "transparent"}}
                    key={station.id}
                    ref={markerRef}
                    flat={true}
                    coordinate={{
                      latitude: parseFloat(station.latt),
                      longitude: parseFloat(station.longt),
                    }}
                    title={station.comapny}
                    description={station.address}
                  >
                    <Image
                      resizeMode="contain"
                      source={Images.branch}
                      tintColor={Colors.primaryColor}
                      style={styles.branchIcon}
                    />
                  </Marker>
                ) : (
                  <Marker
                    onPress={() => selectedBranchAction(station)}
                    style={{ backgroundColor: "transparent"  }}
                    key={station.id}
                    ref={markerRef}
                    flat={true}
                    coordinate={{
                      latitude: parseFloat(station.latt),
                      longitude: parseFloat(station.longt),
                    }}
                    title={station.comapny}
                    description={station.address}
                  >
                    <Image
                      resizeMode="contain"
                      source={Images.branch}
                      tintColor={Colors.SUCCESS[600]}
                      style={styles.branchIcon2}
                    />
                  </Marker>
                )
          ):
          (
            <Marker
            onPress={() => selectedBranchAction(station)}
            style={{ backgroundColor: "transparent"  }}
            key={station.id}
            ref={markerRef}
            flat={true}
            coordinate={{
              latitude: parseFloat(station.latt),
              longitude: parseFloat(station.longt),
            }}
            title={station.comapny}
            description={station.address}
          >
            <Image
              resizeMode="contain"
              source={Images.branch}
              tintColor={Colors.SUCCESS[600]}
              style={styles.branchIcon2}
            />
          </Marker>
          )
              ) : null
            )}
        </MapView>
        {/* <View style={styles.bottom}>
          <BranchesCard
            data={data}
            open={selectedBranch?.from_time}
            close={selectedBranch?.to_time}
            distance="3km"
            heading={selectedBranch?.comapny}
            address={selectedBranch?.address}
            handleSubmit={handleSubmit}
          />
        </View> */}
        {!loading && selectedBranch && selectedBranch.comapny ? (
          <View style={styles.bottom}>
            <BranchesCard
              data={data}
              open={
                formatTime(selectedBranch.from_time)
              }
              close={
                formatTime(selectedBranch.to_time)
              }
              distance="3km"
              heading={selectedBranch?.comapny}
              address={selectedBranch?.address}
              handleSubmit={handleSubmit}
            />
          </View>
        ) : null}

        {/* <CommonLoader loading={loading} /> */}
      </View>
    );
  };

  return <View style={styles.container}>{renderMapView()}</View>;
};

export default Branches;
