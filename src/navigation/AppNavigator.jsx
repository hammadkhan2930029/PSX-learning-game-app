import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DrawerNavigator from './DrawerNavigator';
import LevelStackNavigator from './LevelStackNavigator';
import { routes } from '../constants/routes';

const Stack = createNativeStackNavigator();

const AppNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name={routes.appShell} component={DrawerNavigator} />
    <Stack.Screen name={routes.levelGame} component={LevelStackNavigator} />
  </Stack.Navigator>
);

export default AppNavigator;
