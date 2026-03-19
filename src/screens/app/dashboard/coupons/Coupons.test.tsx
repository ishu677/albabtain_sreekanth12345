import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import Coupons from "./Coupons";

it("renders correctly", () => {
  renderer.create(<Coupons />);
});
jest.mock("@react-navigation/native");
