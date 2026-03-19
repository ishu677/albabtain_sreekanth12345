import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import Refund from "./Refund";

it("renders correctly", () => {
  renderer.create(<Refund />);
});
jest.mock("@react-navigation/native");
