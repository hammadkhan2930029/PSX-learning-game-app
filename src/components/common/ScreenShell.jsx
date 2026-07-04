import React from 'react';
import { SafeAreaView, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import AppText from './AppText';
import AppTopBar from './AppTopBar';

const ScreenShell = ({ children, subtitle, title }) => {
  const { t } = useTranslation();

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <AppTopBar />
      <View className="flex-1 p-6">
        <AppText variant="eyebrow" className="mb-2">
          {t('appName')}
        </AppText>
        <AppText variant="title">{title}</AppText>
        {subtitle ? (
          <AppText variant="subtitle" className="mt-2">
            {subtitle}
          </AppText>
        ) : null}
        <View className="mt-6 flex-1">{children}</View>
      </View>
    </SafeAreaView>
  );
};

export default ScreenShell;
