import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import VerifyAppOTP from "./VerifyAppOTP";

it("renders correctly", () => {
  renderer.create(<VerifyAppOTP />);
});
jest.mock("@react-navigation/native");
