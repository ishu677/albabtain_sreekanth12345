import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import Notifications from "./Notifications";

it("renders correctly", () => {
  renderer.create(<Notifications />);
});
jest.mock("@react-navigation/native");
