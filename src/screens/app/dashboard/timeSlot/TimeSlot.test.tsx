import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import TimeSlot from "./TimeSlot";

it("renders correctly", () => {
  renderer.create(<TimeSlot />);
});
jest.mock("@react-navigation/native");
