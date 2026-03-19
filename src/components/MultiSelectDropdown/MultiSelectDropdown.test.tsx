import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import MultiSelectDropdown from "./MultiSelectDropdown";

it("renders correctly", () => {
  renderer.create(<MultiSelectDropdown itemsData={[]} />);
});
