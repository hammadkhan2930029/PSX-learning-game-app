import React from 'react';
import { Pressable, View, Image, Text } from 'react-native';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AppText from './AppText';
import AudioManager from '../../services/audioManager';
import { classNames } from '../../utils/classNames';
import { AppImages } from '../../constants/appImages';


const StatPill = ({ bgClassName, color, icon, label }) => (
  <View className={classNames('min-h-9 flex-row items-center rounded-full border border-white px-2.5', bgClassName)}>
    <MaterialCommunityIcons color={color} name={icon} size={17} />
    <AppText className="ml-1 text-xs font-black text-psx-ink">{label}</AppText>
  </View>
);

const AppTopBar = ({ className }) => {
  const navigation = useNavigation();

  const openDrawer = () => {
    AudioManager.playSound('tap');
    navigation.dispatch(DrawerActions.openDrawer());
  };

  return (
    <View >
      <View className="min-h-16 flex-row  items-center justify-between rounded-3xl  bg-white px-3 py-3 shadow-lg shadow-gray-400">
        <Pressable
          accessibilityRole="button"
          onPress={openDrawer}
          className="h-12 w-12 items-center justify-center rounded-2xl bg-psx-green active:opacity-80"
        >
          <MaterialCommunityIcons color="#FFFFFF" name="menu" size={28} />
        </Pressable>

        <View className="flex-row items-center gap-1.5">
          {/* <StatPill bgClassName="bg-psx-gold/20" color="#FFD54A" icon="lightning-bolt" label="5/5" />
          <StatPill bgClassName="bg-psx-green/20" color="#FFD54A" icon="coin" label="250" />
          <StatPill bgClassName="bg-psx-purple/20" color="#A855F7" icon="diamond-stone" label="15" /> */}
          <View className="flex-row items-center gap-2">
            <View className="flex-row items-center rounded-full bg-psx-gold/20 px-3 py-2">
              <Image source={AppImages.firePng} className="mr-1 h-5 w-5" resizeMode="contain" />
              <AppText className="font-bold text-[#111827]">5/5</AppText>
            </View>

            <View className="flex-row items-center rounded-full bg-psx-gold/20 px-3 py-2">
              <Image source={AppImages.coin} className="mr-1 h-5 w-5" resizeMode="contain" />
              <AppText className="font-bold text-[#111827]">250</AppText>
            </View>

            <View className="flex-row items-center rounded-full bg-psx-purple/20 px-3 py-2">
              <Image source={AppImages.dimond} className="mr-1 h-5 w-5" resizeMode="contain" />
              <AppText className="font-bold text-[#111827]">15</AppText>
            </View>
          </View>
          <View className="h-12 w-12 items-center justify-center rounded-2xl bg-psx-gold shadow-md shadow-yellow-300">
            <MaterialCommunityIcons color="#18212F" name="account" size={27} />
          </View>
        </View>
      </View>
    </View>
  );
};

export default AppTopBar;
