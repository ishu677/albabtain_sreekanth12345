import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import Payment from "./Payment";

it("renders correctly", () => {
  renderer.create(<Payment />);
});
jest.mock("@react-navigation/native");
