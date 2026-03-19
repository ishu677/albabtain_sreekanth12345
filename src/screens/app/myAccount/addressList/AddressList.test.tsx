import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import AddressList from "./AddressList";

it("renders correctly", () => {
  renderer.create(<AddressList />);
});
jest.mock("@react-navigation/native");
