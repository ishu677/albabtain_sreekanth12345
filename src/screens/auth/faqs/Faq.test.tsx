import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import Faqs from "./Faqs";

it("renders correctly", () => {
  renderer.create(<Faqs />);
});
jest.mock("@react-navigation/native");
