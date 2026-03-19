import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import Booking from "./Booking";

it("renders correctly", () => {
  renderer.create(<Booking />);
});
jest.mock("@react-navigation/native");
