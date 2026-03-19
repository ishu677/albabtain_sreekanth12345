import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import Register from "./Register";

it("renders correctly", () => {
  renderer.create(<Register />);
});
jest.mock("@react-navigation/native");
