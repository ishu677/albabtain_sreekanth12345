import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import OrderDetail from "./OrderDetail";

it("renders correctly", () => {
  renderer.create(<OrderDetail />);
});
jest.mock("@react-navigation/native");
