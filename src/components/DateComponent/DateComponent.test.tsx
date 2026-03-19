import 'react-native';
import React from 'react';
import renderer from 'react-test-renderer';
import DateComponent from './DateComponent';

it('renders correctly', () => {
  renderer.create(<DateComponent />);
});
