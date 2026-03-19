import { TextStyle, ViewStyle } from "react-native";

interface TabViewProps {
  tabArray: Array<TabArray>;
  onPressTab?: any;
  isDot?: boolean;
  selectedColor?: string;
  unselectedColor?: string;
  selectedBackgroundColor?: string;
  unselectedBackgroundColor?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
  containerStyle?: ViewStyle;
  selectedBorderColor?: string;
  unselectedBorderColor?: string;
  isScroll?: boolean;
  selectIndex?:any
}
export interface TabArray {
  id: number;
  tabName: string;
}
export default TabViewProps;
