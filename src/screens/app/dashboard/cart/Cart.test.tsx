import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import Cart from "./Cart";

it("renders correctly", () => {
  renderer.create(<Cart />);
});
jest.mock("@react-navigation/native");
