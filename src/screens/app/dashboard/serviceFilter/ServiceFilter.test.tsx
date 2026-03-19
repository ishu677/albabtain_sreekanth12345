import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import ServiceFilter from "./ServiceFilter";

it("renders correctly", () => {
  renderer.create(<ServiceFilter />);
});
jest.mock("@react-navigation/native");
