import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import ServiceSearch from "./ServiceSearch";

it("renders correctly", () => {
  renderer.create(<ServiceSearch />);
});
jest.mock("@react-navigation/native");
