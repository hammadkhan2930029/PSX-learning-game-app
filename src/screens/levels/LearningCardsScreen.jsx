import React, { useEffect, useRef, useState } from 'react';
import { Animated, Image, Pressable, SafeAreaView, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AppText from '../../components/common/AppText';
import { levelOneData } from '../../data/levelOneData';
import { routes } from '../../constants/routes';
import { classNames } from '../../utils/classNames';
import AudioManager from '../../services/audioManager';
import { useBackgroundMusic } from '../../hooks/useBackgroundMusic';

const LearningCardsScreen = ({ navigation }) => {
  const { i18n } = useTranslation();
  const [index, setIndex] = useState(0);
  const card = levelOneData.learningCards[index];
  const isLast = index === levelOneData.learningCards.length - 1;
  const buttonLabel = isLast
    ? (i18n.language === 'ur' ? '\u06a9\u06be\u06cc\u0644 \u0634\u0631\u0648\u0639' : 'Start Game')
    : (i18n.language === 'ur' ? '\u0627\u06af\u0644\u0627' : 'Next');
  const cardAnim = useRef(new Animated.Value(1)).current;
  useBackgroundMusic('learning');

  useEffect(() => {
    cardAnim.setValue(0);
    Animated.spring(cardAnim, {
      toValue: 1,
      friction: 7,
      tension: 80,
      useNativeDriver: true,
    }).start();
  }, [cardAnim, index]);

  const cardAnimatedStyle = {
    opacity: cardAnim,
    transform: [
      { scale: cardAnim.interpolate({ inputRange: [0, 1], outputRange: [0.94, 1] }) },
      { translateY: cardAnim.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) },
    ],
  };

  const goNext = () => {
    AudioManager.playSound('next');

    if (isLast) {
      navigation.navigate(routes.miniGame);
      return;
    }

    setIndex(current => current + 1);
  };

  const selectCard = dotIndex => {
    AudioManager.playSound('tap');
    setIndex(dotIndex);
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F7F5FB] px-4 py-2">
      <View className="min-h-[70px] flex-row items-start  pt-4">
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.goBack()}
          className="h-9 w-9 items-start justify-center"
        >
          <MaterialCommunityIcons name="chevron-left" size={28} color="#18212F" />
        </Pressable>

        <View className="flex-1 items-center pt-1">
          <AppText className="text-xs font-black text-psx-ink">
            {index + 1} / {levelOneData.learningCards.length}
          </AppText>
          <View className="mt-2 h-1 w-32 overflow-hidden rounded-full bg-gray-200">
            <View
              className="h-full rounded-full bg-psx-green"
              style={{
                width: `${((index + 1) / levelOneData.learningCards.length) * 100}%`,
              }}
            />
          </View>
        </View>

        <View className="h-9 w-9" />
      </View>
      <View className="flex-1 overflow-hidden rounded-2xl border border-gray-200 bg-white  p-2 shadow-lg">
        {/* <View className="min-h-12 flex-row items-start">
          <Pressable
            accessibilityRole="button"
            onPress={() => navigation.goBack()}
            className="h-9 w-9 items-start justify-center"
          >
            <MaterialCommunityIcons name="chevron-left" size={28} color="#18212F" />
          </Pressable>

          <View className="flex-1 items-center pt-1">
            <AppText className="text-xs font-black text-psx-ink">
              {index + 1} / {levelOneData.learningCards.length}
            </AppText>
            <View className="mt-2 h-1 w-32 overflow-hidden rounded-full bg-gray-200">
              <View
                className="h-full rounded-full bg-psx-green"
                style={{
                  width: `${((index + 1) / levelOneData.learningCards.length) * 100}%`,
                }}
              />
            </View>
          </View>

          <View className="h-9 w-9" />
        </View> */}

        <View className="flex-1 justify-center">
          <Animated.View
            className="min-h-[440px] items-center justify-center rounded-xl bg-psx-green/40 px-6 py-8 "
            style={cardAnimatedStyle}
          >
            <AppText
              text={card.text}
              variant="title"
              align="center"
              className="max-w-[280px] text-xl leading-7 text-psx-ink"
            />

            <View className="mt-8 h-48 w-64 items-center justify-center">
              {card.image ? (
                <Image
                  source={card.image}
                  resizeMode="contain"
                  className="h-full w-full"
                />
              ) : (
                <View className="h-40 w-40 items-center justify-center rounded-full bg-white">
                  <AppText className="text-8xl leading-[120px]">{card.icon}</AppText>
                </View>
              )}
            </View>
          </Animated.View>
        </View>

        <View className="pb-1">
          <View className="mb-6 flex-row justify-center gap-3">
            {levelOneData.learningCards.map((item, dotIndex) => (
              <Pressable
                accessibilityRole="button"
                key={item.text.en}
                onPress={() => selectCard(dotIndex)}
                className={classNames(
                  'h-2.5 w-2.5 rounded-full',
                  dotIndex === index ? 'bg-psx-purple' : 'bg-gray-300',
                )}
              />
            ))}
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={goNext}
            className="min-h-14 flex-row items-center justify-center rounded-lg bg-psx-purple px-6 shadow-lg"
          >
            <AppText className="text-base font-black text-white">
              {buttonLabel}
            </AppText>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LearningCardsScreen;
