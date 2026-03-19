import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import Location from "./Location";

it("renders correctly", () => {
  renderer.create(<Location />);
});
jest.mock("@react-navigation/native");
