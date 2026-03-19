import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import Dropdown from "./Dropdown";

it("renders correctly", () => {
  renderer.create(<Dropdown itemsData={[]} />);
});
