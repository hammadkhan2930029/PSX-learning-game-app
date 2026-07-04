import React from 'react';
import { Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import AppText from './AppText';
import { classNames } from '../../utils/classNames';

const languages = [
  { code: 'en', labelKey: 'english' },
  { code: 'ur', labelKey: 'urdu' },
];

const LanguageToggle = ({ className }) => {
  const { i18n, t } = useTranslation();

  return (
    <View className={classNames('flex-row rounded-lg border border-gray-200 bg-white p-1', className)}>
      {languages.map(language => {
        const isActive = i18n.language === language.code;

        return (
          <Pressable
            accessibilityRole="button"
            key={language.code}
            onPress={() => i18n.changeLanguage(language.code)}
            className={classNames('flex-1 items-center rounded-md py-3', isActive && 'bg-psx-green')}
          >
            <AppText className={classNames('font-black', isActive ? 'text-white' : 'text-gray-500')}>
              {t(language.labelKey)}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
};

export default LanguageToggle;
