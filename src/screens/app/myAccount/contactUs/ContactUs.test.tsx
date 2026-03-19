import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import ContactUs from "./ContactUs";

it("renders correctly", () => {
  renderer.create(<ContactUs />);
});
jest.mock("@react-navigation/native");
