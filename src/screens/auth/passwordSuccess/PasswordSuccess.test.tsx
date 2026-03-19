import 'react-native';
import React from 'react';
import renderer from 'react-test-renderer';
import PasswordSuccess from './PasswordSuccess';

it('renders correctly', () => {
  renderer.create(<PasswordSuccess />);
});
jest.mock('@react-navigation/native');
