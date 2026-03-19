import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import ServiceDetails from "./ServiceDetails";

it("renders correctly", () => {
  renderer.create(<ServiceDetails />);
});
jest.mock("@react-navigation/native");
