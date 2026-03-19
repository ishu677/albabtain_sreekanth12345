import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import Refer from "./Refer";

it("renders correctly", () => {
  renderer.create(<Refer />);
});
jest.mock("@react-navigation/native");
