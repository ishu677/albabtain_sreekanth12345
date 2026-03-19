import React, { FC, useEffect, useState } from "react";
import { View, Image, FlatList, Text, ScrollView, Alert } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";
import moment from "moment";
import { AppStackProps } from "../../../../@types";
import { Images, Colors, Fonts } from "../../../../constants";
import { NavigationScreens } from "../../../../navigations/NavigationScreens";
import {
  Header,
  DateComponent,
  TextView,
  Button,
  CommonLoader,
} from "../../../../components";
import { TimeSlotCard } from "../templates";
import styles from "./TimeSlot.styles";
import { checkTimeSlot, getTimeSlots, rescheduleAction } from "../../../../services/appServices";

type TimeSlotScreenNavigationType = NativeStackNavigationProp<
  AppStackProps,
  NavigationScreens.TimeSlot
>;
const TimeSlot: FC = (props: any, theme: any) => {
  const navigation = useNavigation<TimeSlotScreenNavigationType>();
  const data:any = props?.route?.params;  
  // console.log('data?.deliveryType==>',data);
  
  const { t } = useTranslation();
  const isFocused = useIsFocused();
  const [selectedItem, setSelectedItem] = useState<number>();
  const [slots, setSlots] = useState<any>([]);
  const [selectedDate, setSelectedDate] = useState<any>(moment());
  const [customDatesStyles, setCustomDatesStyles] = useState<any>("");
  const [currentMonth, setCurrentMonth] = useState(selectedDate);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
  }, [isFocused]);

  useEffect(() => {
    currentAction();
  }, [selectedDate]);

  function isPastOrFutureDateTime(inputDate: any, inputTime: any) {
    // Parse input date
    const [year, month, day] = inputDate.split("-");
    const [hours, minutes] = inputTime.split(":");

    // Create Date objects
    const inputDateTime = new Date(year, month - 1, day, hours, minutes);
    const currentDateTime = new Date();

    // Compare dates
    if (inputDateTime < currentDateTime) {
      return false;
    } else if (inputDateTime > currentDateTime) {
      return true;
    } else {
      return true;
    }
  }

  const fetchSlots = async (date: any) => {
    const lang = await AsyncStorage.getItem("@Language");
    let reqData = {
      service_station_id: data?.branchId,
      date: date,
    };

    setLoading(true);
    getTimeSlots(reqData, lang).then((response: any) => {
      setLoading(false);
      if (response.status === true) {
        if (
          response.data &&
          response.data.slots &&
          response.data.slots.length > 0
        ) {
          setSlots(response.data.slots);
        } else {
          setSlots([]);
        }
      } else {
        setSlots([]);
        Toast.show({
          type: "error",
          // text1: t("error"),
          text2: response?.msg,
        });
      }
    });
  };

  const goBack = () => {
    navigation.goBack();
  };

  const currentAction = () => {
    let startDate = null;
    if (!selectedDate) {
      startDate = moment();
      setSelectedDate(startDate);
    }
    let customDatesStyles = [];
    for (let i = -1; i < 2; i++) {
      let date = selectedDate && selectedDate.clone().add(i, "days");
      customDatesStyles.push({
        startDate: date,
        dateNumberStyle: { color: Colors.black },
        dateNameStyle: { color: "#00000080" },
      });
      setCustomDatesStyles(customDatesStyles);
    }
    let formattedDate = selectedDate.toISOString().split("T")[0];
    fetchSlots(formattedDate);
  };

  const onDateSelected = (selectedDate: any) => {
    setSelectedDate(selectedDate);
    setCurrentMonth(selectedDate);
  };

  const handlePrevMonth = () => {
    const newMonth = currentMonth.clone().subtract(1, "month");
    setCurrentMonth(newMonth);
    setSelectedDate(newMonth);
  };

  const handleNextMonth = () => {
    const newMonth = currentMonth.clone().add(1, "month");
    setCurrentMonth(newMonth);
    setSelectedDate(newMonth);
  };

  const handleSubmit = async () => {
    if(data?.deliveryType == 2){
    let formattedDate = selectedDate.toISOString().split("T")[0];
    const lang = await AsyncStorage.getItem("@Language");
    const bodyData = {
      "address_id": data?.branchId,
      "selected_date": formattedDate,
      "selected_slots": selectedItem
    }
    console.log('bodyData==>',bodyData);
    checkTimeSlot(bodyData, lang).then((response: any) => {
      console.log('lang==>',response);
      setLoading(false);
      if (response.status === true) {
        let formattedDate = selectedDate.toISOString().split("T")[0];
        let reqData = {
          delivery_type: data?.deliveryType,
          address_id: data?.branchId,
          selected_date: formattedDate,
          selected_slots: selectedItem,
          vehicleSelectItem:data?.vehicleSelectItem

        };
        if (!selectedItem) {
          Toast.show({
            type: "error",
            text2: t("ts_select_slot"),
          });
        } else {
          let isActive = isPastOrFutureDateTime(formattedDate, selectedItem);
          if (isActive) {
          } else {
            Toast.show({
              type: "error",
              text2: t("ts_slot_not_available"),
            });
            return false;
          }
          navigation.navigate(NavigationScreens.Booking, {
            data: reqData,
            deliveryType: data?.deliveryType,
            selectedBranch: data?.selectedBranch,
            vehicleSelectItem:data?.vehicleSelectItem
          });
        }
      } else {
        Toast.show({
          type: "error",
          text2: response?.msg,
        });
      }
    });
  }else{
    let formattedDate = selectedDate.toISOString().split("T")[0];
        let reqData = {
          delivery_type: data?.deliveryType,
          address_id: data?.branchId,
          selected_date: formattedDate,
          selected_slots: selectedItem,
          vehicleSelectItem:data?.vehicleSelectItem

        };

          setTimeout(() => {
            navigation.navigate(NavigationScreens.Booking, {
              data: reqData,
              deliveryType: data?.deliveryType,
              selectedBranch: data?.selectedBranch,
              vehicleSelectItem:data?.vehicleSelectItem
            });
          }, 3000);

  }
  };

  const onSelectedItem = async (item: any) => {
    setSelectedItem(item);
  };

  const handleRescheduleSubmit = async () => {
    let formattedDate = selectedDate.toISOString().split("T")[0];
    const lang = await AsyncStorage.getItem("@Language");
    setLoading(true);
    const bodyData = {
      "order_id": data?.deliveryType?.fld_order_id,
      "service_station_id":data?.deliveryType?.service_station_id,
      "date": formattedDate,
      "slot": selectedItem,
      "lang":lang
    }
    console.log('bodyData==>',bodyData);
    rescheduleAction(bodyData).then((response: any) => {
      console.log('rescheduleAction==>',response);
      setLoading(false);
      if (response.status === true) {
        navigation.navigate("My Bookings");
        Toast.show({
          type: "success",
          text2: response?.msg,
        });
      }else{
        Toast.show({
          type: "error",
          text2: response?.msg,
        });
      }
    })
  };

  const _renderItem = (item: any) => {
    return (
      <TimeSlotCard
        onPress={onSelectedItem}
        item={item}
        selectedItem={selectedItem}
        selectedDate={
          selectedDate ? selectedDate.toISOString().split("T")[0] : ""
        }
      />
    );
  };

  return (
    <View style={styles.container}>
      <Header
        leftIcon={Images.arrow_left}
        title={t("ts_select_time_slot")}
        onPress={goBack}
      />
      <ScrollView>
        <DateComponent
          currentMonth={currentMonth}
          handleNextMonth={handleNextMonth}
          handlePrevMonth={handlePrevMonth}
          customDatesStyles={customDatesStyles}
          selectedDate={selectedDate}
          onDateSelected={onDateSelected}
        />
        <View style={styles.tileTile}>
          <TextView style={styles.titleText}>{t("ts_select_time_slot")}</TextView>
        </View>
        {slots && slots.length > 0 ? (
          <View style={styles.listView}>
            <FlatList
              contentContainerStyle={styles.slotList}
              data={slots}
              renderItem={({ item }) => _renderItem(item)}
              showsHorizontalScrollIndicator={false}
              showsVerticalScrollIndicator={false}
              numColumns={3}
            />
          </View>
        ) : (
          <View style={styles.emptyView}>
            <Text style={styles.emptyText}>{t("ts_slots_not_available")}</Text>
          </View>
        )}

        <View style={styles.noteTile}>
          <TextView style={styles.noteText}>{t("ts_appointment_note")}</TextView>
        </View>
        <View style={{ height: 150 }} />
      </ScrollView>
      <View style={styles.bottom}>
        {data.rescheduleData == 'Reschedule' ?
          <Button
            onPress={handleRescheduleSubmit}
            style={styles.btn}
            titleStyle={styles.btnTxt}
            title={t("submit")}
          />
          :
          <Button
            onPress={handleSubmit}
            style={styles.btn}
            titleStyle={styles.btnTxt}
            title={t("book")}
          />

        }
       
      </View>
      <CommonLoader loading={loading} />
    </View>
  );
};

export default TimeSlot;
