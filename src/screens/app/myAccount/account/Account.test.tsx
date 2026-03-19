import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import Account from "./Account";

it("renders correctly", () => {
  renderer.create(<Account />);
});
jest.mock("@react-navigation/native");
