import { FC } from "react";
import React, { useState } from "react";
import { View, TouchableOpacity } from "react-native";
import styles from "./styles";
import TextView from "../TextView/TextView";
import { Colors } from "../../constants";

interface TabViewButtonProps {
  onPressButton: (value: number) => void;
  buttonFirstLabel?: string | null;
  buttonSecondLabel?: string | null;
}

const TabViewButton: FC<TabViewButtonProps> = ({
  onPressButton,
  buttonFirstLabel,
  buttonSecondLabel,
}) => {
  const { container, selectButtonStyle, unSelectButtonStyle, buttonTextStyle } =
    styles;
  const [selectDueToday, setselectDueToday] = useState(true);
  const [selectDueLater, setselectDueLater] = useState(false);
  return (
    <View style={container}>
      <TouchableOpacity
        onPress={() => {
          onPressButton(0);
          setselectDueLater(false);
          setselectDueToday(true);
        }}
        style={{
          borderTopLeftRadius: 12,
          borderBottomLeftRadius: 12,
          ...(selectDueToday ? selectButtonStyle : unSelectButtonStyle),
        }}
      >
        <TextView
          style={[
            buttonTextStyle,
            {
              color: selectDueToday ? Colors.NEUTRAL[100] : Colors.PRIMARY[800],
            },
          ]}
        >
          {buttonFirstLabel}
        </TextView>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          onPressButton(1);
          setselectDueToday(false);
          setselectDueLater(true);
        }}
        style={{
          borderTopRightRadius: 12,
          borderBottomRightRadius: 12,
          ...(selectDueLater ? selectButtonStyle : unSelectButtonStyle),
        }}
      >
        <TextView
          style={[
            buttonTextStyle,
            {
              color: selectDueLater ? Colors.NEUTRAL[100] : Colors.PRIMARY[800],
            },
          ]}
        >
          {buttonSecondLabel}
        </TextView>
      </TouchableOpacity>
    </View>
  );
};

export default TabViewButton;
