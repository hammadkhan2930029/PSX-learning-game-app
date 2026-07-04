import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import AppText from '../common/AppText';
import { getLocalizedField } from '../../utils/localizeContent';

const LevelCard = ({ level }) => {
  const { i18n, t } = useTranslation(['common', 'levels']);
  const title = getLocalizedField(level, 'title', i18n.language) || t('levels:defaultLevelTitle');

  return (
    <View className="flex-row items-center rounded-lg border border-gray-200 bg-white p-4">
      <View className="h-11 w-11 items-center justify-center rounded-lg bg-psx-yellow">
        <AppText className="text-lg font-black text-psx-ink">{level?.order || 1}</AppText>
      </View>
      <View className="ml-4">
        <AppText className="text-lg font-black">{title}</AppText>
        <AppText variant="caption">{t('xp', { value: level?.xpReward || 50 })}</AppText>
      </View>
    </View>
  );
};

export default LevelCard;
