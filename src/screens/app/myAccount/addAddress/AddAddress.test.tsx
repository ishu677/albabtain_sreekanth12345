import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import TyreSearch from "./AddAddress";

it("renders correctly", () => {
  renderer.create(<TyreSearch />);
});
jest.mock("@react-navigation/native");
