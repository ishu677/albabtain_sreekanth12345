import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import Services from "./Services";

it("renders correctly", () => {
  renderer.create(<Services />);
});
jest.mock("@react-navigation/native");
