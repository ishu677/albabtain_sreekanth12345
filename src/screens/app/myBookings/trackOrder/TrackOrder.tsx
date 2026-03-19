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
} from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import MapView, { Callout, Marker } from "react-native-maps";
import { request, PERMISSIONS } from "react-native-permissions";
import Geolocation from "@react-native-community/geolocation";
import Toast from "react-native-toast-message";
import Geocoder from "react-native-geocoding";
import MapViewDirections from "react-native-maps-directions";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import styles from "./TrackOrder.styles";
import { Button, Header, TextView, CommonLoader } from "../../../../components";
import { TrackOrderCard } from "../templates";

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

type TrackOrderScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.TrackOrder
>;

const TrackOrder: FC = (props: any) => {
  const navigation = useNavigation<TrackOrderScreenNavigationType>();
  const { t } = useTranslation();
  const data = props?.route?.params?.data;
  const isFocused = useIsFocused();
  const origin = {
    latitude:
      data && data.delivery_vehicle_data && data.delivery_vehicle_data.latitude
        ? parseFloat(data.delivery_vehicle_data.latitude)
        : 0,
    longitude:
      data && data.delivery_vehicle_data && data.delivery_vehicle_data.longitude
        ? parseFloat(data.delivery_vehicle_data.longitude)
        : 0,
  };

  const destination = {
    latitude:
      data && data.orderDetails && data.orderDetails.order_shipping_lattitude
        ? parseFloat(data.orderDetails.order_shipping_lattitude)
        : 0,
    longitude:
      data && data.orderDetails && data.orderDetails.order_shipping_longitude
        ? parseFloat(data.orderDetails.order_shipping_longitude)
        : 0,
  };

  const mapRef = React.useRef<MapView>(null);
  const markerRef = React.useRef(null);
  const [TrackOrder, setTrackOrder] = useState<any>([]);
  const [selectedBranch, setSelectedBranch] = useState<any>([]);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState<boolean>(false);

  // const [origin, setOrigin] = useState<any>({ latitude: 0, longitude: 0 });
  // const [destination, setDestination] = useState<any>({
  //   latitude: 0,
  //   longitude: 0,
  // });

  const [state, setState] = useState({
    location: "",
    curLatitude: 29.321018,
    curLongitude: 47.9484,
  });

  useEffect(() => {
    if (Platform.OS === "android") {
      requestLocationPermission();
    } else {
      request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE).then((result) => {
        if (result === "granted") {
          fitMapToPolyline();
          // if (
          //   data &&
          //   data.delivery_vehicle_data &&
          //   data.delivery_vehicle_data.latitude &&
          //   data.delivery_vehicle_data.longitude
          // ) {
          //   setOrigin({
          //     latitude: data.delivery_vehicle_data.latitude,
          //     longitude: data.delivery_vehicle_data.longitude,
          //   });
          // }
          // if (
          //   data &&
          //   data.orderDetails &&
          //   data.orderDetails.order_shipping_lattitude &&
          //   data.orderDetails.order_shipping_longitude
          // ) {
          //   setDestination({
          //     latitude: data.orderDetails.order_shipping_lattitude,
          //     longitude: data.orderDetails.order_shipping_longitude,
          //   });
          // }

          //  getCurrentLocation();
        } else {
          // navigation.navigate('Permission', {type: 'Location'});
        }
      });
    }
  }, []);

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
        fitMapToPolyline();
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

  const goBack = () => {
    navigation.goBack();
  };
  const handleSubmit = () => {
    navigation.navigate(NavigationScreens.TimeSlot, {
      selectedBranch: selectedBranch,
      deliveryType: data?.deliveryType,
      branchId: selectedBranch?.id,
      rescheduleData:'NotReschedule'
    });
  };

  const formatTime = (timeString: any) => {
    const options: any = { hour: "2-digit", minute: "2-digit", hour12: true };
    const formattedTime = new Date(
      `2000-01-01T${timeString}`
    ).toLocaleTimeString("en-US", options);
    return formattedTime;
  };

  const fitMapToPolyline = () => {
    if (mapRef.current) {
      const coordinates = [origin, destination]; // Add any intermediate waypoints if necessary
      mapRef.current.fitToCoordinates(coordinates, {
        edgePadding: { top: 50, right: 50, bottom: 50, left: 50 }, // Adjust padding as needed
        animated: true,
      });
    }
  };

  const renderMapView = () => {
    return (
      <View style={styles.container}>
        <Header
          leftIcon={Images.arrow_left}
          title={t("bk_order_tracking")}
          onPress={goBack}
        />
        <MapView
          style={{ flex: 1 }}
          zoomEnabled={true}
          ref={mapRef}
          initialRegion={{
            latitude:
              data &&
              data.orderDetails &&
              data.orderDetails.order_shipping_lattitude
                ? parseFloat(data.orderDetails.order_shipping_lattitude)
                : 0,
            longitude:
              data &&
              data.orderDetails &&
              data.orderDetails.order_shipping_longitude
                ? parseFloat(data.orderDetails.order_shipping_longitude)
                : 0,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }}
        >
          <Marker
            style={{ backgroundColor: "transparent" }}
            ref={markerRef}
            flat={true}
            coordinate={origin}
          >
            <Image
              resizeMode="contain"
              source={Images.delivery_van}
              style={styles.markerIcon}
            />
          </Marker>

          <Marker
            style={{ backgroundColor: "transparent" }}
            ref={markerRef}
            flat={true}
            coordinate={destination}
          >
            <Image
              resizeMode="contain"
              source={Images.user_location}
              style={styles.markerIcon}
            />
          </Marker>
          <MapViewDirections
            origin={origin}
            destination={destination}
            apikey={GOOGLE_MAPS_APIKEY}
            strokeColor="black"
            strokeWidth={2.5}
            resetOnChange={false}
            optimizeWaypoints
            // onReady={(distance) => this.calculateDistance(distance)}
          />
        </MapView>

        <View style={styles.bottom}>
          <TrackOrderCard
            name={
              data &&
              data.delivery_vehicle_data &&
              data.delivery_vehicle_data.company
                ? data.delivery_vehicle_data.company
                : ""
            }
            number={
              data &&
              data.delivery_vehicle_data &&
              data.delivery_vehicle_data.vehicle_no
                ? data.delivery_vehicle_data.vehicle_no
                : ""
            }
          />
        </View>
      </View>
    );
  };

  return <View style={styles.container}>{renderMapView()}</View>;
};

export default TrackOrder;
