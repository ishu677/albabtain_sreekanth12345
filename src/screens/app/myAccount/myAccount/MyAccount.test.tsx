import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import MyAccount from "./MyAccount";

it("renders correctly", () => {
  renderer.create(<MyAccount />);
});
jest.mock("@react-navigation/native");
