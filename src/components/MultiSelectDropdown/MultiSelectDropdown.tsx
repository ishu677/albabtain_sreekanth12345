import React, { FC, useState } from "react";
import {
  View,
  ViewStyle,
  Text,
  TouchableOpacity,
  Image,
  TouchableHighlight,
  ScrollView,
} from "react-native";
import { moderateScale } from "react-native-size-matters";
import { useTranslation } from "react-i18next";
import styles from "./MultiSelectDropdown.styles";
import MultiSelectDropdownProps from "./MultiSelectDropdownProps.interface";
import { Images } from "../../constants";
import { CustomCheckbox } from "../../screens/app/dashboard/templates";

const MultiSelectDropdown: FC<MultiSelectDropdownProps> = ({
  options,
  dropdownStyle,
  placeholder,
  show,
  setShow,
  selectedItems,
  setSelectedItems,
}) => {
  const { t } = useTranslation();
  const toggleItem = (value: any) => {
    if (selectedItems.includes(value)) {
      setSelectedItems(selectedItems.filter((item: any) => item !== value));
    } else {
      setSelectedItems([...selectedItems, value]);
    }
  };
  return (
    <>
      <View
        style={[
          show ? styles.dropdownContainer1 : styles.dropdownContainer,
          dropdownStyle,
        ]}
      >
        <TouchableOpacity onPress={setShow} style={styles.header}>
          <View style={styles.dropdownTile}>
            <Image
              source={Images.service_preference}
              style={styles.icon}
              resizeMode="contain"
            />
            <Text style={styles.textStyle}>
              {selectedItems && selectedItems.length > 0
                ? `${selectedItems.length} ${t("service_selected")}`
                : placeholder}
            </Text>
          </View>

          {show ? (
            <Image
              source={Images.arrow_up}
              style={styles.rightIcon}
              resizeMode="contain"
            />
          ) : (
            <Image
              source={Images.arrow_down}
              style={styles.rightIcon}
              resizeMode="contain"
            />
          )}
        </TouchableOpacity>
        <View style={styles.itemContainer}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={styles.scrollView}
            nestedScrollEnabled={true}
            // disableScrollViewPanResponder={false}
          >
            {show &&
              options.map((option: any) => (
                <TouchableOpacity
                  key={option.value}
                  style={styles.checkboxItem}
                  onPress={() => toggleItem(option.value)}
                >
                  {/* <View style={styles.checkbox}>
                    {selectedItems.includes(option.value) && (
                      <View style={styles.checkboxMark} />
                    )}
                  </View> */}
                  <CustomCheckbox
                    isChecked={selectedItems.includes(option.value) && true}
                    onPress={() => toggleItem(option.value)}
                    style={styles.checkbox}
                    selectedStyle={styles.checkboxSelected}
                  />

                  <Text style={styles.textStyle}>{option.label}</Text>
                </TouchableOpacity>
              ))}
          </ScrollView>
        </View>
      </View>
    </>
  );
};

export default MultiSelectDropdown;
