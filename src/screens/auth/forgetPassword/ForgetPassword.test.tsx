import 'react-native';
import React from 'react';
import renderer from 'react-test-renderer';
import ResetPassword from './ForgetPassword';

it('renders correctly', () => {
  renderer.create(<ResetPassword />);
});
jest.mock('@react-navigation/native');
