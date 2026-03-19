import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import Branches from "./Branches";

it("renders correctly", () => {
  renderer.create(<Branches />);
});
jest.mock("@react-navigation/native");
