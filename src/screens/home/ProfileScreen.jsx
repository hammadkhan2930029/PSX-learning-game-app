import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Image, ScrollView, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AppTopBar from '../../components/common/AppTopBar';
import LanguageToggle from '../../components/common/LanguageToggle';
import { AppImages } from '../../constants/appImages';

const ProfileScreen = () => {
  const { t } = useTranslation(['home', 'settings']);
  const circleOneAnim = useRef(new Animated.Value(0)).current;
  const circleTwoAnim = useRef(new Animated.Value(0)).current;
  const circleThreeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const createFloatingAnimation = (animatedValue, duration) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(animatedValue, {
            toValue: 1,
            duration,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(animatedValue, {
            toValue: 0,
            duration,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ]),
      );

    const animations = [
      createFloatingAnimation(circleOneAnim, 3200),
      createFloatingAnimation(circleTwoAnim, 3800),
      createFloatingAnimation(circleThreeAnim, 2800),
    ];

    animations.forEach(animation => animation.start());

    return () => animations.forEach(animation => animation.stop());
  }, [circleOneAnim, circleThreeAnim, circleTwoAnim]);

  const circleOneAnimatedStyle = {
    transform: [
      { translateY: circleOneAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 18] }) },
      { translateX: circleOneAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -10] }) },
      { scale: circleOneAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.04] }) },
    ],
  };

  const circleTwoAnimatedStyle = {
    transform: [
      { translateY: circleTwoAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -16] }) },
      { translateX: circleTwoAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 12] }) },
      { scale: circleTwoAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.03] }) },
    ],
  };

  const circleThreeAnimatedStyle = {
    transform: [
      { translateY: circleThreeAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -12] }) },
      { translateX: circleThreeAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -8] }) },
      { scale: circleThreeAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.08] }) },
    ],
  };

  return (
    <View className="flex-1 bg-psx-purple/10">
      <Animated.View pointerEvents="none" className="absolute -top-28 -right-24 h-72 w-72 rounded-full bg-psx-purple/25" style={circleOneAnimatedStyle} />
      <Animated.View pointerEvents="none" className="absolute top-28 -left-28 h-64 w-64 rounded-full bg-psx-darkGreen/40" style={circleTwoAnimatedStyle} />
      <Animated.View pointerEvents="none" className="absolute bottom-16 right-8 h-24 w-24 rounded-full bg-psx-green/10" style={circleThreeAnimatedStyle} />
      <View className="p-2">

        <AppTopBar />
      </View>
      <ScrollView className="flex-1" contentContainerClassName="pb-28">
        <View className="flex-1 gap-4 p-4">
          <View className="flex-row items-center gap-4">
            <View className="h-[80px] w-[80px] items-center justify-center rounded-full bg-psx-yellow">
              <Image source={AppImages.boy2} className="h-full w-full rounded-full" resizeMode="contain" />
            </View>
            <View className="flex-1">
              <Text className="text-2xl font-black">Ali Investor</Text>
              <Text className="text-md font-black">Beginner Investor</Text>

            </View>
            <View className="items-center">

              <Image source={AppImages.badge} className="h-[50px] w-[50px]" resizeMode="contain" />
              <View className="mt-2 w-24 items-center rounded-full bg-psx-purple py-1">
                <Text className="text-sm font-black text-white">Level 1</Text>
              </View>
            </View>
          </View>

          <Text className="text-lg font-black mt-5">150 / 250</Text>
          <View className="h-2.5 overflow-hidden rounded-full bg-gray-300 ">
            <View className="h-full w-1/2 bg-psx-darkPurple" />
          </View>

          <View className="flex-row gap-4 mt-5">
            <View className="flex-1 items-center rounded-lg bg-white p-4">
              <Image source={AppImages.star} className="h-[25px] w-[25px]" resizeMode="contain" />
              <Text variant="caption">XP</Text>
              <Text className="font-black">150</Text>
            </View>
            <View className="flex-1 items-center rounded-lg bg-white p-4">
              <Image source={AppImages.coin} className="h-[25px] w-[25px]" resizeMode="contain" />
              <Text variant="caption">Coins</Text>
              <Text className="font-black">250</Text>
            </View>
            <View className="flex-1 items-center rounded-lg bg-white p-4">
              <Image source={AppImages.badge} className="h-[25px] w-[25px]" resizeMode="contain" />
              <Text variant="caption">Badges</Text>
              <Text className="font-black">3</Text>
            </View>
          </View>

          <Text className="text-lg font-black">{t('home:profileTitle')}</Text>
          <View className="flex-row gap-2">
            <View className="flex-1 rounded-lg bg-white p-4">
              <Text variant="caption">Levels</Text>
              <Text variant="caption">Completed</Text>
              <Text className="text-2xl font-black text-psx-coral">1</Text>
            </View>
            <View className="flex-1 rounded-lg bg-white p-4">
              <Text variant="caption">Quizzes</Text>
              <Text variant="caption">Completed</Text>
              <Text className="text-2xl font-black text-psx-blue">1</Text>
            </View>
            <View className="flex-1 rounded-lg bg-white p-4">
              <Text variant="caption">Correct</Text>
              <Text variant="caption">Answers</Text>
              <Text className="text-2xl font-black text-psx-green">4</Text>
            </View>
          </View>

          <View className="flex-row items-center gap-4 rounded-lg bg-white p-4">
            <MaterialCommunityIcons color="#EF4444" name="fire" size={34} />
            <Text className="flex-1 font-black text-psx-coral">3 Days</Text>
            <Text variant="caption">Best: 3 Days</Text>
          </View>

          <View className="gap-2">
            <Text className="text-lg font-black">{t('settings:languageTitle')}</Text>
            <Text variant="caption">{t('settings:languageSubtitle')}</Text>
            <LanguageToggle />
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default ProfileScreen;
