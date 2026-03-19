import React, {
  FC,
  useState,
  useEffect,
  Dispatch,
  SetStateAction,
} from "react";
import { View, ViewStyle, Text, I18nManager } from "react-native";
import DropDownPicker from "react-native-dropdown-picker";
import styles from "./Dropdown.styles";
import DropdownPickerProps from "./DropdownPickerProps.interface";

const DropdownPicker: FC<DropdownPickerProps> = ({
  dropdownStyle,
  placeholder,
  onChangeValue,
  onSelectItem,
  itemsData,
  disabled,
  defaultValue,
  value: controlledValue,
  zIndex,
  zIndexInverse,
  dropDownContainerStyle,
  lang,
  searchable,
  multiple,
  dropDownDirection,
}) => {
  const [open, setOpen] = useState(false);
  //const [value, setValue] = useState(defaultValue);
  const [internalValue, setInternalValue] = useState(defaultValue ?? null);

  useEffect(() => {
    if (controlledValue !== undefined) {
      setInternalValue(controlledValue);
    }
  }, [controlledValue]);

  // Handle value changes
  const handleSetValue: Dispatch<SetStateAction<any>> = (val) => {
    // If val is a function, call it with current value
    const newValue = typeof val === "function" ? val(internalValue) : val;
    setInternalValue(newValue);
    if (onChangeValue) {
      onChangeValue(newValue);
    }
  };

  return (
    <DropDownPicker
      //maxHeight={300}
      multiple={multiple}
      searchable={searchable}
      //containerStyle={styles.containerStyle}
      zIndex={zIndex}
      zIndexInverse={zIndexInverse}
      open={open}
      value={controlledValue !== undefined ? controlledValue : internalValue}
      disabled={disabled}
      flatListProps={{
        showsVerticalScrollIndicator: false,
      }}
      items={itemsData}
      //setItems={setItems}
      setOpen={setOpen}
      setValue={handleSetValue}
      showTickIcon={false}
      style={[styles.dropdwn, dropdownStyle]}
      placeholderStyle={styles.placeholderStyle}
      placeholder={placeholder}
      arrowIconStyle={styles.arrowIconStyle}
      dropDownContainerStyle={[
        styles.dropDownContainerStyle,
        dropDownContainerStyle,
      ]}
      listItemLabelStyle={styles.listItemLabelStyle}
      textStyle={styles.textStyle}
      onChangeValue={onChangeValue}
      dropDownDirection={dropDownDirection ? "TOP" : "BOTTOM"}
      onSelectItem={onSelectItem}
      rtl={I18nManager.isRTL ? true : false}
      searchContainerStyle={styles.searchContainerStyle}
      searchTextInputStyle={styles.searchTextInputStyle}
      listMode="SCROLLVIEW"
      scrollViewProps={{
        nestedScrollEnabled: true,
      }}
    />
  );
};

export default DropdownPicker;
