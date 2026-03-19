import 'react-native';
import React from 'react';
import renderer from 'react-test-renderer';
import Login from './Login';

it('renders correctly', () => {
  renderer.create(<Login />);
});
jest.mock('@react-navigation/native');
