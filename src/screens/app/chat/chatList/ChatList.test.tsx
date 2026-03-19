import "react-native";
import React from "react";
import renderer from "react-test-renderer";
import ChatList from "./ChatList";

it("renders correctly", () => {
  renderer.create(<ChatList />);
});
jest.mock("@react-navigation/native");
