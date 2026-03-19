import { FC } from "react";
import React, { useState } from "react";
import { View, TouchableOpacity, ScrollView } from "react-native";
import styles from "./TabView.styles";
import TextView from "../TextView/TextView";
import TabViewProps from "./TabViewProps.interface";

const TabView: FC<TabViewProps> = ({
  tabArray,
  onPressTab,
  isDot,
  selectedColor,
  unselectedColor,
  selectedBackgroundColor,
  unselectedBackgroundColor,
  style,
  textStyle,
  containerStyle,
  selectedBorderColor,
  unselectedBorderColor,
  isScroll,
}) => {
  const [selectedItems, setselectedItems] = useState(0);
  return (
    <>
      {isScroll ? (
        <View style={[styles.container, containerStyle]}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {tabArray &&
              tabArray.map((item, index) => {
                return (
                  <TouchableOpacity
                    onPress={() => {
                      setselectedItems(index), onPressTab(item, index);
                    }}
                    style={[
                      styles.tabButtons,

                      {
                        borderBottomWidth: 1,
                        backgroundColor:
                          selectedItems === index
                            ? selectedBackgroundColor
                            : unselectedBackgroundColor,

                        borderBottomColor:
                          selectedItems === index
                            ? selectedBorderColor
                            : unselectedBorderColor,
                      },
                      style,
                    ]}
                  >
                    <TextView
                      style={[
                        styles.buttonTextStyle,
                        {
                          color:
                            selectedItems === item.id
                              ? selectedColor
                              : unselectedColor,
                          // textDecorationLine:
                          //   selectedItems === item.id && !isDot ? "underline" : "",
                        },
                        textStyle,
                      ]}
                    >
                      {item && item?.name}
                    </TextView>
                    {/* {selectedItems === item.id && isDot ? (
              <View style={styles.dotStyle}></View>
            ) : null} */}
                  </TouchableOpacity>
                );
              })}
          </ScrollView>
        </View>
      ) : (
        <View style={[styles.container, containerStyle]}>
          {tabArray.map((item, index) => {
            return (
              <TouchableOpacity
                onPress={() => {
                  setselectedItems(item.id), onPressTab(item);
                }}
                style={[
                  styles.tabButtons,

                  {
                    borderBottomWidth: 1,
                    backgroundColor:
                      selectedItems === item.id
                        ? selectedBackgroundColor
                        : unselectedBackgroundColor,

                    borderBottomColor:
                      selectedItems === item.id
                        ? selectedBorderColor
                        : unselectedBorderColor,
                  },
                  style,
                ]}
              >
                <TextView
                  style={[
                    styles.buttonTextStyle,
                    {
                      color:
                        selectedItems === item.id
                          ? selectedColor
                          : unselectedColor,
                      // textDecorationLine:
                      //   selectedItems === item.id && !isDot ? "underline" : "",
                    },
                    textStyle,
                  ]}
                >
                  {item.tabName}
                </TextView>
                {/* {selectedItems === item.id && isDot ? (
            <View style={styles.dotStyle}></View>
          ) : null} */}
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </>
  );
};

export default TabView;
