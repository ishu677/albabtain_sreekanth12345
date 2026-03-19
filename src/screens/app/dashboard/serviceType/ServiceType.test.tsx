import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import ServiceType from "./ServiceType";

it("renders correctly", () => {
  renderer.create(<ServiceType />);
});
jest.mock("@react-navigation/native");
