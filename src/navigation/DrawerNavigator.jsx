import React from 'react';
import { Pressable, View } from 'react-native';
import { createDrawerNavigator, DrawerContentScrollView } from '@react-navigation/drawer';
import { useTranslation } from 'react-i18next';
import MainTabNavigator from './MainTabNavigator';
import AppText from '../components/common/AppText';
import LanguageToggle from '../components/common/LanguageToggle';
import { routes } from '../constants/routes';
import { useAuthStore } from '../store/authStore';

const Drawer = createDrawerNavigator();

const DrawerItem = ({ icon, label, onPress }) => (
  <Pressable
    accessibilityRole="button"
    onPress={onPress}
    className="mb-3 flex-row items-center rounded-xl bg-gray-50 px-4 py-4 active:opacity-80"
  >
    <AppText className="mr-3 text-2xl">{icon}</AppText>
    <AppText className="font-black">{label}</AppText>
  </Pressable>
);

const CustomDrawerContent = props => {
  const { t } = useTranslation('navigation');
  const clearSession = useAuthStore(state => state.clearSession);
  const goToTab = screen => props.navigation.navigate(routes.mainTabs, { screen });

  return (
    <DrawerContentScrollView {...props}>
      <View className="min-h-full px-4 py-6">
        <View className="mb-6 rounded-2xl bg-psx-green p-5">
          <View className="mb-3 h-16 w-16 items-center justify-center rounded-full bg-psx-yellow">
            <AppText className="text-4xl">🧒</AppText>
          </View>
          <AppText className="text-xl font-black text-white">Ali Investor</AppText>
          <AppText className="text-sm font-bold text-white/80">Beginner Investor</AppText>
        </View>

        <DrawerItem icon="🏠" label={t('home')} onPress={() => goToTab(routes.home)} />
        <DrawerItem icon="🗺️" label={t('levels')} onPress={() => goToTab(routes.levels)} />
        <DrawerItem icon="🎯" label={t('missions')} onPress={() => goToTab(routes.missions)} />
        <DrawerItem icon="🏅" label={t('badges')} onPress={() => goToTab(routes.badges)} />
        <DrawerItem icon="👤" label={t('profile')} onPress={() => goToTab(routes.profile)} />

        <View className="mt-4">
          <AppText className="mb-2 font-black">Language</AppText>
          <LanguageToggle />
        </View>

        <View className="flex-1" />
        <DrawerItem icon="🚪" label="Logout" onPress={clearSession} />
      </View>
    </DrawerContentScrollView>
  );
};

const renderDrawerContent = props => <CustomDrawerContent {...props} />;

const DrawerNavigator = () => (
  <Drawer.Navigator
    drawerContent={renderDrawerContent}
    screenOptions={{
      headerShown: false,
      drawerType: 'front',
      overlayColor: 'rgba(24, 33, 47, 0.35)',
      drawerStyle: {
        borderBottomRightRadius: 24,
        borderTopRightRadius: 24,
        width: 300,
      },
    }}
  >
    <Drawer.Screen name={routes.mainTabs} component={MainTabNavigator} />
  </Drawer.Navigator>
);

export default DrawerNavigator;
