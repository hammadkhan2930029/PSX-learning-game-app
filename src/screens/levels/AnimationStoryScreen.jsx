import React, { useEffect, useRef, useState } from 'react';
import { Animated, Image, Pressable, View } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AppText from '../../components/common/AppText';
import LevelHeader from '../../components/level/LevelHeader';
import { levelOneData } from '../../data/levelOneData';
import { routes } from '../../constants/routes';
import { classNames } from '../../utils/classNames';
import AudioManager from '../../services/audioManager';
import { useBackgroundMusic } from '../../hooks/useBackgroundMusic';
import { useSlideVoice } from '../../hooks/useSlideVoice';

const AnimationStoryScreen = ({ navigation }) => {
  const [index, setIndex] = useState(0);
  const slide = levelOneData.slides[index];
  const isLast = index === levelOneData.slides.length - 1;
  const cardAnim = useRef(new Animated.Value(1)).current;
  useBackgroundMusic('story');
  useSlideVoice({ slideIndex: index });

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
      navigation.navigate(routes.learningCards);
      return;
    }

    setIndex(current => current + 1);
  };

  const goPrevious = () => {
    AudioManager.playSound('tap');
    setIndex(current => current - 1);
  };

  return (
    <View className="flex-1 bg-psx-purple/30 px-4 pb-5 pt-3">
      <LevelHeader step={index + 1} total={levelOneData.slides.length} />

      <View className="mt-4 flex-1 overflow-hidden rounded-[32px] bg-white">
        <View className="flex-1 p-1 shadow-lg shadow-gray-400">
          {/* <View className="mb-4 flex-row items-center justify-between">
            <View className="rounded-full bg-psx-yellow px-4 py-2">
              <AppText className="text-xs font-black uppercase text-psx-purple">
                Story {index + 1}
              </AppText>
            </View>

            <View className="h-10 w-10 items-center justify-center rounded-full bg-white">
              <MaterialCommunityIcons name="volume-high" size={22} color="#00A86B" />
            </View>
          </View> */}

          <Animated.View
            className="flex-1 overflow-hidden rounded-[28px] bg-white shadow-lg"
            style={cardAnimatedStyle}
          >
            <Image source={slide.image} className="h-full w-full" resizeMode="cover" />
          </Animated.View>
        </View>

        <View className="bg-white px-5 pb-5 pt-4">
          <Animated.View
            className="rounded-[28px] bg-psx-purple/10 px-5 py-5"
            style={cardAnimatedStyle}
          >
            <AppText
              text={slide.text}
              variant="title"
              align="center"
              className="text-2xl leading-8 text-psx-ink"
            />
            <View className="mt-4 rounded-2xl bg-white px-4 py-3">
              <AppText
                text={slide.highlight}
                align="center"
                className="text-base font-black leading-6 text-psx-blue"
              />
            </View>
          </Animated.View>

          <View className="mt-5 flex-row items-center justify-between">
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
              {levelOneData.slides.map((item, dotIndex) => (
                <View
                  key={item.text.en}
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
    </View>
  );
};

export default AnimationStoryScreen;
