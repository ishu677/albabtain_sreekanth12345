import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import VerifyOTP from "./VerifyOTP";

it("renders correctly", () => {
  renderer.create(<VerifyOTP />);
});
jest.mock("@react-navigation/native");
