import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import Welcome from "./Welcome";

it("renders correctly", () => {
  renderer.create(<Welcome />);
});
jest.mock("@react-navigation/native");
