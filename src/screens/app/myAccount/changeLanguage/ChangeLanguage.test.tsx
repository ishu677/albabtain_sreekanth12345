import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import ChangeLanguage from "./ChangeLanguage";

it("renders correctly", () => {
  renderer.create(<ChangeLanguage />);
});
jest.mock("@react-navigation/native");
