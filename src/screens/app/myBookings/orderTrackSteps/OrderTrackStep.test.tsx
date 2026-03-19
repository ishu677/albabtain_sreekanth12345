import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import OrderTrackStep from "./OrderTrackStep";

it("renders correctly", () => {
  renderer.create(<OrderTrackStep />);
});
jest.mock("@react-navigation/native");
