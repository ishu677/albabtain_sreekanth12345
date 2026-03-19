import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import SuccessRefund from "./SuccessRefund";

it("renders correctly", () => {
  renderer.create(<SuccessRefund />);
});
jest.mock("@react-navigation/native");
