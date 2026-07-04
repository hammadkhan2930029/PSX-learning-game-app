import React from 'react';
import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTranslation } from 'react-i18next';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import HomeMapScreen from '../screens/home/HomeMapScreen';
import MissionsScreen from '../screens/home/MissionsScreen';
import BadgesScreen from '../screens/home/BadgesScreen';
import ProfileScreen from '../screens/home/ProfileScreen';
import LevelMapScreen from '../screens/levels/LevelMapScreen';
import { routes } from '../constants/routes';

const Tab = createBottomTabNavigator();

const tabIcons = {
  [routes.home]: 'home-variant',
  [routes.levels]: 'map-marker-path',
  [routes.missions]: 'clipboard-check-outline',
  [routes.badges]: 'medal-outline',
  [routes.profile]: 'account-circle-outline',
};

const TabIcon = ({ color, focused, routeName }) => (
  <View
    className={
      focused
        ? 'h-12 w-12 items-center justify-center rounded-full bg-psx-purple '
        : 'h-12 w-12 items-center justify-center rounded-2xl'
    }
  >
    <MaterialCommunityIcons
      color={focused ? '#FFFFFF' : color}
      name={tabIcons[routeName]}
      size={focused ? 30 : 25}
    />
  </View>
);

const createTabIcon = routeName => {
  const Icon = ({ color, focused }) => <TabIcon color={color} focused={focused} routeName={routeName} />;
  return Icon;
};

const MainTabNavigator = () => {
  const { t } = useTranslation('navigation');

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: '#6D28D9',
        tabBarInactiveTintColor: '#6B7280',
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: 14,
          height: 78,
          paddingBottom: 10,
          paddingTop: 8,
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,
          borderRadius: 28,
          elevation: 18,
          shadowColor: '#18212F',
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.16,
          shadowRadius: 18,
        },
        tabBarItemStyle: {
          borderRadius: 24,
          marginHorizontal: 2,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '900',
          marginTop: 5,
        },
      }}
    >
      <Tab.Screen
        name={routes.home}
        component={HomeMapScreen}
        options={{ title: t('home'), tabBarIcon: createTabIcon(routes.home) }}
      />
      <Tab.Screen
        name={routes.levels}
        component={LevelMapScreen}
        options={{ title: t('levels'), tabBarIcon: createTabIcon(routes.levels) }}
      />
      <Tab.Screen
        name={routes.missions}
        component={MissionsScreen}
        options={{ title: t('missions'), tabBarIcon: createTabIcon(routes.missions) }}
      />
      <Tab.Screen
        name={routes.badges}
        component={BadgesScreen}
        options={{ title: t('badges'), tabBarIcon: createTabIcon(routes.badges) }}
      />
      <Tab.Screen
        name={routes.profile}
        component={ProfileScreen}
        options={{ title: t('profile'), tabBarIcon: createTabIcon(routes.profile) }}
      />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
