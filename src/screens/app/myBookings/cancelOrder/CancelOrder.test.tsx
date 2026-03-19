import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import CancelOrder from "./CancelOrder";

it("renders correctly", () => {
  renderer.create(<CancelOrder />);
});
jest.mock("@react-navigation/native");
