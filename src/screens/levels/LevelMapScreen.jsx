import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, View, FlatList, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import AppText from '../../components/common/AppText';
import AppTopBar from '../../components/common/AppTopBar';
import { routes } from '../../constants/routes';
import { classNames } from '../../utils/classNames';
import AudioManager from '../../services/audioManager';
import { useBackgroundMusic } from '../../hooks/useBackgroundMusic';

const levels = [
  { id: 1, title: { en: 'What is Money?', ur: 'پیسہ کیا ہے؟' }, unlocked: true },
  { id: 2, title: { en: 'Money in Our Life', ur: 'ہماری زندگی میں پیسہ' }, unlocked: false },
  { id: 3, title: { en: 'Needs vs Wants', ur: 'ضرورتیں اور خواہشات' }, unlocked: false },
  { id: 4, title: { en: 'Saving Money', ur: 'پیسے بچانا' }, unlocked: false },
  { id: 5, title: { en: 'Smart Choices', ur: 'سمارٹ فیصلے' }, unlocked: false },
];

const LevelMapScreen = ({ navigation }) => {
  const { i18n } = useTranslation();
  const circleOneAnim = useRef(new Animated.Value(0)).current;
  const circleTwoAnim = useRef(new Animated.Value(0)).current;
  const circleThreeAnim = useRef(new Animated.Value(0)).current;
  useBackgroundMusic('worldMap');

  const startLevel = () => {
    AudioManager.playSound('tap');
    navigation.getParent()?.getParent()?.navigate(routes.levelGame);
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
    <View className="flex-1 bg-psx-green/10">
      <Animated.View pointerEvents="none" className="absolute -top-28 -right-24 h-72 w-72 rounded-full bg-psx-green/25" style={circleOneAnimatedStyle} />
      <Animated.View pointerEvents="none" className="absolute top-28 -left-28 h-64 w-64 rounded-full bg-psx-purple/20" style={circleTwoAnimatedStyle} />
      <Animated.View pointerEvents="none" className="absolute bottom-16 right-8 h-24 w-24 rounded-full bg-psx-gold/10" style={circleThreeAnimatedStyle} />
      <View className="p-2">

        <AppTopBar />
      </View>

      <View className="flex-1 p-5">
        <View className=" items-center p-5">
          <Text className="text-3xl font-black">{i18n.language === 'ur' ? 'لیول منتخب کریں' : 'Select Level'}</Text>
          <Text className="text-xl font-bold text-psx-ink/70">{i18n.language === 'ur' ? 'اپنا راستہ منتخب کریں' : 'Choose your path'}</Text>
        </View>

        <View className="flex-1 justify-center">
          <FlatList
            data={levels}
            keyExtractor={item => item.id.toString()}
            scrollEnabled={false}
            contentContainerClassName="justify-center"
            renderItem={({ item: level, index }) => (
              <Pressable
                accessibilityRole="button"
                disabled={!level.unlocked}
                onPress={startLevel}
                className="flex-row items-center justify-center "
              >
                <View className="w-20 items-center">
                  <View
                    className={classNames(
                      'h-14 w-14 items-center justify-center rounded-full',
                      level.unlocked ? 'bg-psx-green' : 'bg-gray-500',
                    )}
                  >
                    <AppText className="text-2xl font-black text-white">
                      {level.unlocked ? level.id : '🔒'}
                    </AppText>
                  </View>

                  {index < levels.length - 1 ? (
                    <View className="h-10 w-1 border-l-2 border-dashed border-gray-500" />
                  ) : null}
                </View>

                <View
                  className={classNames(
                    'mb-6 flex-1 rounded-full border px-6 py-4 shadow-xl',
                    level.unlocked
                      ? 'border-psx-green bg-psx-gold/40'
                      : 'border-gray-200 bg-white',
                  )}
                >
                  <Text className="text-lg font-black text-psx-ink">
                    {level.title[i18n.language] || level.title.en}
                  </Text>
                </View>
              </Pressable>
            )}
          />
        </View>
      </View>
    </View>
  );
};

export default LevelMapScreen;
