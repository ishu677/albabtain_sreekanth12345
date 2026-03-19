import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import LiveChat from "./LiveChat";

it("renders correctly", () => {
  renderer.create(<LiveChat />);
});
jest.mock("@react-navigation/native");
