import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/auth/SplashScreen';
import OnboardingScreen from '../screens/auth/OnboardingScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import SignupScreen from '../screens/auth/SignupScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';
import { routes } from '../constants/routes';

const Stack = createNativeStackNavigator();

const AuthNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name={routes.splash} component={SplashScreen} />
    <Stack.Screen name={routes.onboarding} component={OnboardingScreen} />
    <Stack.Screen name={routes.login} component={LoginScreen} />
    <Stack.Screen name={routes.signup} component={SignupScreen} />
    <Stack.Screen name={routes.forgotPassword} component={ForgotPasswordScreen} />
  </Stack.Navigator>
);

export default AuthNavigator;
