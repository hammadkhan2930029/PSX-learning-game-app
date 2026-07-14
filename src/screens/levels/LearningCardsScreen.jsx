import React, { useEffect, useRef, useState } from 'react';
import { Animated, Image, Pressable, SafeAreaView, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AppText from '../../components/common/AppText';
import { levelOneData } from '../../data/levelOneData';
import { routes } from '../../constants/routes';
import { classNames } from '../../utils/classNames';
import AudioManager from '../../services/audioManager';
import { useBackgroundMusic } from '../../hooks/useBackgroundMusic';

const LearningCardsScreen = ({ navigation }) => {
  const [index, setIndex] = useState(0);
  const card = levelOneData.learningCards[index];
  const isLast = index === levelOneData.learningCards.length - 1;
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

  const goPrevious = () => {
    AudioManager.playSound('tap');
    setIndex(current => current - 1);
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
      <View className="h-[640px] overflow-hidden rounded-2xl border border-gray-200 bg-white  p-2 shadow-lg">


        <View className="flex-1 justify-center ">
          <Animated.View
            className="min-h-[480px] items-center justify-center rounded-xl bg-psx-green/40 px-6 py-8"
            style={cardAnimatedStyle}
          >
            <AppText
              text={card.text}
              variant="title"
              align="center"
              className="max-w-[280px] text-xl leading-7 text-psx-ink"
            />

            <View className="mt-8 h-[220px] w-[100%] items-center justify-center ">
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
          <View className="flex-row items-center justify-between">
            <Pressable
              accessibilityRole="button"
              disabled={index === 0}
              onPress={goPrevious}
              className={classNames(
                'h-14 w-14 items-center justify-center rounded-full bg-psx-purple',
                index === 0 && 'opacity-30',
              )}
            >
              <MaterialCommunityIcons name="chevron-left" size={34} color="white" />
            </Pressable>

            <View className="flex-row gap-2">
              {levelOneData.learningCards.map((item, dotIndex) => (
                <Pressable
                  accessibilityRole="button"
                  key={item.text.en}
                  onPress={() => selectCard(dotIndex)}
                  className={classNames(
                    'h-3 rounded-full',
                    dotIndex === index ? 'w-8 bg-psx-green' : 'w-3 bg-gray-300',
                  )}
                />
              ))}
            </View>

            <Pressable
              accessibilityRole="button"
              onPress={goNext}
              className="h-14 w-14 items-center justify-center rounded-full bg-psx-green"
            >
              <MaterialCommunityIcons
                name={isLast ? 'check' : 'chevron-right'}
                size={isLast ? 28 : 34}
                color="white"
              />
            </Pressable>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LearningCardsScreen;
