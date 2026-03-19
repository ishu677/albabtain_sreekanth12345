import 'react-native';
import React from 'react';
import renderer from 'react-test-renderer';
import SearchTextInput from './SearchTextInput';

it('renders correctly', () => {
  renderer.create(<SearchTextInput placholderText="" />);
});
