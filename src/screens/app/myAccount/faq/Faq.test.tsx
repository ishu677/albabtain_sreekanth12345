import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import Faq from "./Faq";

it("renders correctly", () => {
  renderer.create(<Faq />);
});
jest.mock("@react-navigation/native");
