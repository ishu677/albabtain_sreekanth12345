import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import PrivacyPolicy from "./PrivacyPolicy";

it("renders correctly", () => {
  renderer.create(<PrivacyPolicy />);
});
jest.mock("@react-navigation/native");
