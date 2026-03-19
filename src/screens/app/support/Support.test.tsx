import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import Support from "./Support";

it("renders correctly", () => {
  renderer.create(<Support />);
});
jest.mock("@react-navigation/native");
