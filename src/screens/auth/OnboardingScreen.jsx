import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Image, Pressable, View, Text, ImageBackground } from 'react-native';
import { useTranslation } from 'react-i18next';
import AppText from '../../components/common/AppText';
import { routes } from '../../constants/routes';
import { AppImages } from '../../constants/appImages'

const OnboardingScreen = ({ navigation }) => {
  const { i18n, t } = useTranslation('common');
  const circleOneAnim = useRef(new Animated.Value(0)).current;
  const circleTwoAnim = useRef(new Animated.Value(0)).current;

  const selectLanguage = language => {
    i18n.changeLanguage(language);
    navigation.navigate(routes.login);
  };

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
    ];

    animations.forEach(animation => animation.start());

    return () => animations.forEach(animation => animation.stop());
  }, [circleOneAnim, circleTwoAnim]);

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

  return (
    <View>
      <ImageBackground source={AppImages.selectLanguageBG} className="h-screen w-screen">
        <Animated.View className="absolute -top-28 -right-24 h-72 w-72 rounded-full bg-psx-purple/25" style={circleOneAnimatedStyle} />
        <Animated.View className="absolute top-28 -left-28 h-64 w-64 rounded-full bg-psx-darkGreen/40" style={circleTwoAnimatedStyle} />
        <View className="flex-1 px-6 pb-8 pt-16">
          <View className="items-center">
            <Text align="center" className="text-4xl font-black p-1">
              Select Language
            </Text>
            <Text align="center" className="mt-3 text-2xl text-black font-semibold">
              زبان منتخب کریں
            </Text>
          </View>
          <View className="mt-[70px] gap-4">
            <Pressable
              accessibilityRole="button"
              onPress={() => selectLanguage('en')}
              className="min-h-24 flex-row items-center shadow-xl rounded-xl border border-gray-200 bg-white px-6"
            >
              <Image source={AppImages.ukFlag} className="mr-6 w-[60px] h-[60px] rounded-full shadow-xl" />
              <Text className="text-3xl font-black">English</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => selectLanguage('ur')}
              className="min-h-24 flex-row items-center shadow-xl rounded-xl border border-gray-200 bg-white px-6"
            >
              <Image source={AppImages.pkFlag} className="mr-6 w-[60px] h-[60px] rounded-full shadow-xl" />
              <Text className="text-3xl font-black">Urdu</Text>
            </Pressable>
          </View>

        </View>
        <View>
          <Image source={AppImages.boy1} resizeMode="contain" className="absolute bottom-0 h-80 w-full" />
        </View>
      </ImageBackground>

    </View>
  );
};

export default OnboardingScreen;
