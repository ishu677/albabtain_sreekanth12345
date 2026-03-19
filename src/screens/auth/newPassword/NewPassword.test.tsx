import 'react-native';
import React from 'react';
import renderer from 'react-test-renderer';
import NewPassword from './NewPassword';

it('renders correctly', () => {
  renderer.create(<NewPassword />);
});
jest.mock('@react-navigation/native');
