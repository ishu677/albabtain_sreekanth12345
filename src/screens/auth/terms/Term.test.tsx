import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import Term from "./Terms";

it("renders correctly", () => {
  renderer.create(<Term />);
});
jest.mock("@react-navigation/native");
