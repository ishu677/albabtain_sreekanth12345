import 'react-native';
import React from 'react';
import renderer from 'react-test-renderer';
import TabView from './TabView';

it('renders correctly', () => {
  renderer.create(<TabView tabArray={[]} />);
});
