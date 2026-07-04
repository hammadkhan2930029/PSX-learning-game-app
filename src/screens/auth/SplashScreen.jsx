import React, { useCallback, useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  View,
} from 'react-native';
import { routes } from '../../constants/routes';
import AppText from '../../components/common/AppText';
import AudioManager from '../../services/audioManager';
import { useBackgroundMusic } from '../../hooks/useBackgroundMusic';

const SplashScreen = ({ navigation }) => {
  useBackgroundMusic('splash');

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.55)).current;
  const logoRotate = useRef(new Animated.Value(0)).current;
  const titleTranslate = useRef(new Animated.Value(28)).current;
  const footerTranslate = useRef(new Animated.Value(85)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const sparkleAnim = useRef(new Animated.Value(0.35)).current;
  const bubbleOneAnim = useRef(new Animated.Value(0)).current;
  const bubbleTwoAnim = useRef(new Animated.Value(0)).current;
  const bubbleThreeAnim = useRef(new Animated.Value(0)).current;
  const bubbleFourAnim = useRef(new Animated.Value(0)).current;

  const bar1 = useRef(new Animated.Value(0.35)).current;
  const bar2 = useRef(new Animated.Value(0.55)).current;
  const bar3 = useRef(new Animated.Value(0.8)).current;
  const bar4 = useRef(new Animated.Value(0.45)).current;

  const goNext = useCallback(() => {
    AudioManager.playSound('tap');
    navigation.replace(routes.onboarding);
  }, [navigation]);

  useEffect(() => {
    const timer = setTimeout(goNext, 3500);

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 5,
        tension: 80,
        useNativeDriver: true,
      }),
      Animated.timing(titleTranslate, {
        toValue: 0,
        duration: 850,
        delay: 350,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      }),
      Animated.timing(footerTranslate, {
        toValue: 0,
        duration: 950,
        delay: 450,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.08,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(sparkleAnim, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(sparkleAnim, {
          toValue: 0.35,
          duration: 700,
          useNativeDriver: true,
        }),
      ])
    ).start();

    const createBubbleAnimation = (animatedValue, duration) =>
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
        ])
      );

    [
      createBubbleAnimation(bubbleOneAnim, 4200),
      createBubbleAnimation(bubbleTwoAnim, 5200),
      createBubbleAnimation(bubbleThreeAnim, 4600),
      createBubbleAnimation(bubbleFourAnim, 5800),
    ].forEach(animation => animation.start());

    Animated.loop(
      Animated.timing(logoRotate, {
        toValue: 1,
        duration: 9000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    [bar1, bar2, bar3, bar4].forEach((bar, index) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(bar, {
            toValue: 1,
            duration: 500 + index * 120,
            useNativeDriver: true,
          }),
          Animated.timing(bar, {
            toValue: 0.35,
            duration: 500 + index * 120,
            useNativeDriver: true,
          }),
        ])
      ).start();
    });

    return () => clearTimeout(timer);
  }, [
    bar1,
    bar2,
    bar3,
    bar4,
    bubbleFourAnim,
    bubbleOneAnim,
    bubbleThreeAnim,
    bubbleTwoAnim,
    fadeAnim,
    footerTranslate,
    goNext,
    logoRotate,
    logoScale,
    pulseAnim,
    sparkleAnim,
    titleTranslate,
  ]);

  const rotate = logoRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const bubbleOneStyle = {
    transform: [
      { translateX: bubbleOneAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -18] }) },
      { translateY: bubbleOneAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 22] }) },
      { scale: bubbleOneAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.04] }) },
    ],
  };

  const bubbleTwoStyle = {
    transform: [
      { translateX: bubbleTwoAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 16] }) },
      { translateY: bubbleTwoAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -18] }) },
      { scale: bubbleTwoAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.05] }) },
    ],
  };

  const bubbleThreeStyle = {
    transform: [
      { translateX: bubbleThreeAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -12] }) },
      { translateY: bubbleThreeAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -16] }) },
      { scale: bubbleThreeAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.06] }) },
    ],
  };

  const bubbleFourStyle = {
    transform: [
      { translateX: bubbleFourAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 14] }) },
      { translateY: bubbleFourAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 20] }) },
      { scale: bubbleFourAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.04] }) },
    ],
  };

  return (
    <Pressable
      accessibilityRole="button"
      // onPress={goNext}
      className="flex-1 overflow-hidden bg-psx-green/40 "
    >
      <Animated.View
        style={bubbleOneStyle}
        className="absolute -top-36 -right-28 h-96 w-96 rounded-full bg-[#7C5CFF]/20"
      />
      <Animated.View
        style={bubbleTwoStyle}
        className="absolute top-10 -left-32 h-80 w-80 rounded-full bg-[#22C55E]/30"
      />
      <Animated.View
        style={bubbleThreeStyle}
        className="absolute bottom-24 right-8 h-52 w-52 rounded-full bg-[#FFD54A]/18"
      />
      <Animated.View
        style={bubbleFourStyle}
        className="absolute bottom-10 -left-16 h-56 w-56 rounded-full bg-[#7C5CFF]/12"
      />

      <Animated.View
        style={{ opacity: sparkleAnim }}
        className="absolute left-10 top-28 h-2 w-2 rounded-full bg-psx-darkGreen"
      />
      <Animated.View
        style={{ opacity: sparkleAnim }}
        className="absolute right-12 top-44 h-1.5 w-1.5 rounded-full bg-psx-purple"
      />
      <Animated.View
        style={{ opacity: sparkleAnim }}
        className="absolute bottom-52 left-8 h-2 w-2 rounded-full bg-psx-yellow"
      />
      <Animated.View
        style={{ opacity: sparkleAnim }}
        className="absolute bottom-36 right-16 h-1.5 w-1.5 rounded-full bg-psx-white"
      />
      <Animated.View
        style={{ opacity: sparkleAnim }}
        className="absolute left-24 top-64 h-1.5 w-1.5 rounded-full bg-psx-purple"
      />

      <Animated.View style={{ opacity: fadeAnim }} className="flex-1">
        <View className="flex-1 items-center justify-center px-8 pt-12 bg-psx-green/40">
          <Animated.View
            style={{
              transform: [{ scale: pulseAnim }],
            }}
            className="h-44 w-44 items-center justify-center rounded-full bg-white/10"
          >
            <Animated.View
              style={{
                transform: [{ rotate }],
              }}
              className="absolute h-44 w-44 rounded-full border-2 border-dashed border-[#FFD54A]"
            />

            <Animated.View
              style={{
                transform: [{ scale: logoScale }],
              }}
              className="h-36 w-36 items-center justify-center rounded-full border-4 border-[#FFD54A] bg-white shadow-2xl"
            >
              <View className="mb-2 flex-row items-end gap-1">
                <Animated.View
                  style={{ transform: [{ scaleY: bar1 }] }}
                  className="h-12 w-5 rounded-t-md bg-[#10B981]"
                />
                <Animated.View
                  style={{ transform: [{ scaleY: bar2 }] }}
                  className="h-16 w-5 rounded-t-md bg-[#22C55E]"
                />
                <Animated.View
                  style={{ transform: [{ scaleY: bar3 }] }}
                  className="h-20 w-5 rounded-t-md bg-[#7C5CFF]"
                />
                <Animated.View
                  style={{ transform: [{ scaleY: bar4 }] }}
                  className="h-14 w-5 rounded-t-md bg-[#6D28D9]"
                />
              </View>

              <AppText
                align="center"
                className="-mt-1 text-4xl font-black text-[#0E8E63]"
              >
                PSX
              </AppText>
            </Animated.View>
          </Animated.View>

          <Animated.View
            style={{
              transform: [{ translateY: titleTranslate }],
              opacity: fadeAnim,
            }}
            className="items-center"
          >
            <AppText
              align="center"
              className="mt-9 text-3xl font-black tracking-widest text-white"
            >
              LEARNING GAME
            </AppText>

            <View className="mt-3 rounded-full border border-white/20 bg-psx-purple/40 px-6 py-3">
              <View className="flex-row items-center justify-center">
                <AppText className="text-sm font-black text-white">Learn</AppText>
                <AppText className="px-2 text-sm font-black text-[#FFD54A]">•</AppText>
                <AppText className="text-sm font-black text-white">Play</AppText>
                <AppText className="px-2 text-sm font-black text-[#7C5CFF]">•</AppText>
                <AppText className="text-sm font-black text-white">Invest</AppText>
              </View>
            </View>

            <AppText
              align="center"
              className="mt-5 text-center text-sm font-semibold text-white/85"
            >
              Your premium stock market learning adventure
            </AppText>
          </Animated.View>
        </View>

      </Animated.View>
    </Pressable>
  );
};

export default SplashScreen;
