import React from 'react';
import { View, Text, Image } from 'react-native';
import AppText from '../common/AppText';
import AppImages from '../../constants/appImages';

const RewardSummary = ({ coins, xp }) => (
  <View className="my-6 flex-row rounded-lg border border-white/20 bg-white/10 p-4">
    <View className="flex-1 flex-row items-center justify-center gap-2">
      <Image source={AppImages.yellowStarPng} className="h-6 w-6" resizeMode="contain" />
      <View>
        <AppText variant="caption" className="text-white/80">XP</AppText>
        <AppText className="text-2xl font-black text-white">+{xp}</AppText>
      </View>
    </View>
    <View className="w-px bg-white/20" />
    <View className="flex-1 flex-row items-center justify-center gap-2">
      <Image source={AppImages.coin} className="h-8 w-8" />
      <View>
        <AppText variant="caption" className="text-white/80">Coins</AppText>
        <AppText className="text-2xl font-black text-white">+{coins}</AppText>
      </View>
    </View>
  </View>
);

export default RewardSummary;
