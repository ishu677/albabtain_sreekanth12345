import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import TyreSearch from "./TyreSearch";

it("renders correctly", () => {
  renderer.create(<TyreSearch />);
});
jest.mock("@react-navigation/native");
