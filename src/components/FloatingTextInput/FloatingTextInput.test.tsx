/**
 * @format
 */

import "react-native";
import React from "react";
import FloatingTextInput from "./FloatingTextInput";
// Note: test renderer must be required after react-native.
import renderer from "react-test-renderer";

it("signin renders correctly", () => {
  renderer.create(<FloatingTextInput />);
});
