import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import Bookings from "./Bookings";

it("renders correctly", () => {
  renderer.create(<Bookings />);
});
jest.mock("@react-navigation/native");
