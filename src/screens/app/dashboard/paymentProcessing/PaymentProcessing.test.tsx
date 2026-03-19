import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import PaymentProcessing from "./PaymentProcessing";

it("renders correctly", () => {
  renderer.create(<PaymentProcessing />);
});
jest.mock("@react-navigation/native");
