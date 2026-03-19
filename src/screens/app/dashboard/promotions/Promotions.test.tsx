import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import Promotions from "./Promotions";

it("renders correctly", () => {
  renderer.create(<Promotions />);
});
jest.mock("@react-navigation/native");
