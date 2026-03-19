import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import UpdateMobile from "./UpdateMobile";

it("renders correctly", () => {
  renderer.create(<UpdateMobile />);
});
jest.mock("@react-navigation/native");
