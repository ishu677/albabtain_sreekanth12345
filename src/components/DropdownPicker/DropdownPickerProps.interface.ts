import { ViewStyle } from "react-native";
interface DropdownPickerProps {
  dropDownContainerStyle?: ViewStyle;
  dropdownStyle?: ViewStyle;
  placeholder?: string;
  onChangeValue?: any;
  onSelectItem?: any;
  itemsData: any[];
  disabled?: boolean;
  defaultValue?: any;
  value?: string;
  zIndex?: number;
  zIndexInverse?: number;
  lang?: any;
  searchable?: boolean;
  multiple?: boolean;
  dropDownDirection?: any;
}

export default DropdownPickerProps;
