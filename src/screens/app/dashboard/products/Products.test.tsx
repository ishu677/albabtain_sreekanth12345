import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import Products from "./Products";

it("renders correctly", () => {
  renderer.create(<Products />);
});
jest.mock("@react-navigation/native");
