import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import MyWallet from "./MyWallet";

it("renders correctly", () => {
  renderer.create(<MyWallet />);
});
jest.mock("@react-navigation/native");
